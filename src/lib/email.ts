import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY!)

export async function sendCourseAccessEmail({
  to,
  courseName,
  courseUrl,
}: {
  to: string
  courseName: string
  courseUrl: string
}) {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM!,
      to: [to],
      subject: `You now have access to ${courseName}!`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <title>Course Access</title>
          </head>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
              <h1 style="color: #2563eb;">Welcome to ${courseName}!</h1>
              <p>Thank you for your purchase. You now have full access to the course.</p>
              
              <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h2 style="margin-top: 0;">What's Next?</h2>
                <p>Click the button below to start learning:</p>
                <a href="${courseUrl}" 
                   style="display: inline-block; background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 10px;">
                  Access Your Course
                </a>
              </div>

              <p>If you have any questions, feel free to reply to this email.</p>
              
              <p style="color: #666; font-size: 14px; margin-top: 30px;">
                Happy learning!<br>
                The Course Platform Team
              </p>
            </div>
          </body>
        </html>
      `,
    })

    if (error) {
      console.error("Email send error:", error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error("Email send error:", error)
    return { success: false, error }
  }
}