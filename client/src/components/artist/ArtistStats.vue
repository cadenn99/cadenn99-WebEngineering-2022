<template>
  <section class="stats">
    <div class="stat">
      <i class="fa-solid fa-fire-flame-curved fire"></i>
      <p class="song-name">
        {{ artistInfo?.mostPopularSong?.name || "No song" }}
      </p>
    </div>
    <div class="stat">
      <i class="fa-solid fa-bolt bolt"></i>
      <p class="song-name">
        {{ artistInfo?.latestReleaseByDate?.name || "No song" }}
      </p>
    </div>
    <div class="stat">
      <i class="fa-solid fa-hourglass-end hour-glass"></i>
      <p class="song-name">
        {{ artistInfo?.earliestReleaseByDate?.name || "No song" }}
      </p>
    </div>
  </section>
</template>
<script>
/**
 * Cards for most popular song, latest release by date and earliest release by date
 */
export default {
  props: ["artistInfo"],
};
</script>
<style scoped>
.stats {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.stat {
  background-color: rgba(33, 33, 33);
  padding: 1rem;
  border-radius: 1rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.stat:hover {
  cursor: pointer;
  background-color: rgba(83, 83, 83);
}
.fire {
  font-size: 28px;
  box-shadow: 0 0 30px rgb(255, 94, 0);
  background: radial-gradient(rgba(255, 94, 0, 0.5), rgba(255, 94, 0, 0.1));
  color: rgb(255, 94, 0);
  border-radius: 1rem;
}

.bolt {
  font-size: 28px;
  box-shadow: 0 0 30px rgb(132, 0, 255);
  background: radial-gradient(rgba(132, 0, 255, 0.5), rgba(132, 0, 255, 0.1));
  color: rgb(132, 0, 255);
  border-radius: 1rem;
}

.hour-glass {
  font-size: 28px;
  box-shadow: 0 0 30px rgb(139, 58, 3);
  background: radial-gradient(rgba(139, 58, 3, 0.5), rgba(139, 58, 3, 0.1));
  color: rgb(139, 58, 3);
  border-radius: 1rem;
}
p {
  margin: 0;
}

@media (max-width: 1200px) {
}

@media (max-width: 1023px) {
}

@media (max-width: 768px) {
  img {
    left: calc(50% - 5rem);
    top: 80%;
  }
}

@media (max-width: 480px) {
  .stats {
    flex-direction: column;
  }
}
</style>