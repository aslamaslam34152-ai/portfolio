const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/send-email", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    // transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "youremail@gmail.com",
        pass: "hvhrkzjmnflvimdk",
      },
    });

    // email options
    const mailOptions = {
      from: email,
      to: "smartaslam04@gmail.com",
      subject: "New Contact Form Message",
      text: `
        Name: ${name}
        Email: ${email}
        Message: ${message} `,
    };

    // send mail
    await transporter.sendMail(mailOptions)

    res.json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Email not sent",
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});