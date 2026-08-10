<template>
  <main>
    <!-- Navbar -->
    <Navbar />

    <!-- Description -->
    <Description style="margin-top: 3rem" />

    <!-- Functionality -->
    <Functionality request-type="GET" route="/allSongs" />

    <!-- Functionality -->
    <Functionality request-type="DELETE" route="/allSongs" />
  </main>
</template>
<script>
/**
 * Page with all the functions I wasn't sure how to implement in a nice way
 */
export default {
  components: {
    Navbar: () => import("@/components/general/Navbar.vue"),
    Description: () => import("@/components/rest/Description.vue"),
    Functionality: () => import("@/components/rest/Functionality.vue"),
  },
  beforeCreate() {
    document.title = "Searchify | Rest";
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

  .artist-stats {
    margin-top: 10rem;
  }
}

@media (max-width: 480px) {
  main {
    width: calc(100% - 1rem);
    padding: 0.5rem;
  }
}
</style>