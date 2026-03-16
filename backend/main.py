from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
import os
import csv
import hashlib
import uuid
import shutil
from datetime import datetime
from ingest import DocumentIngestion
from query import QueryEngine

app = FastAPI(title="AI Knowledge Base API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ingestion_engine = DocumentIngestion()
query_engine = QueryEngine()

UPLOAD_DIR = "./uploads"
USERS_CSV = "./users.csv"
PASSWORD_SALT = "neuralbase_secure_salt_v1"

os.makedirs(UPLOAD_DIR, exist_ok=True)


# ─── Helpers ──────────────────────────────────────────────────

def _hash_password(password: str) -> str:
    return hashlib.sha256(f"{password}{PASSWORD_SALT}".encode()).hexdigest()


def _init_users_csv():
    if not os.path.exists(USERS_CSV):
        with open(USERS_CSV, "w", newline="", encoding="utf-8") as f:
            writer = csv.writer(f)
            writer.writerow(["id", "name", "email", "password_hash", "created_at"])


# ─── Request Models ──────────────────────────────────────────

class QueryRequest(BaseModel):
    question: str

class ReingestRequest(BaseModel):
    filename: str
    doc_type: str = "docs"

class SignupRequest(BaseModel):
    name: str
    email: str
    password: str

class LoginRequest(BaseModel):
    email: str
    password: str


# ─── Auth Endpoints ──────────────────────────────────────────

@app.post("/auth/signup")
async def signup(request: SignupRequest):
    _init_users_csv()

    name = request.name.strip()
    email = request.email.strip().lower()
    password = request.password

    if not name:
        raise HTTPException(status_code=400, detail="Name is required")
    if not email:
        raise HTTPException(status_code=400, detail="Email is required")
    if len(password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters")

    # Check if email already exists
    with open(USERS_CSV, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            if row["email"] == email:
                raise HTTPException(status_code=400, detail="An account with this email already exists")

    user_id = str(uuid.uuid4())[:8]
    password_hash = _hash_password(password)

    with open(USERS_CSV, "a", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow([user_id, name, email, password_hash, datetime.now().isoformat()])

    return {
        "status": "success",
        "message": "Account created successfully",
        "user": {"id": user_id, "name": name, "email": email},
    }


@app.post("/auth/login")
async def login(request: LoginRequest):
    _init_users_csv()

    email = request.email.strip().lower()
    password_hash = _hash_password(request.password)

    with open(USERS_CSV, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            if row["email"] == email and row["password_hash"] == password_hash:
                return {
                    "status": "success",
                    "user": {
                        "id": row["id"],
                        "name": row["name"],
                        "email": row["email"],
                    },
                }

    raise HTTPException(status_code=401, detail="Invalid email or password")


# ─── Core Endpoints ─────────────────────────────────────────

@app.get("/")
async def root():
    return {
        "message": "AI Knowledge Base API",
        "version": "1.0.0",
        "endpoints": {
            "POST /ingest": "Upload and ingest a document",
            "POST /query": "Query the knowledge base",
            "GET /documents": "List all ingested documents",
            "DELETE /document/{filename}": "Delete a document",
            "POST /webhook/reingest": "Trigger re-ingestion (n8n webhook)",
            "POST /auth/signup": "Create a new account",
            "POST /auth/login": "Sign in to an existing account",
        },
    }


@app.post("/ingest")
async def ingest_document(
    file: UploadFile = File(...),
    doc_type: str = "docs",
):
    try:
        if not file.filename.lower().endswith((".pdf", ".txt")):
            raise HTTPException(
                status_code=400,
                detail="Only PDF and TXT files are supported",
            )
        
        file_path = os.path.join(UPLOAD_DIR, file.filename)
        
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        result = ingestion_engine.ingest_document(file_path, doc_type)
        return result
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/query")
async def query_knowledge_base(request: QueryRequest):
    try:
        if not request.question.strip():
            raise HTTPException(status_code=400, detail="Question cannot be empty")
        
        result = query_engine.query(request.question)
        return result
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/documents")
async def list_documents():
    try:
        documents = ingestion_engine.list_documents()
        return {"documents": documents}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.delete("/document/{filename}")
async def delete_document(filename: str):
    try:
        result = ingestion_engine.delete_document(filename)
        
        if result["status"] == "not_found":
            raise HTTPException(
                status_code=404, detail=f"Document '{filename}' not found"
            )
        
        file_path = os.path.join(UPLOAD_DIR, filename)
        if os.path.exists(file_path):
            os.remove(file_path)
        
        return result
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/webhook/reingest")
async def webhook_reingest(request: ReingestRequest):
    try:
        file_path = os.path.join(UPLOAD_DIR, request.filename)
        
        if not os.path.exists(file_path):
            raise HTTPException(
                status_code=404,
                detail=f"File '{request.filename}' not found in uploads directory",
            )
        
        ingestion_engine.delete_document(request.filename)
        result = ingestion_engine.ingest_document(file_path, request.doc_type)
        
        return {
            "status": "success",
            "message": f"Document '{request.filename}' re-ingested successfully",
            "details": result,
        }
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
