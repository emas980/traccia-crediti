import { supabase } from '../lib/supabase'

/**
 * Funzione per ripulire completamente il database dai dati di test
 * ⚠️ ATTENZIONE: Questa operazione cancellerà TUTTI i dati!
 */
export async function cleanDatabase() {
  try {
    console.log('🧹 Inizio pulizia database...')
    
    // 1. Elimina tutte le transazioni
    const { error: transazioniError } = await supabase
      .from('transazioni')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000') // Elimina tutto
    
    if (transazioniError) {
      console.error('❌ Errore nell\'eliminazione transazioni:', transazioniError)
      return { success: false, error: transazioniError }
    }
    
    console.log('✅ Transazioni eliminate')
    
    // 2. Elimina tutte le persone
    const { error: personeError } = await supabase
      .from('persone')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000') // Elimina tutto
    
    if (personeError) {
      console.error('❌ Errore nell\'eliminazione persone:', personeError)
      return { success: false, error: personeError }
    }
    
    console.log('✅ Persone eliminate')
    
    console.log('🎉 Database ripulito con successo!')
    return { success: true }
    
  } catch (error) {
    console.error('💥 Errore durante la pulizia:', error)
    return { success: false, error }
  }
}

/**
 * Funzione per controllare quanti record ci sono nel database
 */
export async function checkDatabaseStats() {
  try {
    // Conta le transazioni
    const { count: transazioniCount, error: transazioniError } = await supabase
      .from('transazioni')
      .select('*', { count: 'exact', head: true })
    
    if (transazioniError) {
      console.error('Errore nel contare le transazioni:', transazioniError)
      return null
    }
    
    // Conta le persone
    const { count: personeCount, error: personeError } = await supabase
      .from('persone')
      .select('*', { count: 'exact', head: true })
    
    if (personeError) {
      console.error('Errore nel contare le persone:', personeError)
      return null
    }
    
    return {
      persone: personeCount || 0,
      transazioni: transazioniCount || 0
    }
    
  } catch (error) {
    console.error('Errore nel controllare le statistiche:', error)
    return null
  }
}