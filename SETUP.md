# Setup Guide

## Prerequisites
- Node.js 18+ installed
- OpenAI API key
- Pinecone account and API key

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file with:
```
OPENAI_API_KEY=your_openai_api_key
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_ENVIRONMENT=your_pinecone_environment
PINECONE_INDEX=your_pinecone_index_name
NEXTAUTH_SECRET=random_32_character_string
NEXTAUTH_URL=http://localhost:3000
```

3. Start development server:
```bash
npm run dev
```

4. Open http://localhost:3000

## Usage
- Login: admin / password
- Upload PDF files
- Ask questions about content