<template>
  <div class="upload-requirement-page">
    <div class="upload-modal">
      <!-- Header -->
      <div class="modal-header">
        <span class="modal-title">上传要件</span>
        <el-icon class="close-btn" @click="handleClose"><Close /></el-icon>
      </div>

      <!-- Body -->
      <div class="modal-body">
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>要件类型：</div>
          <div class="form-content">
            <el-select v-model="form.type" placeholder="请选择要件类型" class="axure-select">
              <el-option label="条款" value="clause" />
              <el-option label="费率表" value="rate_table" />
              <el-option label="精算报告" value="actuarial_report" />
              <el-option label="可行性报告" value="feasibility_report" />
            </el-select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-label"><span class="required">*</span>上传要件：</div>
          <div class="form-content upload-area">
            <div class="upload-trigger">选择文件</div>
            <div class="upload-hint">支持格式：.xlsx .doc .docx .pdf ，单个文件不能超过20MB</div>
            <div v-if="form.file" class="selected-file">
              {{ form.file }}
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="modal-footer">
        <button class="btn-confirm" @click="handleConfirm">确定</button>
        <button class="btn-cancel" @click="handleClose">取消</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Close } from '@element-plus/icons-vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const form = ref({
  type: '',
  file: '中国人寿财产保险股份有限公司西藏自治区中央财政补贴型羊养殖保险条款.docx' // Mock selected file
});

const handleClose = () => {
  router.back();
};

const handleConfirm = () => {
  console.log('Confirm upload:', form.value);
  router.back();
};
</script>

<style scoped>
@import '@/styles/axure/upload-requirement.scss';

.selected-file {
  margin-top: 10px;
  text-decoration: underline;
  color: #333;
}
</style>
