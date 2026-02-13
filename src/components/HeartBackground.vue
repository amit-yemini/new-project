<script setup>
import { ref, onMounted } from 'vue';

const hearts = ref([]);
const heartCount = 50;

onMounted(() => {
  // Generate static styles once to prevent hydration mismatches or jitter
  hearts.value = Array.from({ length: heartCount }, () => ({
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 5}s`,
    animationDuration: `${Math.random() * 10 + 10}s`, // 10-20s duration
    opacity: Math.random() * 0.5 + 0.3
  }));
});
</script>

<template>
  <div class="heart-bg">
    <div 
      v-for="(style, index) in hearts" 
      :key="index" 
      class="heart"
      :style="style"
    ></div>
  </div>
</template>

<style scoped>
.heart-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #fceff9 0%, #f5d0e3 100%);
  overflow: hidden;
  z-index: -1;
  pointer-events: none;
}

.heart {
  position: absolute;
  top: -10vh; /* Start above screen */
  left: 0;
  
  width: 30px;
  height: 30px;
  display: inline-block;
  
  /* Modern pure CSS heart using rotation */
  background-color: rgb(255, 105, 180); /* Solid color, no alpha */
  transform: rotate(-45deg);
  
  /* Animation */
  animation: float linear infinite;
}

.heart::before,
.heart::after {
  content: "";
  position: absolute;
  width: 30px;
  height: 30px;
  background-color: rgb(255, 105, 180); /* Solid color, no alpha */
  border-radius: 50%;
}

.heart::before {
  top: -15px;
  left: 0;
}

.heart::after {
  top: 0;
  left: 15px;
}

@keyframes float {
  0% {
    /* Start well below the screen */
    transform: translateY(120vh) rotate(-45deg) scale(0.5);
    opacity: 0;
  }
  20% {
    opacity: 0.8;
  }
  80% {
    opacity: 0.8;
  }
  100% {
    /* End well above the screen */
    transform: translateY(-20vh) rotate(-45deg) scale(1.2);
    opacity: 0;
  }
}
</style>
