import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchImages, fetchVideos } from "../Api/mediaApi";
import { setError, setIsLoading, setResult } from "../Redux/Slice/searchSlice";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const { query, activeTab, isLoading ,error,result } = useSelector((store) => store.search);
  const dispatch = useDispatch();

  useEffect(() => {
    const getData = async () => {
      try {
        dispatch(setIsLoading());
        let data = [];
        if (activeTab === "Images") {
          const response = await fetchImages(query);
          const imageData = response.results
          data = imageData.map((item) => {
            return {
              id: item.id,
              image: item.urls.regular,
              alt: item.alt_description,
            };
          });
          console.log("image response", response);
        }

        if (activeTab === "Videos") {
          const response = await fetchVideos(query);
          data = response.videos.map((item) => {
            return {
              id: item.id,
              image: item.image,
              alt: item.alt_description,
              duration: item.duration,
              video: item.video_files[0].link,
            };
          });
         
        }

         dispatch(setResult(data))
      } catch (error) {
        dispatch(setError(error));

      }
     
    };

    getData();
  }, [query, activeTab]);

  if(error){
    return <div>{error.message}</div>
  }

  if(isLoading){
    return <div>Loading...</div>
  }

  return (
    <div>
     {activeTab === "Images" && (
        <div className="grid grid-cols-4 gap-4">
          {result.map((item) => (
            <ResultCard data={item}/>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResultGrid;
