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

## ScreenShots
<img width="314" height="310" alt="Capture d&#39;écran 2026-12-19 165746" src="https://github.com/user-attachments/assets/af7b35e1-5e17-4386-a199-2505cacfe4c8" />
<img width="330" height="395" alt="Capture d&#39;écran 2026-12-19 165752" src="https://github.com/user-attachments/assets/57d31481-4dbc-4291-8c65-3c0c95eda13b" />
