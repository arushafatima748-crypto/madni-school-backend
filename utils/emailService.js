const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

async function sendLoginAlert(userEmail, userName, loginTime) {
    const mailOptions = {
        from: `"Madni School System" <${process.env.EMAIL_USER}>`,
        to: userEmail,
        subject: '🔐 New Login Detected - Madni School',
        html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
                <div style="max-width: 500px; margin: auto; background: white; border-radius: 15px; padding: 30px; box-shadow: 0 5px 15px rgba(0,0,0,0.2); border: 2px solid #e4c580;">
                    <h2 style="color: #0b4d3b; text-align: center;">Madni School System</h2>
                    <h3 style="color: #92400e;">Assalam-o-Alaikum ${userName}! 🌙</h3>
                    <p>We noticed a new login to your account:</p>
                    <table style="width: 100%; margin: 20px 0;">
                        <tr>
                            <td><strong>📅 Time:</strong></td>
                            <td>${loginTime}</td>
                        </tr>
                        <tr>
                            <td><strong>🌐 IP Address:</strong></td>
                            <td>Login from web</td>
                        </tr>
                    </table>
                    <p>If this was you, no further action is needed. If you didn't log in, please contact us immediately.</p>
                    <br>
                    <p style="text-align: center; color: #0b4d3b;">JazakAllah Khair</p>
                    <p style="text-align: center; font-size: 12px; color: #64748b;">Madni School Team</p>
                </div>
            </div>
        `
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('✅ Login alert email sent to:', userEmail);
        return true;
    } catch (error) {
        console.error('❌ Email send error:', error);
        return false;
    }
}

module.exports = { sendLoginAlert };