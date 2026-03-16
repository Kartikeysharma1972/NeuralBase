import { useState } from 'react'

const SearchBar = ({ onSearch, loading }) => {
  const [question, setQuestion] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (question.trim()) {
      onSearch(question)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
        <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </div>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question about your documents…"
          className="w-full pl-12 pr-24 py-3.5 text-[15px] bg-white border border-gray-200 rounded-xl 
                     shadow-soft transition-all duration-150
                     placeholder:text-gray-400
                     focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 focus:shadow-elevated focus:outline-none"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 text-sm font-medium text-white 
                     bg-primary-600 rounded-lg hover:bg-primary-700 
                     disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed 
                     transition-colors duration-150"
          >
          Search
          </button>
        </div>
      </form>
  )
}

export default SearchBar
