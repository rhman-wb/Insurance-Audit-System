<template>
  <div class="audit-results-page">
    <!-- Header -->
    <div class="page-header">
      <div class="header-left">
        <div class="page-title">检核结果</div>
      </div>
      <div class="header-right">
        <el-button class="axure-btn default" @click="handleExport">导出</el-button>
        <el-button class="axure-btn primary" @click="handleReCheck">重新检核</el-button>
      </div>
    </div>

    <!-- Filter Section -->
    <div class="filter-container">
      <div class="filter-item">
        <span class="label">规则类型：</span>
        <el-select v-model="filters.ruleType" placeholder="全部">
          <el-option label="全部" value="" />
          <el-option label="格式规则" value="format" />
          <el-option label="内容规则" value="content" />
        </el-select>
      </div>
      <div class="filter-item">
        <span class="label">文档类型：</span>
        <el-select v-model="filters.docType" placeholder="全部">
          <el-option label="全部" value="" />
          <el-option label="条款" value="terms" />
          <el-option label="费率" value="rates" />
        </el-select>
      </div>
      <div class="filter-item">
        <el-button class="axure-btn primary" @click="handleSearch">查询</el-button>
        <el-button class="axure-btn default" @click="handleReset">重置</el-button>
      </div>
    </div>

    <!-- Results Container -->
    <div class="results-container">
      <!-- Summary Cards -->
      <div class="summary-cards">
        <div class="summary-card">
          <div class="count">12</div>
          <div class="label">检核文档数</div>
        </div>
        <div class="summary-card">
          <div class="count danger">3</div>
          <div class="label">发现问题数</div>
        </div>
        <div class="summary-card">
          <div class="count warning">5</div>
          <div class="label">建议修改数</div>
        </div>
        <div class="summary-card">
          <div class="count">8</div>
          <div class="label">通过规则数</div>
        </div>
      </div>

      <!-- Custom Table -->
      <table class="axure-table">
        <thead>
          <tr>
            <th style="width: 150px;">规则ID</th>
            <th style="width: 200px;">规则名称</th>
            <th style="width: 150px;">规则类型</th>
            <th style="width: 300px;">涉及文档</th>
            <th style="width: 100px;">状态</th>
            <th style="width: 150px;">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in tableData" :key="index">
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td>{{ item.type }}</td>
            <td>{{ item.doc }}</td>
            <td>
              <span :class="getStatusClass(item.status)">{{ item.status }}</span>
            </td>
            <td class="col-action">
              <span @click="handleView(item)">查看详情</span>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <div class="pagination-container">
        <el-pagination
          background
          layout="prev, pager, next"
          :total="100"
          v-model:current-page="currentPage"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const currentPage = ref(1);

const filters = ref({
  ruleType: '',
  docType: ''
});

const tableData = ref([
  { id: 'R001', name: '条款格式检查', type: '格式规则', doc: '中国人寿财产保险股份有限公司住院医疗费用保险（水滴专用版）条款', status: '未通过' },
  { id: 'R002', name: '费率表完整性', type: '内容规则', doc: '费率表', status: '通过' },
  { id: 'R003', name: '险种代码规范', type: '格式规则', doc: '产品备案表', status: '未通过' },
  { id: 'R004', name: '免责条款显著标识', type: '内容规则', doc: '中国人寿财产保险股份有限公司住院医疗费用保险（水滴专用版）条款', status: '建议修改' },
  { id: 'R005', name: '销售区域限制', type: '内容规则', doc: '销售管理办法', status: '通过' },
]);

const getStatusClass = (status: string) => {
  if (status === '未通过') return 'text-danger';
  if (status === '建议修改') return 'text-warning';
  return 'text-success';
};

const handleSearch = () => {
  console.log('Search triggered');
};

const handleReset = () => {
  filters.value = { ruleType: '', docType: '' };
};

const handleExport = () => {
  console.log('Export triggered');
};

const handleReCheck = () => {
  router.push('/audit/process');
};

const handleView = (item: any) => {
  router.push('/audit/document');
};
</script>

<style scoped>
@import '@/styles/axure/audit-results.scss';

.text-danger { color: #D9001B; }
.text-warning { color: #F59A23; }
.text-success { color: #67C23A; }
</style>
