<template>
  <div class="polish text-center">
    <div :id="'tooltip-target-' + polish.id" class="circle mx-2">
      <img-comparison-slider v-if="polish.suffix && polish.suffix != '-magnet'" class="w-100">
        <b-img 
          slot="before" 
          :src="getImage(polish, polish.suffix)" 
          :alt="polish.id + ' state one'" 
          :blank-color="placeholderColor"
          @error="handleImageError" 
          fluidGrow
        />
        <b-img 
          slot="after" 
          :src="getImage(polish)" 
          :alt="polish.id + ' state two'" 
          :blank-color="placeholderColor"
          @error="handleImageError"
          fluidGrow
        />
        <font-awesome-icon 
          slot="handle" 
          :icon="getIcon(polish.suffix)" 
          :class="['sliderHandle', getIcon(polish.suffix) == 'moon' ? 'ml-1' : '']" 
        />
      </img-comparison-slider>
      <b-img
        v-else
        :src="getImage(polish)" 
        :alt="polish.id" 
        :blank-color="placeholderColor"
        @error="handleImageError"
        fluidGrow
      />
    </div>
    <div class="mt-1 mb-3 line-height-small">{{ polish.id }}</div>
    <b-tooltip :target="'tooltip-target-' + polish.id" triggers="hover" @hide="hideOrRemoveParent">
      <strong v-if="polish.type != 'Topper'">Type: {{ polish.type }}</strong>
      <br v-if="polish.type != 'Topper'" />{{ polish.description || polish.color }}
      <span v-if="polish.type == 'Topper'">over a {{ polish.base == '32' ? 'black': 'white' }} creme</span>
    </b-tooltip>
  </div>
</template>

<script>
export default {
  name: 'EmbedPolish',
  props: [
    'polish'
  ],
  methods: {
    getImage(polish, suffix = '') {
      const polishId = polish.type == 'Topper' ? polish.base : polish.id;
      const finishId = polish.type == 'Topper' ? polish.id : import.meta.env.VITE_GLOSSY;
      return new URL(`../assets/images/polishes/${polishId}/${finishId}${suffix}${import.meta.env.VITE_EXTENSION}`, import.meta.url).href;
    }
  } 
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.circle {
  width: auto; 
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
}

.circle > img {
  width: 410% !important;
  max-width: none !important;
  position: relative;
  top: var(--offset, 0);
  left: 5px;
}

img-comparison-slider {
  --divider-color: var(--dark);
  --handle-size: 1.25rem;
  --handle-opacity: 1;
  --handle-opacity-active: 1;
  outline: none;
  cursor: pointer;
}

img-comparison-slider img {
  transform: translate(5px, var(--offset, 0)) scale(4.1);
}

.sliderHandle {
  color: var(--dark);
  height: 1.25rem;
}
</style>
