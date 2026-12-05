<template>
  <div role="main" class="app d-flex flex-column">
    <Embed
      v-if="polishes.length > 0"
      :allPolishes="polishes" 
    />
    <Spinner v-if="showSpinner"/>
  </div>
</template>

<script>
import Spinner from './components/Spinner.vue'
import Embed from './components/Embed.vue'
import polishData from './data/polishes.json'

export default {
  name: 'EmbedApp',
  components: {
    Spinner,
    Embed,
  },
  data: function() {
    return {
      polishes: [],
      showSpinner: true
    }
  },
  created() {
    setTimeout(this.loadData, 0);
  },
  methods: {
    loadData() {
      this.polishes = polishData;
      this.showSpinner = false;
    }
  }
}
</script>

<style>
html {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

html::-webkit-scrollbar { 
  display: none;
}

html, body, .app {
  width: 100%;
  width: 100dvw;
  height: 100%;
  height: 100dvh;
  background-color: #f4f4f7;
}

.hide-sm {
  display: none !important;
}

@media (width < 576px) {
  .hide-xs {
    display: none !important;
  }
  
  .hide-sm {
    display: block !important;
  }
}

.line-height-small {
  line-height: 1.2 !important;
}

.btn-group {
  background-color: #fff;
}

.tooltip-inner {
  background-color: var(--primary) !important;
}

.tooltip .arrow::before {
  border-top-color: var(--primary) !important;
  border-bottom-color: var(--primary) !important;
}
</style>
