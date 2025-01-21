<template>
  <div class="flex mt-10">
    <div class="w-[800px] mx-auto h-[400px]">
      <el-space direction="vertical">
        <el-skeleton style="width:750px; display: flex; gap: 20px" animated>
          <template #template>
            <div class="bg-[#f5f5f5] h-[400px] w-[400px] grid">
              <el-skeleton-item variant="image" style="width: 100%; height: 100%"/>
            </div>
            <div class="self-start pr-5 flex flex-col justify-between gap-10">
              <ul class="text-[#FFDB00] text-2xl font-extrabold">
                <li class="text-sm mb-10 text-white">
                  <el-skeleton-item style="height: 30px;" variant="text"/>
                </li>
                <li>
                  <el-skeleton-item variant="text"/>
                </li>
                <li>
                  <el-skeleton-item variant="text"/>
                </li>
              </ul>
              <div class="w-[70px] text-white">
                <el-skeleton-item variant="text" style="width: 60px; height: 35px; border-radius: 0"/>
              </div>
              <div class="flex w-[200px] gap-4 flex-col justify-center btn-function">
                <div class="btn_1">
                  <el-skeleton-item variant="button" style="width: 200px; border-radius: 20px"/>
                </div>
                <el-skeleton-item variant="button" style="width: 200px; border-radius: 20px"/>
              </div>
            </div>
          </template>
        </el-skeleton>
      </el-space>
    </div>
  </div>
</template>
<script setup lang="ts">
</script>