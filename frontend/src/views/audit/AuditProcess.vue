<template>
  <div class="audit-process-page">
    <!-- Header -->
    <div class="page-header">
      <div class="header-left">
        <div class="back-btn" @click="handleBack">
          <el-icon><ArrowLeft /></el-icon> 返回
        </div>
        <div class="page-title">检核过程</div>
      </div>
    </div>

    <!-- Steps -->
    <div class="steps-container">
      <div class="step-item">
        <div class="step-circle completed"><el-icon><Check /></el-icon></div>
        <div class="step-label">规则选取</div>
      </div>
      <div class="step-item">
        <div class="step-circle active">2</div>
        <div class="step-label active">产品检核</div>
      </div>
      <div class="step-item">
        <div class="step-circle">3</div>
        <div class="step-label">检核完成</div>
      </div>
    </div>

    <!-- Process Content -->
    <div class="process-content">
      <div class="stats-cards">
        <div class="stat-card">
          <el-icon class="stat-icon success"><CircleCheckFilled /></el-icon>
          <div class="stat-title">已检核产品数量</div>
          <div class="stat-value">10 个</div>
        </div>
        <div class="stat-card">
          <el-icon class="stat-icon warning"><WarningFilled /></el-icon>
          <div class="stat-title">已检出错误数量</div>
          <div class="stat-value">35 个</div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="action-buttons">
        <button class="btn-default" @click="handleReselect">重新选取规则</button>
        <button class="btn-primary" @click="handleBackground">后台进行</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Check, CircleCheckFilled, WarningFilled, ArrowLeft } from '@element-plus/icons-vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const handleBack = () => {
  router.push('/audit/results');
};

const handleReselect = () => {
  router.push('/rule/list');
};

const handleBackground = () => {
  // Simulate background processing or navigate to results
  router.push('/audit/results');
};
</script>

<style scoped>
@import '@/styles/axure/audit-process.scss';
</style>
