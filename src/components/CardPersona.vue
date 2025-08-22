<template>
  <router-link :to="`/persona/${persona.id}`" class="text-decoration-none">
    <div class="card-enhanced mb-4">
      <div class="card-body d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center">
          <div class="me-3">
            <i class="bi bi-person-circle" style="font-size: 2.5rem; color: var(--color-primary);"></i>
          </div>
          <div>
            <h5 class="mb-1 font-semibold text-gray-900">{{ persona.nome }}</h5>
            <p class="mb-0 text-sm text-muted">
              <i class="bi bi-credit-card me-1"></i>
              Visualizza dettagli
            </p>
          </div>
        </div>
        <div class="text-end">
          <p class="mb-0 text-xl font-semibold" :class="saldoClasse">
            {{ formatoSaldo }} €
          </p>
          <div class="mt-1">
            <span class="badge-enhanced" :class="badgeClasse">
              <i :class="iconaClasse"></i>
              {{ statoTesto }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </router-link>
</template>

<script setup>
import { defineProps, computed } from 'vue';

const props = defineProps({
  persona: {
    type: Object,
    required: true,
  },
});

const formatoSaldo = computed(() => {
  const saldo = props.persona.saldo || 0;
  return saldo > 0 ? `+${saldo.toFixed(2)}` : saldo.toFixed(2);
});

const saldoClasse = computed(() => {
  const saldo = props.persona.saldo || 0;
  if (saldo > 0) return 'saldo-positive';
  if (saldo < 0) return 'saldo-negative';
  return 'saldo-zero';
});

const badgeClasse = computed(() => {
  const saldo = props.persona.saldo || 0;
  if (saldo > 0) return 'badge-success';
  if (saldo < 0) return 'badge-danger';
  return 'badge-secondary';
});

const iconaClasse = computed(() => {
  const saldo = props.persona.saldo || 0;
  if (saldo > 0) return 'bi bi-arrow-up-circle';
  if (saldo < 0) return 'bi bi-arrow-down-circle';
  return 'bi bi-dash-circle';
});

const statoTesto = computed(() => {
  const saldo = props.persona.saldo || 0;
  if (saldo > 0) return 'Credito';
  if (saldo < 0) return 'Ti deve';
  return 'Pari';
});
</script>