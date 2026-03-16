const EmptyState = ({ onSampleQuestion }) => {
  const sampleQuestions = [
    'How do I reset my password?',
    'What file formats does NeuralBase support?',
    "What's new in version 3.2.0?",
  ]

  return (
    <div className="mt-14 text-center">
      <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-50 rounded-2xl mb-5">
        <svg className="w-7 h-7 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
        </svg>
      </div>
      
      <h2 className="text-xl font-semibold text-gray-900 mb-1.5">
        Ask anything about your documents
      </h2>
      <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto leading-relaxed">
        Get instant, accurate answers from your uploaded documentation, changelogs, and FAQs.
      </p>
      
      <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg max-w-md mx-auto">
        <p className="text-xs text-blue-800 text-center">
          <strong>Tip:</strong> Pehle left sidebar se documents upload karein (PDF ya TXT files), phir questions puchhein!
        </p>
      </div>

      <div className="max-w-lg mx-auto">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
          Try a sample question
        </p>
        <div className="space-y-2">
          {sampleQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => onSampleQuestion(question)}
              className="w-full p-3.5 bg-white border border-gray-200 rounded-xl 
                         hover:border-primary-300 hover:shadow-soft
                         transition-all duration-150 text-left group"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                  {question}
                </span>
                <svg className="w-4 h-4 text-gray-300 group-hover:text-primary-500 flex-shrink-0 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default EmptyState
