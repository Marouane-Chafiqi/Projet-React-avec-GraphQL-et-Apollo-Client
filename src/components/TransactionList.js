import React from "react";
import { useQuery } from "@apollo/client";
import { GET_ALL_TRANSACTIONS } from "../graphql/queries";

const TransactionList = () => {
  const { loading, error, data } = useQuery(GET_ALL_TRANSACTIONS);

  if (loading) return <p className="text-gray-500">Chargement...</p>;
  if (error) return <p className="text-red-600">Erreur : {error.message}</p>;

  const transactions = data?.allTransactions ?? [];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Historique des transactions</h2>
      {transactions.length === 0 && <p className="text-gray-500">Aucune transaction pour le moment.</p>}
      <div className="space-y-3">
        {transactions.map((t) => (
          <div key={t.id} className="border rounded-md p-4 flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-800">
                {t.type === "DEPOT" ? "Dépôt" : "Retrait"} — compte n° {t.compte?.id}
              </p>
              <p className="text-sm text-gray-500">{new Date(t.date).toLocaleDateString()}</p>
            </div>
            <p className={`text-lg font-semibold ${t.type === "DEPOT" ? "text-green-600" : "text-red-600"}`}>
              {t.type === "DEPOT" ? "+" : "-"}
              {t.montant} €
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
