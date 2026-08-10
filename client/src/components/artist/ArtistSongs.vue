<template>
  <section>
    <div class="top-bar">
      <div class="title">
        <span style="color: white">{{ artistInfo.artistName }}</span> Songs
      </div>
    </div>
    <div class="table">
      <div v-if="artistInfo.allSongs.length > 0">
        <ul
          v-for="(song, index) in batch(
            artistInfo.allSongs
              .slice()
              .sort((a, b) => b.popularity - a.popularity)
          )[page]"
          :key="index"
        >
          <li @click="$router.push(`/song/${song._id}`)">
            <div class="index">{{ index + 1 + page * 10 }}</div>
            <div class="cover">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg"
                alt=""
                style="height: 2.5rem"
              />
            </div>
            <div class="id">{{ song.name }}</div>
            <div class="popularity-score">{{ song.popularity }}</div>
          </li>
        </ul>
      </div>
      <div v-else style="display: flex; justify-content: center">
        No songs found
      </div>
    </div>
    <div class="arrows">
      <i
        class="fa-solid fa-chevron-left"
        @click="
          () => {
            if (page > 0) page--;
          }
        "
      ></i>
      {{ page + 1 }}
      <i
        class="fa-solid fa-chevron-right"
        @click="
          () => {
            if (
              page <
              (artistInfo.allSongs.length - (artistInfo.allSongs.length % 10)) /
                10
            )
              page++;
          }
        "
      ></i>
    </div>
  </section>
</template>
<script>
/**
 * Component for showing all the songs of an artist
 */
export default {
  data() {
    return {
      page: 0,
    };
  },
  props: ["artistInfo"],
  methods: {
    batch(songs, batchSize = 10) {
      let batches = [];
      for (let i = 0; i < songs.length; i += batchSize) {
        batches.push(songs.slice(i, i + batchSize));
      }
      return batches;
    },
  },
};
</script>
<style scoped>
.title {
  font-size: 28px;
  font-weight: bold;
  color: #1db954;
  margin-bottom: 1rem;
}

.year {
  font-size: 28px;
  font-weight: bold;
  color: white;
  background-color: transparent;
  border: none;
  width: 70px;
}

input:focus {
  outline: none;
}

.top-bar {
  display: flex;
  justify-content: space-between;
}

.table {
  background-color: #212121;
  border-radius: 1rem;
  padding: 1rem 1rem;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

li {
  height: 4rem;
  display: flex;
  align-items: center;
}

li:hover {
  cursor: pointer;
  background-color: #535353;
  border-radius: 1rem;
}
.index {
  width: 2rem;
  display: flex;
  justify-content: center;
}

.id {
  width: 100%;
}

.cover {
  width: 5rem;
  display: flex;
  justify-content: center;
}
.popularity-score {
  width: 2rem;
}

.change:hover {
  cursor: pointer;
}

.fa-chevron-left:hover,
.fa-chevron-right:hover {
  cursor: pointer;
}

.arrows {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
}
</style>