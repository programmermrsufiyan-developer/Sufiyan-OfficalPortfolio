const Contact = require('../models/Contact');
const Brief = require('../models/Brief');
const sendEmail = require('../utils/sendEmail');

exports.submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // 1. Check karein ke data aa raha hai ya nahi
    console.log("Received Contact Data:", req.body);

    // 2. Database mein save karein
    const newContact = await Contact.create({ name, email, message });
    console.log("✅ Contact saved to Database");

    // 3. Email bhejein (Agar email fail ho jaye toh database save fail na ho)
    try {
      const emailHtml = `
        <h3>New Contact Message</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
      `;
      
      await sendEmail({ subject: 'New Message from Portfolio', html: emailHtml });
      console.log("✅ Email sent successfully");
    } catch (emailError) {
      console.log("❌ Email sending failed, but data saved to DB. Error:", emailError.message);
      // Email fail hone par hum user ko error nahi denge, kyunke data save ho chuka hai
    }

    res.status(201).json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error("❌ Error in submitContact:", error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

exports.submitBrief = async (req, res) => {
  try {
    const { name, email, budget, message, projectType } = req.body;

    // 1. Check karein ke data aa raha hai ya nahi
    console.log("Received Brief Data:", req.body);

    // 2. Database mein save karein
    const newBrief = await Brief.create({ name, email, budget, message, projectType });
    console.log("✅ Brief saved to Database");

    // 3. Email bhejein
    try {
      const emailHtml = `
        <h3>New Project Brief</h3>
        <p><strong>Project Type:</strong> ${projectType}</p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Budget:</strong> ${budget}</p>
        <p><strong>Details:</strong> ${message}</p>
      `;
      
      await sendEmail({ subject: 'New Project Brief from Portfolio', html: emailHtml });
      console.log("✅ Email sent successfully");
    } catch (emailError) {
      console.log("❌ Email sending failed, but data saved to DB. Error:", emailError.message);
    }

    res.status(201).json({ success: true, message: 'Brief sent successfully!' });
  } catch (error) {
    console.error("❌ Error in submitBrief:", error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};