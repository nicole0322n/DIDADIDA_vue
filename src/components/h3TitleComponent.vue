<template>
  <h3><slot></slot></h3>

  <!--
  slot 寫法一
  （父層）
  <slot></slot>
  （子層）
  <h3Title>熱賣商品</h3Title>

  slot 寫法二
  （父層）
  <slot name="default"></slot>
  （子層）
  <h3Title>
    <template v-slot:default>熱賣商品</template>
  </h3Title>
   -->
</template>
