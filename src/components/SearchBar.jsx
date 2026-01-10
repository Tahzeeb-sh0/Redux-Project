import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../Redux/Slice/searchSlice";

const SearchBar = () => {
    const [search, setSearch] = useState("");

    const dispatch = useDispatch();

    const submitHandler = (e) => {
        e.preventDefault();
        console.log(search);
        dispatch(setQuery(search))
        setSearch('')
    }
  return (
  <>
    
    <div className="w-full py-5 bg-amber-200 flex justify-center gap-5">
        <form onSubmit={(e)=>submitHandler(e)}>
            <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search..." className=" rounded-lg py-1 px-2 border-1 outline-none" required />
            <button className="py-2 px-5 bg-red-500  rounded-lg text-white active:scale-95">Search</button>
        </form>
    </div>
  </>
  );
};

export default SearchBar;
