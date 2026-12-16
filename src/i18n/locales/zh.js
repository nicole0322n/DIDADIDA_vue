import en from "./en";

const zh = Object.fromEntries(Object.keys(en).map((key) => [key, key]));

export default {
  ...zh,
  // 如果某句中文要顯示成不同文字，在這裡覆蓋
  // 人: "位",
};
