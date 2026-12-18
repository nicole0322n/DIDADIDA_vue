<template>
  <div class="product_allCards">
    <newsCard></newsCard>
  </div>
  <!-- card -->
</template>

<script>
import newsCard from "../components/newsCard.vue";
import login from "../components/login.vue";
import footer1 from "../components/footer.vue";
import header1 from "../components/header.vue";
import wave from "../components/wave.vue";

export default {
  name: "news",
  data() {
    return {};
  },
  props: {
    msg: String,
  },
  components: {
    newsCard,
    footer1,
    login,
    header1,
    wave,
  },

  methods: {
    toTop() {
      this.$router.push({ path: "/news", query: { headerSection: "header" } });
    },
  },
  mounted() {
    const id = this.$route.query.article;
    if (!id) return;
    const el = document.getElementById(id);
    const y = el.getBoundingClientRect().y;
    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  },
};
</script>
<style scoped lang="scss">
.product_allCards {
  display: flex;
  justify-content: start;
  align-items: center;
  flex-wrap: wrap;
}

div {
  font-size: map-get($fontSizes, "div");
}
</style>
