import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import chatRouter from './api/routes/chat'

dotenv.config()

const app = express()
const port = process.env.PORT || 6000

app.use(cors())
app.use(express.json())

// Routes
app.use('/api/chat', chatRouter)

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})