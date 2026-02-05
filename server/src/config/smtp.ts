import { config } from "dotenv";
import nodemailer from "nodemailer";
import { envs } from "../lib/env.js";
config()
export const smtpTransporter = nodemailer.createTransport({
    host: envs.SMTP_HOST,
    port: Number(envs.SMTP_PORT),
    secure: false,
});
