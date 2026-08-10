<template>
  <section>
    <!-- Backdrop -->
    <div class="backdrop" v-show="showForm" @click="close"></div>

    <!-- Form -->
    <form @submit.prevent="submitForm" v-show="showForm">
      <h1>Add Artist / Song</h1>
      <div class="dropdown">
        <label for="type">Type:</label>
        <select name="type" id="type" v-model="type" @change="changedType">
          <option value="artist" class="option">Artist</option>
          <option value="song" class="option">Song</option>
        </select>
      </div>
      <div
        v-if="type == 'song'"
        style="
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 0.5rem;
        "
      >
        <div class="form-input">
          <label for="song-name">Song name:</label>
          <input
            type="text"
            id="song-name"
            name="songname"
            placeholder="Song name"
          />
        </div>

        <div class="form-input">
          <label for="release-date">Release date:</label>
          <input
            type="date"
            id="song-name"
            placeholder="Release date"
            name="releasedate"
          />
        </div>

        <div class="form-input">
          <label for="popularity">Popularity (0-100):</label>
          <input
            type="number"
            id="popularity"
            placeholder="Popularity"
            min="0"
            max="100"
            name="popularity"
          />
        </div>

        <div class="form-input">
          <label for="artists">Artists:</label>
          <input
            type="text"
            id="artists"
            placeholder="Artists"
            v-model="query"
            name="artists"
            @input="
              () => {
                if (!query) return;
                debouncedQuery(findArtist, query);
              }
            "
          />
        </div>

        <div
          class="results"
          v-if="(searchResult.length > 0 || selected.length > 0) && query"
        >
          <ul>
            <li
              style="background-color: #1db954"
              @click="() => (selected = removeFromSelected(selected, artist))"
              v-for="artist in selected"
              :key="'S' + artist._id"
            >
              {{ artist.artistName }}
            </li>
            <li
              @click="() => (selected = addToSelected(selected, artist))"
              v-for="artist in filtered"
              :key="'US' + artist._id"
            >
              {{ artist.artistName }}
            </li>
          </ul>
        </div>
        <button type="submit">Submit</button>
      </div>
      <div
        v-if="type == 'artist'"
        style="
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 0.5rem;
        "
      >
        <div class="form-input">
          <label for="artist-name">Artist name:</label>
          <input
            type="text"
            id="artist-name"
            name="artistname"
            placeholder="Artist name"
          />
        </div>
        <button type="submit">Submit</button>
      </div>
    </form>
  </section>
</template>
<script>
/**
 * Pop up for adding a new artist or song
 */
import _ from "lodash";
import { bus } from "@/main.js";
import {
  addSong,
  addArtist,
  searchArtist,
  addToSelected,
  removeFromSelected,
} from "@/utils/utils.js";
export default {
  data() {
    return {
      type: "artist",
      searchResult: [],
      query: "",
      selected: [],
      showForm: false,
    };
  },
  computed: {
    filtered() {
      return this.searchResult.filter((item) => !this.selected.includes(item));
    },
  },
  methods: {
    findArtist: async function (query) {
      this.searchResult = await searchArtist(query);
    },
    changedType() {
      this.selected = this.searchResult = [];
      this.query = "";
    },
    debouncedQuery: _.debounce(async (callback, args) => {
      callback(args);
    }, 500),
    addToSelected,
    removeFromSelected,
    close() {
      this.showForm = false;
      document.childNodes[1].style.overflow = "initial";
    },
    async submitForm(e) {
      try {
        const formValues = Object.values(e.target.elements).map(
          (item) => item.value
        );

        let response;
        if (this.type === "song") {
          response = await addSong({
            name: formValues[1],
            date: formValues[2],
            popularity: formValues[3],
            artists: this.selected.map((item) => item._id),
          });
        } else {
          response = await addArtist({
            name: formValues[1],
          });
        }

        bus.$emit("refreshArtist", true);

        bus.$emit("openToast", {
          message: `ID: ${response.id}`,
          statusGood: true,
        });
      } catch (err) {
        bus.$emit("openToast", { message: err.message, statusGood: false });
      } finally {
        this.close();
      }
    },
  },
  mounted() {
    bus.$on("openAdd", (e) => (this.showForm = e));
  },
};
</script>
<style scoped>
.backdrop {
  position: fixed;
  top: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.5);
  height: 100%;
  width: 100%;
  backdrop-filter: blur(5px);
  z-index: 4;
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
  transform: translate(-50%, 0%);
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

h1 {
  margin-top: 0;
  margin-bottom: 2rem;
}

.form-input {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.dropdown {
  display: flex;
  gap: 1rem;
  align-items: center;
}

select {
  background-color: #121212;
  border: none;
  border-radius: 1rem;
  padding: 0.5rem 1rem;
}

.option {
  color: white;
  border-radius: 1rem;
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

ul {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  flex-wrap: wrap;
  max-height: calc(4 * 12px + 4.4rem);
  overflow-y: scroll;
  overflow-x: hidden;
}

li {
  background-color: #121212;
  color: white;
  border-radius: 1rem;
  padding: 0.3rem 0.5rem;
  margin: 0.25rem;
  width: auto;
}

li:hover {
  background-color: #1db954;
  cursor: pointer;
}

@media (max-width: 768px) {
}

@media (max-width: 480px) {
  form {
    width: calc(100% - 3rem);
    margin: 0 auto;
  }
}
</style>