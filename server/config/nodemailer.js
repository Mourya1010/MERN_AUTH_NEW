
// import nodemailer from 'nodemailer';

// const transporter = nodemailer.createTransport({
//     host:'smtp-relay.brevo.com',
//     port:587,
//     auth:{
//         user:process.env.SMTP_USER,
//         pass:process.env.SMTP_PASSWORD

//     }

// })
// export default transporter;

import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();


// const transporter = nodemailer.createTransport({
//     host: 'smtp-relay.brevo.com',
//     port: 587,
//     secure: false, // for port 587
//     auth: {
//         user: process.env.SMTP_USER,
//         pass: process.env.SMTP_PASSWORD
//     }
// });

// export default transporter;

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true, // true for port 465, false for port 587
    auth: {
        user: process.env.SMTP_USER,      // your Gmail address
        pass: process.env.SMTP_PASSWORD   // your Gmail app password
    }
});

export default transporter;
