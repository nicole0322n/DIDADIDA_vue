<template>
  <div class="product_allCards">
    <prodCard></prodCard>
  </div>
  <!-- card -->
</template>

<script>
import prodCard from "../components/prodCard.vue";
import login from "../components/login.vue";
import footer1 from "../components/footer.vue";
import header1 from "../components/header.vue";
import wave from "../components/wave.vue";
import prodSelect from "../components/select.vue";

export default {
  name: "product",
  data() {
    return {
      chooseClass: "",
    };
  },
  props: {
    msg: String,
  },
  components: {
    prodCard,
    footer1,
    login,
    header1,
    wave,
    prodSelect,
  },
  watch: {
    "$route.query"(nVal, oVal) {
      const id = this.$route.query.headerSection;
      if (!id) return;
      const el = document.getElementById(id);
      const y = el.getBoundingClientRect().y;
      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    },
  },
  methods: {
    toTop() {
      this.$router.push({
        path: "/product",
        query: { headerSection: "header" },
      });
    },
    handleClass(data) {
      this.chooseClass = data;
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
.product_button {
  width: 1200px;
  display: flex;
  justify-content: end;
}

.product_allCards {
  width: 1200px;
  margin: 50px auto;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}

div {
  font-size: map-get($fontSizes, "div");
}

@media screen and (max-width: 768px) {
  .product_allCards {
    width: 100%;
    justify-content: space-between;
  }
}

@media screen and (max-width: 414px) {
  .product_allCards {
    margin: 0;
  }
}
</style>
