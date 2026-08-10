<template>
  <section style="height: 100px; position: relative">
    <!-- Image -->
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg"
      alt=""
    />

    <div class="info">
      <div class="name">{{ artistInfo.artistName }}</div>
    </div>

    <!-- Delete -->
    <i class="fa-solid fa-trash trash-can" @click="removeArtist"></i>

    <!-- Edit -->
    <i class="fa-solid fa-pen pen" @click="openEditModal"></i>
  </section>
</template>
<script>
/**
 * Artist hero section
 */
import { bus } from "@/main.js";
import { deleteArtist } from "@/utils/utils";
export default {
  data() {
    return {
      artist: null,
    };
  },
  props: ["artistInfo"],
  methods: {
    removeArtist: async function () {
      try {
        await deleteArtist(this.$route.params.id);

        bus.$emit("openToast", { message: "Deleted Artist", statusGood: true });
      } catch (err) {
        bus.$emit("openToast", { message: err.message, statusGood: false });
      } finally {
        this.$router.push("/");
      }
    },
    openEditModal() {
      bus.$emit("editArtist");
      document.childNodes[1].style.overflow = "hidden";
    },
  },
};
</script>
<style scoped>
img {
  height: 10rem;
  position: absolute;
  top: 50%;
  left: 25px;
  background-color: black;
  border-radius: 50%;
}

.info {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.name {
  font-weight: bold;
  font-size: 32px;
}
section {
  background-color: #212121;
  border-radius: 1rem;
  margin: 1rem 0;
  padding: 1rem;
  display: flex;
  background-image: linear-gradient(
      90deg,
      rgba(33, 33, 33, 1),
      rgba(29, 185, 84, 0.3)
    ),
    url("https://cdn.wallpapersafari.com/73/36/kjoK1u.png");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}

.trash-can {
  position: absolute;
  right: 0;
  bottom: -36px;
  font-size: 18px;
}

.pen {
  position: absolute;
  right: 40px;
  bottom: -36px;
  font-size: 18px;
}

.pen:hover,
.trash-can:hover {
  color: rgba(29, 185, 84);
  cursor: pointer;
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
}
</style>