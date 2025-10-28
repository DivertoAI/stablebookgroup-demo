'use client';

import ChatWidget from '@/components/ChatWidget';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Header Section */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white text-2xl font-bold">SBG</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary">Stable Book Group</h1>
                <p className="text-sm text-gray-600">Publishing Services</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-700">Available 24/7</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            AI Publishing Assistant Demo
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Handles distribution, rights, and production inquiries 24/7
          </p>
        </div>

        {/* Demo Section */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Instructions */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Try the AI Assistant
            </h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-primary mb-3">
                  Ask questions like:
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-gray-700">"I'm a publisher looking for distribution services"</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-gray-700">"Do you handle foreign rights?"</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-gray-700">"How does fulfillment work?"</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-gray-700">"What production services do you offer?"</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <p className="text-gray-600 leading-relaxed">
                  This demo shows how we handle inquiries, qualify leads, and book meetings 
                  automatically—saving 15-20 hours per week on repetitive questions.
                </p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-semibold text-primary mb-2">Key Features:</h5>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>✓ Answers common service questions</li>
                  <li>✓ Qualifies leads automatically</li>
                  <li>✓ Books consultation meetings</li>
                  <li>✓ Available 24/7 for global clients</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Chat Widget */}
          <div className="flex justify-center">
            <ChatWidget />
          </div>
        </div>

        {/* Info Cards */}
        <div className="mt-16 grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
            <div className="text-3xl mb-2">📚</div>
            <h4 className="font-semibold text-gray-900 mb-1">Distribution</h4>
            <p className="text-sm text-gray-600">US & International</p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
            <div className="text-3xl mb-2">🌍</div>
            <h4 className="font-semibold text-gray-900 mb-1">Foreign Rights</h4>
            <p className="text-sm text-gray-600">20+ Languages</p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
            <div className="text-3xl mb-2">🎨</div>
            <h4 className="font-semibold text-gray-900 mb-1">Production</h4>
            <p className="text-sm text-gray-600">Design & Printing</p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
            <div className="text-3xl mb-2">📦</div>
            <h4 className="font-semibold text-gray-900 mb-1">Fulfillment</h4>
            <p className="text-sm text-gray-600">Warehouse & Logistics</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="text-sm">
              Demo built by <span className="font-semibold">Omega App Builder</span>
            </p>
            <p className="text-sm mt-1">
              Contact: <a href="mailto:hello@omegaappbuilder.com" className="text-primary hover:text-primary-dark">
                hello@omegaappbuilder.com
              </a>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
