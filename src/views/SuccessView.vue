<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import confetti from 'canvas-confetti';
import HeartBackground from '../components/HeartBackground.vue';

const router = useRouter();

const launchConfetti = () => {
  const duration = 3000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  const randomInRange = (min, max) => Math.random() * (max - min) + min;

  const interval = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    // since particles fall down, start a bit higher than random
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);
};

onMounted(() => {
  launchConfetti();
});

const goBack = () => {
  router.push('/');
};
</script>

<template>
  <div class="success">
    <HeartBackground />
    <div class="content">
      <h1 class="yay">יששש! ❤️</h1>
      <p class="message">ידעתי שתגידי כן!</p>
      <button @click="goBack" class="reset-btn">לשאול שוב</button>
      <div class="bears">
        <!-- Optional: Add cute gifs or images via url if requested, but text is fine for now -->
        🧸💕
      </div>
    </div>
  </div>
</template>

<style scoped>
.success {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  text-align: center;
  position: relative;
}

.content {
  background: rgba(255, 255, 255, 0.85);
  padding: 4rem;
  border-radius: 30px;
  box-shadow: 0 10px 40px rgba(255, 105, 180, 0.3);
  backdrop-filter: blur(8px);
  animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.yay {
  font-size: 5rem;
  color: #ff3366;
  margin: 0;
  text-shadow: 2px 2px 0px #fff, 4px 4px 0px rgba(0,0,0,0.1);
}

.message {
  font-size: 2rem;
  color: #c2185b;
  margin: 1rem 0;
}

.bears {
  font-size: 4rem;
  margin-top: 1rem;
}

.reset-btn {
  margin-top: 2rem;
  background: white;
  border: 2px solid #ff3366;
  color: #ff3366;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s;
}

.reset-btn:hover {
  background: #ff3366;
  color: white;
}

@keyframes popIn {
  from { transform: scale(0.5); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
</style>
