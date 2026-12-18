/** @format */

import React, { useState } from "react";
import {
  X,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  ShieldCheck,
  UserPlus,
  KeyRound,
} from "lucide-react";
import Button from "../Components/Button";
import usePost from "../hooks/usePost";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const { postData, data, loading, error } = usePost(
    "https://gestion-enac-1.onrender.com/api/login",
  );

  const HandleSubmit = async (e) => {
    e.preventDefault();

    if (email === "" || password === "") {
      toast.warning("Veuillez remplir tous les champs");
      return;
    }

    try {
      const resultat = await postData({
        email,
        password,
      });
      toast.success(resultat.message);
      localStorage.setItem("token", resultat.token);
      localStorage.setItem("role", resultat.role);
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 px-4 py-10'>
      {/* Carte principale */}
      <div className='w-full max-w-md bg-white rounded-2xl shadow-xl shadow-blue-900/10 overflow-hidden'>
        {/* Header */}
        <div className='relative bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-9 text-center'>
          <div className='absolute top-3 right-3'>
            <button
              type='button'
              className='p-2 rounded-full text-white/80 hover:bg-white/20 hover:text-white transition'
            >
              <X size={20} />
            </button>
          </div>

          <div className='mx-auto mb-4 w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center backdrop-blur-sm'>
            <LogIn size={32} className='text-white' />
          </div>

          <h1 className='text-2xl font-bold text-white'>Bienvenue !</h1>

          <p className='text-blue-100 text-sm mt-2'>
            Connectez-vous à votre espace de gestion
          </p>
        </div>

        {/* Formulaire */}
        <div className='p-6 sm:p-8'>
          <div className='mb-7'>
            <h2 className='text-xl font-bold text-gray-800'>Se connecter</h2>
            <p className='text-gray-500 text-sm mt-1'>
              Entrez vos identifiants pour continuer.
            </p>
          </div>

          <form className='flex flex-col gap-5' onSubmit={HandleSubmit}>
            {/* Email */}
            <div className='flex flex-col gap-2'>
              <label className='text-sm font-semibold text-gray-700'>
                Adresse email
              </label>

              <div className='relative'>
                <Mail
                  size={19}
                  className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'
                />

                <input
                  type='email'
                  className='w-full border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 rounded-xl outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100'
                  placeholder='Entrez votre adresse email...'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div className='flex flex-col gap-2'>
              <label className='text-sm font-semibold text-gray-700'>
                Mot de passe
              </label>

              <div className='relative'>
                <Lock
                  size={19}
                  className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'
                />

                <input
                  type={showPassword ? "text" : "password"}
                  className='w-full border border-gray-200 bg-gray-50 py-3 pl-11 pr-12 rounded-xl outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100'
                  placeholder='Entrez votre mot de passe...'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600 transition'
                >
                  {showPassword ?
                    <EyeOff size={19} />
                  : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Bouton */}
            <div className='mt-2'>
              <Button />
            </div>
          </form>

          {/* Liens */}
          <div className='flex flex-col gap-4 mt-7 text-sm'>
            <p className='text-center text-gray-500'>
              Vous n'avez pas encore de compte ?{" "}
              <a
                href='/'
                className='text-blue-700 font-semibold hover:text-indigo-700 transition'
              >
                S'inscrire
              </a>
            </p>

            <div className='flex justify-center'>
              <a
                href='/'
                className='flex items-center gap-2 text-gray-500 hover:text-blue-700 transition'
              >
                <KeyRound size={15} />
                Mot de passe oublié ?
              </a>
            </div>
          </div>

          {/* Sécurité */}
          <div className='mt-7 pt-5 border-t border-gray-100'>
            <div className='flex items-center justify-center gap-2 text-gray-400'>
              <ShieldCheck size={17} />
              <span className='text-xs'>
                Connexion sécurisée à votre espace
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
