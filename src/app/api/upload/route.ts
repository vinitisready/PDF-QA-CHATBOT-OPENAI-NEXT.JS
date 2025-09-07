import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import pdfParse from 'pdf-parse'
import { getEmbedding } from '@/lib/openai'
import { storeEmbeddings } from '@/lib/vector-store'

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    const file = formData.get('pdf') as File
    
    if (!file || file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Invalid PDF file' }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const pdfData = await pdfParse(buffer)
    const text = pdfData.text

    const chunks = text.split('\n\n').filter(chunk => chunk.trim().length > 50)
    
    const embeddings = await Promise.all(
      chunks.map(async (chunk) => ({
        text: chunk,
        embedding: await getEmbedding(chunk)
      }))
    )

    await storeEmbeddings(embeddings)

    return NextResponse.json({ 
      message: 'PDF processed successfully',
      chunks: chunks.length 
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ 
      error: `Processing failed: ${error instanceof Error ? error.message : 'Unknown error'}` 
    }, { status: 500 })
  }
}