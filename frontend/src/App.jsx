import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import LoginPage from './components/LoginPage'
import SignupPage from './components/SignupPage'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import SearchBar from './components/SearchBar'
import AnswerCard from './components/AnswerCard'
import EmptyState from './components/EmptyState'
import WelcomeCard from './components/WelcomeCard'
import FloatingUploadButton from './components/FloatingUploadButton'

const API_BASE_URL = '/api'

function Dashboard({ user, onLogout }) {
  const [documents, setDocuments] = useState([])
  const [query, setQuery] = useState('')
  const [answer, setAnswer] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [welcomeDismissed, setWelcomeDismissed] = useState(false)

  useEffect(() => {
    fetchDocuments()
  }, [])

  const fetchDocuments = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/documents`)
      setDocuments(response.data.documents)
    } catch (err) {
      console.error('Error fetching documents:', err)
    }
  }

  const handleUpload = async (file, docType) => {
    setUploading(true)
    setError(null)
    
    const formData = new FormData()
    formData.append('file', file)
    formData.append('doc_type', docType)

    try {
      await axios.post(`${API_BASE_URL}/ingest?doc_type=${docType}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      await fetchDocuments()
      toast.success('Document uploaded and ingested successfully')
    } catch (err) {
      const msg = err.response?.data?.detail || 'Error uploading document'
      toast.error(msg)
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (filename) => {
    if (!confirm(`Delete "${filename}"? This action cannot be undone.`)) return

    try {
      await axios.delete(`${API_BASE_URL}/document/${filename}`)
      await fetchDocuments()
      if (answer) setAnswer(null)
      toast.success('Document deleted')
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Error deleting document')
    }
  }

  const handleQuery = async (question) => {
    if (!question.trim()) return

    setLoading(true)
    setError(null)
    setQuery(question)

    try {
      const response = await axios.post(`${API_BASE_URL}/query`, {
        question: question,
      })
      setAnswer(response.data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Error processing query')
      setAnswer(null)
    } finally {
      setLoading(false)
    }
  }

  const handleReingest = async () => {
    if (documents.length === 0) {
      toast.error('No documents to re-ingest')
      return
    }

    if (!confirm('This will trigger re-ingestion via n8n webhook. Continue?')) return

    try {
      const filename = documents[0].filename
      const docType = documents[0].doc_type
      
      const response = await axios.post(`${API_BASE_URL}/webhook/reingest`, {
        filename,
        doc_type: docType,
      })
      toast.success(response.data.message)
      await fetchDocuments()
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Error triggering re-ingestion')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar user={user} onLogout={onLogout} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex relative">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div 
            className="lg:hidden fixed inset-0 bg-black/50 z-30"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:sticky top-14 left-0 z-40 transition-transform duration-300`}>
          <Sidebar
            documents={documents}
            onUpload={handleUpload}
            onDelete={handleDelete}
            onReingest={handleReingest}
            uploading={uploading}
            sidebarOpen={sidebarOpen}
          />
        </div>
        
        <main className={`flex-1 transition-all duration-200 w-full ${sidebarOpen ? 'lg:ml-72' : ''}`}>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {!welcomeDismissed && (
              <WelcomeCard 
                onDismiss={() => setWelcomeDismissed(true)} 
                documentsCount={documents.length}
              />
            )}
            <SearchBar onSearch={handleQuery} loading={loading} />
            
            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}
            
            {!answer && !loading && !error && (
              <EmptyState onSampleQuestion={handleQuery} />
            )}
            
            {loading && (
              <div className="mt-16 flex flex-col items-center justify-center">
                <div className="relative">
                  <div className="w-10 h-10 border-[3px] border-gray-200 rounded-full" />
                  <div className="absolute top-0 left-0 w-10 h-10 border-[3px] border-primary-600 rounded-full animate-spin border-t-transparent" />
                </div>
                <p className="mt-4 text-sm text-gray-500">Searching knowledge base…</p>
              </div>
            )}
            
            {answer && !loading && (
              <AnswerCard answer={answer} query={query} />
            )}
          </div>
        </main>
        
        {/* Floating Upload Button for Mobile */}
        {!sidebarOpen && (
          <FloatingUploadButton 
            onClick={() => setSidebarOpen(true)} 
            documentsCount={documents.length}
          />
        )}
      </div>
    </div>
  )
}

function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('neuralbase_user')
    if (saved) {
      try {
        setUser(JSON.parse(saved))
      } catch {
        localStorage.removeItem('neuralbase_user')
      }
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('neuralbase_user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('neuralbase_user')
    toast.success('Signed out successfully')
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/" replace /> : <LoginPage onLogin={handleLogin} />}
      />
      <Route
        path="/signup"
        element={user ? <Navigate to="/" replace /> : <SignupPage onLogin={handleLogin} />}
      />
      <Route
        path="/"
        element={
          user ? (
            <Dashboard user={user} onLogout={handleLogout} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  )
}

export default App
