<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import confetti from 'canvas-confetti';

const router = useRouter();
// const noBtnStyle = ref({
//   position: 'relative',
//   top: '0px',
//   left: '0px'
// });

const noBtn = ref(null); // Reference to the DOM element
const noBtnStyle = ref({});

const moveNoButton = () => {
  // 1. Get the actual dimensions of the button (or default to reasonable estimates if not rendered yet)
  const btnWidth = noBtn.value ? noBtn.value.offsetWidth : 100;
  const btnHeight = noBtn.value ? noBtn.value.offsetHeight : 50;

  // 2. Calculate the safe boundaries relative to the CENTER of the screen
  // The button will be fixed at 50% 50%, so (0,0) translation is center.
  // We need to know how far it can travel to the left (-x), right (+x), top (-y), and bottom (+y).
  
  const halfWidth = window.innerWidth / 2;
  const halfHeight = window.innerHeight / 2;
  
  // Safe distance = (Half Screen Dimension) - (Half Button Dimension) - (Margin)
  const maxOffsetX = halfWidth - (btnWidth / 2) - 20; // 20px margin
  const maxOffsetY = halfHeight - (btnHeight / 2) - 20;

  // 3. Generate random offsets within permissible range [-max, +max]
  const randomX = (Math.random() * maxOffsetX * 2) - maxOffsetX;
  const randomY = (Math.random() * maxOffsetY * 2) - maxOffsetY;

  console.log(`Moving to offset: ${Math.round(randomX)}, ${Math.round(randomY)} (Max: ${Math.round(maxOffsetX)}, ${Math.round(maxOffsetY)})`);

  noBtnStyle.value = {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: `translate(${randomX}px, ${randomY}px)`, // Move relative to center
    zIndex: '9999',
    transition: 'all 0.3s ease'
  };
};

const handleYes = () => {
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
  });
  setTimeout(() => {
    router.push('/success');
  }, 1000);
};
</script>

<template>
  <div class="card">
    <h1 class="question">האם תצאי איתי?</h1>
    <div class="actions">
      <button class="btn yes-btn" @click="handleYes">כן! <span class="heart-icon">❤️</span></button>
      <button 
        ref="noBtn"
        class="btn no-btn" 
        :style="noBtnStyle" 
        @click="moveNoButton"
      >
        לא
      </button>
    </div>
  </div>
</template>

<style scoped>
.card {
  background: rgba(255, 255, 255, 0.2); /* Much more transparent */
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 90%;
  width: 500px;
  backdrop-filter: blur(10px); /* Stronger blur for readability */
  border: 2px solid rgba(255, 204, 213, 0.5); /* Semi-transparent border */
}

.question {
  color: #ff3366;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  font-family: 'Comic Sans MS', 'Snell Roundhand', cursive, sans-serif; /* Playful font */
}

.actions {
  display: flex;
  justify-content: center;
  gap: 2rem;
  position: relative; /* Context for button to pop out of if needed, though we use fixed/absolute for NO */
  min-height: 80px; /* Space for buttons */
}

.btn {
  padding: 1rem 2.5rem;
  font-size: 1.2rem;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  font-weight: bold;
  transition: transform 0.2s;
}

.yes-btn {
  background-color: #ff3366;
  color: white;
  box-shadow: 0 4px 15px rgba(255, 51, 102, 0.4);
}

.yes-btn:hover {
  transform: scale(1.1);
  background-color: #ff0040;
}

.no-btn {
  background-color: #e0e0e0;
  color: #555;
  /* Initial relative positioning handled by default flow, overridden by inline style */
}

.heart-icon {
  margin-right: 0.5rem; /* RTL spacing */
  margin-left: 0;
  filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.8)); /* White glow to stand out */
  font-size: 1.4rem; /* Slightly larger */
  vertical-align: middle;
}
</style>
