import { Worker } from "bullmq";
import { smtpTransporter } from "../config/smtp.js";
import { redis } from "../config/redis.js";

export const emailWorker = new Worker("email-queue", async (job) => {
    const { to, subject, body } = job.data;
    await smtpTransporter.sendMail({
        from: "noreply@system.com",
        to,
        subject,
        html: body,
    })
    console.log(to, "Time : ", new Date())
}, { connection: redis, concurrency: 3 })
