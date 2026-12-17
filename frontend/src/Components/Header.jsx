/** @format */

import React, { useState } from "react";
import { Monitor, Mail, CircleUser, X } from "lucide-react";
import GmailConnexion from "./GmailConnexion";
import FetchMail from "../Pages/FetchMail";

function Header() {
  const [show, setShow] = useState(false);

  const AfficherMessage = async () => {
    show && <FetchMail />;
  };
  return (
    <div className='flex justify-between bg-[#36415A] p-2 m-1 rounded'>
      <div className='flex items-center gap-3 p-2'>
        <div className='bg-[#18447e] text-white p-2 rounded-md'>
          <Monitor />
        </div>
        <div>
          <h3 className='text-lg font-semibold text-white'>
            Gestion Suivi Achat
          </h3>
        </div>
      </div>
      <div className='flex items-center gap-3 p-2 text-white'>
        <Mail onClick={() => setShow(!show)} />
        <CircleUser />
        <GmailConnexion />
      </div>
      {show && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
          <div className='relative w-[90%] max-w-2xl rounded-xl bg-white p-5 shadow-xl'>
            <button
              onClick={() => setShow(false)}
              className='absolute right-4 top-4 text-gray-600 hover:text-red-500'
            >
              <X />
            </button>

            <h2 className='mb-4 text-xl font-bold text-gray-800'>
              Messages Gmail
            </h2>

            <FetchMail />
          </div>
        </div>
      )}
    </div>
  );
}

export default Header;
