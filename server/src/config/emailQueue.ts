// emailQueue.js
import { Queue } from "bullmq";
import { redis } from "./redis.js";

export const emailQueue = new Queue("email-queue", {
    connection: redis,
    defaultJobOptions: {
        removeOnComplete: true,
        removeOnFail: true, timestamp: new Date().getTime()
    }
});
