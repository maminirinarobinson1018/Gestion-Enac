/** @format */

import React from "react";
import useFetch from "../hooks/useFetch";
import { ShoppingCart, ClipboardList, Send, Activity } from "lucide-react";

function Activites() {
  const { data, loading, error } = useFetch(
    "https://gestion-enac-1.onrender.com/api/activite",
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  if (loading) {
    return <p>Chargement...</p>;
  }

  if (error) {
    return <p>Erreur : {error.message}</p>;
  }

  const taches = data?.resultat || [];

  console.log(taches);

  function afficherIcon(tache) {
    switch (tache.type) {
      case "Achat":
        return (
          <div className='bg-green-500 text-white rounded-full p-2'>
            <ShoppingCart />
          </div>
        );

      case "demande":
        return (
          <div className='bg-blue-500 text-white rounded-full p-2'>
            <ClipboardList />
          </div>
        );

      case "transmission":
        return (
          <div className='bg-purple-500 text-white rounded-full p-2'>
            <Send />
          </div>
        );

      default:
        return null;
    }
  }

  return (
    <div className='shadow bg-white rounded-xl p-5'>
      <div className='flex gap-2 font-semibold justify-center items-center text-lg'>
        <Activity />
        <h3>Activités récentes</h3>
      </div>
      <div className='my-3'>
        <hr className='border-gray-300' />
      </div>

      <div>
        {taches.map((tache) => (
          <div
            key={tache.id}
            className='flex gap-2 items-center my-3 border-b border-gray-300 pb-2'
          >
            <div>{afficherIcon(tache)}</div>

            <div className='flex justify-between w-full'>
              <div>
                <p>{tache.description}</p>
                <p className='text-sm text-gray-500'>
                  <span>status: </span> {tache.type}
                </p>
              </div>
              <div>
                <p className='text-sm text-gray-500'>
                  {tache.date_activite.split("T")[0]}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Activites;
