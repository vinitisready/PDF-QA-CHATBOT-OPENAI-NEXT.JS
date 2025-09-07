'use client'

import { useState } from 'react'
import { signIn, signOut, useSession } from 'next-auth/react'

export default function Home() {
  const { data: session, status } = useSession()
  const [file, setFile] = useState<File | null>(null)
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleUpload = async () => {
    if (!file) return
    
    setLoading(true)
    setError('')
    
    const formData = new FormData()
    formData.append('pdf', file)
    
    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error)
      }
      
      alert(`PDF processed successfully! ${data.chunks} chunks created.`)
      setFile(null)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleQuery = async () => {
    if (!question.trim()) return
    
    setLoading(true)
    setError('')
    setAnswer('')
    
    try {
      const response = await fetch('/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error)
      }
      
      setAnswer(data.answer)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (status === 'loading') return <div>Loading...</div>

  if (!session) {
    return (
      <div className="container">
        <h1>PDF Q&A App</h1>
        <p>Please sign in to continue</p>
        <button onClick={() => signIn()}>Sign In</button>
      </div>
    )
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>PDF Q&A App</h1>
        <button onClick={() => signOut()}>Sign Out</button>
      </div>

      <div className="form-group">
        <label>Upload PDF:</label>
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
        <button onClick={handleUpload} disabled={!file || loading}>
          {loading ? 'Processing...' : 'Upload PDF'}
        </button>
      </div>

      <div className="form-group">
        <label>Ask a Question:</label>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Enter your question about the PDF content..."
          rows={3}
        />
        <button onClick={handleQuery} disabled={!question.trim() || loading}>
          {loading ? 'Searching...' : 'Ask Question'}
        </button>
      </div>

      {error && <div className="error">{error}</div>}
      
      {answer && (
        <div className="answer">
          <strong>Answer:</strong>
          <p>{answer}</p>
        </div>
      )}
    </div>
  )
}