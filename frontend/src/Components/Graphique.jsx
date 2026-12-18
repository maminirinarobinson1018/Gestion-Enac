/** @format */

import React from "react";
import useFetch from "../hooks/useFetch";
import {
  Cell,
  Pie,
  PieChart,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChartPie } from "lucide-react";

const Graphique = () => {
  const { data, loading, error } = useFetch(
    " https://gestion-enac.onrender.com/api/graphique",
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

  const colors = [
    "#5B91A3",
    "#FF5722",
    "#396000",
    "#FBA17E",
    "#F4BE38",
    "#8E1523",
  ];

  return (
    <div className='shadow-lg shadow-gray-200 border border-gray-300 bg-white rounded-xl px-2 py-5.5'>
      {/* Titre */}
      <div className='flex gap-2 justify-center items-center font-semibold'>
        <ChartPie size={22} />
        <h3 className='text-lg text-center'>Répartition par statut</h3>
      </div>

      <div className='my-3'>
        <hr className='border-gray-300' />
      </div>

      {/* Graphique */}
      <ResponsiveContainer width='100%' height={300}>
        <PieChart>
          <Pie
            data={resultat}
            dataKey='total'
            nameKey='status'
            cx='50%'
            cy='50%'
            innerRadius={65}
            outerRadius={105}
            paddingAngle={3}
            label
          >
            {resultat.map((result, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend verticalAlign='bottom' align='center' />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Graphique;
