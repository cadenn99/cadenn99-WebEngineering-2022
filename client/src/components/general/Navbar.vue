<template>
  <div class="outer-nav">
    <nav>
      <!-- Logo -->
      <router-link to="/">
        <img src="@/assets/spotify_logo.png" alt="" />
      </router-link>

      <!-- Toast -->
      <Toast class="toast" />

      <!-- Links left -->
      <div class="right">
        <router-link :to="{ name: 'Rest' }">
          <i class="fa-solid fa-code"></i>
        </router-link>
        <i class="fa-solid fa-plus" @click="bus.$emit('openAdd', true)"></i>
      </div>
    </nav>

    <Add />
  </div>
</template>
<script>
/**
 * Navbar
 */
import { bus } from "@/main.js";
export default {
  data() {
    return {
      bus,
    };
  },
  components: {
    Add: () => import("@/components/add/Form.vue"),
    Toast: () => import("@/components/general/Toast.vue"),
  },
};
</script>
<style scoped>
nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0 auto;
  margin-top: 1rem;
  background-color: #121212;
  padding: 0.5rem 0;
  position: relative;
}

img {
  height: 2rem;
}

.right {
  display: flex;
  gap: 2rem;
}

.fa-plus,
.fa-code {
  font-size: 20px;
  border-radius: 50%;
}

.fa-plus:hover,
.fa-code:hover {
  box-shadow: 0 0 40px rgba(29, 185, 84, 1);
  color: rgba(29, 185, 84, 1);
  background: radial-gradient(rgba(29, 185, 84, 0.2), rgba(29, 185, 84, 0.1));
  cursor: pointer;
}

.toast {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

@media (max-width: 1200px) {
}

@media (max-width: 1023px) {
}

@media (max-width: 768px) {
}

@media (max-width: 480px) {
  nav {
    margin-top: 0;
  }
}
</style>