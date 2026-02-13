<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <RouterView />
</template>

<style>
/* Global styles to ensure full screen and reset */
html, body, #app {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden; /* Prevent scrolling for the immersive experience */
  font-family: 'Heebo', 'Rubik', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  direction: rtl;
}
</style>
