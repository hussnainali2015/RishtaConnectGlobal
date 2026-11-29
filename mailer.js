const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendIncompleteProfileEmail = async (email) => {
  try {
    await transporter.sendMail({
      from: '"Rishta Connect" <no-reply@rishtaconnect.com>',
      to: email,
      subject: 'एक सही जीवनसाथी आपकी प्रतीक्षा कर रहा है!',
      text: 'नमस्ते! हमने देखा कि आपकी प्रोफाइल अभी अधूरी है। पूरी जानकारी और तस्वीरें जोड़ने से आपके सही जीवनसाथी से मिलने की संभावना बढ़ जाती है। आज ही अपनी प्रोफाइल पूरी करें और अपनी सुखद यात्रा शुरू करें!',
    });
    console.log('Email sent to:', email);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

module.exports = { sendIncompleteProfileEmail };
