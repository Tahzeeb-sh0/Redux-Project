import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab, selectActiveTab, selectResultsCount } from "../Redux/Slice/searchSlice";
import { Image, Video, Palette, Monitor, FileImage } from "lucide-react";

const Tabs = () => {
  const dispatch = useDispatch();
  const activeTab = useSelector(selectActiveTab);
  const resultsCount = useSelector(selectResultsCount);

  const tabs = [
    { name: "Images", icon: Image },
    { name: "Videos", icon: Video },
    { name: "Illustrations", icon: Palette },
    { name: "Wallpapers", icon: Monitor },
    { name: "GIFs", icon: FileImage },
  ];

  return (
    <div className="flex justify-center mt-6 overflow-x-auto py-5">
      <div className="flex gap-2 bg-gray-100 p-1 rounded-full shadow-sm">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.name;
          const count = resultsCount[tab.name] || 0;
          
          return (
            <button
              key={tab.name}
              onClick={() => dispatch(setActiveTab(tab.name))}
              className={`
                relative flex items-center gap-2 px-6 py-2 text-sm font-medium rounded-full whitespace-nowrap
                transition-all duration-300 ease-out
                ${
                  isActive
                    ? "bg-red-500 text-white shadow-md scale-105"
                    : "text-gray-600 hover:text-gray-900 hover:bg-white"
                }
              `}
              aria-label={`Show ${tab.name}`}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon size={16} />
              <span>{tab.name}</span>
              {count > 0 && (
                <span className={`
                  inline-flex items-center justify-center h-5 px-2 text-xs rounded-full
                  ${isActive ? "bg-white/20 text-white" : "bg-gray-200 text-gray-700"}
                `}>
                  {count > 999 ? "999+" : count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Tabs;