"use client";
import React, { useState } from "react";
import Sidebar from "./Components/Sidebar";
import NavBar from "./Components/NavBar";
import Main from "./Components/Main";
const DashboardPage = () => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <>
      <div className="flex min-h-[100vh] h-100vh overflow-y-hidden">
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
        <div className="flex-1 bg-gray-100 h-[100vh] overflow-y-scroll">
          <NavBar setIsOpen={setIsOpen} />
          <div className="main-content p-5 bg-[#f3f8fe]">
            <Main />
          </div>
        </div>
      </div>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default DashboardPage;
