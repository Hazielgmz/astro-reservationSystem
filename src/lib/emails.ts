interface ConfirmationEmailParams {
  nombre_paciente: string
  fechaFormateada: string
  servicioNombre: string
  confirmUrl: string
}

interface CancellationEmailParams {
  nombre_paciente: string
  fechaFormateada: string
  servicioNombre: string
  reBookUrl: string
}

export function buildConfirmationEmail({
  nombre_paciente,
  fechaFormateada,
  servicioNombre,
  confirmUrl,
}: ConfirmationEmailParams): string {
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

          <!-- Header -->
          <tr>
            <td style="background-color:#2e3037;padding:20px 32px;border-radius:16px 16px 0 0;">
              <p style="margin:0;font-size:20px;font-weight:600;color:#ffffff;letter-spacing:-0.3px;">
                🦷 Dental Sonrisa
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background-color:#ffffff;padding:32px;">
              <h1 style="margin:0 0 8px;font-size:26px;font-weight:600;color:#191c22;letter-spacing:-0.5px;">
                Hola, ${nombre_paciente}
              </h1>
              <p style="margin:0 0 24px;font-size:16px;color:#414753;line-height:1.6;">
                Recibimos tu solicitud de cita. Para confirmarla, haz clic en el botón de abajo.
              </p>

              <!-- Appointment card -->
              <table width="100%" cellpadding="0" cellspacing="0"
                style="background-color:#f2f3fc;border-radius:12px;margin-bottom:28px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 12px;font-size:11px;font-weight:600;color:#727784;text-transform:uppercase;letter-spacing:0.08em;">
                      Detalles de tu cita
                    </p>
                    <table cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:3px 0;font-size:15px;color:#191c22;">
                          📅&nbsp; <strong>${fechaFormateada}</strong>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:3px 0;font-size:15px;color:#191c22;">
                          🦷&nbsp; ${servicioNombre}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- CTA button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <a href="${confirmUrl}"
                      style="display:inline-block;background-color:#0066cc;color:#ffffff;font-size:16px;font-weight:500;text-decoration:none;padding:15px 44px;border-radius:9999px;letter-spacing:-0.2px;">
                      ✓ Confirmar mi cita
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Expiry note -->
              <p style="margin:24px 0 0;font-size:13px;color:#727784;text-align:center;line-height:1.5;">
                ⏱ Este enlace expira en <strong>15 minutos</strong>.<br />
                Si no confirmas a tiempo, tu cita será cancelada automáticamente.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#ffffff;padding:16px 32px 24px;border-top:1px solid #e1e2eb;border-radius:0 0 16px 16px;">
              <p style="margin:0;font-size:12px;color:#727784;text-align:center;line-height:1.5;">
                Si no solicitaste esta cita, puedes ignorar este correo.<br />
                © Dental Sonrisa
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

export function buildCancellationEmail({
  nombre_paciente,
  fechaFormateada,
  servicioNombre,
  reBookUrl,
}: CancellationEmailParams): string {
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

          <!-- Header -->
          <tr>
            <td style="background-color:#2e3037;padding:20px 32px;border-radius:16px 16px 0 0;">
              <p style="margin:0;font-size:20px;font-weight:600;color:#ffffff;letter-spacing:-0.3px;">
                🦷 Dental Sonrisa
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background-color:#ffffff;padding:32px;">
              <h1 style="margin:0 0 8px;font-size:26px;font-weight:600;color:#191c22;letter-spacing:-0.5px;">
                Lo sentimos, ${nombre_paciente}
              </h1>
              <p style="margin:0 0 24px;font-size:16px;color:#414753;line-height:1.6;">
                Lamentablemente tu cita <strong>no pudo ser confirmada</strong> dentro del tiempo asignado
                y fue cancelada de forma automática.
              </p>

              <!-- Cancelled appointment card -->
              <table width="100%" cellpadding="0" cellspacing="0"
                style="background-color:#ffdad6;border-radius:12px;margin-bottom:28px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 12px;font-size:11px;font-weight:600;color:#93000a;text-transform:uppercase;letter-spacing:0.08em;">
                      Cita cancelada
                    </p>
                    <table cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:3px 0;font-size:15px;color:#410002;">
                          📅&nbsp; <strong>${fechaFormateada}</strong>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:3px 0;font-size:15px;color:#410002;">
                          🦷&nbsp; ${servicioNombre}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 24px;font-size:16px;color:#414753;line-height:1.6;">
                ¡No te preocupes! Puedes agendar una nueva cita cuando lo desees.
                El horario quedó liberado para que puedas elegirlo de nuevo.
              </p>

              <!-- Re-book button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <a href="${reBookUrl}"
                      style="display:inline-block;background-color:#0066cc;color:#ffffff;font-size:16px;font-weight:500;text-decoration:none;padding:15px 44px;border-radius:9999px;letter-spacing:-0.2px;">
                      Agendar nueva cita
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#ffffff;padding:16px 32px 24px;border-top:1px solid #e1e2eb;border-radius:0 0 16px 16px;">
              <p style="margin:0;font-size:12px;color:#727784;text-align:center;line-height:1.5;">
                Disculpa los inconvenientes causados.<br />
                © Dental Sonrisa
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
