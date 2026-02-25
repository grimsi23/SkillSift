const otpTemplate = (otp) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <title>SkillSift OTP Verification</title>
    <style>
      body {
        background-color: #f4f6f8;
        font-family: Arial, sans-serif;
        margin: 0;
        padding: 0;
        color: #333;
      }

      .container {
        max-width: 600px;
        margin: 40px auto;
        background-color: #ffffff;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        text-align: center;
      }

      .logo {
        max-width: 160px;
        margin-bottom: 20px;
      }

      .heading {
        font-size: 22px;
        font-weight: bold;
        margin-bottom: 15px;
      }

      .content {
        font-size: 16px;
        margin-bottom: 20px;
        line-height: 1.6;
      }

      .otp-box {
        font-size: 28px;
        font-weight: bold;
        letter-spacing: 6px;
        background-color: #f1f5f9;
        padding: 15px 20px;
        border-radius: 8px;
        display: inline-block;
        margin: 20px 0;
      }

      .footer {
        font-size: 14px;
        color: #888;
        margin-top: 25px;
      }

      .highlight {
        font-weight: bold;
      }

    </style>
  </head>

  <body>
    <div class="container">

      <img class="logo" 
        src="https://i.ibb.co/7Xyj3PC/logo.png" 
        alt="SkillSift Logo" />

      <div class="heading">
        Verify Your SkillSift Account
      </div>

      <div class="content">
        <p>Hello,</p>
        <p>Welcome to <span class="highlight">SkillSift</span> 🚀</p>
        <p>Use the OTP below to complete your account verification:</p>

        <div class="otp-box">${otp}</div>

        <p>This OTP is valid for <span class="highlight">5 minutes</span>.</p>
        <p>If you did not request this OTP, you can safely ignore this email.</p>
      </div>

      <div class="footer">
        Need help? Contact us at 
        <a href="mailto:support@skillsift.com">support@skillsift.com</a>
        <br/><br/>
        © ${new Date().getFullYear()} SkillSift. All rights reserved.
      </div>

    </div>
  </body>
  </html>
  `;
};

module.exports = otpTemplate;
