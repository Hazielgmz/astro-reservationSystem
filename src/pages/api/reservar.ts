import type { APIRoute } from 'astro'
import { Resend } from 'resend'
import { supabase } from '../../lib/supabase'
import { formatHorario } from '../../lib/formatters'
import { buildConfirmationEmail } from '../../lib/emails'

export const POST: APIRoute = async ({ request, redirect }) => {
  const resend = new Resend(import.meta.env.RESEND_API_KEY)
  const formData = await request.formData()

  const horario_id = formData.get('horario_id') as string
  const servicio_id = formData.get('servicio_id') as string
  const nombre_paciente = formData.get('nombre_paciente') as string
  const telefono_paciente = formData.get('telefono_paciente') as string
  const email_paciente = formData.get('email_paciente') as string
  const notas_paciente = (formData.get('notas_paciente') as string) || null

  if (!horario_id || !servicio_id || !nombre_paciente || !telefono_paciente || !email_paciente) {
    return redirect('/?error=missing_fields', 302)
  }

  const token_confirmacion = crypto.randomUUID()

  const { error: citaError } = await supabase.from('cita').insert({
    horario_id,
    servicio_id,
    nombre_paciente,
    telefono_paciente,
    email_paciente,
    notas_paciente,
    estado: 'Pendiente',
    agendada_por: 'Portal',
    token_confirmacion,
  })

  if (citaError) {
    console.error('Error creating cita:', citaError)
    return redirect('/?error=server_error', 302)
  }

  const { error: horarioError } = await supabase
    .from('horario')
    .update({ disponible: false })
    .eq('id', horario_id)

  if (horarioError) {
    console.error('Error updating horario:', horarioError)
  }

  // Fetch horario and servicio details for the email (in parallel)
  const [{ data: horario }, { data: servicio }] = await Promise.all([
    supabase.from('horario').select('fecha, hora_inicio').eq('id', horario_id).single(),
    supabase.from('servicio').select('nombre').eq('id', servicio_id).single(),
  ])

  const origin = new URL(request.url).origin
  const confirmUrl = `${origin}/confirmar?token=${token_confirmacion}`
  const fechaFormateada = horario
    ? formatHorario(horario.fecha, horario.hora_inicio)
    : 'Fecha por confirmar'
  const servicioNombre = servicio?.nombre ?? 'Servicio dental'

  try {
    await resend.emails.send({
      // TODO: Once you verify your domain in Resend, change this to:
      // 'Dental Sonrisa <citas@tudominio.com>'
      from: 'Dental Sonrisa <onboarding@resend.dev>',
      to: email_paciente,
      subject: 'Confirma tu cita — Dental Sonrisa',
      html: buildConfirmationEmail({ nombre_paciente, fechaFormateada, servicioNombre, confirmUrl }),
    })
  } catch (emailError) {
    // Email failed but cita was created — log and continue
    console.error('Error sending confirmation email:', emailError)
  }

  return redirect('/?success=true', 302)
}
