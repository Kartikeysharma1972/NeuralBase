from sentence_transformers import SentenceTransformer
import chromadb
from chromadb.config import Settings
from groq import Groq
import os
from typing import Dict, List
from dotenv import load_dotenv

load_dotenv()

class QueryEngine:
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
        
        api_key = os.getenv("GROQ_API_KEY")
        if not api_key or api_key == "your_groq_api_key_here":
            raise ValueError("Please set GROQ_API_KEY in .env file")
        
        self.groq_client = Groq(api_key=api_key)
    
    def retrieve_relevant_chunks(self, question: str, top_k: int = 5) -> List[Dict]:
        question_embedding = self.embedding_model.encode([question]).tolist()
        
        results = self.collection.query(
            query_embeddings=question_embedding,
            n_results=top_k
        )
        
        chunks = []
        if results['documents'] and results['documents'][0]:
            for i in range(len(results['documents'][0])):
                chunks.append({
                    "text": results['documents'][0][i],
                    "filename": results['metadatas'][0][i]['filename'],
                    "doc_type": results['metadatas'][0][i]['doc_type'],
                    "chunk_index": results['metadatas'][0][i]['chunk_index']
                })
        
        return chunks
    
    def generate_answer(self, question: str, chunks: List[Dict]) -> Dict:
        if not chunks:
            return {
                "answer": "I couldn't find any relevant information in the knowledge base to answer your question. Please try rephrasing or ensure the relevant documentation has been uploaded.",
                "sources": []
            }
        
        context = "\n\n".join([
            f"[Source: {chunk['filename']} - {chunk['doc_type']}]\n{chunk['text']}"
            for chunk in chunks
        ])
        
        system_prompt = """You are a helpful AI assistant for a SaaS product knowledge base. 
Your job is to answer user questions based STRICTLY on the provided documentation context.

Rules:
1. Only use information from the provided context
2. If the context doesn't contain the answer, say so clearly
3. Be concise and accurate
4. Cite which source document your answer comes from
5. Do not make up information or use external knowledge"""

        user_prompt = f"""Context from documentation:
{context}

User Question: {question}

Please provide a clear, accurate answer based only on the context above."""

        try:
            chat_completion = self.groq_client.chat.completions.create(
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                model="llama-3.3-70b-versatile",
                temperature=0.3,
                max_tokens=1024
            )
            
            answer = chat_completion.choices[0].message.content
            
            sources = []
            seen_sources = set()
            for chunk in chunks:
                source_key = f"{chunk['filename']}_{chunk['doc_type']}"
                if source_key not in seen_sources:
                    sources.append({
                        "filename": chunk['filename'],
                        "doc_type": chunk['doc_type'],
                        "excerpt": chunk['text'][:200] + "..." if len(chunk['text']) > 200 else chunk['text']
                    })
                    seen_sources.add(source_key)
            
            return {
                "answer": answer,
                "sources": sources
            }
        
        except Exception as e:
            return {
                "answer": f"Error generating answer: {str(e)}",
                "sources": []
            }
    
    def query(self, question: str) -> Dict:
        chunks = self.retrieve_relevant_chunks(question)
        result = self.generate_answer(question, chunks)
        return result
