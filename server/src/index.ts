// server.js
import express from "express";
import { emailQueue } from "./config/emailQueue.js";
import { emailWorker } from "./worker/email-worker.js";
import { config } from "dotenv"
import { envs } from "./lib/env.js";
config();
const app = express();

emailWorker.on("error", (error) => {
    console.log("Email worker ERROR : ", error)
})
app.use(express.json());
// emailWorker.run();
app.post("/api/send-email", async (req, res) => {
    const { emails, subject, body, sendAt } = req.body;

    const delay = !!sendAt
        ? new Date(sendAt).getTime() - Date.now()
        : 0;

    for (const email of emails) {
        await emailQueue.add(
            "send-email",
            {
                to: email,
                subject,
                body,
            },
            { delay, attempts: 3, backoff: { type: "exponential", delay: 5000 } }
        );
    }
    console.log("emailQueue : ", await emailQueue.count())

    res.json({
        success: true,
        count: emails.length,
        scheduledAt: sendAt || "immediate",
    });
});

const port = envs.PORT;
app.listen(port, () =>
    console.log("http://localhost:", port)
);
