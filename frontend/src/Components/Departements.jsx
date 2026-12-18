/** @format */

import React, { useState } from "react";
import { X } from "lucide-react";
import usePost from "../hooks/usePost";
import { toast } from "react-toastify";

const Departements = ({ show, setShow }) => {
  const [nom, setNom] = useState("");
  const [message, setMessage] = useState("");

  const { postData, data, loading, error } = usePost(
    "https://gestion-enac-1.onrender.com/api/departement",
  );

  const HandleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (nom === "") {
      toast.warning("Veuillez remplir le champ");
      return;
    }

    try {
      const resultat = await postData({
        nom_departements: nom,
      });
      toast.success(resultat.message);
      setNom("");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className='shadow w-full lg:w-1/2 px-2 bg-white mx-auto relative top-0 rounded py-3'>
      <div className='flex justify-end'>
        <button>
          <X className='text-gray-600' />
        </button>
      </div>
      <h3 className='text-blue-600 text-2xl text-center'>
        Ajouter un département
      </h3>
      <form className='flex flex-col gap-3 py-3' onSubmit={HandleSubmit}>
        <label className='text-gray-700'>Nom de département</label>
        <input
          type='text'
          className='border border-gray-200 p-2 rounded w-full'
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
        <button className='text-white bg-blue-500 p-2 rounded'> Ajouter</button>
        <a href='/' className='text-center text-gray-700'>
          Voir tous les départements
        </a>
      </form>
      {message && <p className='text-center text-gray-600'> {message} </p>}
    </div>
  );
};

export default Departements;
