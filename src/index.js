import express from 'express'
import redis from 'ioredis'
import mongoose from 'mongoose'

const app = express()
app.use(express.json())

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379")

const BANNER_KEY = "app.banner"

app.post('/banner', async (req, res) => {
    await redis.set(BANNER_KEY, req.body.message || "Welcome to Redis")
    res.json({success: true})
})

app.get('/banner', async(req, res) => {
    await redis.get(BANNER_KEY, req.body.message)
    res.json({message})
})

app.delete("/banner", async(req, res) =>{
    await redis.delete(BANNER_KEY)
    res.json({success: true})
})

app.get("/banner/exists", async(req, res) => {
    const exists = redis.exists(BANNER_KEY);
    res.json({exists: Boolean(exists)})
})

app.listen(3000, () => console.log("Server is Running on Port 3000"))