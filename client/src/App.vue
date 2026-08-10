<template>
  <div id="app">
    <router-view style="margin-bottom: 1rem" />

    <Footer style="margin-top: auto" />
  </div>
</template>
<script>
export default {
  components: {
    Footer: () => import("@/components/general/Footer.vue"),
  },
};
</script>
<style>
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@800&display=swap");

/* Updated */
* {
  font-family: "Montserrat", sans-serif;
  color: white;
}

#app,
body,
html {
  background-color: #121212;
  padding: 0;
  margin: 0;
  overflow-x: hidden;
}

html {
  scrollbar-gutter: stable;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
