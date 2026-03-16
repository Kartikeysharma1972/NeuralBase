# 🚀 Quick Setup Guide

## Step-by-Step Installation

### 1. Get Groq API Key (Free)

1. Visit [console.groq.com](https://console.groq.com)
2. Sign up for a free account
3. Click "Create API Key"
4. Copy your API key

### 2. Configure Backend

```bash
cd backend
```

Edit the `.env` file and replace the placeholder:
```env
GROQ_API_KEY=gsk_your_actual_api_key_here
```

### 3. Install Backend Dependencies

```bash
pip install -r requirements.txt
```

This will install:
- FastAPI (web framework)
- Groq (LLM API)
- ChromaDB (vector database)
- sentence-transformers (embeddings)
- pdfplumber (PDF parsing)
- Other utilities

**Note**: First run will download the HuggingFace embedding model (~80MB). This is automatic and only happens once.

### 4. Start Backend Server

```bash
uvicorn main:app --reload
```

You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete.
```

Keep this terminal open!

### 5. Install Frontend Dependencies

Open a **new terminal** and run:

```bash
cd frontend
npm install
```

This will install:
- React
- Vite
- Tailwind CSS
- Axios
- Other dependencies

### 6. Start Frontend

```bash
npm run dev
```

You should see:
```
  VITE v5.0.0  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### 7. Open in Browser

Navigate to: **http://localhost:3000**

### 8. Upload Sample Documents

1. Click "Upload Document" in the sidebar
2. Select document type (docs/changelog/faq)
3. Choose a file from `sample_docs/` folder
4. Click "Upload & Ingest"
5. Wait for processing (first upload takes longer due to model loading)

### 9. Test Queries

Try these sample questions:
- "How do I reset my password?"
- "What's new in version 3.2.0?"
- "What file formats are supported?"

## Optional: n8n Setup

### Install n8n

```bash
npx n8n
```

n8n will start on **http://localhost:5678**

### Create Workflow

1. Open http://localhost:5678
2. Click "New Workflow"
3. Add **Webhook** node:
   - HTTP Method: POST
   - Path: `reingest`
4. Add **HTTP Request** node:
   - Method: POST
   - URL: `http://localhost:8000/webhook/reingest`
   - Body: JSON
   ```json
   {
     "filename": "{{ $json.body.filename }}",
     "doc_type": "{{ $json.body.doc_type }}"
   }
   ```
5. Add **Respond to Webhook** node
6. Save and Activate workflow

### Test n8n Integration

Click "Trigger Re-ingestion" button in the frontend sidebar!

## Verification Checklist

- [ ] Backend running on port 8000
- [ ] Frontend running on port 3000
- [ ] Sample documents uploaded
- [ ] Queries returning answers with citations
- [ ] n8n workflow activated (optional)

## Common Issues

### "GROQ_API_KEY not set"
- Check `.env` file exists in `backend/` folder
- Verify API key is correct (starts with `gsk_`)

### "Port already in use"
- Backend: Change port with `uvicorn main:app --port 8001`
- Frontend: Edit `vite.config.js` to change port

### "Module not found"
- Backend: Run `pip install -r requirements.txt`
- Frontend: Run `npm install`

### Slow first query
- First query loads the embedding model (~5-10 seconds)
- Subsequent queries are much faster (~2-3 seconds)

## System Requirements

- **Python**: 3.8 or higher
- **Node.js**: 16 or higher
- **RAM**: 4GB minimum (8GB recommended)
- **Disk**: 500MB for models and dependencies
- **Internet**: Required for Groq API calls

## Next Steps

1. Upload your own documentation
2. Customize the UI colors in `tailwind.config.js`
3. Add more document types in the backend
4. Set up n8n for automated updates
5. Deploy to production (see deployment guide)

---

**Need help?** Check the main README.md or open an issue!
