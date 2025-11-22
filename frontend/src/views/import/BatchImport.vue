<template>
  <div class="batch-import-page">
    <!-- Header -->
    <div class="page-header">
      <div class="page-title">批量导入</div>
      <button class="btn-next" :disabled="!canProceed" @click="handleNext">下一步</button>
    </div>

    <!-- Steps -->
    <div class="steps-container">
      <div class="step-item">
        <div class="step-circle active">1</div>
        <div class="step-label active">上传文件</div>
      </div>
      <div class="step-item">
        <div class="step-circle">2</div>
        <div class="step-label">执行导入</div>
      </div>
      <div class="step-item">
        <div class="step-circle">3</div>
        <div class="step-label">导入完成</div>
      </div>
    </div>

    <!-- Download Template Card -->
    <div class="content-card">
      <el-icon class="card-icon"><Download /></el-icon>
      <div class="card-info">
        <div class="card-title">填写规则配置信息</div>
        <div class="card-desc">请按照数据模板的格式准备导入数据，模板中的表头名称不可更改，表头行不能删除</div>
        <div class="card-action">下载模板</div>
      </div>
    </div>

    <!-- Upload Card -->
    <div class="content-card">
      <el-icon class="card-icon"><Upload /></el-icon>
      <div class="card-info">
        <div class="card-title">上传填好的规则模板</div>
        <div class="card-desc">文件后缀名必须为xls 或xlsx （即Excel格式），文件大小不得大于10M</div>
        
        <div v-if="!uploadedFile" class="card-action" @click="triggerUpload">上传文件</div>
        
        <div v-else class="upload-file-info">
          <span>{{ uploadedFile.name }} ({{ uploadedFile.size }})</span>
          <el-icon class="remove-icon" @click="removeFile"><Close /></el-icon>
        </div>
      </div>
    </div>

    <!-- Password Section -->
    <div class="password-section">
      <label class="password-label">客户初始密码（8-20位字符，不允许输入空格）</label>
      <input type="password" v-model="password" class="password-input" placeholder="请输入初始密码" />
      <div class="password-hint">登录后系统会提示修改密码</div>
    </div>

    <!-- Hidden File Input -->
    <input type="file" ref="fileInput" style="display: none" accept=".xls,.xlsx" @change="handleFileChange" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { Download, Upload, Close } from '@element-plus/icons-vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const fileInput = ref<HTMLInputElement | null>(null);
const uploadedFile = ref<{ name: string; size: string } | null>(null);
const password = ref('');

const canProceed = computed(() => {
  return uploadedFile.value !== null && password.value.length >= 8;
});

const triggerUpload = () => {
  fileInput.value?.click();
};

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    const file = target.files[0];
    // Mock file upload
    uploadedFile.value = {
      name: file.name,
      size: '23.5 KB' // Mock size
    };
  }
};

const removeFile = () => {
  uploadedFile.value = null;
  if (fileInput.value) {
    fileInput.value.value = '';
  }
};

const handleNext = () => {
  router.push('/import/execute');
};
</script>

<style scoped>
@import '@/styles/axure/batch-import.scss';
</style>
