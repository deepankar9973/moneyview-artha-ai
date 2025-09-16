"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, User, RefreshCw, Image, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { Shimmer } from "@/components/ui/shimmer"
import { PortfolioCard } from "@/components/ui/financial/PortfolioCard"
import { AllocationChart } from "@/components/ui/financial/AllocationChart"
import { RecommendationList } from "@/components/ui/financial/RecommendationList"

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  status?: 'thinking' | 'generating' | 'complete'
  visualContent?: UIComponent[]
}

interface UIComponent {
  type: 'chart' | 'table' | 'list' | 'card'
  data: {
    title?: string
    metrics?: Array<{ label: string; value: string }>
    labels?: string[]
    values?: number[]
    items?: string[]
  }
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const renderComponent = (component: UIComponent) => {
    switch (component.type) {
      case 'card':
        return (
          <PortfolioCard
            title={component.data.title || ''}
            metrics={component.data.metrics || []}
          />
        )
      case 'chart':
        return (
          <AllocationChart
            title={component.data.title || ''}
            labels={component.data.labels || []}
            values={component.data.values || []}
          />
        )
      case 'list':
        return (
          <RecommendationList
            title={component.data.title || ''}
            items={component.data.items || []}
          />
        )
      default:
        return null
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isProcessing) return

    const newMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: 'user'
    }

    setMessages(prev => [...prev, newMessage])
    setInput('')
    setIsProcessing(true)

    // Simulate different responses based on input keywords
    const testResponse = input.toLowerCase()
    let aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      content: "",
      role: 'assistant',
      status: 'thinking'
    }
    
    setMessages(prev => [...prev, aiResponse])

    // Simulate thinking state
    await new Promise(resolve => setTimeout(resolve, 1000))
    setMessages(prev => prev.map(msg => 
      msg.id === aiResponse.id 
        ? { ...msg, status: 'generating' }
        : msg
    ))

    // Simulate different responses
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    if (input.toLowerCase().includes('portfolio')) {
      aiResponse = {
        ...aiResponse,
        status: 'complete',
        content: "Here's your current portfolio analysis:",
        visualContent: [
          {
            type: 'card',
            data: {
              title: 'Portfolio Overview',
              metrics: [
                { label: 'Total Value', value: '$547,893' },
                { label: 'Monthly Return', value: '+2.3%' },
                { label: 'YTD Return', value: '+15.7%' }
              ]
            }
          },
          {
            type: 'chart',
            data: {
              title: 'Asset Allocation',
              labels: ['Stocks', 'Bonds', 'Cash', 'Real Estate'],
              values: [60, 20, 15, 5]
            }
          },
          {
            type: 'list',
            data: {
              title: 'Recommendations',
              items: [
                'Consider rebalancing your portfolio - stocks allocation is above target',
                'Increase bond exposure to reduce volatility',
                'Keep some cash for upcoming opportunities'
              ]
            }
          }
        ]
      }
    } else if (input.toLowerCase().includes('investment')) {
      aiResponse = {
        ...aiResponse,
        status: 'complete',
        content: "Here's your investment breakdown:",
        visualContent: [
          {
            type: 'chart',
            data: {
              title: 'Investment Distribution',
              labels: ['US Stocks', 'International', 'Emerging Markets', 'Bonds'],
              values: [45, 25, 10, 20]
            }
          },
          {
            type: 'card',
            data: {
              title: 'Investment Metrics',
              metrics: [
                { label: 'Total Invested', value: '$425,000' },
                { label: 'Returns', value: '+$122,893' },
                { label: 'Annual Yield', value: '8.4%' }
              ]
            }
          }
        ]
      }
    } else if (input.toLowerCase().includes('recommend')) {
      aiResponse = {
        ...aiResponse,
        status: 'complete',
        content: "Based on your profile, here are my recommendations:",
        visualContent: [
          {
            type: 'list',
            data: {
              title: 'Financial Recommendations',
              items: [
                'Increase your emergency fund to cover 6 months of expenses',
                'Consider diversifying into international markets',
                'Review your insurance coverage',
                'Start planning for tax-efficient withdrawals'
              ]
            }
          }
        ]
      }
    } else {
      aiResponse = {
        ...aiResponse,
        status: 'complete',
        content: "I can help you analyze your portfolio, review investments, or provide recommendations. What would you like to know?",
        visualContent: []
      }
    }

    setMessages(prev => prev.map(msg => 
      msg.id === aiResponse.id ? aiResponse : msg
    ))
    setIsProcessing(false)
}


  const regenerateResponse = async (messageId: string) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { ...msg, status: 'thinking' }
        : msg
    ))
    // Add regeneration logic here
  }

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b dark:border-gray-700 bg-white dark:bg-gray-900 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <img 
            src="/moneyview-logo.png"
            className="h-8 w-auto"
          />
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex items-start gap-2.5 w-full max-w-4xl mx-auto",
              message.role === 'user' ? 'justify-end' : 'justify-start'
            )}
          >
            {message.role === 'assistant' ? (
              <div className="flex flex-col w-full space-y-2">
                <div className="flex items-start gap-2">
                  <div className="flex-shrink-0 p-1 rounded-full bg-white dark:bg-gray-800 shadow-sm">
                    <img 
                      src="/MV_Avatar.png"
                      alt="Moneyview AI"
                      className="h-6 w-6"
                    />
                  </div>
                  <div className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-lg px-4 py-2 shadow-sm">
                    {message.status === 'thinking' && (
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span className="animate-pulse">Thinking...</span>
                      </div>
                    )}
                    {message.status === 'generating' && (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span className="animate-pulse">Generating response...</span>
                        </div>
                        <Shimmer lines={4} className="max-w-2xl" />
                      </div>
                    )}
                    {message.status === 'complete' && (
                      <div className="animate-fadeIn">
                        <div className="prose dark:prose-invert">
                          {message.content}
                        </div>
                        {message.visualContent && (
                          <div className="mt-4 space-y-4">
                            {message.visualContent.map((component, index) => (
                              <div key={index} className="p-4">
                                {renderComponent(component)}
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="mt-2 flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => regenerateResponse(message.id)}
                          >
                            <RefreshCw className="h-3 w-3 mr-2" />
                            Regenerate
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                          >
                            Explain simpler
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-2">
                <div className="bg-[#F6F7FB] text-gray-800 rounded-lg px-4 py-2 shadow-sm">
                  {message.content}
                </div>
                <div className="p-2 rounded-full bg-emerald-100">
                  <User className="h-5 w-5 text-emerald-600" />
                </div>
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form 
        onSubmit={handleSubmit}
        className="p-4 border-t dark:border-gray-700 bg-white dark:bg-gray-900 sticky bottom-0"
      >
        <div className="flex gap-2 max-w-4xl mx-auto">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            disabled={isProcessing}
            className="flex-1"
          />
          <Button 
            type="submit" 
            size="icon"
            disabled={isProcessing}
            className="bg-[#144835] hover:bg-[#144835]/90 text-white"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  )
}