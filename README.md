# PDF Q&A App

A secure Next.js application for uploading PDFs and asking questions about their content using OpenAI API.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env.local`:
- `OPENAI_API_KEY`: Your OpenAI API key
- `PINECONE_API_KEY`: Your Pinecone API key
- `PINECONE_ENVIRONMENT`: Your Pinecone environment
- `PINECONE_INDEX`: Your Pinecone index name
- `NEXTAUTH_SECRET`: Random secret for NextAuth
- `NEXTAUTH_URL`: Your app URL (http://localhost:3000 for development)

3. Run the development server:
```bash
npm run dev
```

## Usage

1. Sign in with credentials (admin/password)
2. Upload a PDF file
3. Ask questions about the PDF content
4. Get AI-powered answers based on the document

## Security Features

- Protected API routes with NextAuth
- Environment variables for sensitive data
- Input validation and error handling
- Secure file upload processing