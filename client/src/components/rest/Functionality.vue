<template>
  <section>
    <div class="request">
      <div :class="getRequestTypeClass">{{ requestType }}</div>
      <div class="route">{{ route }}</div>
      <input type="text" v-model="artist" placeholder="Artist name or ID" />
      <select name="type" v-model="type" v-if="requestType === 'GET'">
        <option value="csv">csv</option>
        <option value="json" selected>json</option>
      </select>
      <i
        class="fa-solid fa-chevron-right"
        style="
          color: white;
          margin-left: auto;
          display: flex;
          align-items: center;
        "
        @click="request"
      ></i>
    </div>
    <div class="response">
      Response
      <div v-if="typeof data === 'object'">
        <ul v-for="(song, index) in data" :key="index">
          <li>{{ song.name }}</li>
        </ul>
      </div>
      <div class="csv-response" v-else-if="typeof data === 'string'">
        {{ data }}
      </div>
      <div class="csv-respons" v-else-if="data?.length === 0">
        No artist found
      </div>
    </div>
  </section>
</template>
<script>
/**
 * The bars with request you can click on
 */
import axios from "axios";
export default {
  data() {
    return {
      artist: "",
      type: "json",
      data: null,
    };
  },
  props: ["requestType", "route"],
  computed: {
    getRequestTypeClass() {
      switch (this.requestType.toUpperCase()) {
        case "GET":
          return "get-request";
        case "DELETE":
          return "delete-request";
      }
    },
  },
  methods: {
    async request() {
      try {
        const response = await axios({
          method: this.requestType,
          url: `${process.env.VUE_APP_BASE_URL}/artists/allSongs?query=${this.artist}&type=${this.type}`,
        });
        this.data = response?.data || response.status.toString();
      } catch (err) {
        this.data = err.message;
      }
    },
  },
};
</script>
<style scoped>
select {
  background-color: #121212;
  border: none;
  border-radius: 1rem;
  padding: 0.5rem 1rem;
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
section {
  width: 100%;
  margin-top: 2rem;
  display: flex;
  gap: 1rem;
}

.response {
  background-color: #212121;
  width: calc(50% - 2.5rem);
  border-radius: 1rem;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.request {
  display: flex;
  gap: 1rem;
  width: calc(50% - 2.5rem);
  background-color: #212121;
  border-radius: 1rem;
  padding: 1rem;
  height: 2rem;
}

.get-request {
  background-color: rgba(29, 185, 84, 1);
  border-radius: 2rem;
  padding: 0.5rem 1rem;
}

.delete-request {
  background-color: rgb(185, 29, 29);
  border-radius: 2rem;
  padding: 0.5rem 1rem;
}

.route {
  display: flex;
  align-items: center;
}

.fa-chevron-right:hover {
  cursor: pointer;
}

ul {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  margin-top: 1rem;
}

li {
  background-color: rgba(29, 185, 84, 1);
  color: white;
  border-radius: 1rem;
  padding: 0.3rem 0.5rem;
}

.csv-response {
  background-color: #121212;
  border-radius: 1rem;
  padding: 1rem;
  margin-top: 1rem;
  text-overflow: ellipsis;
  max-width: 100%;
}

@media (max-width: 1200px) {
}

@media (max-width: 1023px) {
  section {
    flex-direction: column;
  }
  .request {
    width: calc(100% - 2rem);
  }
  .response {
    width: calc(100% - 2rem);
  }
}

@media (max-width: 768px) {
  .request {
    flex-direction: column;
    height: auto;
  }
}

@media (max-width: 480px) {
}
</style>