<template>
  <main>
    <!-- Navbar -->
    <Navbar />

    <!-- Artist Banner -->
    <ArtistBanner v-if="artist != null" :artist-info="artist" />

    <!-- Artist Stats -->
    <ArtistStats
      v-if="artist != null"
      class="artist-stats"
      :artist-info="artist"
    />

    <!-- Artist Songs -->
    <ArtistSongs
      v-if="artist != null"
      style="margin-top: 2rem"
      :artist-info="artist"
    />

    <ArtistEdit v-if="artist != null" :artist-info="artist" />
  </main>
</template>
<script>
/**
 * View for the artist page
 */
import { bus } from "@/main.js";
import { fetchArtist } from "@/utils/utils";
export default {
  data() {
    return {
      artist: null,
    };
  },
  components: {
    Navbar: () => import("@/components/general/Navbar.vue"),
    ArtistBanner: () => import("@/components/artist/ArtistHero.vue"),
    ArtistSongs: () => import("@/components/artist/ArtistSongs.vue"),
    ArtistStats: () => import("@/components/artist/ArtistStats.vue"),
    ArtistEdit: () => import("@/components/artist/ArtistEdit.vue"),
  },
  async created() {
    bus.$on("refreshArtist", async () => {
      this.artist = await fetchArtist(this.$route.params.id);
    });
    this.artist = await fetchArtist(this.$route.params.id);
  },
  beforeCreate() {
    document.title = "Searchify | Artist";
  },
};
</script>
<style scoped>
main {
  width: 1200px;
  margin: 0 auto;
}

.artist-stats {
  margin-top: 8rem;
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

  .artist-stats {
    margin-top: 10rem;
  }
}

@media (max-width: 480px) {
  main {
    width: calc(100% - 1rem);
    padding: 0.5rem;
  }
}
</style>