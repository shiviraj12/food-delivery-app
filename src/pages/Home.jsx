import React, { useState } from "react";
import Header from "../components/Header";
import ExploreMenu from "../components/ExploreMenu";
import FoodDisplay from "../components/FoodDisplay";

import AppDownload from "../components/AppDownload";

const Home = () => {
  const [category, setCategory] = useState("All");

  return (
    <>
    <div className="w-full mx-auto px-4 sm:px-6 md:px-10 lg:px-20 xl:px-40 2xl:px-60 py-4 max-w-screen-2xl">
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category} />
      <AppDownload/>
    </div>
    </>
  );
};

export default Home;
