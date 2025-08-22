import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// --- NUOVE FUNZIONI RIUTILIZZABILI ---

/**
 * Recupera tutte le persone dal database, ordinate per nome.
 */
export async function getPersone() {
  return await supabase.from('persone').select('id, nome').order('nome');
}

/**
 * Inserisce una singola transazione.
 * @param {object} transactionData L'oggetto con i dati della transazione.
 */
export async function insertTransazione(transactionData) {
  return await supabase.from('transazioni').insert([transactionData]);
}

/**
 * Recupera tutte le persone e tutte le transazioni.
 * Grazie alla relazione tra le tabelle, chiediamo a Supabase di includere
 * il nome della persona direttamente dentro ogni transazione.
 */
export async function getDashboardData() {
  // Usiamo una query più avanzata: selezioniamo tutte le transazioni ('*')
  // e per ogni transazione, prendiamo anche il 'nome' dalla tabella 'persone' collegata.
  const { data: transazioni, error } = await supabase
    .from('transazioni')
    .select('*, persone(nome)');

  if (error) {
    console.error("Errore nel recuperare i dati per la dashboard:", error);
    return null;
  }
  return transazioni;
}

/**
 * Recupera i dati di una singola persona e tutte le sue transazioni.
 * @param {string} personaId L'UUID della persona.
 */
export async function getDettaglioPersona(personaId) {
  // Facciamo due query in parallelo per efficienza
  const [personaRes, transazioniRes] = await Promise.all([
    // Query 1: Prende il nome della persona
    supabase.from('persone').select('nome').eq('id', personaId).single(),
    // Query 2: Prende tutte le transazioni di quella persona, ordinate dalla più recente
    supabase.from('transazioni').select('*').eq('persona_id', personaId).order('data', { ascending: false })
  ]);

  // Gestione errori
  if (personaRes.error) {
    console.error("Errore nel recuperare il nome della persona:", personaRes.error);
    return null;
  }
  if (transazioniRes.error) {
    console.error("Errore nel recuperare le transazioni:", transazioniRes.error);
    return null;
  }

  // Combiniamo i risultati in un unico oggetto
  return {
    nome: personaRes.data.nome,
    transazioni: transazioniRes.data
  };
}

/**
 * Inserisce una nuova persona nel database.
 * @param {string} nome Il nome della persona da inserire.
 */
export async function insertPersona(nome) {
  // '.select()' fa in modo che Supabase restituisca la riga appena creata
  return await supabase.from('persone').insert({ nome }).select().single();
}