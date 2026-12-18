<template>
  <div class="explore">
    <div class="wapper">
      <!-- 表層海洋帶 -->
      <div class="slot" id="one"></div>
      <h1 data="0m">0m</h1>

      <!-- 動物們 -->
      <div
        v-for="(animal, index) in animals"
        :key="index"
        :ref="`parallaxScene${index}`"
        :id="`scene${index}`"
        data-relative-input="true"
        :class="animal.category"
      >
        <img
          :src="animal.image"
          :alt="animal.name"
          data-depth="0.4"
          @click="showCard(animal)"
        />
        <h4 data-depth="0.4">{{ $t(animal.name) }}</h4>
      </div>

      <!-- 中層海洋帶 -->
      <div class="line middle">
        <div class="slot" id="two"></div>
        <h1 data="200m">200m</h1>
      </div>

      <!-- 深層海洋帶 -->
      <div class="line deep">
        <div class="slot" id="three"></div>
        <h1 data="1000m">1000m</h1>
      </div>
      <!-- 深淵層海洋帶 -->
      <div class="line verydeep">
        <div class="slot" id="four"></div>
        <h1 data="4000m">4000m</h1>
      </div>
      <!-- 超深淵層海洋帶 -->
      <div class="line supperdeep">
        <div class="slot" id="five"></div>
        <h1 data="6000m">6000m</h1>
      </div>

      <div class="ship">
        <img src="../../public/all_images/animal/ship.png" alt="" />
      </div>
    </div>

    <div class="navBar" v-if="show">
      <ul>
        <li>
          <router-link to="#" @click.prevent="btnScroll('表層海洋帶')"
            >0m
            <div class="drop"></div>
          </router-link>
        </li>
        <li>
          <router-link to="#" @click.prevent="btnScroll('中層海洋帶')"
            >200m
            <div class="drop"></div>
          </router-link>
        </li>
        <li>
          <router-link to="#" @click.prevent="btnScroll('深層海洋帶')"
            >1000m
            <div class="drop"></div>
          </router-link>
        </li>
        <li>
          <router-link to="#" @click.prevent="btnScroll('深淵層海洋帶')"
            >4000m
            <div class="drop"></div>
          </router-link>
        </li>
        <li>
          <router-link to="#" @click.prevent="btnScroll('超深淵層海洋帶')"
            >6000m
            <div class="drop"></div>
          </router-link>
        </li>
      </ul>
      <div class="line"></div>
    </div>

    <!-- ↓↓↓ 動物彈窗 ↓↓↓ -->
    <transition name="fade">
      <div class="card" v-if="selectedAnimal">
        <div class="shadow" @click="closeCard"></div>
        <div class="card_content">
          <div class="ani_img">
            <img :src="selectedAnimal.image" alt="" />
          </div>
          <div class="ani_name">
            <h4>
              <span>{{ selectedAnimal.name }}</span>
            </h4>
            <p>{{ selectedAnimal.enName }}</p>
          </div>
          <div class="ani_info">
            <p>{{ selectedAnimal.p }}</p>
          </div>
          <div class="ani_features">
            <ul>
              <li v-for="str in selectedAnimal.features" :key="str">
                {{ str }}
              </li>
            </ul>
          </div>
          <div class="close" @click="closeCard">
            <i class="fa-solid fa-xmark" style="color: #062f4a"></i>
          </div>
        </div>
      </div>
    </transition>
    <!-- ↑↑↑ 動物彈窗 ↑↑↑ -->
  </div>
</template>

<script>
import Parallax from "parallax-js";

export default {
  data() {
    return {
      parallaxValue: 30,
      selectedAnimal: null,
      show: false,
      animals: [],
    };
  },

  methods: {
    btnScroll(name) {
      if (name == "表層海洋帶") {
        // this.$router.push({ path: '/product', query: { article: 'footer' } });
        // this.$router.push({ path: "/explore", query: { article: "one" } });
        setTimeout(() => {
          // 获取滚动目标元素
          const target = document.getElementById("one");

          // 滚动到目标元素
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      } else if (name == "中層海洋帶") {
        // this.$router.push({ path: "/explore", query: { article: "two" } });
        setTimeout(() => {
          // 获取滚动目标元素
          const target = document.getElementById("two");

          // 滚动到目标元素
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      } else if (name == "深層海洋帶") {
        // this.$router.push({ path: "/explore", query: { article: "three" } });
        setTimeout(() => {
          // 获取滚动目标元素
          const target = document.getElementById("three");

          // 滚动到目标元素
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      } else if (name == "深淵層海洋帶") {
        // this.$router.push({ path: "/explore", query: { article: "four" } });
        setTimeout(() => {
          // 获取滚动目标元素
          const target = document.getElementById("four");

          // 滚动到目标元素
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      } else if (name == "超深淵層海洋帶") {
        // this.$router.push({ path: "/explore", query: { article: "five" } });
        setTimeout(() => {
          // 获取滚动目标元素
          const target = document.getElementById("five");

          // 滚动到目标元素
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      }
    },
    showCard(animal) {
      this.selectedAnimal = animal;
    },
    closeCard() {
      this.selectedAnimal = null;
    },
    scrollShow(event) {
      if (window.scrollY < 500) {
        this.show = false;
      } else {
        this.show = true;
      }
    },
  },
  mounted() {
    // animalList
    fetch(`${process.env.BASE_URL}mock/animalList.json`)
      .then(function (response) {
        return response.json();
      })
      .then((myJson) => {
        this.animals = myJson.map((item) => ({
          ...item,
          image: `${process.env.BASE_URL}all_images/animal/${item.image}`,
        }));

        this.$nextTick(() => {
          this.parallaxList = [];
          this.animals.forEach((_, index) => {
            const scene = document.getElementById(`scene${index}`);
            if (!scene) return;
            this.parallaxList.push(
              new Parallax(scene, {
                clipRelativeInput: true,
                pointerEvents: true,
              }),
            );
          });
        });
      })
      .catch((error) => {
        console.error("Error:", error);
      });

    window.addEventListener("scroll", this.scrollShow);
  },
  beforeUnmount() {
    (this.parallaxList || []).forEach((p) => p.destroy());
    window.removeEventListener("scroll", this.scrollShow);
  },
};
</script>

<style lang="scss" scoped>
// 導覽頁 ------------------------------------------------------------
.navBar {
  position: fixed;
  top: 30%;
  right: 40px;
  text-align: right;
  z-index: 1;

  ul {
    position: relative;
  }

  li {
    padding: 10px 0px;

    a {
      color: map-get($colors, light);
      padding: 0 10px;
    }

    .drop {
      display: inline-block;
      width: 15px;
      height: 15px;
      border: 3px solid #0b2f4a;
      border-radius: 50%;
      background-color: #93b7cd;
      border-top-right-radius: 0;
      transform: rotate(-45deg);
      margin-bottom: -5px;
    }
  }

  ul::after {
    content: "";
    border: 1px solid #0b2f4a;
    position: absolute;
    height: 85%;
    top: 20px;
    right: 17px;
    z-index: -1;
  }
}

// 探索動物 ------------------------------------------------------------
.explore {
  width: 100%;
  height: 460em;
  background-image: linear-gradient(
    to bottom,
    #93b4cd,
    #114166,
    #0b2f4a,
    #082033
  );
  position: relative;
  // #285f9d

  h1 {
    font-size: 75px;
    color: map-get($colors, light);
    font-family: Helvetica, Arial, sans-serif, "Lucida Sans Regular", Geneva;
    font-weight: 800;
    color: transparent;
    -webkit-text-stroke: 3px #eee;
    position: relative;
  }

  h4 {
    font-size: map-get($fontSizes, h4);
    color: map-get($colors, light);
    letter-spacing: 2px;
  }

  // 內容 ------------------------------------------------------------
  .wapper {
    width: 100%;
    height: 100%;
    margin: auto;
    text-align: center;
    background-image: url(../../public/all_images/animal/sea4.png);
    background-repeat: no-repeat;
    background-size: 100%;
    background-position: top center;
    overflow: hidden;

    .slot {
      width: 100%;
      height: 100px;
      position: absolute;
      top: -100px;
    }

    .line {
      position: absolute;
      width: 100%;
    }

    .middle {
      top: 25%;
    }

    .deep {
      top: 50%;
    }

    .verydeep {
      top: 70%;
    }

    .supperdeep {
      top: 90%;
    }

    // 動物們 ------------------------------------------------------------
    .turtle {
      translate: 20vw 50%;
      width: 400px;
      cursor: pointer;

      img {
        visibility: top;
        width: 400px;
      }

      h4 {
        margin: 10px;
      }
    }

    .goldfish {
      translate: 60vw 30%;
      width: 170px;
      cursor: pointer;

      img {
        visibility: top;
        width: 100px;
      }

      h4 {
        margin-left: 30px;
        margin-top: 65px;
      }
    }

    .dory {
      cursor: pointer;
      translate: 70vw 10em;
      width: 150px;

      img {
        visibility: top;
        width: 130px;
        transform: rotate(10deg);
      }

      h4 {
        margin: 70px 0 0 60px;
      }
    }

    .nimo {
      cursor: pointer;
      translate: 62vw 10em;
      width: 100px;

      img {
        visibility: top;
        width: 80px;
      }

      h4 {
        margin: 50px 10px;
      }
    }

    .angryfish {
      cursor: pointer;
      translate: 27vw 15em;
      width: 100px;

      img {
        visibility: top;
        width: 100px;
      }

      h4 {
        margin: -30px 0;
      }
    }

    .blueyellow {
      cursor: pointer;
      translate: 50vw 20em;
      width: 130px;

      img {
        visibility: top;
        width: 100px;
      }

      h4 {
        margin: -30px 0;
      }
    }

    .whale {
      cursor: pointer;
      translate: 20vw 25em;
      width: 1200px;
      // margin: -50px 10px 0 auto;

      img {
        visibility: top;
        width: 1200px;
      }

      h4 {
        margin-top: 25px;
      }
    }

    .star {
      cursor: pointer;
      translate: 40em 20em;
      width: 130px;
      // margin: 30px 0 0 350px;

      img {
        visibility: top;
        width: 130px;
      }

      h4 {
        margin-top: -10px;
      }
    }

    .leofish {
      cursor: pointer;
      translate: 20vw 25em;
      width: 150px;
      // margin: 0 530px 0 auto;

      img {
        visibility: top;
        width: 130px;
      }

      h4 {
        margin-top: -35px;
        margin-left: 70px;
      }
    }

    .shark {
      cursor: pointer;
      translate: 10vw 30em;
      width: 450px;

      img {
        visibility: top;
        width: 450px;
      }

      h4 {
        margin-top: 10px;
        margin-left: 60px;
      }
    }

    .white {
      cursor: pointer;
      width: 500px;
      margin-left: auto;

      img {
        visibility: top;
        width: 500px;
      }
    }

    .linefish {
      cursor: pointer;
      translate: 8vw 5em;
      width: 150px;

      img {
        visibility: top;
        width: 100px;
      }

      h4 {
        margin-top: -25px;
        margin-left: 80px;
      }
    }

    .jokfish {
      cursor: pointer;
      translate: 65vw 3em;
      width: 130px;
      // margin: 0 550px 80px auto;

      img {
        visibility: top;
        width: 130px;
      }

      h4 {
        margin-top: -15px;
        margin-left: 90px;
      }
    }

    .manatee {
      cursor: pointer;
      translate: 35vw 3em;
      width: 450px;

      img {
        visibility: top;
        width: 450px;
      }

      h4 {
        margin-top: 150px;
        margin-left: 30px;
      }
    }

    .harinose {
      cursor: pointer;
      translate: 27vw -85em;
      width: 250px;

      img {
        visibility: top;
        width: 250px;
      }

      h4 {
        margin-left: 50px;
      }
    }

    .nosefish {
      cursor: pointer;
      translate: 55vw 0;
      width: 350px;

      img {
        visibility: top;
        width: 350px;
      }

      h4 {
        margin-top: -35px;
        margin-left: 70px;
      }
    }

    .jellyfish {
      cursor: pointer;
      width: 130px;
      translate: 45vw -20em;
      // border: 1px solid red;

      img {
        visibility: top;
        width: 130px;
      }

      h4 {
        margin-top: -35px;
        margin-left: 70px;
      }
    }

    .cutefish {
      cursor: pointer;
      translate: 10vw -45em;
      width: 220px;

      img {
        visibility: top;
        width: 220px;
      }

      h4 {
        margin-top: -35px;
        margin-left: 70px;
      }
    }

    .ETfish {
      cursor: pointer;
      translate: 75vw -60em;
      width: 200px;

      img {
        visibility: top;
        width: 200px;
      }

      h4 {
        margin-top: -35px;
        margin-left: 70px;
      }
    }

    .longnose {
      cursor: pointer;
      translate: 55vw -74em;
      width: 150px;

      img {
        visibility: top;
        width: 150px;
      }

      h4 {
        margin-left: 50px;
        margin-top: -10px;
      }
    }

    .greatwhiteshark {
      cursor: pointer;
      translate: 65vw -30em;
      width: 450px;

      img {
        visibility: top;
        width: 450px;
      }

      h4 {
        margin-top: 20px;
        margin-left: 70px;
      }
    }

    .taco {
      cursor: pointer;
      translate: 40vw 70em;
      width: 750px;
      // margin: 0 280px 0 auto;

      img {
        visibility: visible;
        width: 750px;
        transform: rotate(90deg);
      }

      h4 {
        margin-top: -35px;
        margin-left: 70px;
      }
    }

    .smile {
      cursor: pointer;
      translate: 2vw -38em;
      width: 500px;

      img {
        visibility: top;
        width: 500px;
      }

      h4 {
        margin-left: 150px;
        margin-top: -30px;
      }
    }

    .moonfish {
      cursor: pointer;
      translate: 27vw -25em;
      width: 220px;

      img {
        visibility: top;
        width: 215px;
      }

      h4 {
        margin-left: 150px;
        margin-top: -30px;
      }
    }

    .spermwhale {
      cursor: pointer;
      translate: 50vw -35em;
      width: 950px;

      img {
        visibility: top;
        width: 950px;
      }

      h4 {
        margin-left: 150px;
        margin-top: 40px;
      }
    }

    .stingray {
      cursor: pointer;
      translate: 5vw -40em;
      width: 500px;

      img {
        visibility: top;
        width: 500px;
      }

      h4 {
        margin-top: 305px;
        margin-left: 70px;
      }
    }

    .sunfish {
      cursor: pointer;
      translate: 60vw -50em;
      width: 200px;

      img {
        visibility: top;
        width: 200px;
      }

      h4 {
        margin-left: 20px;
        margin-top: -20px;
      }
    }

    .toad {
      cursor: pointer;
      translate: 40vw -35em;
      width: 200px;

      img {
        visibility: top;
        width: 200px;
      }

      h4 {
        margin-left: -30px;
        margin-top: -20px;
      }
    }

    .monkfish {
      cursor: pointer;
      translate: 34vw -2em;
      width: 200px;

      img {
        visibility: top;
        width: 200px;
      }

      h4 {
        // margin-top: 10px;
        margin-left: 20px;
      }
    }

    .flyfish {
      cursor: pointer;
      translate: 20vw -40em;
      width: 200px;

      img {
        visibility: top;
        width: 200px;
      }

      h4 {
        margin-top: 80px;
      }
    }

    .ohpsfish {
      cursor: pointer;
      translate: 65vw -40em;
      width: 230px;

      img {
        visibility: top;
        width: 130px;
      }

      h4 {
        margin-top: 95px;
        margin-left: 70px;
      }
    }

    .blueWhale {
      cursor: pointer;
      margin: 30px auto 60px 0;
      width: 900px;
      // translate: 10em 10em;

      img {
        visibility: top;
        width: 900px;
      }

      h4 {
        margin-top: -35px;
        margin-left: 70px;
      }
    }

    .ship {
      translate: 0% -50%;
      z-index: -2;

      img {
        vertical-align: top;
        width: 100%;
        z-index: -2;
      }
    }
  }

  // 彈窗 ---------------------------------------------
  .card {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(40, 61, 84, 0.4);
    backdrop-filter: blur(3px);
    border-radius: 20px;
    color: #eee;
    z-index: 10;

    .shadow {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-image: linear-gradient(
        45deg,
        rgba(234, 153, 153, 0.3),
        rgba(11, 47, 74, 0.3),
        rgba(255, 217, 102, 0.3)
      );
      z-index: -1;
      /* 在蓋板下面 */
    }

    .card_content {
      width: 700px;
      margin: auto;
      background-color: rgba(40, 61, 84, 0.8);
      backdrop-filter: blur(3px);
      border-radius: 20px;
      color: #eee;
      position: fixed;
      top: 12%;
      left: 0;
      right: 0;

      .ani_img {
        width: 200px;
        margin: -50px auto 0 auto;

        img {
          width: 100%;
        }
      }

      .ani_name {
        width: 600px;
        margin: 10px auto;
        text-align: center;

        h4 {
          font-size: 20px;
          color: #eee;
          letter-spacing: 2px;

          span {
            padding-bottom: 3px;
            border-bottom: 3px solid #93b7cd;
          }
        }

        ul {
          margin: 0 20px 30px;
        }

        li {
          font-size: 17px;
          text-align: center;
          margin-bottom: 10px;
        }

        ul:nth-child(2n) li {
          text-align: left;
        }

        p {
          margin-top: 5px;
          color: #aaa;
          font-family: SofiaProMedium-Italic;
        }
      }

      .ani_info {
        width: 600px;
        margin: 20px auto;
        text-align: justify;
        font-size: map-get($fontSizes, "p");
      }

      p {
        text-align: center;
      }

      .ani_features {
        width: 600px;
        margin: 20px auto 50px auto;
        font-size: map-get($fontSizes, "p");

        ul li:nth-child(2n-1) {
          text-align: center;
          margin: 10px;
        }

        ul li:nth-child(2n) {
          text-align: justify;
        }
      }

      .close {
        width: 45px;
        height: 45px;
        background-color: #93b7cd;
        border-radius: 50%;
        text-align: center;
        margin-bottom: -50px;
        cursor: pointer;
        position: absolute;
        left: 325px;
        bottom: 30px;

        i {
          line-height: 45px;
          font-size: map-get($fontSizes, "h3");
        }
      }
    }

    // 彈窗顯示與隱藏延遲動畫效果
    .fade-enter-active,
    .fade-leave-active {
      transition: opacity 0.5s;
    }

    .fade-enter,
    .fade-leave-to {
      opacity: 0;
    }
  }

  @media screen and (max-width: 415px) {
    .wapper {
      // 動物們 ------------------------------------------------------------
      .turtle {
        translate: 20vw 5em;
        width: calc(400px / 1.5);

        img {
          width: calc(400px / 1.5);
        }

        h4 {
          margin: 170px 100px 0;
        }
      }

      .goldfish {
        translate: 25vw 2em;
        width: 140px;
        cursor: pointer;

        img {
          width: calc(170px / 2);
        }

        h4 {
          margin-left: -20px;
          margin-top: 60px;
        }
      }

      .dory {
        translate: 60vw 10em;
        width: 80px;

        img {
          width: calc(130px / 2);
          transform: rotate(10deg);
        }

        h4 {
          margin: 30px 0 0 -10px;
        }
      }

      .nimo {
        translate: 45vw 10em;
        width: 100px;

        img {
          width: calc(80px / 2);
        }

        h4 {
          margin: 20px -15px;
        }
      }

      .angryfish {
        translate: 15vw 15em;
        width: 100px;

        img {
          width: calc(100px / 2);
        }

        h4 {
          margin: 30px 5px;
        }
      }

      .blueyellow {
        display: none;
      }

      .whale {
        translate: 10vw 20em;
        width: 1200px;
        // margin: -50px 10px 0 auto;

        img {
          width: calc(1200px / 2);
        }

        h4 {
          margin: 250px 150px;
        }
      }

      .star {
        translate: 40vw 20em;
        width: 130px;

        img {
          visibility: top;
          width: 130px;
        }

        h4 {
          margin-top: 100px;
        }
      }

      .leofish {
        translate: 20vw 25em;
        width: 150px;
        // margin: 0 530px 0 auto;

        img {
          visibility: top;
          width: 130px;
        }

        h4 {
          margin-top: 65px;
          margin-left: -10px;
        }
      }

      .shark {
        translate: -30vw 75em;
        width: 450px;

        img {
          visibility: top;
          width: 450px;
        }

        h4 {
          margin-top: 0px;
          margin-left: auto;
        }
      }

      .white {
        width: 500px;
        translate: 10vw 15em;
        margin-left: 0;

        img {
          visibility: top;
          width: 500px;
        }
      }

      .linefish {
        display: none;
      }

      .jokfish {
        translate: 65vw 13em;
        width: 130px;

        img {
          visibility: top;
          width: 130px;
        }

        h4 {
          margin-top: -15px;
          margin-left: 90px;
        }
      }

      .manatee {
        translate: 35vw 35em;
        width: 450px;

        img {
          visibility: top;
          width: 450px;
        }

        h4 {
          margin-top: 320px;
          margin-left: 80px;
        }
      }

      .harinose {
        translate: 10vw -90em;
        width: 250px;

        img {
          visibility: top;
          width: 250px;
        }

        h4 {
          margin-top: 85px;
          margin-left: 50px;
        }
      }

      .nosefish {
        translate: 55vw 15em;
        width: 350px;

        img {
          visibility: top;
          width: 350px;
        }

        h4 {
          margin-top: -35px;
          margin-left: 70px;
        }
      }

      .jellyfish {
        cursor: pointer;
        width: 130px;
        translate: 55vw -20em;
        // border: 1px solid red;

        img {
          visibility: top;
          width: 130px;
        }

        h4 {
          margin-top: 85px;
          margin-left: 40px;
        }
      }

      .cutefish {
        translate: 10vw -30em;
        width: 220px;

        img {
          visibility: top;
          width: 220px;
        }

        h4 {
          margin-top: 130px;
          margin-left: 70px;
        }
      }

      .ETfish {
        translate: 5vw -10em;
        width: 200px;

        img {
          width: 200px;
        }

        h4 {
          margin-top: 100px;
        }
      }

      .longnose {
        translate: 55vw -40em;
        width: 150px;

        img {
          width: 150px;
        }

        h4 {
          margin-top: 100px;
          margin-left: 50px;
        }
      }

      .greatwhiteshark {
        cursor: pointer;
        translate: 25vw 35em;
        width: 450px;

        img {
          visibility: top;
          width: 450px;
        }

        h4 {
          margin-top: 20px;
          margin-left: 70px;
        }
      }

      .taco {
        translate: -90vw 115em;
        width: 750px;

        img {
          visibility: visible;
          width: 750px;
        }

        h4 {
          margin-top: 80px;
          margin-left: 600px;
        }
      }

      .smile {
        cursor: pointer;
        translate: -40vw -20em;
        width: 500px;

        img {
          visibility: top;
          width: 500px;
        }

        h4 {
          margin-left: 200px;
          margin-top: -30px;
        }
      }

      .moonfish {
        cursor: pointer;
        translate: 15vw 20em;
        width: 220px;

        img {
          visibility: top;
          width: 215px;
        }

        h4 {
          margin-left: 0px;
          margin-top: 130px;
        }
      }

      .spermwhale {
        translate: 10vw 50em;
        width: 950px;

        img {
          visibility: top;
          width: 950px;
        }

        h4 {
          margin-left: 150px;
          margin-top: 300px;
        }
      }

      .stingray {
        cursor: pointer;
        translate: 10vw -20em;
        width: 500px;

        img {
          visibility: top;
          width: 500px;
        }

        h4 {
          margin-top: 350px;
          margin-left: 70px;
        }
      }

      .sunfish {
        cursor: pointer;
        translate: 60vw 25em;
        width: 200px;

        img {
          visibility: top;
          width: 200px;
        }

        h4 {
          margin-left: 20px;
          margin-top: -20px;
        }
      }

      .toad {
        cursor: pointer;
        translate: 10vw 30em;
        width: 200px;

        img {
          visibility: top;
          width: 200px;
        }

        h4 {
          margin-left: 30px;
          margin-top: 150px;
        }
      }

      .monkfish {
        cursor: pointer;
        translate: 10vw 60em;
        width: 200px;

        img {
          visibility: top;
          width: 200px;
        }

        h4 {
          margin-top: 200px;
          margin-left: 20px;
        }
      }

      .flyfish {
        cursor: pointer;
        translate: 20vw 25em;
        width: 200px;

        img {
          visibility: top;
          width: 200px;
        }

        h4 {
          margin-top: 80px;
        }
      }

      .ohpsfish {
        cursor: pointer;
        translate: 55vw 40em;
        width: 230px;

        img {
          visibility: top;
          width: 130px;
        }

        h4 {
          margin-top: 95px;
          margin-left: 10px;
        }
      }

      .blueWhale {
        cursor: pointer;
        margin: 0;
        width: 900px;
        translate: -100vw 30em;

        img {
          visibility: top;
          width: 900px;
        }

        h4 {
          margin-top: -35px;
          margin-left: 70px;
        }
      }

      .ship {
        translate: 0% 290%;
        z-index: -2;

        img {
          vertical-align: top;
          width: 100%;
          z-index: -2;
        }
      }
    }

    .card {
      .card_content {
        width: 90%;
        margin: auto;
        background-color: rgba(40, 61, 84, 0.8);
        backdrop-filter: blur(3px);
        border-radius: 20px;
        color: #eee;
        position: fixed;
        top: 12%;
        left: 0;
        right: 0;

        .ani_img {
          width: 200px;
        }

        .ani_name {
          width: 90%;
        }

        .ani_info {
          width: 90%;
        }

        .ani_features {
          width: 90%;
        }

        .close {
          left: 150px;
        }
      }
    }

    .navBar {
      right: 5px;
    }
  }
}
</style>
