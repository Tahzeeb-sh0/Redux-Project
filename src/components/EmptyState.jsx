import React from "react";
import { Search, Image, Video, FileImage } from "lucide-react";

const EmptyState = ({ 
  title = "No results found", 
  description, 
  activeTab,
  className = "" 
}) => {
  const getIcon = () => {
    switch (activeTab) {
      case "Images":
        return <Image size={48} className="text-gray-400" />;
      case "Videos":
        return <Video size={48} className="text-gray-400" />;
      case "GIFs":
        return <FileImage size={48} className="text-gray-400" />;
      default:
        return <Search size={48} className="text-gray-400" />;
    }
  };

  const getDefaultDescription = () => {
    switch (activeTab) {
      case "Images":
        return "Try different keywords or browse popular images";
      case "Videos":
        return "Try different keywords or browse trending videos";
      case "GIFs":
        return "Try different keywords or explore popular GIFs";
      default:
        return "Enter a search term to find amazing content";
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center py-12 ${className}`}>
      <div className="mb-4">
        {getIcon()}
      </div>
      
      <h3 className="text-xl font-medium text-gray-300 mb-2">
        {title}
      </h3>
      
      <p className="text-gray-500 text-center max-w-md">
        {description || getDefaultDescription()}
      </p>
    </div>
  );
};

export default EmptyState;