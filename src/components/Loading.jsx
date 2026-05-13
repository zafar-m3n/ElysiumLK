import React from "react";

const Loading = ({ message = "Loading..." }) => {
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-800">
      <div className="border-t-4 border-blue-500 w-16 h-16 border-solid rounded-full animate-spin mb-4"></div>
      <p className="text-white text-lg">{message}</p>
    </div>
  );
};

export default Loading;
