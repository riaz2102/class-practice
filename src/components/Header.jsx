import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <div>
      <div className="border-gray-400 border-b py-2 bg-gray-200   ">
        <div className="flex container mx-auto justify-between items-center ">
          <div className="text-3xl font-bold">
            <h1>Bdcalling Academy</h1>
          </div>
          <div className="flex  gap-10 font-bold">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/blog">Blog</Link>
          </div>
          <div>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold shadow-md">
              Hire Me
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
