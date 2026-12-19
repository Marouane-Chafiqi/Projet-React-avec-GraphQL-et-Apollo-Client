// Référence TypeScript (non utilisée à l'exécution : le projet est en JavaScript).
import { TypeCompte, TypeTransaction } from './types';

export interface Compte {
  id: string;
  solde: number;
  dateCreation: string;
  type: keyof typeof TypeCompte;
}

export interface Transaction {
  id: string;
  type: keyof typeof TypeTransaction;
  montant: number;
  date: string;
  compte: Compte;
}

export interface SoldeStats { count: number; sum: number; average: number; }
export interface TransactionStats { count: number; sumDepots: number; sumRetraits: number; }
export interface CompteRequest { solde: number; type: keyof typeof TypeCompte; }
export interface TransactionRequest { type: keyof typeof TypeTransaction; montant: number; compteId: string; }
