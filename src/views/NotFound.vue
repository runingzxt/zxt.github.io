<template>
  <div class="not-found">
    <div class="content">
      <h1 class="title">404</h1>
      <p class="desc">抱歉，您访问的页面不存在</p>
      <el-button type="primary" @click="goHome">返回首页</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const goHome = () => {
  router.push('/');
};
</script>

<style scoped lang="scss">
.not-found {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f2f5;

  .content {
    text-align: center;

    .title {
      font-size: 120px;
      font-weight: 600;
      color: #409EFF;
      margin-bottom: 20px;
      line-height: 1;
    }

    .desc {
      font-size: 18px;
      color: #606266;
      margin-bottom: 30px;
    }
  }
}

// 移动端适配
@media screen and (max-width: 768px) {
  .not-found {
    .content {
      .title {
        font-size: 80px;
      }

      .desc {
        font-size: 16px;
      }
    }
  }
}
</style>