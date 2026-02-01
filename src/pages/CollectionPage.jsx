import React, { use } from "react";
import { useSelector } from "react-redux";
import CollectionCard from "../component/CollectionCard";
import { useDispatch } from "react-redux";
import { clearCollection } from "../redux/features/collectionSlice";

const CollectionPage = () => {
  const collection = useSelector((state) => state.collection.items);
  const dispatch = useDispatch();
  const clearAll = () => {
    dispatch(clearCollection());
  };

  return (
    <div className=" overflow-auto px-10 py-6">
      <div className="flex justify-between mb-6">
        <h2 className="text-xl font-bold">{collection.length > 0 ? "Your Collection" : "No Collection Yet"}</h2>
        <button
          onClick={() => clearAll()}
          className="bg-red-600 px-5 py-2 mb-10 rounded active:scale-95 transition-all duration-100 cursor-pointer font-medium"
        >
          Clear Collection
        </button>
      </div>
      <div className="flex justify-center  flex-wrap gap-5 rounded ">
        {collection.map((item, index) => {
          return (
            <div key={index}>
              <CollectionCard item={item} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CollectionPage;
