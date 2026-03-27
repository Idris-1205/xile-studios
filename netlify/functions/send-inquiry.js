import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function handler(event) {
  try {
    if (event.httpMethod !== "POST") {
      return {
        statusCode: 405,
        body: JSON.stringify({ error: "Method not allowed" }),
      };
    }

    const data = JSON.parse(event.body);

    const {
      name = "",
      email = "",
      phone = "",
      company = "",
      service = "",
      budget = "",
      message = "",
    } = data;

    // EMAIL TO YOU (LEAD NOTIFICATION)
    await resend.emails.send({
      from: "Xile Studios <hello@xilestudios.ca>",
      to: "aidress.qadeer123@gmail.com",
      replyTo: email,
      subject: `New Inquiry - ${service || "Xile Studios"}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background: #0a0a0a; color: #ffffff;">
          
          <img src="https://xilestudios.ca/images/xile-logo.png" alt="Xile Studios" style="width: 50px; margin-bottom: 20px;" />

          <h2 style="color: #7c3aed;">New Inquiry 🚀</h2>

          <div style="background: #111; padding: 20px; border-radius: 10px;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Business:</strong> ${company}</p>
            <p><strong>Service:</strong> ${service}</p>
            <p><strong>Budget:</strong> ${budget}</p>
            <p><strong>Message:</strong><br/>${message}</p>
          </div>

        </div>
      `,
    });

    // EMAIL TO CLIENT (CONFIRMATION)
    await resend.emails.send({
      from: "Xile Studios <hello@xilestudios.ca>",
      to: email,
      subject: "We received your inquiry",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 30px; background: #0a0a0a; color: #ffffff; text-align: center;">
          
          <img src="https://xilestudios.ca/images/xile-logo.png" alt="Xile Studios" style="width: 60px; margin-bottom: 20px;" />

          <h1 style="color: #7c3aed;">Xile Studios</h1>

          <p style="margin-top: 20px; font-size: 16px;">
            Hey ${name},
          </p>

          <p style="margin-top: 10px; font-size: 15px; color: #d4d4d8;">
            We received your inquiry and will get back to you within <strong>12–24 hours</strong>.
          </p>

          <div style="margin-top: 20px; background: #111; padding: 15px; border-radius: 8px;">
            <p><strong>Selected Service:</strong> ${service || "Not specified"}</p>
          </div>

          <p style="margin-top: 25px; font-size: 14px; color: #a1a1aa;">
            If you have any additional details, feel free to reply to this email.
          </p>

          <p style="margin-top: 30px; font-size: 13px; color: #6b7280;">
            © Xile Studios
          </p>

        </div>
      `,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Emails sent successfully" }),
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
}