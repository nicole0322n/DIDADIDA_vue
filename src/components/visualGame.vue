<template>
  <div class="wrapper" ref="wrapper">
    <video
      :src="require('../assets/video/pexels_videos_2556894 (1080p).mp4')"
      class="videoShark"
      autoplay
      loop
      muted
    ></video>
    <div class="shadow" ref="shadow"></div>
  </div>
</template>
<script>
export default {
  name: "product",
  data() {
    return {};
  },
  methods: {
    getClient(e) {
      const wrapper = this.$refs.wrapper;
      const shadow = this.$refs.shadow;
      if (!wrapper || !shadow) return;

      const rect = wrapper.getBoundingClientRect(); // 取得 wrapper 在視窗的相對位置
      const point = e.touches ? e.touches[0] : e; // 取得 滑鼠 位置，取得方式：e or touches

      // 滑鼠在 wrapper 內的座標: 滑鼠在視窗相對位置 - 容器在視窗相對位置 = 滑鼠在容器裡的相對位置
      const x = point.clientX - rect.left;
      const y = point.clientY - rect.top;

      // 滑鼠離容器中心有多遠，就移動多遠。
      shadow.style.transform = `translate(${x - rect.width / 2}px, ${
        y - rect.height / 2
      }px) translate(-50%, -50%)`;
    },
  },
  mounted() {
    document.addEventListener("mousemove", this.getClient);
    document.addEventListener("touchmove", this.getClient);
  },
  beforeUnmount() {
    document.removeEventListener("mousemove", this.getClient);
    document.removeEventListener("touchmove", this.getClient);
  },
};
</script>

<style scoped lang="scss">
body {
  margin: 0;
  padding: 0;
}

.videoShark {
  width: 100%;
  vertical-align: bottom;
}

.wrapper {
  height: 70vh;
  position: relative;
  overflow: hidden;
  background-position: top;
  transition: 2s;
}

.wrapperChangePositionLeft {
  background-position: bottom;
}

.shadow {
  position: absolute;
  width: 200vw;
  height: 250vh;
  left: 50%;
  top: 50%;
  transform: translateX(-50%) translateY(-50%);
  background-image: radial-gradient(
    circle at center,
    transparent,
    #000000bf 10%
  );
}
</style>
