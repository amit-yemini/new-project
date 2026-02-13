<script setup>
import HeartBackground from '../components/HeartBackground.vue';
import QuestionCard from '../components/QuestionCard.vue';
</script>

<template>
  <main class="home">
    <HeartBackground />
    <QuestionCard />
  </main>
</template>

<style scoped>
.home {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  position: relative;
}
</style>
