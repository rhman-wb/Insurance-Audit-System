<template>
  <div class="import-complete-page">
    <!-- Header -->
    <div class="page-header">
      <div class="page-title">批量导入</div>
    </div>

    <!-- Steps -->
    <div class="steps-container">
      <div class="step-item">
        <div class="step-circle completed"><el-icon><Check /></el-icon></div>
        <div class="step-label">上传文件</div>
      </div>
      <div class="step-item">
        <div class="step-circle completed"><el-icon><Check /></el-icon></div>
        <div class="step-label">执行导入</div>
      </div>
      <div class="step-item">
        <div class="step-circle active">3</div>
        <div class="step-label active">导入完成</div>
      </div>
    </div>

    <!-- Success Card -->
    <div class="success-card">
      <div class="success-header">
        <el-icon class="success-icon"><CircleCheckFilled /></el-icon>
        <div class="success-title">提交成功</div>
      </div>

      <div class="project-info">
        <div class="info-row">
          <span class="info-label">项目名称</span>
          <span>--</span>
        </div>
        <div class="info-row">
          <span class="info-label">项目 ID</span>
          <span>33842</span>
        </div>
        <div class="info-row">
          <span class="info-label">负责人</span>
          <span>胡潇禹</span>
        </div>
        <div class="info-row">
          <span class="info-label">生效时间</span>
          <span>2022-10-31 ~ 2022-11-11</span>
        </div>
      </div>

      <!-- Timeline -->
      <div class="timeline-container">
        <div class="timeline-item">
          <div class="timeline-icon completed"><el-icon><UserFilled /></el-icon></div>
          <div class="timeline-content">
            <div class="timeline-title">胡潇禹</div>
            <div class="timeline-desc">规则导入</div>
            <div class="timeline-time">2022-12-12 12:32</div>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-icon active"><el-icon><Tools /></el-icon></div>
          <div class="timeline-content">
            <div class="timeline-title">OA审核</div>
            <div class="timeline-desc">技术评估</div>
            <div class="timeline-time">刘方</div>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-icon"><el-icon><Flag /></el-icon></div>
          <div class="timeline-content">
            <div class="timeline-title">完成</div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="action-buttons">
        <button class="btn-default" @click="handleBack">返回列表</button>
        <button class="btn-default" @click="handleReImport">重新导入</button>
        <button class="btn-primary" @click="handleViewResults">查看检核结果</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Check, CircleCheckFilled, UserFilled, Tools, Flag } from '@element-plus/icons-vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const handleBack = () => {
  router.push('/product');
};

const handleViewResults = () => {
  router.push('/audit/results');
};

const handleReImport = () => {
  router.push('/import/batch');
};
</script>

<style scoped>
@import '@/styles/axure/import-complete.scss';
</style>
