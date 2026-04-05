import Mailgen from "mailgen";
import nodemailer from "nodemailer";
const defaultLink = `http://localhost:8080/app/users/verify-email/?`
// Configuration:
const mailGenerator = new Mailgen({
    theme: "default",
    product: {
        name: "ROZARIOZ ENTERPRISES",
        link: "http:8080://rozarioApp.com"
    }
});
// Email description:
const sendVerificationEmail = async (to, token, defaultLink, name, subject, message) => {
    try {

        const emailContent = {
            body: {
                name,
                intro: `Welcome to Rozario! ${message}`,
                action: {
                    instructions: "Click the button below",
                    button: {
                        color: "#893431",
                        text: "Verify your Email",
                        link: `${defaultLink}token=${token}`

                    },
                    outro: "If you didn't sign up, you can ignore this email."
                }

            }
        }

        const emailHTML = mailGenerator.generate(emailContent);
        const emailText = mailGenerator.generatePlaintext(emailContent);

        const transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            port: process.env.MAIL_PORT,
            auth: {
                user: process.env.MAIL_USERNAME,
                pass: process.env.MAIL_PASSWORD
            },
            debug: true,
            logger: true
        });

    
        transporter.sendMail({
            from: process.env.MAIL_HOST,
            to,
            subject: subject,
            html: emailHTML,
            text: emailText
        }).catch((error => console.error("Email was not delivered!\n", error.message)));
        return true;
    } catch (error) {
        return { message: error.message, errorDetails: error };

    }
}

export default sendVerificationEmail;