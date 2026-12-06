import mongoose from 'mongoose'

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI)
    console.log(`DB connected Sir: ${conn.connection.host}`)
  } catch (error) {
    console.log('MongoDB connecton error', error)
    process.exit(1)
  }
}
