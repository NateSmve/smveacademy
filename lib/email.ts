import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface RegistrationConfirmationParams {
  toEmail: string;
  toName: string;
  className: string;
  classDate: string;
  classTime: string;
  classLocation: string;
  amount: string;
}

export async function sendRegistrationConfirmation(
  params: RegistrationConfirmationParams
): Promise<void> {
  const adminEmail = process.env.ADMIN_EMAIL || "info@smveacademy.com";

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #003366; padding: 20px; text-align: center;">
        <h1 style="color: white; margin: 0;">SMVE Academy</h1>
        <p style="color: #ccc; margin: 5px 0 0;">ServSafe® Manager Certification Training</p>
      </div>
      <div style="padding: 30px; background: #f9f9f9;">
        <h2 style="color: #003366;">Registration Confirmed!</h2>
        <p>Hi ${params.toName},</p>
        <p>Thank you for registering for our ServSafe® Manager Certification class. We're excited to have you!</p>

        <div style="background: white; border-left: 4px solid #C8102E; padding: 20px; margin: 20px 0; border-radius: 4px;">
          <h3 style="margin-top: 0; color: #003366;">Class Details</h3>
          <p><strong>Date:</strong> ${params.classDate}</p>
          <p><strong>Time:</strong> ${params.classTime}</p>
          <p><strong>Location:</strong> ${params.classLocation}</p>
          <p><strong>Amount Paid:</strong> ${params.amount}</p>
        </div>

        <h3 style="color: #003366;">What to Bring</h3>
        <ul>
          <li>Valid government-issued photo ID</li>
          <li>Pens/pencils</li>
          <li>Snacks or money for lunch</li>
        </ul>

        <p>Your ServSafe® exam voucher is included. You will receive exam instructions at the class.</p>

        <p>Questions? Reply to this email or contact us at <a href="mailto:${adminEmail}">${adminEmail}</a>.</p>
        <p>We look forward to seeing you!</p>
        <p>— The SMVE Academy Team</p>
      </div>
      <div style="background: #003366; padding: 15px; text-align: center;">
        <p style="color: #ccc; margin: 0; font-size: 12px;">SMVE Academy | smveacademy.com | ${adminEmail}</p>
      </div>
    </div>
  `;

  // Send to registrant
  await transporter.sendMail({
    from: `"SMVE Academy" <${adminEmail}>`,
    to: params.toEmail,
    subject: `Registration Confirmed: ServSafe® Class on ${params.classDate}`,
    html,
  });

  // Notify admin
  await transporter.sendMail({
    from: `"SMVE Academy" <${adminEmail}>`,
    to: adminEmail,
    subject: `New Registration: ${params.toName} — ${params.classDate}`,
    html: `<p>New registration received:</p>
    <ul>
      <li><strong>Name:</strong> ${params.toName}</li>
      <li><strong>Email:</strong> ${params.toEmail}</li>
      <li><strong>Class:</strong> ${params.classDate} ${params.classTime}</li>
      <li><strong>Amount:</strong> ${params.amount}</li>
    </ul>`,
  });
}
