<template>
  <div class="skeleton-mobile-grid">
    <div v-for="i in 8" :key="i" class="skeleton-mobile-card">
      <el-skeleton animated>
        <template #template>
          <el-skeleton-item variant="image" class="skeleton-img" />
          <div class="skeleton-content">
            <el-skeleton-item variant="h3" class="skeleton-title" />
            <div class="skeleton-info-row">
              <el-skeleton-item variant="text" class="skeleton-text" />
              <el-skeleton-item variant="text" class="skeleton-price" />
            </div>
          </div>
        </template>
      </el-skeleton>
    </div>
  </div>
</template>

<style scoped>
.skeleton-mobile-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
  width: 100%;
  padding: 0.5rem;
}
.skeleton-mobile-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
  padding: 0.5rem 0.5rem 0.75rem 0.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
}
.skeleton-img {
  width: 90px;
  height: 90px;
  border-radius: 8px;
  margin: 0 auto;
  display: block;
}
.skeleton-content {
  width: 100%;
  margin-top: 0.5rem;
}
.skeleton-title {
  width: 70%;
  height: 16px;
  margin-bottom: 0.5rem;
}
.skeleton-info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
.skeleton-text {
  width: 40%;
  height: 12px;
}
.skeleton-price {
  width: 30%;
  height: 12px;
}
</style> 