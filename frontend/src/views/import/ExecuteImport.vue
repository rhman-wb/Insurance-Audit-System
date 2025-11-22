<template>
  <div class="execute-import-page">
    <!-- Header -->
    <div class="page-header">
      <div class="page-title">批量导入</div>
      <button class="btn-next" @click="handleNext">下一步</button>
    </div>

    <!-- Steps -->
    <div class="steps-container">
      <div class="step-item">
        <div class="step-circle completed"><el-icon><Check /></el-icon></div>
        <div class="step-label">上传文件</div>
      </div>
      <div class="step-item">
        <div class="step-circle active">2</div>
        <div class="step-label active">执行导入</div>
      </div>
      <div class="step-item">
        <div class="step-circle">3</div>
        <div class="step-label">导入完成</div>
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="summary-container">
      <div class="summary-card">
        <el-icon class="card-icon success"><CircleCheckFilled /></el-icon>
        <div class="card-content">
          <div class="card-title">本次可导入规则数量</div>
          <div class="card-value">5条</div>
        </div>
      </div>
      <div class="summary-card">
        <el-icon class="card-icon warning"><WarningFilled /></el-icon>
        <div class="card-content">
          <div class="card-title">本次不可导入规则数量</div>
          <div class="card-value">5条</div>
        </div>
      </div>
    </div>

    <!-- Action Bar -->
    <div class="action-bar">
      <button class="btn-reupload" @click="handleReupload">
        <el-icon><RefreshLeft /></el-icon> 返回重新上传
      </button>
    </div>

    <!-- Error Table -->
    <div class="error-table-container">
      <div class="table-title">不可导入规则列表</div>
      <table class="error-table">
        <thead>
          <tr>
            <th>规则编号</th>
            <th>规则描述</th>
            <th>适用要件</th>
            <th>匹配章节</th>
            <th>错误提示</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in errorList" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.description }}</td>
            <td>{{ item.requirement }}</td>
            <td>{{ item.chapter }}</td>
            <td>{{ item.error }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Check, CircleCheckFilled, WarningFilled, RefreshLeft } from '@element-plus/icons-vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const errorList = ref([
  {
    id: '1',
    description: '保险人拒绝承担赔偿责任的表述（如“投保人、被保险人未履行其对保险标的的安全应尽责任的约定而导致保险事故的，保险人不承担赔偿责任”）与《保险法》第五十一条规定不符，侵害被保险人的合法权益。',
    requirement: '条款',
    chapter: '全文',
    error: '格式输入错误'
  },
  {
    id: '2',
    description: '当条款中检索出“未交清保险费的，保险合同不生效，保险合同生效前发生保险事故的，保险人不承担保险责任。”加粗。',
    requirement: '条款',
    chapter: '全文',
    error: '格式输入错误'
  },
  {
    id: '3',
    description: '条款中出现“未发生保险事故，被保险人谎称发生了保险事故，向保险人提出赔偿请求的，保险人有权解除保险合同，并不退还保险费。”表述时，应加粗。',
    requirement: '条款',
    chapter: '赔偿处理',
    error: '格式输入错误'
  },
  {
    id: '4',
    description: '条款中出现“保险事故发生后，投保人、被保险人以伪造、变造的有关证明、资料或者其他证据，编造虚假的事故原因或夸大损失程度的，保险人对其虚报的部分不承担赔偿责任。”表述时，应加粗。',
    requirement: '条款',
    chapter: '其他事项',
    error: '格式输入错误'
  }
]);

const handleNext = () => {
  router.push('/import/complete');
};

const handleReupload = () => {
  router.push('/import/batch');
};
</script>

<style scoped>
@import '@/styles/axure/execute-import.scss';
</style>
