import { Routes, Route } from "react-router-dom";
import React from "react";

import Hero from "../pages/Hero";
import Layout from "../layout/Layout";
import Home from "../pages/Home";


const Router = () => {
  return (
    <div>
      
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Hero />} />
          <Route path="/home" element={<Home />} />
        </Route>
      </Routes>
    </div>
  );
};

export default Router;
