// testMailer/sendTestMail.js

import transporter from '../config/nodemailer.js';

transporter.sendMail({
  from: 'mouryareddy1010@gmail.com',
  to: 'manimalaswapna@gmail.com',
  subject: 'Test mail',
  text: 'If you see this, SMTP is working perfectly!'
}).then(info => {
  console.log('Mail sent:', info);
}).catch(err => {
  console.error('Error:', err);
});
