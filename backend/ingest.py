import pdfplumber
from sentence_transformers import SentenceTransformer
import chromadb
from chromadb.config import Settings
import os
from typing import List, Dict
import hashlib

class DocumentIngestion:
    def __init__(self):
        self.embedding_model = SentenceTransformer('all-MiniLM-L6-v2')
        self.chroma_client = chromadb.PersistentClient(
            path="./chroma_db",
            settings=Settings(anonymized_telemetry=False)
        )
        try:
            self.collection = self.chroma_client.get_collection("knowledge_base")
        except:
            self.collection = self.chroma_client.create_collection(
                name="knowledge_base",
                metadata={"hnsw:space": "cosine"}
            )
    
    def extract_text_from_pdf(self, pdf_path: str) -> str:
        text = ""
        with pdfplumber.open(pdf_path) as pdf:
            for page in pdf.pages:
                text += page.extract_text() + "\n"
        return text
    
    def extract_text_from_txt(self, txt_path: str) -> str:
        with open(txt_path, 'r', encoding='utf-8') as f:
            return f.read()
    
    def chunk_text(self, text: str, chunk_size: int = 400, overlap: int = 40) -> List[str]:
        words = text.split()
        chunks = []
        
        for i in range(0, len(words), chunk_size - overlap):
            chunk = ' '.join(words[i:i + chunk_size])
            if chunk.strip():
                chunks.append(chunk)
        
        return chunks
    
    def ingest_document(self, file_path: str, doc_type: str = "docs") -> Dict:
        filename = os.path.basename(file_path)
        
        if file_path.lower().endswith('.pdf'):
            text = self.extract_text_from_pdf(file_path)
        elif file_path.lower().endswith('.txt'):
            text = self.extract_text_from_txt(file_path)
        else:
            raise ValueError("Unsupported file format. Only PDF and TXT files are supported.")
        
        chunks = self.chunk_text(text)
        
        embeddings = self.embedding_model.encode(chunks).tolist()
        
        ids = []
        metadatas = []
        for idx, chunk in enumerate(chunks):
            chunk_id = hashlib.md5(f"{filename}_{idx}".encode()).hexdigest()
            ids.append(chunk_id)
            metadatas.append({
                "filename": filename,
                "chunk_index": idx,
                "doc_type": doc_type,
                "text": chunk
            })
        
        self.collection.add(
            ids=ids,
            embeddings=embeddings,
            documents=chunks,
            metadatas=metadatas
        )
        
        return {
            "filename": filename,
            "chunks_created": len(chunks),
            "doc_type": doc_type,
            "status": "success"
        }
    
    def delete_document(self, filename: str) -> Dict:
        results = self.collection.get(
            where={"filename": filename}
        )
        
        if results['ids']:
            self.collection.delete(ids=results['ids'])
            return {
                "filename": filename,
                "chunks_deleted": len(results['ids']),
                "status": "success"
            }
        else:
            return {
                "filename": filename,
                "chunks_deleted": 0,
                "status": "not_found"
            }
    
    def list_documents(self) -> List[Dict]:
        all_data = self.collection.get()
        
        documents = {}
        for metadata in all_data['metadatas']:
            filename = metadata['filename']
            if filename not in documents:
                documents[filename] = {
                    "filename": filename,
                    "doc_type": metadata['doc_type'],
                    "chunk_count": 0
                }
            documents[filename]['chunk_count'] += 1
        
        return list(documents.values())
