import { Router } from 'express'
import { LangChainService } from '../../lib/langchain/service'
import type { ChatMessage, ChatContext } from '../../types/chat'

const router = Router()

router.post('/', async (req, res) => {
  try {
    const { message, history, context } = req.body
    console.log('Received message:', message)

    const langChainService = LangChainService.getInstance()
    const response = await langChainService.generateResponse(
      message,
      history as ChatMessage[],
      context as ChatContext
    )

    res.json(response)
  } catch (error: unknown) {
    console.error('Error in chat route:', error)
    // Type guard for error object
    if (error instanceof Error) {
      res.status(500).json({ 
        error: 'Failed to process request', 
        details: error.message 
      })
    } else {
      res.status(500).json({ 
        error: 'Failed to process request',
        details: 'An unknown error occurred'
      })
    }
  }
})

export default router