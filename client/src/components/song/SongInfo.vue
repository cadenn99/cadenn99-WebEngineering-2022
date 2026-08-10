<template>
  <section>
    <ul>
      <li>
        Release date:
        {{ new Date(songInfo.date).toLocaleDateString("en-GB") }}
      </li>
      <li>
        Popularity score:
        {{ songInfo.popularity }}
      </li>
    </ul>
  </section>
</template>
<script>
/**
 * Component for rendering some information about a song
 */
export default {
  props: ["songInfo"],
};
</script>
<style scoped>
section {
  background-color: #212121;
  border-radius: 1rem;
  padding: 1rem 1rem;
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

@media (max-width: 768px) {
  section {
    display: none;
  }
}
</style>