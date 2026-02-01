import React from "react";
import { useDispatch } from "react-redux";
import { addCollection, addToast } from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {

  const dispatch = useDispatch();

  const addToCollection=(item)=>{
     dispatch(addCollection(item));
     dispatch(addToast())
  }
  return (
    <div className="w-[18vw] h-80 bg-white rounded-xl relative overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
      <a target="_blank" className="h-full" href={item.url}>
        {item.type == "photo" ? (
          <img
            src={item.src}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          ""
        )}

        {item.type == "video" ? (
          <video
            autoPlay
            loop
            muted
            src={item.src}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          ""
        )}

        {item.type == "gif" ? (
          <img
            src={item.src}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          ""
        )}
      </a>

      {/* TITLE OVERLAY */}
      <div className="absolute flex justify-between gap-2 items-center bottom-0 left-0 w-full px-3 py-2 from-black/70 to-transparent pointer-events-none">
        <h1
          id="bottom"
          className="text-white text-sm font-semibold leading-tight line-clamp-2 overflow-hidden drop-shadow-md"
        >
          {typeof item.title === "string" ? item.title : "Untitled"}
        </h1>

        <button
          onClick={(e) => {
            addToCollection(item)
          }}
          className="bg-indigo-600 text-white rounded px-3 py-1 cursor-pointer font-sm pointer-events-auto active:scale-95 hover:bg-indigo-700 transition-all duration-200"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
