/** @format */

import React from "react";
import Header from "../Components/Header";
import SideBar from "../Components/SideBar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className='min-h-screen flex bg-gray-100'>
      {/* Sidebar gauche */}
      <SideBar />

      {/* Partie droite */}
      <div className='flex-1 min-w-0 flex flex-col'>
        {/* Header en haut */}
        <div className='sticky top-0 z-20'>
          <Header />
        </div>

        {/* Contenu principal */}
        <main className='flex-1 p-4 md:p-6'>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
