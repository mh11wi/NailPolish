<template>
  <div class="container-fluid h-100">
    <div class="row position-relative h-100">
      <div class="col-8 col-sm-4 col-xl-3 filtersColumn mh-100">
        <div class="hide-sm">
          <div class="row align-items-center mb-3">
            <div class="col-6 text-left">
              <b-button variant="primary" @click="hideMobileFilters" aria-label="Hide filters">
                <span class="mr-2">Close</span> 
                <font-awesome-icon icon="times"/>
              </b-button>
            </div>
            <div class="col-6 text-right pr-4">
              <b-button 
                variant="link" 
                size="sm" 
                class="px-1 py-0 text-secondary-underline"
                @click="clearFilters"
              >
                Clear all
              </b-button>
            </div>
          </div>
        </div>
        <div class="row align-items-center mb-3 hide-xs">
          <div class="col-6 text-left">
            <b-form-radio-group buttons button-variant="outline-primary" v-model="toggle" :options="options" />
          </div>
          <div class="col-6 text-right pr-4 d-none d-lg-block">
            <b-button 
              variant="link" 
              size="sm" 
              class="px-1 py-0 text-secondary-underline"
              @click="clearFilters"
            >
              Clear all
            </b-button>
          </div>
        </div>
        <div class="row filters">
          <div class="col">
            <FilterList v-show="toggle == 'polish'" ref="type" class="mb-2" label="Type" filter="type" :collection="polishes" @updatePolishList="filterPolishList"/>
            <FilterList v-show="toggle == 'polish'" ref="color" class="mb-0" label="Colour" filter="colorFamily" :collection="polishes" @updatePolishList="filterPolishList"/>
            <FilterList v-show="toggle == 'topper'" ref="topperType" class="mb-2" label="Type" filter="subType" :collection="toppers" @updatePolishList="filterTopperList"/>
            <FilterList v-show="toggle == 'topper'" ref="topperColor" class="mb-0" label="Colour" filter="colorFamily" :collection="toppers" @updatePolishList="filterTopperList"/>
          </div>
        </div>
      </div>
      <div class="col-12 col-sm-8 col-xl-9 polishColumn mh-100">
        <div class="filtersToggle mb-3 hide-sm">
          <div class="d-flex justify-content-between align-items-center">
            <b-button variant="primary" @click="showMobileFilters" aria-label="Show filters">
              <span class="mr-2">Filter</span> 
              <font-awesome-icon icon="filter" size="lg"/>
            </b-button>
            <b-form-radio-group buttons button-variant="outline-primary" v-model="toggle" :options="options" />
          </div>
        </div>
        <div v-show="toggle == 'polish' && displayedPolishes.length === 0">
          No polishes found! Try adjusting your filters.
        </div>
        <div v-show="toggle == 'polish' && displayedPolishes.length > 0" class="polishList">
          <b-row cols="4" cols-md="5" cols-lg="6" cols-xl="8" class="px-2">
            <EmbedPolish 
              v-for="(polish, index) in polishes" 
              v-show="displayedPolishes.some(p => p.id === polish.id)"
              :key="index" 
              :polish="polish" 
              :style="{'--offset': (polish.offset || 0) + '%'}"
            />
          </b-row>
        </div>
        <div v-show="toggle == 'topper' && displayedToppers.length === 0">
          No toppers found! Try adjusting your filters.
        </div>
        <div v-show="toggle == 'topper' && displayedToppers.length > 0" class="polishList">
          <b-row cols="4" cols-md="5" cols-lg="6" cols-xl="8" class="px-2">
            <EmbedPolish 
              v-for="(topper, index) in toppers" 
              v-show="displayedToppers.some(p => p.id === topper.id)"
              :key="index" 
              :polish="topper" 
              :style="{'--offset': (topper.offset || 0) + '%'}"
            />
          </b-row>
        </div>
      </div>
      <div class="filtersOverlay" @click="hideMobileFilters"></div>
    </div>
  </div>
</template>

<script>
import FilterList from './FilterList.vue'
import EmbedPolish from './EmbedPolish.vue'

export default {
  name: 'Embed',
  components: {
    FilterList,
    EmbedPolish
  },
  props: [
    'allPolishes',
  ],
  data: function() {
    return {
      typeFilters: [],
      colorFilters: [],
      displayedPolishes: [],
      topperTypeFilters: [],
      topperColorFilters: [],
      displayedToppers: [],
      includeDestashed: false,
      toggle: 'polish',
      options: [
        { text: 'Polishes', value: 'polish' },
        { text: 'Toppers', value: 'topper' }
      ]
    }
  },
  mounted: function() {
    this.updateDisplayedPolishes();
    this.updateDisplayedToppers();
    
    document.querySelectorAll('.polishList').forEach((element) => {
      element.addEventListener('scroll', this.hideAllTooltips);
    });
    window.addEventListener('resize', this.hideAllTooltips);
  },
  computed: {
    polishes: function() {
      const exclusions = ['104', '272', '328', '547', '548', '549', '550', '551'];
      return this.allPolishes.filter(polish => polish.type != 'Topper' && !exclusions.includes(polish.id)).sort((a, b) => b.id - a.id);
    },
    
    toppers: function() {
      const exclusions = ['1', '2', '151', '237', '477'];
      return this.allPolishes.filter(polish => polish.type == 'Topper' && !exclusions.includes(polish.id)).sort((a, b) => b.id - a.id);
    }
  },
  methods: {
    doesPolishSatisfyDestashed(polish) {
      return this.includeDestashed ? true : !polish.destashed;
    },
	
    updateDisplayedPolishes() {
      const doesSatisfy = (polish) => (
        this.doesPolishSatisfyFilters(polish) && 
        this.doesPolishSatisfyDestashed(polish)
      );
      this.displayedPolishes = this.polishes.filter(doesSatisfy);
    },
  
    doesPolishSatisfyFilters(polish) {
      return (
        (this.typeFilters.length == 0 || this.typeFilters.includes(polish.type)) &&
        (this.colorFilters.length == 0 || this.colorFilters.includes(polish.colorFamily))
      );
    },
    
    filterPolishList(filter, values) {
      if (filter == 'type') {
        this.typeFilters = values;
      } else {
        this.colorFilters = values;
      }
      this.updateDisplayedPolishes();
    },
    
    doesTopperSatisfyDestashed(topper) {
      return this.includeDestashed ? true : !topper.destashed;
    },
	
    updateDisplayedToppers() {
      const doesSatisfy = (topper) => (
        this.doesTopperSatisfyFilters(topper) && 
        this.doesTopperSatisfyDestashed(topper)
      );
      this.displayedToppers = this.toppers.filter(doesSatisfy);
    },
  
    doesTopperSatisfyFilters(topper) {
      return (
        (this.topperTypeFilters.length == 0 || this.topperTypeFilters.includes(topper.subType)) &&
        (this.topperColorFilters.length == 0 || this.topperColorFilters.includes(topper.colorFamily))
      );
    },
    
    filterTopperList(filter, values) {
      if (filter == 'subType') {
        this.topperTypeFilters = values;
      } else {
        this.topperColorFilters = values;
      }
      this.updateDisplayedToppers();
    },
    
    showMobileFilters() {
      document.querySelector('.filtersColumn').style.display = 'block';
      document.querySelector('.filtersOverlay').style.display = 'block';
    },
    
    hideMobileFilters() {
      document.querySelector('.filtersColumn').style.display = 'none';
      document.querySelector('.filtersOverlay').style.display = 'none';
    },
	
    clearFilters() {
      this.$refs.type.clear();
      this.$refs.color.clear();
      this.$refs.topperType.clear();
      this.$refs.topperColor.clear();
    },
    
    hideAllTooltips() {
      this.$root.$emit('bv::hide::tooltip');
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.filtersColumn {
  padding-top: 1rem;
  padding-bottom: 1rem;
  border-right: solid 1px #adb5bd;
  overflow-y: auto;
}

@media (width < 576px) {
  .filtersColumn {
    height: 100%;
    position: absolute;
    background-color: #f4f4f7;;
    z-index: 20;
    display: none;
  }
}

@media (min-width: 576px) {
  .filtersColumn {
    display: block !important;
  }
  
  .filtersOverlay {
    display: none !important;
  }
}

.filtersOverlay {
  display: none;
  position: absolute;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 19;
}

.polishColumn {
  padding-top: 1rem;
  border-left: solid 1px #adb5bd;
  margin-left: -1px;
  overflow: hidden;
}

.filtersToggle {
  border-bottom: 1px solid #adb5bd;
  margin: -1rem;
  padding: 1rem;
}

.polishList {
  overflow-x: hidden;
  overflow-y: auto;
  max-height: calc(100% + 2rem);
  margin: -1rem;
  padding: 1rem;
}

@media (width < 576px) {
  .polishList {
    max-height: calc(100% - 2rem);
  }
}

:deep(.text-secondary-underline) {
  color: var(--secondary);
  text-decoration: underline;
}

:deep(.text-secondary-underline:hover) {
  color: var(--dark);
  text-decoration: underline;
}
</style>
