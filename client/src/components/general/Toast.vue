<template>
  <section
    v-if="message"
    :style="{
      'background-color': statusGood ? 'rgba(29, 185, 84, 1)' : '#b91d1d',
    }"
  >
    <i class="fa-solid fa-triangle-exclamation" v-if="!statusGood"></i>
    <i class="fa-regular fa-circle-check" v-else></i>
    <p>{{ message }}</p>
  </section>
</template>
<script>
/**
 * Toast for notification of events
 */
import { bus } from "@/main.js";
export default {
  data() {
    return {
      message: "",
      statusGood: true,
    };
  },
  created() {
    bus.$on("openToast", (e) => {
      this.message = e?.message || "Something went wrong";
      this.statusGood = e?.statusGood || false;
      setTimeout(() => {
        this.message = "";
      }, 5000);
    });
  },
};
</script>
<style scoped>
section {
  padding: 1rem;
  border-radius: 0.5rem;
  display: flex;
  gap: 1rem;
  align-items: center;
  font-size: 18px;
}

p {
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
}
</style>