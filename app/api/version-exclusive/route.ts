import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM = 'QuantMerlin Analytics <contact@quantmerlinanalytics.com>';
const REPLY_TO = 'contact@quantmerlinanalytics.com';
const PDF_URL =
  'https://www.quantmerlinanalytics.com/pdf/QMA_Manuel_Intelligence_Financiere_PREMIUM.pdf';

// Empêche qu'un visiteur glisse du HTML (liens, images) dans les e-mails envoyés au nom de votre domaine
function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const firstName = String(body.firstName ?? '').trim().slice(0, 60);
    const email = String(body.email ?? '').trim().toLowerCase();

    if (!firstName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ success: false, message: 'Prénom ou adresse e-mail invalide.' }, { status: 400 });
    }

    const safeName = escapeHtml(firstName);
    const safeEmail = escapeHtml(email);

    // 1. E-mail au visiteur (le plus important : envoyé en premier)
    const visitor = await resend.emails.send({
      from: FROM,
      to: email,
      replyTo: REPLY_TO,
      subject: 'Votre Manuel d’Intelligence Financière Premium',
      // Version texte : Yahoo et Outlook se méfient des e-mails uniquement en HTML
      text: [
        `Bonjour ${firstName},`,
        '',
        'Merci pour votre intérêt envers QuantMerlin Analytics.',
        "Votre Version Exclusive du Manuel d'Intelligence Financière Premium est disponible ici :",
        PDF_URL,
        '',
        "Bonne lecture et bienvenue dans l'univers QuantMerlin Analytics.",
        '',
        'QuantMerlin Analytics',
        'https://www.quantmerlinanalytics.com',
      ].join('\n'),
      html: `
        <div style="font-family:Arial,sans-serif;max-width:650px;margin:auto;padding:20px;background-color:#FFFFFF;color:#374151;">
          <h1 style="color:#0B1F3A;">QuantMerlin Analytics</h1>
          <h2 style="color:#163A6B;">Bonjour ${safeName},</h2>
          <p>Merci pour votre intérêt envers QuantMerlin Analytics.</p>
          <p>Votre Version Exclusive du Manuel d'Intelligence Financière Premium est disponible.</p>
          <div style="margin:30px 0;">
            <a href="${PDF_URL}" style="background-color:#163A6B;color:#FFFFFF;padding:14px 24px;border-radius:10px;text-decoration:none;font-weight:bold;">
              Télécharger la Version Exclusive
            </a>
          </div>
          <p>Bonne lecture et bienvenue dans l'univers QuantMerlin Analytics.</p>
          <p style="font-size:12px;color:#6B7280;margin-top:40px;">
            Vous recevez cet e-mail parce que vous avez demandé la Version Exclusive sur quantmerlinanalytics.com.
          </p>
        </div>
      `,
    });

    // Resend ne « plante » pas en cas d'échec : il renvoie une erreur qu'il faut lire
    if (visitor.error) {
      console.error('Envoi au visiteur refusé :', email, visitor.error);
      return Response.json({ success: false }, { status: 502 });
    }
    console.log('E-mail visiteur accepté par Resend :', email, visitor.data?.id);

    // 2. Notification pour QuantMerlin
    const notif = await resend.emails.send({
      from: FROM,
      to: process.env.CONTACT_EMAIL!,
      replyTo: email,
      subject: 'Nouvelle demande Version Exclusive',
      text: `Nouvelle inscription\nPrénom : ${firstName}\nEmail : ${email}`,
      html: `
        <h2 style="color:#0B1F3A;">Nouvelle inscription</h2>
        <p style="color:#374151;"><strong>Prénom :</strong> ${safeName}</p>
        <p style="color:#374151;"><strong>Email :</strong> ${safeEmail}</p>
      `,
    });
    if (notif.error) console.error('Notification interne refusée :', notif.error);

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json({ success: false }, { status: 500 });
  }
}