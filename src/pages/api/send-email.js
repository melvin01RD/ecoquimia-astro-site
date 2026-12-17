export const prerender = false;
export const runtime = "node";

import { config } from '../../config';
import { isValidPhone, normalizePhone } from '../../lib/validation';
import { services } from '../../data/services';
import { z } from 'zod';
import { MailTimeoutError, sendMail } from '../../lib/mailer';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST({ request }) {
  try {
    const data = await request.json();

    const { website } = data;

    // Honeypot: if the hidden field is filled, treat as spam and no-op.
    if (website && String(website).trim() !== '') {
      return new Response(JSON.stringify({ success: true, message: 'Cotizacion enviada correctamente' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const schema = z.object({
      nombre: z.string().trim().min(2).max(100),
      email: z.string().trim().max(254).pipe(z.email()),
      telefono: z.string().trim().refine(isValidPhone),
      servicio: z.string().trim().refine(value => services.some(s => s.slug === value || s.title === value)),
      mensaje: z.string().trim().min(5).max(5000),
    });
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: 'Revisa los datos del formulario.' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    const { nombre, email, servicio, mensaje } = parsed.data;
    const telefono = normalizePhone(parsed.data.telefono);

    const configuredFrom = import.meta.env.RESEND_FROM_EMAIL || process.env.RESEND_FROM_EMAIL;
    const fromEmail = configuredFrom || 'Ecoquimia <onboarding@resend.dev>';
    if (!configuredFrom) {
      console.warn('[send-email] RESEND_FROM_EMAIL no configurado, usando fallback: onboarding@resend.dev');
    }
    const configuredTo = import.meta.env.RESEND_TO_EMAIL || process.env.RESEND_TO_EMAIL || config.contact.to;
    const toEmail = configuredTo;

    const sNombre = escapeHtml(nombre);
    const sEmail = escapeHtml(email);
    const sTelefono = escapeHtml(telefono);
    const sServicio = escapeHtml(servicio);
    const sMensaje = escapeHtml(mensaje);

    await sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `Nueva Cotizacion: ${servicio} - Ecoquimia`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: #1d7a53; color: white; padding: 20px; border-radius: 8px 8px 0 0;">
            <h2 style="margin: 0;">Nueva Solicitud de Cotizacion</h2>
            <p style="margin: 5px 0 0 0; opacity: 0.9;">Ecoquimia - Control de Plagas</p>
          </div>

          <div style="background: #f9fafb; padding: 20px; border: 1px solid #e5e7eb;">
            <div style="background: white; padding: 15px; margin: 10px 0; border-radius: 6px; border-left: 4px solid #1d7a53;">
              <p style="margin: 0;"><strong>Nombre:</strong> ${sNombre}</p>
            </div>

            <div style="background: white; padding: 15px; margin: 10px 0; border-radius: 6px; border-left: 4px solid #1d7a53;">
              <p style="margin: 0;"><strong>Email:</strong> <a href="mailto:${sEmail}">${sEmail}</a></p>
            </div>

            <div style="background: white; padding: 15px; margin: 10px 0; border-radius: 6px; border-left: 4px solid #1d7a53;">
              <p style="margin: 0;"><strong>Telefono:</strong> <a href="tel:${sTelefono}">${sTelefono}</a></p>
            </div>

            <div style="background: white; padding: 15px; margin: 10px 0; border-radius: 6px; border-left: 4px solid #1d7a53;">
              <p style="margin: 0;"><strong>Servicio Solicitado:</strong> ${sServicio}</p>
            </div>

            <div style="background: white; padding: 15px; margin: 10px 0; border-radius: 6px; border-left: 4px solid #1d7a53;">
              <p style="margin: 0 0 10px 0;"><strong>Mensaje:</strong></p>
              <p style="margin: 0; padding: 10px; background: #f9fafb; border-radius: 4px; white-space: pre-wrap;">${sMensaje}</p>
            </div>
          </div>

          <div style="background: #f3f4f6; padding: 15px; border-radius: 0 0 8px 8px; font-size: 12px; color: #6b7280; text-align: center;">
            <p style="margin: 0;">Solicitud recibida el ${new Date().toLocaleString('es-DO', {
              dateStyle: 'full',
              timeStyle: 'short',
              timeZone: 'America/Santo_Domingo'
            })}</p>
            <p style="margin: 5px 0 0 0;">Enviado desde <strong>fumigadoraecoquimia.com.do</strong></p>
          </div>
        </div>
      `,
    });

    return new Response(JSON.stringify({ success: true, message: 'Cotizacion enviada correctamente' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (err) {
    console.error('[send-email] No se pudo procesar la solicitud.');
    return new Response(JSON.stringify({ error: 'Error interno del servidor' }), {
      status: err instanceof SyntaxError ? 400 : err instanceof MailTimeoutError ? 504 : 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
