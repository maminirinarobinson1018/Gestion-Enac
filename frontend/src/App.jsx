/** @format */

import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Routers from "./Components/Routers";

function App() {
  return (
    <div className='bg-slate-100 min-h-screen'>
      <ToastContainer position='top-center' />
      <Routers />
    </div>
  );
}

export default App;
