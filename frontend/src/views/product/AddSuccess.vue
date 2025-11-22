<template>
  <div class="add-success-page">
    <div class="success-card">
      <div class="success-icon-container">
        <el-icon class="success-icon"><CircleCheckFilled /></el-icon>
      </div>
      <div class="success-title">提交成功</div>

      <div class="project-info">
        <div class="project-name">项目名称</div>
        <div class="info-row">
          <span>项目 ID：33842</span>
          <span>负责人：胡潇禹</span>
          <span>生效时间：2022-10-31 ~ 2022-11-11</span>
        </div>
      </div>

      <div class="action-buttons">
        <button class="btn-action secondary" @click="$router.push('/product')">返回列表</button>
        <button class="btn-action primary" @click="handleViewProject">查看项目</button>
        <button class="btn-action secondary" @click="handlePrint">打 印</button>
      </div>

      <div class="document-link">
        <a href="#">中国人寿财产保险股份有限公司西藏自治区中央财政补贴型羊养殖保险费率表.docx</a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CircleCheckFilled } from '@element-plus/icons-vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const handleViewProject = () => {
  console.log('View Project');
  // Navigate to project details
};

const handlePrint = () => {
  window.print();
};
</script>

<style scoped>
@import '@/styles/axure/add-success.scss';
</style>
