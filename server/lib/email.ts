// SendGrid email service integration - blueprint: javascript_sendgrid
import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendContactFormEmail(
  contactData: ContactFormData,
  recipientEmail: string = "hello@shotsandstories.com" // Default recipient - update with actual email
): Promise<boolean> {
  const emailParams: EmailParams = {
    to: recipientEmail,
    from: contactData.email, // Use the visitor's email as sender - this requires verification
    subject: `New Contact Form Submission from ${contactData.name}`,
    text: `
New contact form submission:

Name: ${contactData.name}
Email: ${contactData.email}

Message:
${contactData.message}

---
Sent from Shots & Stories Photography Website
    `,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">New Contact Form Submission</h2>
        <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${contactData.name}</p>
          <p><strong>Email:</strong> <a href="mailto:${contactData.email}">${contactData.email}</a></p>
        </div>
        <div style="margin: 20px 0;">
          <h3>Message:</h3>
          <p style="background-color: #fff; padding: 15px; border-left: 3px solid #007bff; margin: 0;">${contactData.message.replace(/\n/g, '<br>')}</p>
        </div>
        <hr style="margin: 30px 0;">
        <p style="color: #666; font-size: 12px;">Sent from Shots & Stories Photography Website</p>
      </div>
    `
  };

  return await sendEmail(emailParams);
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    await mailService.send({
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text || '',
      html: params.html || '',
    });
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}