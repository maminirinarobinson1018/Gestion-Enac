/** @format */

import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "../Pages/Login";
import Layout from "../Layout/Layout";
import Departements from "./Departements";
import ProtectedRoute from "./ProtectedRoute";
import ListDemande from "./ListDemande";
import Demandes from "../Pages/Demandes";
import TransmissionDemande from "../Pages/TransmissionDemande";
import Achat from "../Pages/Achat";
import Dashboard from "../Pages/Dashboard";
import ListeAchat from "../Pages/ListeAchat";
import Deconnexion from "./Deconnexion";

function Routers() {
  return (
    <Routes>
      {/* Login sans Layout */}
      <Route path='/' element={<Login />} />

      {/* Pages protégées avec Layout */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/departements' element={<Departements />} />
          <Route path='/demandes' element={<ListDemande />} />
          <Route path='/nouvelle/demande' element={<Demandes />} />
          <Route path='/transmission' element={<TransmissionDemande />} />
          <Route path='/achat' element={<Achat />} />
          <Route path='/listes/achat' element={<ListeAchat />} />
          <Route path='/deconnexion' element={<Deconnexion />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default Routers;
