<template>
  <div class="dashboard-container">
    <div class="main-layout">
      <!-- Left Column -->
      <div class="left-column">
        <!-- Application Summary -->
        <div class="dashboard-card mb-4">
          <div class="card-header">
            <span class="title">应用概要</span>
          </div>
          <div class="summary-grid">
            <div class="summary-item">
              <div class="label">累计上传产品数量</div>
              <div class="value">2,805</div>
            </div>
            <div class="summary-item">
              <div class="label">近7日上传产品数量</div>
              <div class="value">672</div>
              <div class="trend">同比 0.30% <span class="up">↑</span></div>
            </div>
            <div class="summary-item">
              <div class="label">近30日上传产品数量</div>
              <div class="value">1,603</div>
              <div class="trend">同比 0.30% <span class="up">↑</span></div>
            </div>
            <div class="summary-item">
              <div class="label">错误检出率</div>
              <div class="value">57%</div>
            </div>
            <div class="summary-item">
              <div class="label">累计导入规则数量</div>
              <div class="value">141</div>
              <div class="trend">同比 0.30% <span class="up">↑</span></div>
            </div>
            <div class="summary-item">
              <div class="label">近7日导入规则数量</div>
              <div class="value">36</div>
              <div class="trend">同比 -2.44% <span class="down">↓</span></div>
            </div>
            <div class="summary-item">
              <div class="label">近30日导入规则数量</div>
              <div class="value">107</div>
              <div class="trend">同比 0.30% <span class="up">↑</span></div>
            </div>
            <div class="summary-item">
              <div class="label">平均检核时间</div>
              <div class="value">00:02:27</div>
              <div class="trend">同比 0.30% <span class="up">↑</span></div>
            </div>
          </div>
        </div>

        <!-- My Attention -->
        <div class="dashboard-card">
          <div class="card-header flex justify-between">
            <div class="flex items-center gap-2">
              <div class="blue-bar"></div>
              <span class="title">我的关注</span>
            </div>
            <div class="filters flex gap-4">
              <div class="search-box">
                <input type="text" placeholder="请输入任务名称" />
                <el-icon class="search-icon"><Search /></el-icon>
              </div>
              <div class="dropdown">按时间 <el-icon><CaretBottom /></el-icon></div>
              <div class="dropdown">全部任务 <el-icon><CaretBottom /></el-icon></div>
            </div>
          </div>
          <el-table :data="taskList" style="width: 100%" :header-cell-style="{ background: '#f5f7fa', color: '#606266' }">
            <el-table-column label="任务名称" min-width="400">
              <template #default="{ row }">
                <div class="flex items-center gap-2">
                  <el-icon color="#999999"><Document /></el-icon>
                  <span class="text-gray-600 hover:text-blue-600 cursor-pointer">{{ row.name }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="type" label="任务类型" width="120" />
            <el-table-column prop="submitter" label="提交人" width="120">
              <template #default="{ row }">
                <div class="flex items-center gap-2">
                  <el-icon><User /></el-icon>
                  <span>{{ row.submitter }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="time" label="提交时间" width="150" />
          </el-table>
        </div>
      </div>

      <!-- Right Column -->
      <div class="right-column">
        <!-- Statistics Ratio -->
        <div class="dashboard-card mb-4">
          <div class="card-header flex justify-between items-center">
            <span class="title">数量统计占比</span>
            <el-icon class="cursor-pointer text-gray-400"><Close /></el-icon>
          </div>
          
          <!-- Tabs -->
          <div class="stats-tabs flex gap-2 mb-4 border-b border-gray-100 pb-2">
            <div class="tab-item active">产品类型</div>
            <div class="tab-item">产品管理部门</div>
            <div class="tab-item">规则类型</div>
          </div>
          <div class="chart-title mb-4 text-sm text-gray-500">图标标题</div>

          <div class="chart-container flex">
            <div class="chart-image w-1/2">
              <img src="@/assets/dashboard/pie_chart.png" alt="Pie Chart" class="w-full object-contain" />
            </div>
            <div class="legend w-1/2 pl-4 space-y-2">
              <div class="legend-item" v-for="(item, index) in pieData" :key="index">
                <img :src="item.icon" class="w-3 h-3" />
                <span class="text-sm text-gray-600 w-16">{{ item.name }}</span>
                <span class="text-sm text-gray-400 w-10">{{ item.percent }}</span>
                <span class="text-sm text-gray-800">{{ item.value }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Start  -->
        <div class="dashboard-card mb-4">
          <div class="card-header">
            <span class="title">快速开始 / 便捷导航</span>
          </div>
          <div class="quick-actions-large grid grid-cols-3 gap-6 mt-6">
            <div class="action-card" @click="navigateToProduct">
              <div class="card-icon-wrapper">
                <img src="../../assets/dashboard/icon_import.png" class="card-icon" />
              </div>
              <div class="card-text">导入产品</div>
            </div>
            <div class="action-card" @click="navigateToRules">
              <div class="card-icon-wrapper">
                <img src="../../assets/dashboard/icon_create_rule.png" class="card-icon" />
              </div>
              <div class="card-text">创建规则</div>
            </div>
            <div class="action-card" @click="navigateToBatchImport">
              <div class="card-icon-wrapper">
                <img src="../../assets/dashboard/icon_batch.png" class="card-icon" />
              </div>
              <div class="card-text">批量导入</div>
            </div>
            <div class="action-card">
              <div class="card-icon-wrapper">
                <img src="../../assets/dashboard/icon_download.png" class="card-icon" />
              </div>
              <div class="card-text">下载模板</div>
            </div>
            <div class="action-card">
              <div class="card-icon-wrapper">
                <img src="../../assets/dashboard/icon_operation.png" class="card-icon" />
              </div>
              <div class="card-text">操作四</div>
            </div>
            <div class="action-card">
              <div class="card-icon-wrapper">
                <img src="../../assets/dashboard/icon_operation.png" class="card-icon" />
              </div>
              <div class="card-text">操作五</div>
            </div>
          </div>
        </div>

        <!-- Recent Dynamics -->
        <div class="dashboard-card">
          <div class="card-header">
            <span class="title">近期动态</span>
          </div>
          <div class="dynamics-list mt-4 space-y-4">
            <div class="dynamic-item flex gap-3" v-for="(item, index) in dynamics" :key="index">
              <div class="avatar-icon bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center">
                <el-icon><User /></el-icon>
              </div>
              <div class="content flex-1">
                <div class="text-sm text-gray-800">
                  <span class="font-bold">{{ item.user }}</span> 
                  {{ item.action }} 
                  <span class="text-blue-600">{{ item.target }}</span>
                </div>
                <div class="text-xs text-gray-400 mt-1">{{ item.time }}</div>
              </div>
            </div>
            <div class="text-center text-gray-400 text-sm cursor-pointer mt-2">查看更多</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Summary Cards - Axure 1:1 Replication -->
    <div class="axure-summary-section">
      <!-- Header with Title and Tabs -->
      <div class="axure-summary-header">
        <div class="axure-summary-title">
          <div class="axure-blue-bar"></div>
          <span class="axure-title-text">主页面</span>
        </div>
        
        <div class="axure-time-tabs">
          <div class="axure-time-tab active">总计</div>
          <div class="axure-time-tab">本月</div>
          <div class="axure-time-tab">本周</div>
          <div class="axure-time-tab">本日</div>
        </div>
      </div>

      <!-- Cards Container -->
      <div class="axure-cards-container">
        <!-- Card 1: 产品数量 (Blue) -->
        <div class="axure-stat-card axure-stat-card-1">
          <div class="axure-card-content">
            <div class="axure-card-count">20000</div>
            <div class="axure-card-label">产品数量</div>
          </div>
          <img src="@/assets/dashboard/icon_product.png" class="axure-card-icon" />
        </div>

        <!-- Card 2: 要件数量 (Yellow) -->
        <div class="axure-stat-card axure-stat-card-2">
          <div class="axure-card-content">
            <div class="axure-card-count">20000</div>
            <div class="axure-card-label">要件数量</div>
          </div>
          <img src="@/assets/dashboard/icon_doc.png" class="axure-card-icon" />
        </div>

        <!-- Card 3: 规则数量 (Light Blue) -->
        <div class="axure-stat-card axure-stat-card-3">
          <div class="axure-card-content">
            <div class="axure-card-count">20000</div>
            <div class="axure-card-label">规则数量</div>
          </div>
          <img src="@/assets/dashboard/icon_rule.png" class="axure-card-icon" />
        </div>

        <!-- Card 4: 已检核错误数量 (Red) -->
        <div class="axure-stat-card axure-stat-card-4">
          <div class="axure-card-content">
            <div class="axure-card-count">20000</div>
            <div class="axure-card-label">已检核错误数量</div>
          </div>
          <img src="@/assets/dashboard/icon_error.png" class="axure-card-icon" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Search, CaretBottom, Document, User, Close } from '@element-plus/icons-vue'
import icon1 from '@/assets/dashboard/legend_1.png'
import icon2 from '@/assets/dashboard/legend_2.png'
import icon3 from '@/assets/dashboard/legend_3.png'
import icon4 from '@/assets/dashboard/legend_4.png'
import icon5 from '@/assets/dashboard/legend_5.png'
import icon6 from '@/assets/dashboard/legend_6.png'

const taskList = ref([
  { name: '中国人寿财产保险股份有限公司安徽省地方财政补贴型鸭养殖保险', type: '审核', submitter: '胡潇禹', time: '2022/10/31' },
  { name: '中国人寿财产保险股份有限公司安徽省地方财政补贴型鸭养殖保险', type: '审核', submitter: '胡潇禹', time: '2022/10/31' },
  { name: '中国人寿财产保险股份有限公司安徽省地方财政补贴型鸭养殖保险', type: '审核', submitter: '胡潇禹', time: '2022/10/31' },
  { name: '中国人寿财产保险股份有限公司安徽省地方财政补贴型鸭养殖保险', type: '审核', submitter: '胡潇禹', time: '2022/10/31' },
  { name: '中国人寿财产保险股份有限公司安徽省地方财政补贴型鸭养殖保险', type: '审核', submitter: '胡潇禹', time: '2022/10/31' },
])

const pieData = [
  { name: '种植险', percent: '36%', value: 1010, icon: icon1 },
  { name: '意健险', percent: '20%', value: 561, icon: icon2 },
  { name: '车险', percent: '16%', value: 445, icon: icon3 },
  { name: '家财险', percent: '10%', value: 280, icon: icon4 },
  { name: '养殖险', percent: '9%', value: 280, icon: icon5 },
  { name: '其他', percent: '9%', value: 280, icon: icon6 },
]

const dynamics = [
  { user: '张三', action: '上传了新产品', target: '中国人寿财产保险...', time: '2小时前' },
  { user: '李四', action: '更新了规则库', target: '规则库', time: '3小时前' },
  { user: '王五', action: '完成了批量检核任务', target: '批量检核', time: '5小时前' },
]

// Navigation functions for quick action cards
const navigateToProduct = () => {
  window.location.href = '/product'
}

const navigateToRules = () => {
  window.location.href = '/rule/list'
}

const navigateToBatchImport = () => {
  window.location.href = '/import/batch'
}
</script>

<style scoped>
@import '@/styles/axure/dashboard.scss';

.dashboard-container {
  padding: 20px;
  background-color: #f5f5f5;
  min-height: calc(100vh - 64px);
}

.main-layout {
  display: flex;
  gap: 20px;
  max-width: 1706px;
  margin: 0 auto;
}

.left-column {
  flex: 1;
  min-width: 0;
}

.right-column {
  width: 550px;
  flex-shrink: 0;
}

.dashboard-card {
  background: #fff;
  padding: 20px;
  border: 1px solid #e9e9e9;
  border-radius: 2px;
}

.card-header {
  border-bottom: 1px solid #f0f0f0;
  padding-bottom: 15px;
  margin-bottom: 15px;
}

.title {

  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.summary-item {
  padding: 10px;
}

.summary-item .label {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.summary-item .value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
}

.summary-item .trend {
  font-size: 12px;
  color: #999;
}

.up { color: #f5222d; }
.down { color: #52c41a; }

.blue-bar {
  width: 4px;
  height: 16px;
  background-color: #1890ff;
}

.filters {
  display: flex;
  align-items: center;
}

.search-box {
  position: relative;
  width: 200px;
}

.search-box input {
  width: 100%;
  height: 32px;
  border: 1px solid #dcdfe6;
  padding: 0 30px 0 10px;
  border-radius: 4px;
}

.search-icon {
  position: absolute;
  right: 10px;
  top: 8px;
  color: #c0c4cc;
}

.dropdown {
  display: flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  color: #606266;
  font-size: 14px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* Large Action Cards - Axure Style */
.quick-actions-large .action-card {
  background: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid #e9e9e9;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100px;
}

.quick-actions-large .action-card:hover {
  background: #e6f7ff;
  border-color: #1890ff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(24, 144, 255, 0.15);
}

.quick-actions-large .card-icon-wrapper {
  margin-bottom: 12px;
}

.quick-actions-large .card-icon {
  width: 24px;
  height: 24px;
  object-fit: contain;
  filter: brightness(0.2);
}

.quick-actions-large .card-text {
  font-size: 16px;
  color: #333;
  font-weight: 500;
}

.quick-actions-large .action-card:hover .card-text {
  color: #1890ff;
}

.stats-tabs .tab-item {
  padding: 5px 10px;
  font-size: 12px;
  cursor: pointer;
  border: 1px solid #dcdfe6;
  color: #606266;
  border-radius: 2px;
}

.stats-tabs .tab-item.active {
  border-color: #1890ff;
  color: #1890ff;
}
</style>
