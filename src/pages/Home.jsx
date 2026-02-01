import React, { use } from "react";
import SearchBar from '../component/SearchBar'
import Tabs from '../component/Tabs'
import ResultGrid from '../component/ResultGrid'  
import { useSelector } from "react-redux";  
import { Link } from "react-router-dom";

const Home = () => {
    const {query} = useSelector((state) => state.search);   

  return (
    <div>
      <SearchBar />
      {query !=='' ? <div><Tabs />  <ResultGrid /></div>:''}
    </div>
  );
};

export default Home;
