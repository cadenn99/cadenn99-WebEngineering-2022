<template>
  <main>
    <!-- Navbar -->
    <Navbar />

    <!-- Hero -->
    <SongHero
      style="margin-top: 2rem"
      v-if="songInfo ?? false"
      :song-info="songInfo"
    />

    <!-- Edit song -->
    <SongEdit v-if="songInfo ?? false" :song-info="songInfo" />

    <!-- Info -->
    <SongInfo
      style="margin-top: 1rem"
      v-if="songInfo ?? false"
      :song-info="songInfo"
    />
  </main>
</template>
<script>
/**
 * Page with the song info
 */
import { bus } from "@/main.js";
import { fetchSong } from "@/utils/utils.js";
export default {
  data() {
    return {
      songInfo: null,
    };
  },
  components: {
    Navbar: () => import("@/components/general/Navbar.vue"),
    SongHero: () => import("@/components/song/SongHero.vue"),
    SongEdit: () => import("@/components/song/SongEdit.vue"),
    SongInfo: () => import("@/components/song/SongInfo.vue"),
  },
  async created() {
    bus.$on("refreshSong", async () => {
      this.songInfo = await fetchSong(this.$route.params.id);
    });
    this.songInfo = await fetchSong(this.$route.params.id);
  },
  beforeCreate(){
    document.title = "Searchify | Song";
  }
};
</script>
<style scoped>
main {
  width: 1200px;
  margin: 0 auto;
}

@media (max-width: 1200px) {
  main {
    width: 1024px;
  }
}

@media (max-width: 1023px) {
  main {
    width: 769px;
  }
}

@media (max-width: 768px) {
  main {
    width: 481px;
  }
}

@media (max-width: 480px) {
  main {
    width: calc(100% - 1rem);
    padding: 0.5rem;
  }
}
</style>