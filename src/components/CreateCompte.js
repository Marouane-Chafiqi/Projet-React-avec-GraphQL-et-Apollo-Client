import React, { useState } from "react";
import { useMutation } from "@apollo/client";
import { SAVE_COMPTE } from "../graphql/mutations";
import { GET_ALL_COMPTES } from "../graphql/queries";

const CreateCompte = () => {
  const [solde, setSolde] = useState("");
  const [type, setType] = useState("COURANT");
  const [message, setMessage] = useState(null);

  const [saveCompte, { loading }] = useMutation(SAVE_COMPTE, {
    refetchQueries: [{ query: GET_ALL_COMPTES }],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await saveCompte({ variables: { compte: { solde: parseFloat(solde), type } } });
      setSolde("");
      setType("COURANT");
      setMessage({ ok: true, text: "Compte créé avec succès." });
    } catch (error) {
      console.error("Erreur lors de la création du compte :", error);
      setMessage({ ok: false, text: "Erreur : " + error.message });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Créer un compte</h2>

      <label className="block text-sm font-medium text-gray-700">
        Solde
        <input
          type="number"
          step="0.01"
          value={solde}
          onChange={(e) => setSolde(e.target.value)}
          required
          placeholder="Entrez le solde initial"
          className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>

      <label className="block text-sm font-medium text-gray-700">
        Type
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
          className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="COURANT">Courant</option>
          <option value="EPARGNE">Épargne</option>
        </select>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Création..." : "Créer un compte"}
      </button>

      {message && (
        <p className={message.ok ? "text-green-600 text-sm" : "text-red-600 text-sm"}>{message.text}</p>
      )}
    </form>
  );
};

export default CreateCompte;
