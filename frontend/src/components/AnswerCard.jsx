import { useState } from 'react'

const AnswerCard = ({ answer, query }) => {
  const [feedback, setFeedback] = useState(null)
  const [copied, setCopied] = useState(false)

  const handleFeedback = (isHelpful) => {
    setFeedback(isHelpful)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(answer.answer)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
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
    <div className="mt-6 space-y-4">
      {/* Answer Card */}
      <div className="bg-white rounded-xl shadow-card border border-gray-200/80">
        {/* Question */}
        <div className="px-6 py-4 border-b border-gray-100">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-gray-100 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
            </svg>
          </div>
            <p className="text-sm text-gray-700 leading-relaxed pt-0.5">{query}</p>
          </div>
        </div>

        {/* Answer */}
        <div className="px-6 py-5">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-primary-100 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-3.5 h-3.5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">{answer.answer}</p>
            </div>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="px-6 py-3 bg-gray-50/50 border-t border-gray-100 rounded-b-xl flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button
              onClick={handleCopy}
              className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              title="Copy answer"
            >
              {copied ? (
                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                </svg>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 mr-1">Helpful?</span>
              <button
                onClick={() => handleFeedback(true)}
              className={`p-1.5 rounded-md transition-colors ${
                  feedback === true
                  ? 'bg-emerald-100 text-emerald-600'
                  : 'text-gray-400 hover:text-emerald-600 hover:bg-emerald-50'
                }`}
              >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                </svg>
              </button>
              <button
                onClick={() => handleFeedback(false)}
              className={`p-1.5 rounded-md transition-colors ${
                  feedback === false
                    ? 'bg-red-100 text-red-600'
                  : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                }`}
              >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.43a2 2 0 00-1.105-1.79l-.05-.025A4 4 0 0011.055 2H5.64a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l1.4-1.866a4 4 0 00.8-2.4z" />
                </svg>
              </button>
          </div>
        </div>
      </div>

      {/* Sources */}
      {answer.sources && answer.sources.length > 0 && (
        <div className="bg-white rounded-xl shadow-card border border-gray-200/80 p-5">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Sources
          </h3>
          <div className="space-y-2">
            {answer.sources.map((source, index) => (
              <div
                key={index}
                className="p-3 bg-gray-50 rounded-lg border border-gray-100"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-gray-800">{source.filename}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[11px] font-medium ${getDocTypeBadge(source.doc_type)}`}>
                    {source.doc_type}
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                  {source.excerpt}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AnswerCard
