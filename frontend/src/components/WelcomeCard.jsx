const WelcomeCard = ({ onDismiss, documentsCount }) => {
  if (documentsCount > 0) return null

  return (
    <div className="mb-6 bg-gradient-to-br from-primary-50 to-indigo-50 rounded-xl border border-primary-100 p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m4.5 0a12.05 12.05 0 003.478-.397m-7.478 0a12.05 12.05 0 01-3.478-.397m0 0a12.06 12.06 0 000 7.478m3.478-7.478a12.05 12.05 0 013.478-.397m-7.478 0a12.05 12.05 0 000 7.478m7.478-7.478a12.05 12.05 0 013.478-.397m-3.478 0a12.06 12.06 0 014.5 0" />
            </svg>
            <h3 className="text-base font-semibold text-gray-900">Welcome to NeuralBase!</h3>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            NeuralBase ek AI-powered knowledge base hai jo aapke documents se intelligent answers deta hai.
          </p>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <span className="text-primary-600 font-semibold mt-0.5">1.</span>
              <span><strong className="text-gray-800">Upload documents:</strong> Left sidebar se PDF ya TXT files upload karein (Documentation, Changelog, ya FAQ)</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary-600 font-semibold mt-0.5">2.</span>
              <span><strong className="text-gray-800">Ask questions:</strong> Upload ke baad, documents ke baare mein koi bhi question puchhein</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary-600 font-semibold mt-0.5">3.</span>
              <span><strong className="text-gray-800">Get answers:</strong> AI aapke documents se relevant answers dega with sources</span>
            </div>
          </div>
        </div>
        <button
          onClick={onDismiss}
          className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default WelcomeCard
