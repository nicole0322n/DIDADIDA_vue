import { createApp } from "vue";
import ViewUIPlus from "view-ui-plus";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import "view-ui-plus/dist/styles/viewuiplus.css";
import { createI18n } from "vue-i18n";
import VCalendar from "v-calendar";
import "v-calendar/style.css";
// import Parallax from 'parallax-js';
import VueParallax from "vue-parallax";
import i18n from "./i18n";

const vueApp = createApp(App);
vueApp.use(store);
vueApp.use(router);
vueApp.use(ViewUIPlus); // 套件也要宣告
vueApp.use(i18n); // 語言切換
vueApp.use(VCalendar, {});
// vueApp.use(Parallax);
vueApp.use(VueParallax);
vueApp.mount("#app");

router.beforeEach((to, from, next) => {
  // 每次路由切換時，將頁面滾動到頂部
  window.scrollTo(0, 0);
  next();
});
