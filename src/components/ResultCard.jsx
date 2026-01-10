import React from "react";
import { useSelector } from "react-redux";

const ResultCard = ({ item }) => {
    const {activeTab} = useSelector((store)=>store.search)
  return (
    <>
      {activeTab === "Images" ? (
        <div key={item.id} className="rounded-lg ">
          <img src={item.image} alt={item.alt} className="rounded-2xl" />
        </div>
      ) : (
        <div key={item.id} className="rounded-lg">
          <video src={item.video} alt={item.alt} className="rounded-2xl" autoPlay muted />
        </div>
      )}
    </>
  );
};

export default ResultCard;
