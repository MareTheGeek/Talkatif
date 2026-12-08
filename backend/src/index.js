import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './lib/db.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import job from './lib/cron.js'

import authRoutes from './routes/auth.route.js'
import messageRoutes from './routes/message.route.js'
import { app, server } from './lib/socket.js'

dotenv.config()

const PORT = process.env.PORT

job.start()
app.use(express.json())
app.use(cookieParser())
app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        origin === 'http://localhost:5173' ||
        (process.env.FRONTEND_URL && origin === process.env.FRONTEND_URL)
      ) {
        callback(null, true)
      } else {
        callback(new Error('Not allowed by CORS'))
      }
    },
    credentials: true,
  })
)

app.use('/api/auth', authRoutes)
app.use('/api/messages', messageRoutes) 

server.listen(PORT, () => {
  console.log('Server started: ' + PORT)
  connectDB()
})


