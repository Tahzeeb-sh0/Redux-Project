import React from "react";

const LoadingSpinner = ({ size = "medium", className = "" }) => {
  const sizeClasses = {
    small: "w-6 h-6",
    medium: "w-10 h-10",
    large: "w-16 h-16",
  };

  const borderClasses = {
    small: "border-2",
    medium: "border-3",
    large: "border-4",
  };

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <div
        className={`
          animate-spin rounded-full border-t-2 border-b-2 border-rose-500
          ${sizeClasses[size]} ${borderClasses[size]}
        `}
      ></div>
    </div>
  );
};

export default LoadingSpinner;