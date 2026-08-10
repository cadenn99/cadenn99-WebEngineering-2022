<template>
  <section>
    <!-- Image -->
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg"
      alt=""
    />

    <!-- Info -->
    <div class="info">
      <div class="title-edit">
        <h1>{{ truncate(songInfo?.name.toUpperCase() ?? "Loading...") }}</h1>
        <div class="actions">
          <i class="fa-solid fa-pen" @click="bus.$emit('editSong', true)"></i>
          <i class="fa-solid fa-trash" @click="removeSong"></i>
        </div>
      </div>
      <p>by</p>
      <ul v-if="songInfo ?? false">
        <li
          v-for="(artist, index) in filterArtists"
          :key="index"
          @click="$router.push(`/artist/${artist._id}`)"
        >
          <i class="fa-solid fa-user"></i>
          {{ artist.artistName }}
          <i class="fa-solid fa-chevron-right" style="margin-left: auto"></i>
        </li>
      </ul>
      <button @click="page++" v-show="(songInfo?.artists.length ?? 0) > 3">
        <i class="fa-solid fa-chevron-down"></i>
      </button>
    </div>
  </section>
</template>
<script>
/**
 * Hero section for the song page
 */
import { deleteSong, truncate } from "@/utils/utils.js";
import { bus } from "@/main.js";
export default {
  data() {
    return {
      page: 0,
      bus,
    };
  },
  props: ["songInfo"],
  computed: {
    filterArtists() {
      if (this.page * 3 > this.songInfo?.artists.length - 1 ?? 0) {
        this.page = 0;
      }
      return (
        this.songInfo?.artists.slice(this.page * 3, this.page * 3 + 3) ?? []
      );
    },
  },
  methods: {
    truncate,
    async removeSong() {
      try {
        await deleteSong(this.$route.params.id);

        bus.$emit("openToast", { message: "Deleted Song", statusGood: true });
      } catch (err) {
        bus.$emit("openToast", { message: err.message, statusGood: false });
      } finally {
        this.$router.push("/");
      }
    },
  },
};
</script>
<style scoped>
button {
  width: calc(200px + 1rem);
  padding: 0.5rem;
  border-radius: 0.5rem;
  border: none;
  background-color: transparent;
  margin-top: -0.25rem;
}

button:hover {
  cursor: pointer;
}

button > i {
  color: black;
}

.title-edit {
  display: flex;
  gap: 1rem;
}
.actions {
  display: flex;
  gap: 1rem;
  margin-left: auto;
  height: 100%;
  align-items: flex-start;
  margin-top: 0.5rem;
}

i {
  font-size: 18px;
}

i:hover {
  cursor: pointer;
  color: rgba(29, 185, 84, 1);
}
h1 {
  margin: 0;
  font-size: 36px;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
}

section {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: linear-gradient(
      -130deg,
      rgba(18, 18, 18, 1),
      rgba(29, 185, 84, 0.9)
    ),
    url("https://png.pngtree.com/background/20211217/original/pngtree-note-purple-musical-notation-smudges-the-background-picture-image_1589090.jpg");
  background-repeat: no-repeat;
  background-position: bottom;
  background-size: cover;
  border-radius: 1rem;
  max-height: calc(200px + 2rem);
}

img {
  background-color: #212121;
  border-radius: 1rem;
  padding: 1rem;
  height: 200px;
}

p {
  margin: 0;
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex-wrap: wrap;
}

li {
  padding: 0.5rem;
  border-radius: 0.5rem;
  background-color: #212121;
  display: flex;
  gap: 1rem;
  width: 200px;
}

li:hover {
  cursor: pointer;
  background-color: white;
  color: #212121;
}

li:hover > i {
  color: black;
}

@media (max-width: 1200px) {
}

@media (max-width: 1023px) {
}

@media (max-width: 768px) {
  section {
    flex-direction: column;
    position: relative;
  }

  .info {
    position: absolute;
    bottom: -10%;
    left: 0%;
    transform: translateY(100%);
  }

  .actions {
    height: 100%;
    align-items: flex-start;
  }
  button > i {
    color: white;
  }
}

@media (max-width: 480px) {
}
</style>