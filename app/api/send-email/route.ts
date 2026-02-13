import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Create a transporter using Gmail SMTP
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASSWORD,
  },
});

export async function POST(request: NextRequest) {
  try {
    const { to, subject, destination, outfit, travelMethod, companion, message } = await request.json();

    // Create HTML email template
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 10px; }
            .content { background: white; padding: 30px; border-radius: 10px; }
            h1 { color: #667eea; text-align: center; }
            .details { margin: 20px 0; padding: 15px; background: #f5f5f5; border-left: 4px solid #667eea; border-radius: 5px; }
            .detail-item { margin: 10px 0; }
            .label { font-weight: bold; color: #667eea; }
            .footer { text-align: center; margin-top: 20px; color: #999; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="content">
              <h1>💕 Valentine's Day Date Confirmed! 💕</h1>
              <p style="text-align: center; font-size: 18px; color: #667eea; font-weight: bold;">
                The date planning is complete!
              </p>
              
              <div class="details">
                <div class="detail-item">
                  <span class="label">📍 Location:</span> ${destination}
                </div>
                <div class="detail-item">
                  <span class="label">👗 Outfit:</span> ${outfit}
                </div>
                <div class="detail-item">
                  <span class="label">🚗 Transportation:</span> ${travelMethod}
                </div>
                <div class="detail-item">
                  <span class="label">👥 Company:</span> ${companion}
                </div>
              </div>

              <p style="text-align: center; color: #667eea; font-size: 16px; margin-top: 20px;">
                ✨ Everything is set for an amazing Valentine's Day! ✨
              </p>

              <p style="text-align: center; font-size: 14px; color: #999; margin-top: 20px;">
                See you soon! 💖
              </p>
            </div>
          </div>
          
          <div class="footer">
            <p>This email was sent from your Valentine's Day planning app</p>
          </div>
        </body>
      </html>
    `;

    // Send email
    const info = await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to,
      subject,
      html: htmlContent,
    });

    return NextResponse.json({
      success: true,
      message: 'Email sent successfully',
      messageId: info.messageId,
    });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
