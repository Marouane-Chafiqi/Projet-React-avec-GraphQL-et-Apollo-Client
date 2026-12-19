import React, { useState } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { ADD_TRANSACTION } from "../graphql/mutations";
import { GET_ALL_COMPTES, GET_ALL_TRANSACTIONS } from "../graphql/queries";

const TransactionForm = () => {
  const { data } = useQuery(GET_ALL_COMPTES);
  const [compteId, setCompteId] = useState("");
  const [type, setType] = useState("DEPOT");
  const [montant, setMontant] = useState("");
  const [message, setMessage] = useState(null);

  const [addTransaction, { loading }] = useMutation(ADD_TRANSACTION, {
    refetchQueries: [{ query: GET_ALL_TRANSACTIONS }, { query: GET_ALL_COMPTES }],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addTransaction({
        variables: {
          transactionRequest: { type, montant: parseFloat(montant), compteId },
        },
      });
      setMontant("");
      setMessage({ ok: true, text: "Transaction ajoutée." });
    } catch (error) {
      console.error("Erreur lors de l'ajout de la transaction :", error);
      setMessage({ ok: false, text: "Erreur : " + error.message });
    }
  };

  const comptes = data?.allComptes ?? [];

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Nouvelle transaction</h2>

      <label className="block text-sm font-medium text-gray-700">
        Compte
        <select
          value={compteId}
          onChange={(e) => setCompteId(e.target.value)}
          required
          className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">-- Choisir un compte --</option>
          {comptes.map((c) => (
            <option key={c.id} value={c.id}>
              n° {c.id} — {c.type} ({c.solde} €)
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-medium text-gray-700">
        Type
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="DEPOT">Dépôt</option>
          <option value="RETRAIT">Retrait</option>
        </select>
      </label>

      <label className="block text-sm font-medium text-gray-700">
        Montant
        <input
          type="number"
          step="0.01"
          min="0.01"
          value={montant}
          onChange={(e) => setMontant(e.target.value)}
          required
          placeholder="Entrez le montant"
          className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 disabled:opacity-50"
      >
        {loading ? "Envoi..." : "Ajouter la transaction"}
      </button>

      {message && (
        <p className={message.ok ? "text-green-600 text-sm" : "text-red-600 text-sm"}>{message.text}</p>
      )}
    </form>
  );
};

export default TransactionForm;
