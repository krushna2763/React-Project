import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className=" bg-(--c2) text-2xl px-10 py-5 flex justify-between items-center font-[helvetica neue]">
      <Link to="/" className="font-medium text-2xl">Media Search</Link>
      <div className="flex gap-5 text-xl items-center">
        <Link
          className="text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-4 py-2"
          to="/"
        >
          Search
        </Link>
        <Link
          className="text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-4 py-2"
          to="/collection"
        >
          Collection
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
