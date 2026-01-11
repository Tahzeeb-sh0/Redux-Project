import { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchGifs, fetchImages, fetchVideos } from "../Api/mediaApi";
import { 
  setError, 
  setIsLoading, 
  setResults, 
  setPage, 
  appendResults,
  setActiveTab,
  setIsLoadingMore,
  selectQuery,
  selectActiveTab,
  selectResults,
  selectIsLoading,
  selectIsLoadingMore,
  selectError,
  selectPagination,
  selectHasSearched
} from "../Redux/Slice/searchSlice";
import ResultCard from "./ResultCard";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";
import EmptyState from "./EmptyState";

const ResultGrid = () => {
  // Use Redux selectors instead of direct store access
  const query = useSelector(selectQuery);
  const activeTab = useSelector(selectActiveTab);
  const results = useSelector(selectResults);
  const isLoading = useSelector(selectIsLoading);
  const isLoadingMore = useSelector(selectIsLoadingMore);
  const error = useSelector(selectError);
  const { currentPage, totalPages } = useSelector(selectPagination);
  const hasSearched = useSelector(selectHasSearched);
  
  const dispatch = useDispatch();
  const observer = useRef();
  
  // Memoize the transformed data to prevent unnecessary re-renders
  const transformedResults = useMemo(() => results, [results]);
  
  // Determine if there are more results based on pagination state
  const hasMore = useMemo(() => currentPage < totalPages, [currentPage, totalPages]);

  // Transform API response to standard format
  const transformData = useCallback((response, mediaType) => {
    switch (mediaType) {
      case "Images":
        return response.results?.map((item) => ({
          id: item.id,
          type: "image",
          image: item.urls.regular,
          thumbnail: item.urls.small,
          alt: item.alt_description || "Image",
          width: item.width,
          height: item.height,
          tags: item.tags || [],
          user: {
            name: item.user.name,
            avatar: item.user.profile_image.small,
            link: item.user.links.html
          }
        })) || [];
        
      case "Videos":
        return response.videos?.map((item) => ({
          id: item.id,
          type: "video",
          image: item.image,
          thumbnail: item.image,
          alt: item.alt_description || "Video",
          duration: item.duration,
          video: item.video_files[0]?.link,
          width: item.width,
          height: item.height,
          tags: item.tags || [],
          user: {
            name: item.user.name,
            avatar: item.user.avatar?.tiny,
            link: item.user.url
          }
        })) || [];
        
      case "GIFs":
        return response.results?.map((item) => ({
          id: item.id,
          type: "gif",
          gif: item.media_formats.gif.url,
          thumbnail: item.media_formats.gif.url,
          duration: item.media_formats.gif.duration,
          size: item.media_formats.gif.size,
          alt: item.content_description || "GIF",
          width: item.media_formats.gif.width,
          height: item.media_formats.gif.height,
          tags: item.tags || [],
          user: {
            name: item.item?.username || "Unknown",
            avatar: item.item?.avatar,
            link: item.item?.url
          }
        })) || [];
        
      default:
        return [];
    }
  }, []);

  // Fetch data function
  const fetchData = useCallback(async (page = 1, isAppending = false) => {
    if (!query.trim()) return;
    
    try {
      // Set loading state
      if (!isAppending) {
        dispatch(setIsLoading(true));
      } else {
        dispatch(setIsLoadingMore(true));
      }
      
      let response;
      
      // Fetch data based on active tab
      switch (activeTab) {
        case "Images":
          response = await fetchImages(query, page);
          break;
          
        case "Videos":
          response = await fetchVideos(query, page);
          break;
          
        case "GIFs":
          response = await fetchGifs(query, page);
          break;
          
        default:
          throw new Error("Invalid media type");
      }
      
      // Transform data
      const transformedData = transformData(response, activeTab);
      
      // Update pagination info
      const paginationInfo = {
        totalResults: response.total || 0,
        totalPages: response.total_pages || 1,
        currentPage: page
      };
      
      // Update results based on whether we're appending or replacing
      if (isAppending) {
        dispatch(appendResults({ 
          results: transformedData, 
          ...paginationInfo 
        }));
      } else {
        dispatch(setResults({ 
          results: transformedData, 
          ...paginationInfo 
        }));
      }
      
    } catch (error) {
      console.error(`Error fetching ${activeTab}:`, error);
      dispatch(setError({
        message: error.message || `Failed to fetch ${activeTab}`,
        status: error.status || 500
      }));
    } finally {
      // Only set loading to false if not appending
      if (!isAppending) {
        dispatch(setIsLoading(false));
      } else {
        dispatch(setIsLoadingMore(false));
      }
    }
  }, [query, activeTab, dispatch, transformData]);

  // Initial data fetch when query or tab changes
  useEffect(() => {
    if (query.trim()) {
      fetchData(1, false);
    }
  }, [query, activeTab, fetchData]);

  // Infinite scroll implementation
  const lastElementRef = useCallback(node => {
    if (isLoading || isLoadingMore) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        // Increment page and fetch more results
        const nextPage = currentPage + 1;
        dispatch(setPage(nextPage));
        fetchData(nextPage, true);
      }
    }, {
      threshold: 0.1
    });
    
    if (node) observer.current.observe(node);
  }, [isLoading, isLoadingMore, hasMore, currentPage, dispatch, fetchData]);

  // Retry function
  const handleRetry = useCallback(() => {
    fetchData(1, false);
  }, [fetchData]);

  // Handle tab change
  const handleTabChange = useCallback((tab) => {
    dispatch(setActiveTab(tab));
  }, [dispatch]);

  // Cleanup observer on unmount
  useEffect(() => {
    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, []);

  // If no search has been performed yet
  if (!hasSearched) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <EmptyState 
          title="Start searching"
          description="Enter a search term to find images, videos, or GIFs"
        />
      </div>
    );
  }

  // Loading state
  if (isLoading && transformedResults.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <ErrorMessage 
          error={error}
          onRetry={handleRetry}
        />
      </div>
    );
  }

  // Empty results state
  if (transformedResults.length === 0 && !isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <EmptyState 
          title="No results found"
          description={`Try different keywords or browse ${activeTab.toLowerCase()}`}
          activeTab={activeTab}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Tab Navigation */}
      <div className="flex gap-4 mb-6 border-b border-gray-200">
        {["Images", "Videos", "GIFs"].map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabChange(tab)}
            className={`pb-2 px-1 transition-colors ${
              activeTab === tab
                ? "border-b-2 border-rose-500 text-rose-500"
                : "text-gray-500 hover:text-gray-700"
            }`}
            disabled={isLoading}
          >
            {tab}
          </button>
        ))}
      </div>
      
      {/* Results Grid */}
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
        {transformedResults.map((item, index) => {
          // Add ref to the last element for infinite scroll
          if (transformedResults.length === index + 1) {
            return (
              <div ref={lastElementRef} key={item.id}>
                <ResultCard item={item} />
              </div>
            );
          } else {
            return <ResultCard key={item.id} item={item} />;
          }
        })}
      </div>
      
      {/* Loading indicator for infinite scroll */}
      {isLoadingMore && (
        <div className="flex justify-center mt-8">
          <LoadingSpinner size="small" />
        </div>
      )}
      
      {/* End of results indicator */}
      {!hasMore && transformedResults.length > 0 && (
        <div className="text-center mt-8 text-gray-500">
          <p>You've reached the end of the results</p>
        </div>
      )}
    </div>
  );
};

export default ResultGrid;