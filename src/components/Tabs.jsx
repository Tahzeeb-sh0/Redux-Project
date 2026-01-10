import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../Redux/Slice/searchSlice";

const Tabs = () => {
  const tabs = ["Images", "Videos"];
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <div className="flex justify-center mt-6">
      <div className="flex gap-2 bg-gray-100 p-1 rounded-full shadow-sm">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => dispatch(setActiveTab(tab))}
            className={`relative px-6 py-2 text-sm font-medium rounded-full
              transition-all duration-400
              ${
                activeTab === tab
                  ? "bg-red-500 text-white shadow-md scale-105"
                  : "text-gray-600 hover:text-gray-900"
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Tabs;
