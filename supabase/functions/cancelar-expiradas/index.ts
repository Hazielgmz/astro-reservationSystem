/**
 * Supabase Edge Function — cancelar-expiradas
 *
 * Cancela citas que llevan más de 15 minutos en estado "Pendiente" sin confirmar,
 * libera el horario y envía un correo de disculpa al paciente.
 *
 * ─── DEPLOY ──────────────────────────────────────────────────────────────────
 * 1. Instala Supabase CLI:  npm i -g supabase
 * 2. Desde la raíz del proyecto:
 *      supabase login
 *      supabase link --project-ref <tu-project-ref>
 *      supabase functions deploy cancelar-expiradas
 *
 * ─── SECRETS (Supabase Dashboard → Edge Functions → cancelar-expiradas → Secrets)
 *    RESEND_API_KEY   = re_3s1Ej9Kq_K2RMUu9qnoC3RcR5PFDtorX6
 *    SITE_URL         = https://tu-dominio.com   (o http://localhost:4321 en dev)
 *    (SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY se inyectan automáticamente)
 *
 * ─── SCHEDULE (Supabase Dashboard → Edge Functions → cancelar-expiradas → Schedule)
 *    Cron: * /5 * * * *   →   cada 5 minutos
 *
 * ─── SQL REQUERIDO (ejecutar en Supabase → SQL Editor) ───────────────────────
 *    ALTER TABLE cita
 *      ADD COLUMN IF NOT EXISTS token_confirmacion UUID DEFAULT gen_random_uuid(),
 *      ADD COLUMN IF NOT EXISTS token_usado BOOLEAN DEFAULT false;
 *
 *    CREATE INDEX IF NOT EXISTS idx_cita_token ON cita(token_confirmacion);
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { Resend } from 'https://esm.sh/resend'

const EXPIRY_MINUTES = 15

Deno.serve(async () => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  )
  const resend = new Resend(Deno.env.get('RESEND_API_KEY')!)
  const siteUrl = Deno.env.get('SITE_URL') ?? 'http://localhost:4321'

  const expiryThreshold = new Date(Date.now() - EXPIRY_MINUTES * 60 * 1000).toISOString()

  const { data: citasExpiradas, error: fetchError } = await supabase
    .from('cita')
    .select('id, horario_id, nombre_paciente, email_paciente, horario:horario_id(fecha, hora_inicio), servicio:servicio_id(nombre)')
    .eq('estado', 'Pendiente')
    .lt('creado_en', expiryThreshold)

  if (fetchError) {
    console.error('Error fetching citas:', fetchError)
    return new Response(JSON.stringify({ error: fetchError.message }), { status: 500 })
  }

  if (!citasExpiradas?.length) {
    return new Response(JSON.stringify({ message: 'Sin citas expiradas' }), { status: 200 })
  }

  let canceladas = 0

  for (const cita of citasExpiradas) {
    // Cancel the cita
    const { error: cancelError } = await supabase
      .from('cita')
      .update({ estado: 'Cancelada' })
      .eq('id', cita.id)

    if (cancelError) {
      console.error(`Error cancelling cita ${cita.id}:`, cancelError)
      continue
    }

    // Free the horario slot
    if (cita.horario_id) {
      await supabase
        .from('horario')
        .update({ disponible: true })
        .eq('id', cita.horario_id)
    }

    // Build human-readable date
    const horario = cita.horario as { fecha: string; hora_inicio: string } | null
    const servicio = cita.servicio as { nombre: string } | null

    let fechaFormateada = 'Fecha no disponible'
    if (horario?.fecha && horario?.hora_inicio) {
      const date = new Date(`${horario.fecha}T${horario.hora_inicio}`)
      fechaFormateada =
        date.toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short' }) +
        ' ' +
        date.toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit', hour12: true })
    }

    const servicioNombre = servicio?.nombre ?? 'Servicio dental'
    const reBookUrl = `${siteUrl}/#contacto`

    // Send cancellation email
    try {
      await resend.emails.send({
        // TODO: Update to your verified domain once configured in Resend
        from: 'Dental Sonrisa <onboarding@resend.dev>',
        to: cita.email_paciente,
        subject: 'Tu cita fue cancelada — Dental Sonrisa',
        html: buildCancellationEmail({
          nombre_paciente: cita.nombre_paciente,
          fechaFormateada,
          servicioNombre,
          reBookUrl,
        }),
      })
    } catch (emailError) {
      console.error(`Error sending cancellation email for cita ${cita.id}:`, emailError)
    }

    canceladas++
  }

  return new Response(
    JSON.stringify({ message: `${canceladas} cita(s) cancelada(s)` }),
    { status: 200 },
  )
})

// ── Email template (inline to avoid esm.sh import issues) ────────────────────

function buildCancellationEmail(params: {
  nombre_paciente: string
  fechaFormateada: string
  servicioNombre: string
  reBookUrl: string
}): string {
  const { nombre_paciente, fechaFormateada, servicioNombre, reBookUrl } = params

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background-color:#f2f3fc;font-family:system-ui,-apple-system,BlinkMacSystemFont,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f2f3fc;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="100%" style="max-width:520px;">
          <tr>
            <td style="background-color:#2e3037;padding:20px 32px;border-radius:16px 16px 0 0;">
              <p style="margin:0;font-size:20px;font-weight:600;color:#ffffff;">🦷 Dental Sonrisa</p>
            </td>
          </tr>
          <tr>
            <td style="background-color:#ffffff;padding:32px;">
              <h1 style="margin:0 0 8px;font-size:26px;font-weight:600;color:#191c22;">Lo sentimos, ${nombre_paciente}</h1>
              <p style="margin:0 0 24px;font-size:16px;color:#414753;line-height:1.6;">
                Lamentablemente tu cita <strong>no pudo ser confirmada</strong> dentro de los 15 minutos
                asignados y fue cancelada de forma automática.
              </p>
              <table width="100%" cellpadding="0" cellspacing="0"
                style="background-color:#ffdad6;border-radius:12px;margin-bottom:28px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 12px;font-size:11px;font-weight:600;color:#93000a;text-transform:uppercase;letter-spacing:0.08em;">Cita cancelada</p>
                    <p style="margin:3px 0;font-size:15px;color:#410002;">📅 <strong>${fechaFormateada}</strong></p>
                    <p style="margin:3px 0;font-size:15px;color:#410002;">🦷 ${servicioNombre}</p>
                  </td>
                </tr>
              </table>
              <p style="margin:0 0 24px;font-size:16px;color:#414753;line-height:1.6;">
                ¡No te preocupes! Puedes agendar una nueva cita cuando lo desees.
                El horario quedó liberado para que puedas elegirlo de nuevo.
              </p>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <a href="${reBookUrl}"
                      style="display:inline-block;background-color:#0066cc;color:#ffffff;font-size:16px;font-weight:500;text-decoration:none;padding:15px 44px;border-radius:9999px;">
                      Agendar nueva cita
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color:#ffffff;padding:16px 32px 24px;border-top:1px solid #e1e2eb;border-radius:0 0 16px 16px;">
              <p style="margin:0;font-size:12px;color:#727784;text-align:center;">
                Disculpa los inconvenientes causados. © Dental Sonrisa
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}
