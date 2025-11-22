<template>
  <div class="requirement-details-page">
    <!-- Header -->
    <div class="details-header">
      <div class="header-top">
        <div class="project-title">中国人寿财产保险股份有限公司西藏自治区中央财政补贴型羊养殖保险-修订</div>
        <div class="header-actions">
          <button class="action-btn">
            <el-icon><Delete /></el-icon> 删除
          </button>
          <button class="action-btn">
            <el-icon><Edit /></el-icon> 编辑
          </button>
          <button class="action-btn" @click="$router.back()">
            <el-icon><ArrowLeft /></el-icon> 返回
          </button>
        </div>
      </div>
      <div class="header-meta">
        <div class="meta-item">
          <el-icon><User /></el-icon> 李小红
        </div>
        <div class="meta-item">
          <el-icon><Clock /></el-icon> 07-07 12:00
        </div>
        <div class="meta-item">
          <el-icon><Star /></el-icon> 已关注
        </div>
      </div>
    </div>

    <!-- Info Section -->
    <div class="info-section">
      <div class="info-row">
        <span class="label">文件描述：</span>
        <span class="value">项目重要文档，请勿外传</span>
      </div>
      <div class="info-row">
        <span class="label">参与人：</span>
        <span class="value">
          <el-avatar :size="24" icon="UserFilled" />
          <el-avatar :size="24" icon="UserFilled" />
          <el-avatar :size="24" icon="UserFilled" />
        </span>
      </div>
    </div>

    <!-- Attachment List -->
    <div class="attachment-list">
      <div class="section-title">附件列表</div>
      
      <el-table :data="attachments" style="width: 100%" class="attachment-table">
        <el-table-column prop="format" label="格式" width="80" />
        <el-table-column label="附件名称" min-width="300">
          <template #default="scope">
            <div class="file-name-cell">
              <el-icon class="file-icon"><Document /></el-icon>
              {{ scope.row.name }}
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="文件类型" width="120" />
        <el-table-column prop="status" label="检核状态" width="100" />
        <el-table-column prop="updateTime" label="最后更新时间" width="150" />
        <el-table-column label="操作" width="350">
          <template #default="scope">
            <div class="action-links">
              <span class="link">原文档下载</span>
              <span class="link">检核后文档下载</span>
              <span class="link">检核结果在线预览</span>
              <span class="link">重新上传</span>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Delete, Edit, ArrowLeft, User, Clock, Star, Document, UserFilled } from '@element-plus/icons-vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const attachments = ref([
  {
    format: 'DOCX',
    name: '中国人寿财产保险股份有限公司西藏自治区中央财政补贴型羊养殖保险费率表.docx',
    type: '费率表',
    status: '',
    updateTime: '9月7日 20:11'
  },
  {
    format: 'DOCX',
    name: '中国人寿财产保险股份有限公司西藏自治区中央财政补贴型羊养殖保险费率精算报告.docx',
    type: '精算报告',
    status: '',
    updateTime: '9月7日 20:11'
  },
  {
    format: 'DOCX',
    name: '中国人寿财产保险股份有限公司西藏自治区中央财政补贴型羊养殖保险可行性报告.docx',
    type: '可行性报告',
    status: '',
    updateTime: '9月7日 20:11'
  },
  {
    format: 'DOCX',
    name: '中国人寿财产保险股份有限公司西藏自治区中央财政补贴型羊养殖保险条款.docx',
    type: '条款',
    status: '',
    updateTime: '9月7日 20:11'
  },
  {
    format: 'XLS',
    name: '产品信息登记表.xls',
    type: '产品信息登记表',
    status: '',
    updateTime: '9月7日 20:11'
  }
]);
</script>

<style scoped>
@import '@/styles/axure/requirement-details.scss';
</style>
