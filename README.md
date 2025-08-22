# 📱 Traccia Crediti

Una moderna applicazione web per il monitoraggio di crediti e debiti personali, sviluppata con Vue.js 3 e Supabase.

![Vue.js](https://img.shields.io/badge/Vue.js-3.5-4FC08D?style=flat&logo=vue.js)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat&logo=bootstrap)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?style=flat&logo=supabase)
![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?style=flat&logo=vite)

## 🎯 Caratteristiche Principali

### 💰 Gestione Finanziaria
- **Tracking Crediti/Debiti**: Monitora chi ti deve denaro e a chi devi
- **Saldo Complessivo**: Visualizza il bilancio totale in tempo reale
- **Transazioni Multiple**: Aggiungi spese e accrediti con facilità
- **Ricerca Avanzata**: Trova rapidamente persone per nome

### 🎨 UI/UX Moderna
- **Design System Personalizzato**: CSS custom properties per coerenza visiva
- **Bootstrap 5 Integration**: Framework CSS moderno e responsive
- **Bootstrap Icons**: Oltre 1.000 icone vettoriali integrate
- **Mobile-First**: Completamente ottimizzata per dispositivi mobili
- **Dark Mode Ready**: Preparata per il supporto tema scuro

### 🛠️ Componenti Avanzati
- **Custom Dropdown**: Dropdown personalizzato per mobile ottimizzato
- **Toast Notifications**: Sistema di notifiche moderno stile Bootstrap 5
- **Modal Management**: Gestione avanzata di modali con Bootstrap
- **Loading States**: Stati di caricamento per migliore UX

### ⚙️ Pannello Amministrazione
- **Database Statistics**: Statistiche in tempo reale su persone e transazioni
- **Database Cleanup**: Strumenti per pulizia completa database
- **Safe Operations**: Conferma doppia per operazioni critiche

## 🏗️ Architettura Tecnica

### Stack Tecnologico
- **Frontend**: Vue.js 3 (Composition API)
- **CSS Framework**: Bootstrap 5.3
- **Build Tool**: Vite 7.1
- **Backend**: Supabase (PostgreSQL)
- **Icons**: Bootstrap Icons 1.13
- **Deployment**: Ready for Vercel/Netlify

### Struttura del Progetto
```
src/
├── components/           # Componenti Vue riutilizzabili
│   ├── AdminPanel.vue    # Pannello amministrazione
│   ├── CardPersona.vue   # Card persona con saldo
│   ├── CustomSelect.vue  # Dropdown personalizzato
│   ├── Dashboard.vue     # Dashboard principale
│   ├── DettaglioPersona.vue # Dettaglio transazioni persona
│   ├── FormAccredito.vue # Form per aggiungere accrediti
│   ├── FormSpesa.vue     # Form per aggiungere spese
│   └── ToastNotification.vue # Sistema notifiche
├── composables/          # Composables Vue 3
│   └── useToast.js      # Gestione toast notifications
├── lib/                 # Librerie e utilities
│   └── supabase.js      # Client e funzioni Supabase
├── utils/               # Utility functions
│   └── cleanDatabase.js # Funzioni admin database
├── style.css            # Design system CSS
└── App.vue              # Componente root
```

## 🎨 Design System

### Color Palette
- **Primary**: `#2563eb` (Blue)
- **Success**: `#10b981` (Green) 
- **Danger**: `#ef4444` (Red)
- **Warning**: `#f59e0b` (Amber)
- **Gray Scale**: 9 tonalità da `#f8fafc` a `#0f172a`

### Typography
- **Font Family**: Inter (fallback system fonts)
- **Font Weights**: 400, 500, 600, 700
- **Font Sizes**: da 0.75rem (12px) a 2.25rem (36px)

### Components
- **Enhanced Buttons**: Pulsanti con hover effects e shadows
- **Enhanced Cards**: Card con hover animations
- **Enhanced Forms**: Form controls con focus states
- **Loading Spinners**: Animazioni di caricamento custom

## 🚀 Installazione e Setup

### Prerequisiti
- Node.js 18+ 
- npm/yarn
- Account Supabase

### Setup Locale
```bash
# Clona il repository
git clone <repository-url>
cd traccia-crediti

# Installa le dipendenze
npm install

# Configura le variabili d'ambiente
cp .env.example .env
# Modifica .env con le tue credenziali Supabase
```

### Variabili d'Ambiente
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Database Schema (Supabase)
```sql
-- Tabella persone
CREATE TABLE persone (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabella transazioni
CREATE TABLE transazioni (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  persona_id UUID REFERENCES persone(id) ON DELETE CASCADE,
  tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('Credito', 'Debito')),
  importo DECIMAL(10,2) NOT NULL,
  descrizione TEXT,
  data TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Avvio Sviluppo
```bash
# Server di sviluppo
npm run dev

# Build per produzione  
npm run build

# Preview build
npm run preview
```

## 📱 Funzionalità Dettagliate

### Dashboard Principale
- **Saldo Complessivo**: Visualizzazione prominente del bilancio totale
- **Lista Persone**: Elenco ordinato per saldo (dal maggiore al minore)
- **Ricerca**: Campo di ricerca real-time per filtrare persone
- **Quick Actions**: Pulsanti rapidi per aggiungere spese/accrediti

### Gestione Transazioni
- **Form Intelligenti**: Validazione real-time e UX ottimizzata
- **Persone Dinamiche**: Possibilità di aggiungere nuove persone al volo
- **Custom Selectors**: Dropdown ottimizzati per mobile
- **Toast Feedback**: Conferme immediate delle operazioni

### Mobile Optimization
- **Responsive Design**: Layout ottimizzato per tutti i device
- **Touch-Friendly**: Elementi touch appropriatamente dimensionati
- **Viewport Management**: Dropdown che non escono dal viewport
- **Performance**: Lazy loading e ottimizzazioni varie

## 🔧 Personalizzazione

### Estendere i Colori
```css
:root {
  --color-custom: #your-color;
  --color-custom-hover: #your-hover-color;
  --color-custom-light: #your-light-color;
}
```

### Aggiungere Nuovi Componenti
```vue
<!-- Esempio nuovo componente -->
<template>
  <div class="card-enhanced">
    <!-- Contenuto -->
  </div>
</template>

<script setup>
// Logica componente
</script>

<style scoped>
/* Stili componente */
</style>
```

## 🤝 Contribuire

1. Fork del progetto
2. Crea un branch per la feature (`git checkout -b feature/AmazingFeature`)
3. Commit delle modifiche (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Apri una Pull Request

## 📄 Licenza

Questo progetto è distribuito sotto licenza MIT. Vedi `LICENSE` per maggiori informazioni.

## 🙏 Ringraziamenti

- **Vue.js Team** per il fantastico framework
- **Bootstrap Team** per il design system
- **Supabase** per il backend-as-a-service
- **Bootstrap Icons** per le icone vettoriali
- **Vite** per il build tool velocissimo

---

*Sviluppato con ❤️ utilizzando Vue.js 3 e tecnologie moderne*