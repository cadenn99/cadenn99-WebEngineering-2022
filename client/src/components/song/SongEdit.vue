<template>
  <section>
    <!-- Backdrop -->
    <div class="backdrop" v-show="showForm" @click="close"></div>

    <!-- Form -->
    <form @submit.prevent="submitForm" v-show="showForm">
      <h1>Edit song</h1>
      <div class="form-input">
        <label for="song-name">Song name:</label>
        <input
          type="text"
          id="song-name"
          name="songname"
          :value="songInfo.name"
        />
      </div>
      <div class="form-input">
        <label for="popularity">Popularity:</label>
        <input
          type="number"
          id="popularity"
          name="popularity"
          min="0"
          max="100"
          :value="songInfo.popularity"
        />
      </div>
      <div class="form-input">
        <label for="artists">Artists:</label>
        <input
          type="text"
          id="artists"
          placeholder="Artists"
          name="artists"
          v-model="query"
          @input="debouncedQuery(findArtist, query)"
        />
      </div>
      <div class="results">
        <ul>
          <li
            style="background-color: #1db954"
            v-for="(artist, index) in selected"
            :key="'S' + index"
            @click="() => (selected = removeFromSelected(selected, artist))"
          >
            {{ truncate(artist?.artistName ?? "undefinedd") }}
          </li>
          <li
            style="background-color: #121212"
            v-for="(artist, index) in filtered"
            :key="'US' + index"
            @click="() => (selected = addToSelected(selected, artist))"
          >
            {{ truncate(artist?.artistName ?? "undefinedd") }}
          </li>
        </ul>
      </div>
      <button type="submit">Submit</button>
    </form>
  </section>
</template>
<script>
/**
 * Popup to edit a song
 */
import { bus } from "@/main.js";
import _ from "lodash";
import {
  updateSong,
  truncate,
  searchArtist,
  addToSelected,
  removeFromSelected,
} from "@/utils/utils.js";
export default {
  data() {
    return {
      showForm: false,
      query: "",
      searchResult: [],
      selected: [],
    };
  },
  computed: {
    filtered() {
      return this.searchResult.filter((item) => !this.selected.includes(item));
    },
  },
  methods: {
    close() {
      this.showForm = false;
      document.childNodes[1].style.overflow = "initial";
    },
    addToSelected,
    removeFromSelected,
    truncate,
    debouncedQuery: _.debounce(async (callback, args) => {
      callback(args);
    }, 500),
    findArtist: async function (query) {
      this.searchResult = await searchArtist(query);
    },
    async submitForm(e) {
      try {
        const formValues = Object.values(e.target.elements).map(
          (item) => item.value
        );

        await updateSong(this.$route.params.id, {
          name: formValues[0],
          popularity: formValues[1],
          artists: this.selected.map((item) => item._id),
        });

        bus.$emit("refreshSong", true);

        bus.$emit("openToast", { message: "Updated Song", statusGood: true });
      } catch (err) {
        bus.$emit("openToast", { message: err.message, statusGood: false });
      } finally {
        this.close();
      }
    },
  },
  props: ["songInfo"],
  mounted() {
    bus.$on("editSong", () => (this.showForm = true));

    this.selected = [...this.songInfo.artists];
  },
};
</script>
<style scoped>
h1 {
  padding: 0;
  margin: 0;
  margin-bottom: 2rem;
}
.backdrop {
  position: fixed;
  top: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.5);
  height: 100%;
  width: 100%;
  backdrop-filter: blur(5px);
}

.results {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

form {
  width: 400px;
  margin: 0 auto;
  background-color: #212121;
  border-radius: 1rem;
  padding: 1rem;
  margin-top: 2rem;
  position: absolute;
  top: 20%;
  left: 50%;
  transform: translate(-50%, -0%);
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

input {
  background-color: #121212;
  border: none;
  border-radius: 1rem;
  padding: 0.5rem 1rem;
  color: white;
}

input:focus {
  outline: none;
}

.form-input {
  display: flex;
  gap: 1rem;
  align-items: center;
}

ul {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  flex-wrap: wrap;
  max-height: calc(4 * 12px + 4.4rem);
  overflow-y: scroll;
  overflow-x: hidden;
  width: 100%;
}

li {
  background-color: #121212;
  color: white;
  border-radius: 1rem;
  padding: 0.3rem 0.5rem;
  overflow: hidden;
  height: 12px;
  text-overflow: ellipsis;
  font-size: 12px;
  margin: 0.25rem;
}

li:hover {
  background-color: #1db954;
  cursor: pointer;
}

button {
  background-color: #1db954;
  border: none;
  padding: 0.5rem 0;
  border-radius: 1rem;
  font-weight: bold;
}

button:hover {
  cursor: pointer;
}

@media (max-width: 480px) {
  form {
    width: calc(100% - 3rem);
    margin: 0 auto
  }
}
</style>