export default function TypingIndicator() {
  return (
    <div className="flex items-center space-x-2 p-4 bg-white border border-gray-200 rounded-2xl rounded-tl-none w-fit">
      <div className="flex space-x-1">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse-dot" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse-dot" style={{ animationDelay: '200ms' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse-dot" style={{ animationDelay: '400ms' }}></div>
      </div>
      <span className="text-xs text-gray-500">AI Assistant is typing...</span>
    </div>
  );
}
