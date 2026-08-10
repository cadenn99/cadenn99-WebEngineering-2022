<template>
  <main>
    <!-- Navbar -->
    <Navbar />

    <!-- Hero -->
    <Hero />

    <!-- Top 100 -->
    <TopHundred />
  </main>
</template>
<script>
/**
 * Homepage
 */
export default {
  components: {
    Navbar: () => import("@/components/general/Navbar.vue"),
    Hero: () => import("@/components/index/Hero.vue"),
    TopHundred: () => import("@/components/index/TopHundred.vue"),
    Footer: () => import("@/components/general/Footer.vue"),
  },
  beforeCreate() {
    document.title = "Searchify | Home";
  },
};
</script>
<style scoped>
main {
  width: 1200px;
  margin: 0 auto;
}

@media (max-width: 1200px) {
  main {
    width: 1024px;
  }
}

@media (max-width: 1023px) {
  main {
    width: 769px;
  }
}

@media (max-width: 768px) {
  main {
    width: 481px;
  }
}

@media (max-width: 480px) {
  main {
    width: calc(100% - 1rem);
    padding: 0.5rem;
  }
}
</style>