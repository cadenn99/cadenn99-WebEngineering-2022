<template>
  <section class="hero" ref="hero">
    <!-- Search bar -->
    <div class="search" tabindex="0">
      <div class="search-bar">
        <h1 class="hero-text" style="z-index: 1">
          Discover New Music on Spotify
        </h1>
        <img
          src="@/assets/v_3.svg"
          alt=""
          class="blob"
          style="bottom: -400%; left: 0%"
        />
        <img
          src="@/assets/v_3.svg"
          alt=""
          class="blob"
          style="bottom: 0%; right: +100%"
        />
        <img
          src="@/assets/v_3.svg"
          alt=""
          class="blob"
          style="bottom: -100%; right: -100%"
        />
        <input
          type="text"
          placeholder="Search song or artist"
          v-model="query"
          style="margin-top: 1rem"
          @input="
            () => {
              debouncedQuery(search, query);
            }
          "
        />
        <i
          class="fa-solid fa-magnifying-glass"
          @click="() => search(this.query)"
        ></i>
      </div>

      <!-- Search results -->
      <div class="search-results" v-if="query">
        <p class="label">Artists</p>
        <div v-if="artists.length > 0">
          <ul v-for="(artist, index) in artists" :key="index">
            <li
              class="search-item"
              @click="$router.push(`/artist/${artist._id}`)"
              v-if="index < 5"
            >
              <i class="fa-solid fa-user"></i>
              {{ truncate(artist.artistName) }}
            </li>
          </ul>
        </div>
        <div
          v-else
          style="color: white; display: flex; justify-content: center"
        >
          No Artists Found
        </div>
        <p class="label">Songs</p>
        <div v-if="songs.length > 0">
          <ul v-for="(song, index) in songs" :key="index">
            <li
              class="search-item"
              @click="$router.push(`/song/${song._id}`)"
              v-if="index < 5"
            >
              <i class="fa-solid fa-music"></i>
              {{ truncate(song.name) }}
            </li>
          </ul>
        </div>
        <div
          v-else
          style="color: white; display: flex; justify-content: center"
        >
          No song Found
        </div>
      </div>
    </div>
  </section>
</template>
<script>
/**
 * Hero section for the index page with search bar
 */
import axios from "axios";
import _ from "lodash";
import { truncate } from "@/utils/utils.js";
import { bus } from "@/main.js";
export default {
  data() {
    return {
      query: "",
      artists: [],
      songs: [],
      heroWidthVar: "1200px",
    };
  },
  components: {
    Navbar: () => import("@/components/general/Navbar.vue"),
  },
  methods: {
    truncate,
    async search(query) {
      if (!query) return;
      const response = await Promise.all([
        axios.get(
          `${process.env.VUE_APP_BASE_URL}/artists/findByName?artistName=${query}`
        ),
        axios.get(
          `${process.env.VUE_APP_BASE_URL}/songs/findByName?songName=${query}`
        ),
      ]);

      this.artists = response[0].data;
      this.songs = response[1].data;
    },
    debouncedQuery: _.debounce(async (callback, args) => {
      callback(args);
    }, 500),
  },
  mounted() {
    bus.$on("openAdd", () => (this.query = ""));
  },
};
</script>
<style scoped>
.blob {
  position: absolute;
}

.hero-text {
  display: flex;
  justify-content: center;
  font-weight: bold;
  font-size: 48px;
  position: absolute;
  top: -200%;
  left: 50%;
  margin: 0;
  width: 1200px;
  transform: translateX(-50%);
  text-align: center;
}

.hero {
  height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

.search {
  display: flex;
  flex-direction: column;
  position: relative;
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 1rem;
}

::placeholder {
  color: white;
  opacity: 1;
}

input {
  background-color: #212121;
  color: white;
  position: relative;
  border: none;
  width: 400px;
  padding: 1rem;
  border-radius: 2rem;
  box-shadow: 0 0 40px rgba(29, 185, 84, 1);
}

input:focus {
  outline: none;
  box-shadow: 0 0 45px rgba(29, 185, 84, 1);
}

.fa-magnifying-glass {
  color: white;
  border: none;
  position: absolute;
  right: 4%;
  top: 50%;
}

.fa-magnifying-glass:hover {
  cursor: pointer;
}

.search-results {
  background-color: #212121;
  margin-top: 1rem;
  width: calc(400px + 2 * 1rem - 2rem);
  border-radius: 1rem;
  padding: 1rem;
  height: auto;
  position: absolute;
  top: 100%;
  z-index: 10;
  box-shadow: 0 0 10px rgba(83, 83, 83, 1);
}

p {
  color: #1db954;
  margin: 0.25rem 0;
}

ul {
  list-style: none;
  padding-left: 0rem;
  margin: 0;
}

ul > li {
  color: white;
  height: 2rem;
  display: flex;
  align-items: center;
  border-radius: 0.25rem;
  padding: 0 0.5rem;
}

ul > li:hover {
  background-color: #1db954;
  cursor: pointer;
}

.search-item {
  display: flex;
  justify-content: space-between;
  overflow: hidden;
  text-overflow: ellipsis;
}

.search-item > i {
  color: inherit;
}

@media (max-width: 1200px) {
  .hero-text {
    width: 1024px;
  }
}

@media (max-width: 1023px) {
  .hero-text {
    width: 769px;
  }
}

@media (max-width: 768px) {
  .hero-text {
    font-size: 36px;
    width: 480px;
  }
}

@media (max-width: 480px) {
  .search {
    width: 100%;
  }

  .hero-text {
    width: 100%;
    font-size: 2.5rem;
  }

  .hero {
    height: 250px;
    justify-content: flex-end;
    margin-bottom: 100px;
  }

  .search-results {
    width: calc(100% - 2rem);
  }
  input {
    width: 100%;
  }
}
</style>