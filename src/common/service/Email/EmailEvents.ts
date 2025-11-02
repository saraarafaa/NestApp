import { EventEmitter } from 'events';
import { sendEmail } from './sendEmail';
import { emailTemplate } from './email.template';

export const eventEmitter = new EventEmitter();

eventEmitter.on('confirmEmail', (data) => {
  const { email, otp } = data;
  return sendEmail({
    to: email,
    subject: 'Confirm Email',
    html: emailTemplate(otp, 'Email Confirmation'),
  });
});

eventEmitter.on('forgetPassword', (data) => {
  const { email, otp } = data;
  return sendEmail({
    to: email,
    subject: 'Forget Password',
    html: emailTemplate(otp, 'Password Reset OTP'),
  });
});
