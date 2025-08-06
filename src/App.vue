<template>
  <div id="app">
    <keep-alive :include="['SearchIndex']">
      <router-view/>
    </keep-alive>

  </div>
</template>

<style lang="less">
</style>
