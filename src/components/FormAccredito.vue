<template>
  <form @submit.prevent="handleSubmit">
    <div class="mb-3">
      <label for="accredito-descrizione" class="form-label font-medium">
        <i class="bi bi-chat-left-text me-2"></i>
        Descrizione
      </label>
      <input type="text" class="form-control form-control-enhanced" id="accredito-descrizione" v-model="form.descrizione" placeholder="Es. Rimborso cena, Buono regalo" required>
    </div>
    <div class="mb-3">
      <label for="accredito-importo" class="form-label font-medium">
        <i class="bi bi-currency-euro me-2"></i>
        Importo
      </label>
      <input type="number" step="0.01" class="form-control form-control-enhanced" id="accredito-importo" v-model.number="form.importo" placeholder="0.00" required>
    </div>
    <div class="mb-3">
      <label for="accredito-data" class="form-label font-medium">
        <i class="bi bi-calendar-event me-2"></i>
        Data
      </label>
      <input type="date" class="form-control form-control-enhanced" id="accredito-data" v-model="form.data" required>
    </div>
    <div class="mb-3">
      <label class="form-label font-medium">
        <i class="bi bi-person me-2"></i>
        Persona
      </label>
      <CustomSelect
        v-model="form.persona_id"
        :options="selectOptions"
        placeholder="Seleziona una persona"
      />
    </div>
    <div class="d-grid">
        <button type="submit" class="btn btn-success-enhanced btn-enhanced" :disabled="isSubmitting">
          <div v-if="isSubmitting" class="loading-spinner me-2"></div>
          <i v-else class="bi bi-check-circle me-2"></i>
          {{ isSubmitting ? 'Salvataggio...' : 'Salva Accredito' }}
        </button>
    </div>
  </form>
</template>

<script setup>
import { ref, onMounted, defineEmits, computed } from 'vue';
import { supabase } from '../lib/supabase';
import { getPersone } from '../lib/supabase';
import { useToast } from '../composables/useToast';
import CustomSelect from './CustomSelect.vue';

const emit = defineEmits(['transazioneSalvata']);
const { showSuccess, showError } = useToast();

const persone = ref([]);
const isSubmitting = ref(false);
const formInitialState = {
  descrizione: '',
  importo: null,
  data: new Date().toISOString().slice(0, 10),
  persona_id: '',
};
const form = ref({ ...formInitialState });

const selectOptions = computed(() => {
  return persone.value.map(persona => ({
    value: persona.id,
    text: persona.nome
  }));
});

function resetForm() {
  form.value = { ...formInitialState };
}

async function caricaPersone() {
  const { data, error } = await getPersone();
  if (error) {
    console.error('Errore nel caricamento delle persone:', error);
  } else {
    persone.value = data;
  }
}

async function handleSubmit() {
  isSubmitting.value = true;
  try {
    const transactionData = { ...form.value, tipo: 'Credito' };
    // Chiediamo a Supabase di restituire la riga appena inserita, con il nome della persona
    const { data, error } = await supabase.from('transazioni').insert(transactionData).select('*, persone(nome)').single();

    if (error) {
      console.error("Errore nell'inserimento della transazione:", error);
      showError(`Errore nel salvare l'accredito: ${error.message}`);
      return;
    }
    
    // Solo se il salvataggio ha successo:
    resetForm();
    showSuccess(`Accredito di €${data.importo.toFixed(2)} salvato correttamente!`);
    // Emettiamo l'evento passando l'oggetto completo della nuova transazione
    emit('transazioneSalvata', data);
  } finally {
    isSubmitting.value = false;
  }
}

onMounted(() => {
  caricaPersone();
});
</script>