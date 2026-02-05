import React, { useState } from "react";
import { FaArrowRight , FaArrowLeft } from "react-icons/fa";

const Card = () => {
  const [val, setVal] = useState(false);
  const onClickButton = () => setVal(() => !val);
  return (
    <div className="w-full h-screen bg-zinc-800 flex justify-center items-center ">
      <div className=" relative w-130 h-70 bg-zinc-400 rounded  flex overflow-hidden">
        <img
          className={`transition-transform ease-in-out duration-1000 shrink-0 w-full h-full ${val===false ? "-translate-x[0%]" : "-translate-x-[100%]"} `}
          src="https://images.unsplash.com/photo-1563791877320-9a7190ccd0f5?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt=""
        />
        <img
          className={`transition-transform  duration-1000 ease-in-out shrink-0 w-full h-full ${val===false ? "-translate-x[0%]" : "-translate-x-[100%]"} `}
          src="https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt=""
        />
        <span
          onClick={onClickButton}
          className={`w-10 h-10 absolute flex justify-center items-center rounded-full top-[97%] left-1/2 -translate-x-[50%] -translate-y-[100%] bg-[#dadada7a] ${val===false ? "block" : "hidden"}`}
        >
          <FaArrowRight />
        </span>
        <span 
            onClick={onClickButton}
          className={`w-10 h-10 absolute flex justify-center items-center rounded-full top-[97%] left-1/2 -translate-x-[50%] -translate-y-[100%] bg-[#dadada7a] ${val===false ? "hidden" : "block"}`}>
          
        <FaArrowLeft />
        </span>
      </div>
    </div>
  );
};

export default Card;
