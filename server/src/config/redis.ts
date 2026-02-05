// redis.js
import { config } from "dotenv";
import { Redis } from "ioredis";
import { envs } from "../lib/env.js";
config()
export const redis = new Redis({
    port: Number(envs.REDIS_PORT),
    host: envs.REDIS_HOST as string,
    maxRetriesPerRequest: null as any
})