/** @format */

import React from "react";
import useFetch from "../hooks/useFetch";
import { toast } from "react-toastify";

function Validation() {
  const { data, loading, error } = useFetch(
    "https://gestion-enac-1.onrender.com/api/transmettre",
  );

  if (loading) {
    return toast.info("Chargement...");
  }

  if (error) {
    return toast.error(error.message);
  }

  return (
    <div>
      {data.resultat.resultat.map((result, index) => (
        <div key={index}>
          <p>Date de l'envoi: {result.date_envoi}</p>
          <p>Message: {result.message}</p>
          <p>Nom départements: {result.nom_departements}</p>
          <a
            href={`http://localhost:8000/uploads/${result.nom_fichier}`}
            target='_blank'
            rel='noopener noreferrer'
          >
            {result.nom_fichier}
          </a>
        </div>
      ))}
    </div>
  );
}

export default Validation;
