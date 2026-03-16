import { useState } from 'react'

const Sidebar = ({ documents, onUpload, onDelete, onReingest, uploading, sidebarOpen = true }) => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [docType, setDocType] = useState('docs')
  const [dragOver, setDragOver] = useState(false)

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0])
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file && (file.name.endsWith('.pdf') || file.name.endsWith('.txt'))) {
      setSelectedFile(file)
    }
  }

  const handleUploadClick = () => {
    if (selectedFile) {
      onUpload(selectedFile, docType)
      setSelectedFile(null)
      const input = document.getElementById('file-input')
      if (input) input.value = ''
    }
  }

  const getDocTypeBadge = (type) => {
    const styles = {
      docs: 'bg-blue-50 text-blue-700',
      changelog: 'bg-emerald-50 text-emerald-700',
      faq: 'bg-violet-50 text-violet-700',
    }
    return styles[type] || 'bg-gray-100 text-gray-600'
  }

  return (
    <aside className={`w-72 bg-white border-r border-gray-200/80 h-[calc(100vh-3.5rem)] sticky top-14 overflow-y-auto ${sidebarOpen ? 'block' : 'hidden'} lg:block z-40`}>
      <div className="p-5">
        {/* Upload Section */}
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Upload Document
          </h2>
          
          <div className="space-y-3">
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
              className="input-field text-sm"
              >
                <option value="docs">Documentation</option>
                <option value="changelog">Changelog</option>
                <option value="faq">FAQ</option>
              </select>

            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={`relative border-2 border-dashed rounded-lg p-4 text-center transition-colors cursor-pointer
                ${dragOver
                  ? 'border-primary-400 bg-primary-50/50'
                  : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'
                }`}
              onClick={() => document.getElementById('file-input')?.click()}
            >
              <input
                id="file-input"
                type="file"
                accept=".pdf,.txt"
                onChange={handleFileChange}
                className="hidden"
              />
              <svg className="mx-auto h-7 w-7 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
              </svg>
              {selectedFile ? (
                <p className="mt-1.5 text-xs font-medium text-primary-700 truncate">{selectedFile.name}</p>
              ) : (
                <>
                  <p className="mt-1.5 text-xs text-gray-500">
                    <span className="font-medium text-primary-600">Click to browse</span> or drag & drop
                  </p>
                  <p className="mt-0.5 text-[11px] text-gray-400">PDF or TXT files</p>
                </>
              )}
            </div>
            
            <button
              onClick={handleUploadClick}
              disabled={!selectedFile || uploading}
              className="btn-primary w-full text-sm"
            >
              {uploading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Uploading…
                </span>
              ) : (
                'Upload & Ingest'
              )}
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 mb-5" />

        {/* Documents List */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Documents
            </h2>
            <span className="text-xs font-medium text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
              {documents.length}
            </span>
          </div>
          
          {documents.length === 0 ? (
            <div className="text-center py-6">
              <svg className="mx-auto h-8 w-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
              <p className="mt-2 text-xs text-gray-400">No documents yet</p>
              <p className="text-[11px] text-gray-400">Upload one above to get started</p>
            </div>
          ) : (
            <div className="space-y-1.5">
              {documents.map((doc) => (
                <div
                  key={doc.filename}
                  className="group p-2.5 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate leading-tight">
                        {doc.filename}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className={`px-1.5 py-0.5 rounded text-[11px] font-medium ${getDocTypeBadge(doc.doc_type)}`}>
                          {doc.doc_type}
                        </span>
                        <span className="text-[11px] text-gray-400">
                          {doc.chunk_count} chunks
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => onDelete(doc.filename)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 rounded transition-all"
                      title="Delete"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Re-ingest */}
        <div className="border-t border-gray-100 pt-5 mt-5">
          <button
            onClick={onReingest}
            disabled={documents.length === 0}
            className="btn-secondary w-full text-sm gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
              </svg>
            Re-ingest Documents
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
