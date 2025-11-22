<template>
  <div class="submit-oa-review-page">
    <!-- Header -->
    <div class="page-header">
      <div class="header-left">
        <div class="back-btn" @click="handleBack">
          <el-icon><ArrowLeft /></el-icon> 返回
        </div>
        <div class="page-title">提交OA审核</div>
      </div>
    </div>

    <!-- Form Section -->
    <div class="form-section">
      <div class="section-header">产品信息</div>
      
      <div class="form-row">
        <div class="form-label">产品编号：</div>
        <div class="form-value">{{ productInfo.code }}</div>
      </div>
      
      <div class="form-row">
        <div class="form-label">产品名称：</div>
        <div class="form-value">{{ productInfo.name }}</div>
      </div>
      
      <div class="form-row">
        <div class="form-label">险种类型：</div>
        <div class="form-value">{{ productInfo.type }}</div>
      </div>
      
      <div class="form-row">
        <div class="form-label">报送类型：</div>
        <div class="form-value">{{ productInfo.reportType }}</div>
      </div>
      
      <div class="section-header" style="margin-top: 30px;">审核信息</div>
      
      <div class="form-row">
        <div class="form-label required">审核人员：</div>
        <div class="form-control">
          <el-select v-model="formData.reviewer" placeholder="请选择审核人员" style="width: 100%;">
            <el-option label="张三" value="zhangsan" />
            <el-option label="李四" value="lisi" />
            <el-option label="王五" value="wangwu" />
          </el-select>
        </div>
      </div>
      
      <div class="form-row">
        <div class="form-label">备注说明：</div>
        <div class="form-control">
          <el-input
            v-model="formData.remark"
            type="textarea"
            :rows="4"
            placeholder="请输入备注说明"
          />
        </div>
      </div>
      
      <div class="form-actions">
        <el-button class="axure-btn primary" @click="handleSubmit">提交审核</el-button>
        <el-button class="axure-btn default" @click="handleBack">取消</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { ArrowLeft } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';

const router = useRouter();

const productInfo = ref({
  code: 'P20231120001',
  name: '中国人寿财产保险股份有限公司住院医疗费用保险（水滴专用版）',
  type: '健康险',
  reportType: '新产品'
});

const formData = ref({
  reviewer: '',
  remark: ''
});

const handleBack = () => {
  router.back();
};

const handleSubmit = () => {
  if (!formData.value.reviewer) {
    ElMessage.warning('请选择审核人员');
    return;
  }
  
  // Navigate to success page
  router.push('/product/submit-oa-success');
};
</script>

<style scoped>
@import '@/styles/axure/submit-oa-review.scss';
</style>
