/** @format */

import React from "react";
import useFetch from "../hooks/useFetch";
import { Activity, ClipboardList } from "lucide-react";

function Demandes5Derniers() {
  const { data, loading, error } = useFetch(
    "https://gestion-enac-1.onrender.com/api/demande/derniers",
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
    return <p>{error.message}</p>;
  }

  const resultat = data?.resultat || [];

  console.log(data);

  return (
    <div className='shadow bg-white flex flex-col gap-2 p-4 rounded-xl border border-gray-300'>
      <div className='flex gap-2 font-semibold justify-center items-center text-lg'>
        <ClipboardList />
        <h3>Demande récentes</h3>
      </div>
      <div className='my-3'>
        <hr className='border-gray-300' />
      </div>
      <div className='flex flex-col gap-2 '>
        {resultat.map((result) => (
          <div
            key={result.id}
            className='flex justify-between border-b border-gray-300 pb-2'
          >
            <div>
              <p className='text-md'>{result.nom_departements}</p>
              <p className='text-sm text-gray-600'>status: {result.status}</p>
            </div>
            <div>
              <p className='text-sm text-gray-500'>
                {result.date_demande.split("T")[0]}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Demandes5Derniers;
