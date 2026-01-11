import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

const ErrorMessage = ({ error, onRetry, className = "" }) => {
  return (
    <div className={`flex flex-col items-center justify-center py-12 ${className}`}>
      <div className="flex items-center gap-3 text-red-500 mb-4">
        <AlertCircle size={24} />
        <span className="text-xl font-medium">Something went wrong</span>
      </div>
      
      <p className="text-gray-400 text-center mb-6 max-w-md">
        {error?.message || "An unexpected error occurred. Please try again."}
      </p>
      
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-all hover:scale-105 active:scale-95"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      )}
      
      {/* Show error details in development */}
      {process.env.NODE_ENV === "development" && error && (
        <details className="mt-4 text-left">
          <summary className="text-gray-500 text-sm cursor-pointer">
            Error Details
          </summary>
          <pre className="mt-2 text-xs text-gray-600 bg-gray-100 p-2 rounded overflow-auto">
            {JSON.stringify(error, null, 2)}
          </pre>
        </details>
      )}
    </div>
  );
};

export default ErrorMessage;