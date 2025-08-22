<template>
  <div class="custom-select-wrapper" ref="selectWrapper">
    <div 
      class="custom-select form-control-enhanced" 
      :class="{ 'is-open': isOpen }"
      @click="toggleDropdown"
    >
      <span class="selected-text" :class="{ 'placeholder': !selectedText }">
        {{ selectedText || placeholder }}
      </span>
      <i class="bi bi-chevron-down dropdown-icon" :class="{ 'rotated': isOpen }"></i>
    </div>
    
    <div v-if="isOpen" class="custom-dropdown" ref="dropdown">
      <div 
        v-for="option in options" 
        :key="option.value"
        class="dropdown-item"
        :class="{ 
          'is-selected': option.value === modelValue,
          'add-person-option': option.value === '__new__'
        }"
        @click="selectOption(option)"
      >
        <i v-if="option.icon" :class="option.icon" class="me-2"></i>
        {{ option.text }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  modelValue: [String, Number],
  options: {
    type: Array,
    required: true,
    default: () => []
  },
  placeholder: {
    type: String,
    default: 'Seleziona un\'opzione'
  }
})

const emit = defineEmits(['update:modelValue', 'select'])

const isOpen = ref(false)
const selectWrapper = ref(null)

const selectedText = computed(() => {
  const selected = props.options.find(option => option.value === props.modelValue)
  return selected ? selected.text : ''
})

function toggleDropdown() {
  isOpen.value = !isOpen.value
}

function selectOption(option) {
  emit('update:modelValue', option.value)
  emit('select', option)
  isOpen.value = false
}

function handleClickOutside(event) {
  if (selectWrapper.value && !selectWrapper.value.contains(event.target)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.custom-select-wrapper {
  position: relative;
  width: 100%;
}

.custom-select {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  user-select: none;
  min-height: 38px;
  padding-right: 2.5rem;
  position: relative;
}

.custom-select.is-open {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgb(37 99 235 / 0.1);
}

.selected-text {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.selected-text.placeholder {
  color: var(--color-gray-400);
}

.dropdown-icon {
  position: absolute;
  right: 0.75rem;
  transition: transform var(--transition-fast);
  color: var(--color-gray-500);
}

.dropdown-icon.rotated {
  transform: rotate(180deg);
}

.custom-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 1070; /* Più alto delle modali Bootstrap (1055) */
  background: var(--color-white);
  border: 1px solid var(--color-gray-200);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  max-height: 250px;
  overflow-y: auto;
  margin-top: 2px;
}

.dropdown-item {
  padding: var(--spacing-3) var(--spacing-4);
  cursor: pointer;
  border-bottom: 1px solid var(--color-gray-100);
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
}

.dropdown-item:last-child {
  border-bottom: none;
}

.dropdown-item:hover {
  background: var(--color-gray-50);
}

.dropdown-item.is-selected {
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-weight: var(--font-weight-medium);
}

.dropdown-item.add-person-option {
  background: var(--color-primary-light) !important;
  color: var(--color-primary) !important;
  font-weight: var(--font-weight-medium);
  border-top: 1px solid var(--color-gray-200);
}

.dropdown-item.add-person-option:hover {
  background: var(--color-primary) !important;
  color: var(--color-white) !important;
}
</style>