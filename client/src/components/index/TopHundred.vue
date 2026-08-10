<template>
  <section>
    <!-- Title + Year -->
    <div class="top-bar">
      <div class="title">
        Spotify Top
        <span class="change" style="position: relative" @click="changeType">
          {{ top }}
          <i class="fa-solid fa-pen"></i>
        </span>
      </div>
      <div class="title">
        Year
        <span style="position: relative">
          <input
            type="number"
            class="year"
            max="2023"
            maxlength="4"
            :placeholder="year"
            v-model="year"
            :disabled="busy"
            @input="
              (e) => {
                if (year >= 1000) {
                  changeYear();
                }
              }
            "
          />
          <i class="fa-solid fa-pen"></i>
        </span>
      </div>
    </div>

    <!-- Table -->
    <div class="table">
      <div v-if="data.length > 0">
        <ul v-for="(topItem, index) in data[page]" :key="index">
          <li
            @click="
              $router.push(
                `/${top.toLowerCase().slice(0, top.length - 1)}/${topItem._id}`
              )
            "
          >
            <div class="index">{{ index + 1 + page * 10 }}</div>
            <div class="cover">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg"
                alt=""
                style="height: 2.5rem"
              />
            </div>
            <div class="id">{{ topItem?.artistName || topItem?.name }}</div>
            <div class="popularity-score">
              {{ parseInt(topItem.popularity) }}
            </div>
          </li>
        </ul>
      </div>
      <div
        v-else-if="busy"
        style="display: flex; justify-content: center; font-size: 24px"
      >
        <i class="fa-solid fa-spinner"></i>
      </div>
      <div v-else style="display: flex; justify-content: center">
        No top {{ top.toLowerCase() }} found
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
            if (page < 9) page++;
          }
        "
      ></i>
    </div>
  </section>
</template>
<script>
/**
 * Top 100 songs or artists by year on the index page
 */
import { fetchTopArtists, fetchTopSongs } from "@/utils/utils.js";
export default {
  data() {
    return {
      data: [],
      top: "Songs",
      year: 2020,
      page: 0,
      busy: false,
    };
  },
  methods: {
    async changeType() {
      this.page = 0;
      this.data = [];
      if (this.top === "Artists" && !this.busy) {
        this.busy = true;
        this.top = "Songs";
        this.data = await fetchTopSongs(this.year);
        this.busy = false;
        return;
      } else if (!this.busy) {
        this.busy = true;
        this.top = "Artists";
        this.data = await fetchTopArtists(this.year);
        this.busy = false;
      }
    },
    async changeYear() {
      this.page = 0;
      this.data = [];
      if (this.top === "Artists" && !this.busy) {
        this.busy = true;
        this.data = await fetchTopArtists(this.year);
        this.busy = false;
        return;
      } else if (!this.busy) {
        this.busy = true;
        this.data = await fetchTopSongs(this.year);
        this.busy = false;
      }
    },
  },
  async mounted() {
    this.data = await fetchTopSongs(this.year);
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
  width: 80px;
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

input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
}

.fa-pen {
  position: absolute;
  font-size: 12px;
  top: -12px;
  right: -12px;
}

.arrows {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
}

.fa-chevron-left:hover,
.fa-chevron-right:hover {
  cursor: pointer;
}

@keyframes turn {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.fa-spinner {
  animation: turn 2000ms linear infinite;
}

@media (max-width: 1200px) {
}

@media (max-width: 1023px) {
}

@media (max-width: 768px) {
}

@media (max-width: 480px) {
  .top-bar {
    flex-direction: column;
  }

  .year {
    display: flex;
    justify-content: center;
  }

  .title {
    display: flex;
    justify-content: center;
    gap: 1rem;
  }
}
</style>