# TP 16 — Gestion des comptes (React + GraphQL + Apollo Client + Tailwind)

## Installation
```bash
npm install
npm start
```
Application : http://localhost:3000

## Backend
L'API GraphQL doit tourner sur `http://localhost:8082/graphql` (Spring Boot).
Si ton port est différent, modifie la ligne `"proxy"` dans `package.json`, puis relance `npm start`.

## Structure
- `src/apollo/client.js` : configuration Apollo Client
- `src/graphql/` : queries, mutations, types (+ interfaces.ts de référence)
- `src/components/` : CompteList, CreateCompte, TransactionForm, TransactionList
- `src/App.js` : assemblage + ApolloProvider

## Fonctionnalités
Création/liste des comptes, ajout de transactions (dépôt/retrait), historique des transactions.
