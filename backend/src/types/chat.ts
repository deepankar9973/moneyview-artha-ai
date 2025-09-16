// src/types/chat.ts

export interface ChatMessage {
    id: string
    role: 'user' | 'assistant'
    content: string
    status?: 'thinking' | 'generating' | 'complete'
  }
  
  export interface ChatContext {
    userProfile?: {
      portfolioValue?: number
      returns?: {
        quarterly?: number
        ytd?: number
      }
      assetAllocation?: Record<string, number>
    }
  }
  
  export interface UIComponent {
    type: 'chart' | 'table' | 'list' | 'card'
    data: {
      title?: string
      items?: string[]
      metrics?: Array<{ label: string; value: string }>
      chartType?: 'pie' | 'bar' | 'line'
      labels?: string[]
      values?: number[]
      headers?: string[]
      rows?: any[][]
    }
    style?: Record<string, any>
  }
  
  export interface LLMResponse {
    text: string
    components?: UIComponent[]
  }