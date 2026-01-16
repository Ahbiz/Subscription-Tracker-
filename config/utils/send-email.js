import dayjs from "dayjs";
import { accountEmail } from "../nodemailer.js";
import transporter from "../nodemailer.js";
import { emailTemplates } from "./email-template.js";

export const sendReminderEmail = async ({ to, type, subscription }) => {
    if (!to || !type || !subscription) {
        throw new Error('Missing required parameters');
    }

    const template = emailTemplates.find((t) => t.label === type)
    if (!template) {
        throw new Error('Invalid email type');
    }

    const mailInfo = {
        userName: subscription.user.name,
        subscriptionName: subscription.name,
        renewalDate: dayjs(subscription.renewalDate).format('MMM DD, YYYY'),
        planName: subscription.name,
        price: ` ${subscription.currency} ${subscription.price} (${subscription.frequency})`,
        paymentMethod: subscription.paymentMethod,
    }
    const message = template.generateBody(mailInfo)
    const subject = template.generateSubject(mailInfo)

    const mailOptions = {
        from: accountEmail,
        to: to, 
        subject: subject,
        html: message,
    }

    await transporter.sendMail(mailOptions, (error, info)=>{
        if (error) return console.log('Error sending email:', error);
        console.log('Email sent:', info.response);
    })

}