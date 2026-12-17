/** @format */

import React, { useState, useEffect } from "react";
import { Mail, CheckCircle, XCircle } from "lucide-react";

function FetchMail() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const recupererEmails = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          "http://localhost:8000/auth/google/email",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Erreur lors de la récupération des emails",
          );
        }

        setEmails(data?.resultat || []);

        console.log("Mes emails :", data);
      } catch (error) {
        console.error("Erreur Gmail :", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    recupererEmails();
  }, []);

  if (loading) {
    return <p className='text-center p-5'>Chargement...</p>;
  }

  if (error) {
    return <p className='text-center text-red-500'>Erreur : {error}</p>;
  }

  return (
    <div className='max-h-\[450px\] overflow-y-auto space-y-3'>
      {emails.length === 0 ?
        <p className='text-center text-gray-500'>Aucun message reçu.</p>
      : emails.map((email) => (
          <div
            key={email.id}
            className='border border-gray-400 rounded-lg p-4 hover:bg-gray-50 transition'
          >
            <div className='flex justify-between items-start gap-2'>
              <div>
                <h3 className='font-semibold text-gray-800'>{email.subject}</h3>

                <p className='text-sm text-gray-500'>{email.from}</p>
              </div>

              <Mail className='text-blue-600 shrink-0' size={20} />
            </div>

            <p className='text-sm text-gray-700 mt-3 whitespace-pre-line'>
              {email.reponseDirecteur}
            </p>

            <div className='flex justify-between items-center mt-3'>
              <span className='text-xs text-gray-400'>
                {email.internalDate ?
                  new Date(Number(email.internalDate)).toLocaleString("fr-FR")
                : ""}
              </span>

              {email.analyse?.decision === "acceptee" ?
                <span className='flex items-center gap-1 text-green-600 text-sm'>
                  <CheckCircle size={16} />
                  Acceptée
                </span>
              : email.analyse?.decision === "refusee" ?
                <span className='flex items-center gap-1 text-red-600 text-sm'>
                  <XCircle size={16} />
                  Refusée
                </span>
              : <span className='text-sm text-gray-500'>En attente</span>}
            </div>

            <p className='text-xs text-gray-500 mt-2'>
              Demande N° {email.demandeId}
            </p>
          </div>
        ))
      }
    </div>
  );
}

export default FetchMail;
