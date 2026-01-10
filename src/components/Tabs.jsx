import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../Redux/Slice/searchSlice";

const Tabs = () => {
  const tabs = ["Images", "Videos"];
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);
  return (
    <div>
      {tabs.map((tab, index) => (
        <button
          key={index}
          onClick={() => {
            dispatch(setActiveTab(tab));
          }}
          className={`py-2 px-5 ${
            activeTab === tab ? "bg-red-500" : "bg-blue-500"
          }  rounded-lg text-white active:scale-95`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
