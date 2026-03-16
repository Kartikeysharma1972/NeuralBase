# 🧠 NeuralBase - AI Knowledge Base for SaaS Products

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.8+-blue.svg)
![React](https://img.shields.io/badge/react-18.2-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-green.svg)
![Groq](https://img.shields.io/badge/Groq-LLaMA--3.3--70B-purple.svg)
![ChromaDB](https://img.shields.io/badge/ChromaDB-Vector--DB-orange.svg)

A production-grade AI Knowledge Base system that enables SaaS companies to provide instant, accurate answers to customer questions using RAG (Retrieval-Augmented Generation) pipeline with semantic search, automated document ingestion, and n8n workflow automation.

## 🎯 What It Does

- **Upload Documentation**: SaaS companies upload product docs, changelogs, and FAQs
- **RAG Pipeline**: Automatically ingests, chunks, embeds, and indexes content
- **Semantic Search**: Users ask questions in natural language
- **Cited Answers**: Get accurate answers with source citations
- **Auto Re-ingestion**: n8n webhook workflow for automated document updates

## ✨ Key Features

- 🔍 **Semantic Search** - Find relevant information using AI-powered vector similarity
- 📚 **Multi-Document Support** - Handle docs, changelogs, FAQs with type-based organization
- 🎯 **Source Citations** - Every answer includes source documents and excerpts
- 🔄 **Event-Driven Updates** - n8n webhook triggers automatic re-ingestion
- 🚀 **Zero Setup Complexity** - No Docker, no venv, minimal dependencies
- 💰 **100% Free Stack** - Groq API (free), ChromaDB (local), HuggingFace (free)
- 🎨 **Modern UI** - Clean, responsive React frontend with Tailwind CSS
- ⚡ **Fast Performance** - Local embeddings + optimized chunking strategy

## 🏗️ Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        NEURALBASE SYSTEM                         │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────┐         ┌──────────────────┐
│   React Frontend │◄────────┤   FastAPI Backend│
│   (Port 3000)    │  HTTP   │   (Port 8000)    │
└──────────────────┘         └──────────────────┘
                                      │
                    ┌─────────────────┼─────────────────┐
                    │                 │                 │
                    ▼                 ▼                 ▼
            ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
            │   ChromaDB   │  │  Groq API    │  │ HuggingFace  │
            │ (Vector DB)  │  │ (LLM)        │  │ (Embeddings) │
            └──────────────┘  └──────────────┘  └──────────────┘

                    ┌──────────────────┐
                    │  n8n Workflow    │
                    │  (Automation)    │
                    └──────────────────┘
```

### Ingestion Pipeline Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                      INGESTION PIPELINE                          │
└─────────────────────────────────────────────────────────────────┘

1. PARSE NODE
   ┌──────────────┐
   │ PDF/TXT File │
   └──────┬───────┘
          │ pdfplumber / file read
          ▼
   ┌──────────────┐
   │  Raw Text    │
   └──────┬───────┘

2. CHUNKING NODE
          │ Split into 400 token chunks
          │ 40 token overlap
          ▼
   ┌──────────────────────────────┐
   │ Chunk 1: "To reset your..."  │
   │ Chunk 2: "password, go to..." │
   │ Chunk 3: "Settings and..."    │
   └──────┬───────────────────────┘

3. EMBEDDING NODE
          │ HuggingFace all-MiniLM-L6-v2
          ▼
   ┌──────────────────────────────┐
   │ [0.23, -0.45, 0.12, ...]     │ Vector embeddings
   │ [0.11, 0.67, -0.34, ...]     │ (384 dimensions)
   │ [-0.56, 0.23, 0.89, ...]     │
   └──────┬───────────────────────┘

4. STORAGE NODE
          │ Store in ChromaDB
          ▼
   ┌──────────────────────────────┐
   │ ChromaDB Collection          │
   │ - Document text              │
   │ - Vector embeddings          │
   │ - Metadata (filename, type)  │
   └──────────────────────────────┘
```

### Query Pipeline Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                       QUERY PIPELINE                             │
└─────────────────────────────────────────────────────────────────┘

1. QUERY NODE
   ┌──────────────────────────────┐
   │ "How do I reset my password?"│
   └──────┬───────────────────────┘
          │ Embed using same model
          ▼
   ┌──────────────────────────────┐
   │ [0.19, -0.52, 0.31, ...]     │ Query vector
   └──────┬───────────────────────┘

2. RETRIEVAL NODE
          │ Semantic search (cosine similarity)
          ▼
   ┌──────────────────────────────────────────┐
   │ Top 5 Most Relevant Chunks:              │
   │ 1. "To reset password, go to..." (0.94)  │
   │ 2. "Click Forgot Password..." (0.89)     │
   │ 3. "Password must be 8 chars..." (0.85)  │
   │ 4. "Settings > Security..." (0.82)       │
   │ 5. "Email verification..." (0.78)        │
   └──────┬───────────────────────────────────┘

3. ANSWER NODE
          │ Send to Groq LLM
          ▼
   ┌──────────────────────────────────────────┐
   │ Groq API (llama-3.3-70b-versatile)       │
   │ Context: [Top 5 chunks]                  │
   │ Question: "How do I reset my password?"  │
   └──────┬───────────────────────────────────┘
          │ Generate answer
          ▼
   ┌──────────────────────────────────────────┐
   │ "To reset your password:                 │
   │  1. Go to login page                     │
   │  2. Click 'Forgot Password'              │
   │  3. Enter your email..."                 │
   └──────┬───────────────────────────────────┘

4. CITATION NODE
          │ Extract sources
          ▼
   ┌──────────────────────────────────────────┐
   │ Sources:                                 │
   │ - getting_started.pdf (docs)             │
   │ - faq.pdf (faq)                          │
   └──────────────────────────────────────────┘
```

### n8n Automation Workflow

```
┌─────────────────────────────────────────────────────────────────┐
│                    N8N RE-INGESTION WORKFLOW                     │
└─────────────────────────────────────────────────────────────────┘

   ┌──────────────────────┐
   │  Webhook Trigger     │  Listens on POST /webhook
   │  (n8n node)          │
   └──────┬───────────────┘
          │ Receives: {filename, doc_type}
          ▼
   ┌──────────────────────┐
   │  HTTP Request Node   │  Calls FastAPI
   │  POST /webhook/      │
   │  reingest            │
   └──────┬───────────────┘
          │ Backend deletes old chunks
          │ Re-processes document
          │ Creates new embeddings
          ▼
   ┌──────────────────────┐
   │  Respond Node        │  Returns success/failure
   │  (n8n node)          │
   └──────────────────────┘
```

## 🚀 Quick Start (Under 5 Steps)

### Prerequisites

- Python 3.8+
- Node.js 16+
- Groq API Key (free from [console.groq.com](https://console.groq.com))

### Step 1: Clone and Setup Backend

```bash
cd ai-knowledge-base/backend

# Install dependencies (no venv needed)
pip install -r requirements.txt

# Add your Groq API key to .env
# Edit .env and replace: GROQ_API_KEY=your_actual_groq_api_key
```

### Step 2: Start Backend Server

```bash
cd backend
uvicorn main:app --reload
```

Backend runs on `http://localhost:8000`

### Step 3: Setup Frontend

```bash
cd frontend
npm install
```

### Step 4: Start Frontend

```bash
npm run dev
```

Frontend runs on `http://localhost:3000`

### Step 5: Upload Sample Docs & Query

1. Open `http://localhost:3000`
2. Upload sample docs from `sample_docs/` folder
3. Ask questions like "How do I reset my password?"
4. Get instant answers with citations!

## 📁 Project Structure

```
ai-knowledge-base/
├── backend/
│   ├── main.py              # FastAPI app with all endpoints
│   ├── ingest.py            # Document ingestion pipeline
│   ├── query.py             # Query engine with RAG
│   ├── requirements.txt     # Python dependencies
│   ├── .env                 # Groq API key
│   ├── chroma_db/          # ChromaDB storage (auto-created)
│   └── uploads/            # Uploaded files (auto-created)
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx         # Main app component
│   │   ├── main.jsx        # Entry point
│   │   ├── index.css       # Tailwind styles
│   │   └── components/
│   │       ├── Navbar.jsx      # Top navigation
│   │       ├── Sidebar.jsx     # Document management
│   │       ├── SearchBar.jsx   # Query input
│   │       ├── AnswerCard.jsx  # Answer display
│   │       └── EmptyState.jsx  # Initial state
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
│
├── sample_docs/
│   ├── getting_started.txt  # Sample documentation
│   ├── changelog.txt        # Sample version history
│   ├── faq.txt             # Sample FAQs
│   └── sample_questions.txt # Test questions
│
└── README.md
```

## 🔧 API Endpoints

### Backend API (FastAPI)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API info and available endpoints |
| POST | `/ingest` | Upload and ingest a document |
| POST | `/query` | Query the knowledge base |
| GET | `/documents` | List all ingested documents |
| DELETE | `/document/{filename}` | Delete a document |
| POST | `/webhook/reingest` | Re-ingest document (n8n webhook) |

### Example API Calls

**Upload Document:**
```bash
curl -X POST "http://localhost:8000/ingest?doc_type=docs" \
  -F "file=@getting_started.txt"
```

**Query Knowledge Base:**
```bash
curl -X POST "http://localhost:8000/query" \
  -H "Content-Type: application/json" \
  -d '{"question": "How do I reset my password?"}'
```

**Response Format:**
```json
{
  "answer": "To reset your password, go to the login page...",
  "sources": [
    {
      "filename": "getting_started.txt",
      "doc_type": "docs",
      "excerpt": "If you forget your password, you can reset it..."
    }
  ]
}
```

## 🔄 n8n Workflow Setup

### Installing n8n (No Account Needed)

```bash
# Run n8n locally with npx (no installation required)
npx n8n
```

n8n will start on `http://localhost:5678`

### Creating the Re-ingestion Workflow

1. **Open n8n** at `http://localhost:5678`

2. **Create New Workflow** - Click "New Workflow"

3. **Add Webhook Trigger Node**
   - Click the `+` button
   - Search for "Webhook"
   - Select "Webhook" node
   - Configuration:
     - HTTP Method: `POST`
     - Path: `reingest`
     - Response Mode: `When Last Node Finishes`
   - Copy the webhook URL (e.g., `http://localhost:5678/webhook/reingest`)

4. **Add HTTP Request Node**
   - Click `+` after Webhook node
   - Search for "HTTP Request"
   - Configuration:
     - Method: `POST`
     - URL: `http://localhost:8000/webhook/reingest`
     - Body Content Type: `JSON`
     - Body:
       ```json
       {
         "filename": "{{ $json.body.filename }}",
         "doc_type": "{{ $json.body.doc_type }}"
       }
       ```

5. **Add Respond to Webhook Node**
   - Click `+` after HTTP Request
   - Search for "Respond to Webhook"
   - Configuration:
     - Response Body: `{{ $json }}`

6. **Save and Activate**
   - Click "Save" (top right)
   - Toggle "Active" switch to ON

### Testing the n8n Workflow

```bash
# Test the webhook directly
curl -X POST "http://localhost:5678/webhook/reingest" \
  -H "Content-Type: application/json" \
  -d '{"filename": "getting_started.txt", "doc_type": "docs"}'
```

Or use the "Trigger Re-ingestion" button in the frontend!

### n8n Workflow Diagram

```
┌─────────────────────┐
│  Webhook Trigger    │  Receives POST request
│  Path: /reingest    │  Body: {filename, doc_type}
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  HTTP Request       │  POST to FastAPI
│  /webhook/reingest  │  Sends filename & doc_type
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Respond to Webhook │  Returns result to caller
│  Status: 200        │
└─────────────────────┘
```

## 🎨 Frontend Features

### Clean, Modern UI
- **Light Theme** - Professional, easy on the eyes
- **Responsive Design** - Works on all screen sizes
- **Tailwind CSS** - Modern utility-first styling

### Key Components

1. **Navbar** - Branding and tech stack badges
2. **Sidebar** - Document upload, list, and management
3. **Search Bar** - Single-question input (not chat)
4. **Answer Card** - Clean answer display with feedback buttons
5. **Sources Section** - Citations with excerpts
6. **Empty State** - Sample questions to get started

### Document Management
- Upload PDF or TXT files
- Categorize as docs/changelog/faq
- View all documents with chunk counts
- Delete documents with confirmation
- Trigger re-ingestion via n8n

## 🧪 Testing with Sample Questions

Use these questions from `sample_docs/sample_questions.txt`:

1. How do I reset my password?
2. What file formats does NeuralBase support for upload?
3. How can I invite team members to my workspace?
4. What are the differences between the pricing plans?
5. Is my data secure on NeuralBase?
6. What's new in version 3.2.0?
7. How do I export my data from NeuralBase?
8. Does NeuralBase offer a free trial?
9. What integrations are available?
10. How do I connect my database to NeuralBase?

## 🔑 Key Concepts Implemented

### RAG (Retrieval-Augmented Generation)
Combines information retrieval with LLM generation to provide accurate, grounded answers.

### Vector Indexing
Documents are converted to numerical vectors for semantic similarity search.

### Chunking Strategy
- **Chunk Size**: 400 tokens - optimal balance between context and precision
- **Overlap**: 40 tokens - ensures continuity across chunks
- **Metadata**: Filename, chunk index, document type

### Semantic Search
Uses cosine similarity to find most relevant chunks based on meaning, not keywords.

### Knowledge Grounding
LLM answers are strictly based on retrieved context, preventing hallucinations.

### Event-Driven AI
n8n webhook enables automated re-ingestion when documents are updated.

## 🛠️ Tech Stack Details

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Backend Framework** | FastAPI | High-performance async API |
| **LLM** | Groq (LLaMA 3.3 70B) | Answer generation |
| **Vector Database** | ChromaDB | Embedding storage & search |
| **Embeddings** | HuggingFace all-MiniLM-L6-v2 | Text to vector conversion |
| **PDF Parser** | pdfplumber | Extract text from PDFs |
| **Frontend** | React 18 | UI framework |
| **Styling** | Tailwind CSS | Utility-first CSS |
| **Build Tool** | Vite | Fast dev server & bundler |
| **Automation** | n8n | Workflow automation |

## 📊 Performance Characteristics

- **Embedding Speed**: ~100 chunks/second (local)
- **Query Latency**: ~2-3 seconds (including LLM)
- **Storage**: ~1KB per chunk (text + metadata)
- **Scalability**: Handles 1000+ documents easily
- **Cost**: $0 (all free tier services)

## 🔐 Environment Variables

Create a `.env` file in the `backend/` directory:

```env
GROQ_API_KEY=your_groq_api_key_here
```

Get your free Groq API key:
1. Visit [console.groq.com](https://console.groq.com)
2. Sign up for free account
3. Generate API key
4. Copy to `.env` file

## 🚨 Troubleshooting

### Backend Issues

**Error: "Please set GROQ_API_KEY in .env file"**
- Make sure `.env` file exists in `backend/` folder
- Verify API key is correct and not placeholder text

**Error: "Module not found"**
- Run `pip install -r requirements.txt`
- Ensure you're in the `backend/` directory

**ChromaDB errors**
- Delete `chroma_db/` folder and restart
- Database will be recreated automatically

### Frontend Issues

**Port 3000 already in use**
- Change port in `vite.config.js`
- Or kill existing process on port 3000

**CORS errors**
- Ensure backend is running on port 8000
- Check proxy configuration in `vite.config.js`

### n8n Issues

**Webhook not responding**
- Ensure n8n workflow is activated (toggle ON)
- Check webhook URL matches in workflow
- Verify backend is running

## 📈 Future Enhancements

- [ ] Multi-language support
- [ ] Advanced filtering by doc_type
- [ ] User authentication
- [ ] Analytics dashboard
- [ ] Conversation history
- [ ] Export answers to PDF
- [ ] Slack/Discord integration
- [ ] Custom embedding models
- [ ] Hybrid search (keyword + semantic)

## 📝 License

MIT License - feel free to use for commercial projects!

## 🤝 Contributing

Contributions welcome! Please open an issue or PR.

## 🙏 Acknowledgments

- **Groq** for blazing-fast LLM inference
- **ChromaDB** for simple vector database
- **HuggingFace** for open-source embeddings
- **n8n** for workflow automation
- **FastAPI** for excellent Python framework

---

**Built with ❤️ for the SaaS community**

Need help? Open an issue or reach out!
