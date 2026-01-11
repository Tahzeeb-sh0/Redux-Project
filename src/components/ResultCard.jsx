import React from "react";
import { useSelector } from "react-redux";

const ResultCard = ({ item }) => {
  const { activeTab } = useSelector((store) => store.search);

  // 🖼 IMAGES
  if (activeTab === "Images") {
    if (!item.image) return null;

    return (
      <div className="mb-4 break-inside-avoid">
        <img
          src={item.image}
          alt={item.alt || "image"}
          loading="lazy"
          className="w-full rounded-3xl object-cover hover:scale-[1.02] transition"
        />
      </div>
    );
  }

  // 🎞 GIFs
  if (activeTab === "GIFs") {
    if (!item.gif) return null;

    return (
      <div className="mb-4 break-inside-avoid">
        <img
          src={item.gif}
          alt="gif"
          loading="lazy"
          className="w-full rounded-3xl object-cover hover:scale-[1.02] transition"
          
        />
      </div>
    );
  }

  // 🎥 VIDEOS
  return (
    <div className="mb-4 break-inside-avoid rounded-2xl overflow-hidden">
      <video
        src={item.video}
        className="w-full rounded-2xl"
        autoPlay
        muted
        loop
      />
    </div>
  );
};

export default ResultCard;
