import React, { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import { 
  Download, 
  Share2, 
  Bookmark, 
  BookmarkCheck,
  Heart,
  MoreVertical,
  ExternalLink,
  Copy,
  Facebook,
  Twitter,
  
  Mail,
  Play
} from "lucide-react";

const ResultCard = ({ item }) => {
  const { activeTab } = useSelector((store) => store.search);
  
  // State for overlay interactions
  const [isSaved, setIsSaved] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Ref for video element
  const videoRef = useRef(null);
  
  // Close share menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showShareMenu && !event.target.closest('.share-menu')) {
        setShowShareMenu(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showShareMenu]);

  // Handle save/favorite
  const handleSave = (e) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
    // Here you would typically save to backend or localStorage
    console.log("Saved item:", item.id);
  };

  // Handle like
  const handleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    console.log("Liked item:", item.id);
  };

  // Handle download
  const handleDownload = async (e) => {
    e.stopPropagation();
    try {
      // Create a temporary link element
      const link = document.createElement('a');
      link.href = item.image || item.gif || item.video;
      link.download = `${item.alt || 'media'}_${item.id}.${getFileExtension()}`;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      console.log("Downloaded item:", item.id);
    } catch (error) {
      console.error("Download failed:", error);
      // Fallback for mobile devices
      window.open(item.image || item.gif || item.video, '_blank');
    }
  };

  // Get file extension based on active tab
  const getFileExtension = () => {
    switch (activeTab) {
      case 'Images':
        return 'jpg';
      case 'Videos':
        return 'mp4';
      case 'GIFs':
        return 'gif';
      default:
        return 'jpg';
    }
  };

  // Handle share
  const handleShare = (e) => {
    e.stopPropagation();
    setShowShareMenu(!showShareMenu);
  };

  // Copy link to clipboard
  const copyToClipboard = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (error) {
      console.error("Failed to copy link:", error);
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = window.location.href;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Share to social media
  const shareToSocial = (platform, e) => {
    e.stopPropagation();
    const url = window.location.href;
    const text = `Check out this ${activeTab.slice(0, -1)}: ${item.alt || 'Amazing media'}`;
    
    let shareUrl = '';
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'pinterest':
        shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(item.image || item.gif)}&description=${encodeURIComponent(text)}`;
        break;
      case 'email':
        shareUrl = `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(url)}`;
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
    setShowShareMenu(false);
  };

  // Open in new tab
  const openInNewTab = (e) => {
    e.stopPropagation();
    window.open(item.image || item.gif || item.video, '_blank');
  };

  // Toggle video play/pause
  const toggleVideoPlay = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  // Common overlay component to reduce code duplication
  const MediaOverlay = ({ type }) => (
    <>
      {/* Overlay that appears on hover */}
      <div className={`
        absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent
        transition-opacity duration-300
        ${showActions ? 'opacity-100' : 'opacity-0'}
      `}>
        {/* Top Actions Bar */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
          {/* Left side - Type badge */}
          <div className="bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-white text-xs font-medium capitalize">
              {type}
            </span>
          </div>
          
          {/* Right side - More options */}
          <div className="flex gap-2">
            <button
              onClick={openInNewTab}
              className="p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-colors"
              title="Open in new tab"
            >
              <ExternalLink size={16} />
            </button>
            <button
              onClick={handleShare}
              className="p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-colors"
              title="Share"
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>
        
        {/* Bottom Actions */}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
          {/* Left side - Like and Save */}
          <div className="flex gap-2">
            <button
              onClick={handleLike}
              className={`
                p-2.5 bg-black/50 backdrop-blur-sm rounded-full transition-all
                ${isLiked 
                  ? 'text-red-500 bg-red-500/20' 
                  : 'text-white hover:bg-black/70'
                }
              `}
              title={isLiked ? "Unlike" : "Like"}
            >
              <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={handleSave}
              className={`
                p-2.5 bg-black/50 backdrop-blur-sm rounded-full transition-all
                ${isSaved 
                  ? 'text-amber-400 bg-amber-400/20' 
                  : 'text-white hover:bg-black/70'
                }
              `}
              title={isSaved ? "Saved" : "Save"}
            >
              {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
            </button>
          </div>
          
          {/* Right side - Download */}
          <button
            onClick={handleDownload}
            className="p-2.5 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-colors"
            title="Download"
          >
            <Download size={18} />
          </button>
        </div>
      </div>
      
      {/* Share Menu Dropdown */}
      {showShareMenu && (
        <div className="absolute top-12 right-3 z-10 share-menu">
          <div className="bg-white rounded-xl shadow-2xl p-2 min-w-[200px]">
            {/* Copy Link */}
            <button
              onClick={copyToClipboard}
              className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Copy size={16} />
              <span className="text-sm">{copiedLink ? 'Copied!' : 'Copy Link'}</span>
            </button>
            
            {/* Social Media Options */}
            <div className="border-t border-gray-200 my-1"></div>
            <button
              onClick={(e) => shareToSocial('twitter', e)}
              className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Twitter size={16} className="text-blue-400" />
              <span className="text-sm">Twitter</span>
            </button>
            <button
              onClick={(e) => shareToSocial('facebook', e)}
              className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Facebook size={16} className="text-blue-600" />
              <span className="text-sm">Facebook</span>
            </button>
            <button
              onClick={(e) => shareToSocial('pinterest', e)}
              className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
            
              <span className="text-sm">Pinterest</span>
            </button>
            <button
              onClick={(e) => shareToSocial('email', e)}
              className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Mail size={16} className="text-gray-600" />
              <span className="text-sm">Email</span>
            </button>
          </div>
        </div>
      )}
    </>
  );

  // 🖼 IMAGES
  if (activeTab === "Images") {
    if (!item.image) return null;

    return (
      <div 
        className="mb-4 break-inside-avoid relative group"
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => {
          setShowActions(false);
          setShowShareMenu(false);
        }}
      >
        <div className="relative overflow-hidden rounded-3xl">
          <img
            src={item.image}
            alt={item.alt || "image"}
            loading="lazy"
            className="w-full h-auto object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
          
          <MediaOverlay type="image" />
        </div>
        
        {/* Image Info (optional) */}
        {item.user && (
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {item.user.avatar && (
                <img 
                  src={item.user.avatar} 
                  alt={item.user.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
              )}
              <span className="text-sm text-gray-600">{item.user.name}</span>
            </div>
            
            {item.likes && (
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <Heart size={14} />
                <span>{item.likes}</span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // 🎞 GIFs
  if (activeTab === "GIFs") {
    if (!item.gif) return null;

    return (
      <div 
        className="mb-4 break-inside-avoid relative group"
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => {
          setShowActions(false);
          setShowShareMenu(false);
        }}
      >
        <div className="relative overflow-hidden rounded-3xl">
          <img
            src={item.gif}
            alt={item.alt || "gif"}
            loading="lazy"
            className="w-full h-auto object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
          
          <MediaOverlay type="gif" />
        </div>
      </div>
    );
  }

  // 🎥 VIDEOS
  return (
    <div 
      className="mb-4 break-inside-avoid relative group rounded-2xl overflow-hidden"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => {
        setShowActions(false);
        setShowShareMenu(false);
      }}
    >
      <video
        ref={videoRef}
        src={item.video}
        poster={item.image || item.thumbnail}
        className="w-full h-auto object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        onClick={toggleVideoPlay}
        playsInline
      />
      
      {/* Play/Pause Indicator */}
      <div className={`
        absolute inset-0 flex items-center justify-center pointer-events-none
        transition-opacity duration-300
        ${showActions ? 'opacity-100' : 'opacity-0'}
      `}>
        <div className="p-4 bg-black/50 backdrop-blur-sm rounded-full">
          <Play size={24} className="text-white" />
        </div>
      </div>
      
      <MediaOverlay type="video" />
    </div>
  );
};

export default ResultCard;