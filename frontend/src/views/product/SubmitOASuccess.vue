<template>
  <div class="submit-oa-success-page">
    <div class="success-container">
      <el-icon class="success-icon"><CircleCheckFilled /></el-icon>
      
      <div class="success-title">提交成功</div>
      
      <div class="success-message">
        您的产品已成功提交OA审核，请耐心等待审核结果。<br>
        审核完成后系统将自动通知您。
      </div>
      
      <div class="info-section">
        <div class="info-row">
          <div class="label">产品编号：</div>
          <div class="value">{{ productInfo.code }}</div>
        </div>
        <div class="info-row">
          <div class="label">产品名称：</div>
          <div class="value">{{ productInfo.name }}</div>
        </div>
        <div class="info-row">
          <div class="label">提交时间：</div>
          <div class="value">{{ productInfo.submitTime }}</div>
        </div>
        <div class="info-row">
          <div class="label">审核人员：</div>
          <div class="value">{{ productInfo.reviewer }}</div>
        </div>
      </div>
      
      <div class="action-buttons">
        <el-button class="axure-btn primary" @click="handleViewDetails">查看详情</el-button>
        <el-button class="axure-btn default" @click="handleBackToList">返回列表</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { CircleCheckFilled } from '@element-plus/icons-vue';

const router = useRouter();

const productInfo = ref({
  code: 'P20231120001',
  name: '中国人寿财产保险股份有限公司住院医疗费用保险（水滴专用版）',
  submitTime: new Date().toLocaleString('zh-CN'),
  reviewer: '张三'
});

const handleViewDetails = () => {
  router.push('/product/operations/1');
};

const handleBackToList = () => {
  router.push('/product');
};
</script>

<style scoped>
@import '@/styles/axure/submit-oa-success.scss';
</style>
