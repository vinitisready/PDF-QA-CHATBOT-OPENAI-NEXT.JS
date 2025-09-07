import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { getEmbedding, generateAnswer } from '@/lib/openai'
import { searchSimilar } from '@/lib/vector-store'

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { question } = await request.json()
    
    if (!question) {
      return NextResponse.json({ error: 'Question required' }, { status: 400 })
    }

    const queryEmbedding = await getEmbedding(question)
    const similarChunks = await searchSimilar(queryEmbedding)
    const context = similarChunks.join('\n\n')
    
    const answer = await generateAnswer(context, question)

    return NextResponse.json({ answer })
  } catch (error) {
    return NextResponse.json({ error: 'Query failed' }, { status: 500 })
  }
}