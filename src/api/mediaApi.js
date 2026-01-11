import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY;
const TENOR_KEY = import.meta.env.VITE_TENOR_KEY;

export const fetchImages = async (query, page = 1, per_page = 20) => {
  try {
    const response = await axios.get(`https://api.unsplash.com/search/photos`, {
      params: { query, page, per_page },
      headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` },
    });
    console.log("dataaaaaaa", response);
    return response.data;

  } catch (error) {
    console.log(error);
  }
};

export const fetchVideos = async(query , page = 2, per_page = 30) =>{
    try{
        const response = await axios.get(`https://api.pexels.com/videos/search`,{
            params:{query, page, per_page},
            headers:{Authorization: PEXELS_KEY}
            
        })

        console.log("videoo data", response.data.videos);
        return response.data
    }catch(error){
        console.log(error);
    }
}


export const fetchGifs = async(query, limit = 30 )=>{

  try{
    const response = await axios.get('https://tenor.googleapis.com/v2/search',{params:{q:query,key:TENOR_KEY,limit}})
    return response.data
    }catch(error){
      console.log(error)
    }
}


