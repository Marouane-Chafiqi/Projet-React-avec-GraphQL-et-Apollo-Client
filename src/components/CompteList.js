import React from "react";
import { useQuery } from "@apollo/client";
import { GET_ALL_COMPTES } from "../graphql/queries";

const CompteList = () => {
  const { loading, error, data } = useQuery(GET_ALL_COMPTES);

  if (loading) return <p className="text-gray-500">Chargement...</p>;
  if (error) return <p className="text-red-600">Erreur : {error.message}</p>;

  const comptes = data?.allComptes ?? [];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Liste des Comptes</h2>
      {comptes.length === 0 && (
        <p className="text-gray-500">Aucun compte. Créez-en un avec le formulaire ci-dessus.</p>
      )}
      <div className="space-y-3">
        {comptes.map((compte) => (
          <div key={compte.id} className="border rounded-md p-4 flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-800">Compte n° {compte.id}</p>
              <p className="text-sm text-gray-500">
                Créé le {new Date(compte.dateCreation).toLocaleDateString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold text-gray-900">{compte.solde} €</p>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  compte.type === "COURANT" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"
                }`}
              >
                {compte.type}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompteList;
