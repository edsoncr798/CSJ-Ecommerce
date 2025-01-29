<script setup lang="ts">
</script>

<template>
  <el-menu
      mode="horizontal"
      :ellipsis="false"
      class="menu_products"
  >
    <div class="flex p-0 items-center justify-center w-full h-full">
      <el-sub-menu index="0">
        <template #title>Productos</template>
        <el-menu-item index="2-1">item one</el-menu-item>
        <el-menu-item index="2-2">item two</el-menu-item>
        <el-menu-item index="2-3">item three</el-menu-item>
      </el-sub-menu>
    </div>
  </el-menu>
</template>

<style>
.menu_products {
  --el-menu-bg-color: none !important;
  padding: 0 !important;
  margin: 0 !important;
}

.menu_products .el-sub-menu__title .el-tooltip__trigger{
  padding-left: 0;
}

.menu_products .el-sub-menu__title{
  background: none !important;
  color: white !important;
  margin: 0 !important;
  height: 20px;
}

.menu-items {
  --el-menu-bg-color: #fff !important;
  border-style: none !important;
  --el-menu-text-color: #FFDB00 !important;
  list-style: none !important;
  border-bottom: none !important;
}


.el-menu {
  --el-menu-bg-color: #0e3689;
  --el-menu-text-color: #fff;
  border-radius: 2px !important;
  border-color: transparent !important;
  height: 50px;
}
</style>