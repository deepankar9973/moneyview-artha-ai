import { chatModel, systemPrompt } from './config'
import { RunnableSequence } from "@langchain/core/runnables"
import { StringOutputParser } from "@langchain/core/output_parsers"
import type { ChatMessage, ChatContext, LLMResponse, UIComponent } from '../../types/chat'

export class LangChainService {
  private static instance: LangChainService
  private chain: RunnableSequence

  private constructor() {
    this.chain = RunnableSequence.from([
      systemPrompt,
      chatModel,
      new StringOutputParser()
    ])
  }

  static getInstance(): LangChainService {
    if (!LangChainService.instance) {
      LangChainService.instance = new LangChainService()
    }
    return LangChainService.instance
  }

  async generateResponse(
    message: string,
    history: ChatMessage[],
    context: ChatContext = {}
  ): Promise<LLMResponse> {
    try {
      const response = await this.chain.invoke({
        message,
        history: history.map(h => ({
          role: h.role,
          content: h.content
        })),
        context: JSON.stringify(context)
      })

      return this.processResponse(response, context)
    } catch (error) {
      console.error('Error generating response:', error)
      throw error
    }
  }

  private processResponse(response: string, context: ChatContext): LLMResponse {
    const components: UIComponent[] = []

    // Process portfolio overview if available
    if (context.userProfile?.portfolioValue) {
      components.push({
        type: 'card',
        data: {
          title: 'Portfolio Overview',
          metrics: [
            {
              label: 'Total Value',
              value: `$${context.userProfile.portfolioValue.toLocaleString()}`
            },
            {
              label: 'Quarterly Returns',
              value: `${context.userProfile.returns?.quarterly || 0}%`
            }
          ]
        }
      })
    }

    // Process asset allocation if available
    if (context.userProfile?.assetAllocation) {
      components.push({
        type: 'chart',
        data: {
          chartType: 'pie',
          title: 'Asset Allocation',
          labels: Object.keys(context.userProfile.assetAllocation),
          values: Object.values(context.userProfile.assetAllocation)
        }
      })
    }

    // Extract recommendations
    const recommendations = response
      .split('\n')
      .filter(line => line.match(/^\d+\./))
      .map(item => item.replace(/^\d+\./, '').trim())

    if (recommendations.length > 0) {
      components.push({
        type: 'list',
        data: {
          title: 'Recommendations',
          items: recommendations
        }
      })
    }

    return {
      text: response,
      components
    }
  }
}