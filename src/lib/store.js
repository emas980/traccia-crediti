import { ref } from 'vue';

// Un semplice numero che incrementeremo ogni volta che una transazione viene salvata.
// I componenti che lo "osservano" reagiranno al suo cambiamento.
export const transazioneCounter = ref(0);