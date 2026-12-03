import React from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";

const Home = () => {
  return (
    <div className="min-h-screen w-full justify-between px-20 flex ">
     <div>
       <h1 className="text-center font1 text-2xl font-semibold mt-10">
        {" "}
        Our Resort's
      </h1>
      <Card />
      
     </div>
      <div>
        <h1 className="text-center font1 text-2xl font-semibold mt-10">
          {" "}
          Our Banquet's
        </h1>
       
      </div>
        <div>
        <h1 className="text-center font1 text-2xl font-semibold mt-10">
          {" "}
          Our Hall's
        </h1>
        
      </div>
    </div>
  );
};

export default Home;
