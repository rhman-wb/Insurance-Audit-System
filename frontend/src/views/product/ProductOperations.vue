<template>
  <div class="product-operations-page">
    <!-- Header -->
    <div class="page-header">
      <div class="header-left">
        <div class="back-btn" @click="handleBack">
          <el-icon><ArrowLeft /></el-icon> 返回列表
        </div>
        <div class="page-title">产品操作</div>
      </div>
      <div class="header-right">
        <el-button class="axure-btn default" @click="handleExport">导出</el-button>
      </div>
    </div>

    <!-- Product Info Section -->
    <div class="product-info-section">
      <div class="section-header">产品信息</div>
      <div class="info-grid">
        <div class="info-item">
          <span class="label">产品编号：</span>
          <span class="value">{{ productInfo.code }}</span>
        </div>
        <div class="info-item">
          <span class="label">产品状态：</span>
          <span class="value">
            <span :class="['status-badge', getStatusClass(productInfo.status)]">
              {{ productInfo.status }}
            </span>
          </span>
        </div>
        <div class="info-item">
          <span class="label">创建时间：</span>
          <span class="value">{{ productInfo.createTime }}</span>
        </div>
        
        <div class="info-item full-width">
          <span class="label">产品名称：</span>
          <span class="value">{{ productInfo.name }}</span>
        </div>
        
        <div class="info-item">
          <span class="label">险种类型：</span>
          <span class="value">{{ productInfo.type }}</span>
        </div>
        <div class="info-item">
          <span class="label">主附险：</span>
          <span class="value">{{ productInfo.mainOrAdditional }}</span>
        </div>
        <div class="info-item">
          <span class="label">开发方式：</span>
          <span class="value">{{ productInfo.developmentMethod }}</span>
        </div>
        
        <div class="info-item">
          <span class="label">报送类型：</span>
          <span class="value">{{ productInfo.reportType }}</span>
        </div>
        <div class="info-item">
          <span class="label">经营区域：</span>
          <span class="value">{{ productInfo.operatingArea }}</span>
        </div>
        <div class="info-item">
          <span class="label">修订类型：</span>
          <span class="value">{{ productInfo.revisionType || '/' }}</span>
        </div>
      </div>
    </div>

    <!-- Operations Section -->
    <div class="operations-section">
      <div class="section-header">产品操作</div>
      <div class="operations-grid">
        <div class="operation-btn" @click="handleEdit">
          <el-icon class="icon"><Edit /></el-icon>
          <span class="text">编辑产品</span>
        </div>
        
        <div class="operation-btn" @click="handleViewRequirements">
          <el-icon class="icon"><Document /></el-icon>
          <span class="text">查看要件</span>
        </div>
        
        <div class="operation-btn" @click="handleUploadRequirements">
          <el-icon class="icon"><Upload /></el-icon>
          <span class="text">上传要件</span>
        </div>
        
        <div class="operation-btn" @click="handleSubmitOA">
          <el-icon class="icon"><Check /></el-icon>
          <span class="text">提交OA</span>
        </div>
        
        <div class="operation-btn" @click="handleAudit">
          <el-icon class="icon"><Tools /></el-icon>
          <span class="text">执行检核</span>
        </div>
        
        <div class="operation-btn" @click="handleViewAuditResults">
          <el-icon class="icon"><Flag /></el-icon>
          <span class="text">查看检核结果</span>
        </div>
        
        <div class="operation-btn" @click="handleCopy">
          <el-icon class="icon"><DocumentCopy /></el-icon>
          <span class="text">复制产品</span>
        </div>
        
        <div class="operation-btn" @click="handleDelete">
          <el-icon class="icon"><Delete /></el-icon>
          <span class="text">删除产品</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { ArrowLeft, Edit, Document, Upload, Check, Tools, Flag, Delete } from '@element-plus/icons-vue';
import { DocumentCopy } from '@element-plus/icons-vue';

const router = useRouter();
const route = useRoute();

const productInfo = ref({
  code: 'P20231120001',
  name: '中国人寿财产保险股份有限公司住院医疗费用保险（水滴专用版）',
  status: '草稿',
  type: '健康险',
  mainOrAdditional: '主险',
  developmentMethod: '自主开发',
  reportType: '新产品',
  operatingArea: '全国',
  revisionType: '',
  createTime: '2023-11-20 10:30:00'
});

const getStatusClass = (status: string) => {
  const statusMap: Record<string, string> = {
    '草稿': 'draft',
    '已提交': 'submitted',
    '已通过': 'approved',
    '已驳回': 'rejected'
  };
  return statusMap[status] || 'draft';
};

const handleBack = () => {
  router.push('/product');
};

const handleExport = () => {
  console.log('Export product');
};

const handleEdit = () => {
  router.push(`/product/edit/${route.params.id}`);
};

const handleViewRequirements = () => {
  router.push('/product/requirement-details');
};

const handleUploadRequirements = () => {
  router.push(`/product/upload-requirement`);
};

const handleSubmitOA = () => {
  router.push('/product/submit-oa-review');
};

const handleAudit = () => {
  router.push('/import/batch');
};

const handleViewAuditResults = () => {
  router.push('/audit/results');
};

const handleCopy = () => {
  console.log('Copy product');
};

const handleDelete = () => {
  console.log('Delete product');
};
</script>

<style scoped>
@import '@/styles/axure/product-operations.scss';
</style>
