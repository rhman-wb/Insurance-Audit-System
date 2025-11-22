<template>
  <div class="rule-list-page">
    <!-- Page Header -->
    <div class="page-header">
      <div class="title-bar">
        <div class="blue-mark"></div>
        <span class="page-title">规则管理</span>
      </div>
    </div>

    <!-- Filter Section -->
    <div class="filter-section">
      <div class="filter-title">筛选查询</div>
      
      <!-- Filter Row 1 -->
      <div class="filter-row">
        <div class="filter-item">
          <span class="filter-label">规则管理部门:</span>
          <el-select v-model="filters.department" placeholder="全部" class="filter-select">
            <el-option label="全部" value="all" />
            <el-option label="部门A" value="deptA" />
            <el-option label="部门B" value="deptB" />
          </el-select>
        </div>
        
        <div class="filter-item">
          <span class="filter-label">审核状态:</span>
          <el-select v-model="filters.auditStatus" placeholder="全部" class="filter-select">
            <el-option label="全部" value="all" />
            <el-option label="待审核" value="pending" />
            <el-option label="已通过" value="approved" />
          </el-select>
        </div>
        
        <div class="filter-item">
          <span class="filter-label">有效状态:</span>
          <el-select v-model="filters.validStatus" placeholder="全部" class="filter-select">
            <el-option label="全部" value="all" />
            <el-option label="有效" value="valid" />
            <el-option label="无效" value="invalid" />
          </el-select>
        </div>
      </div>

      <!-- Filter Row 2 -->
      <div class="filter-row">
        <div class="filter-item">
          <span class="filter-label">适用险种:</span>
          <el-select v-model="filters.insuranceType" placeholder="全部" class="filter-select">
            <el-option label="全部" value="all" />
            <el-option label="车险" value="car" />
            <el-option label="意健险" value="health" />
          </el-select>
        </div>
        
        <div class="filter-item">
          <span class="filter-label">适用章节:</span>
          <el-select v-model="filters.chapter" placeholder="全部" class="filter-select">
            <el-option label="全部" value="all" />
            <el-option label="第一章" value="ch1" />
            <el-option label="第二章" value="ch2" />
          </el-select>
        </div>
        
        <div class="filter-item">
          <span class="filter-label">适用经营区域:</span>
          <el-select v-model="filters.region" placeholder="全部" class="filter-select">
            <el-option label="全部" value="all" />
            <el-option label="全国" value="national" />
            <el-option label="区域" value="regional" />
          </el-select>
        </div>
        
        <div class="filter-item">
          <el-input 
            v-model="filters.category" 
            placeholder="输入产品类别" 
            class="filter-input"
            style="width: 180px;"
          />
        </div>
      </div>

      <!-- Filter Row 3 -->
      <div class="filter-row">
        <div class="filter-item">
          <span class="filter-label">输入查询:</span>
          <el-input 
            v-model="filters.keyword" 
            placeholder="请输入关键词" 
            class="filter-input"
          />
        </div>
      </div>

      <!-- Selected Filters -->
      <div class="selected-filters">
        <span class="selected-label">已选条件:</span>
        <div class="filter-tag">标签 <el-icon><Close /></el-icon></div>
        <div class="filter-tag">标签 <el-icon><Close /></el-icon></div>
        <div class="filter-tag">标签 <el-icon><Close /></el-icon></div>
        <span class="clear-all">清除全部</span>
      </div>
    </div>

    <!-- Main Card -->
    <div class="main-card">
      <!-- Toolbar -->
      <div class="toolbar">
        <span class="toolbar-title">全部规则</span>
        <div class="action-buttons">
          <button class="action-btn">
            <el-icon><Delete /></el-icon> 删除
          </button>
          <button class="action-btn">
            <el-icon><Star /></el-icon> 关注
          </button>
          <button class="action-btn">
            <el-icon><FolderAdd /></el-icon> 导入
          </button>
          <button class="action-btn">
            <el-icon><Upload /></el-icon> 模板批量导入
          </button>
          <button class="action-btn action-btn-primary" @click="$router.push('/rule/add')">
            <el-icon><Plus /></el-icon> 添加
          </button>
          <button class="action-btn">
            <el-icon><Document /></el-icon> 单条规则创建
          </button>
          <button class="action-btn">
            <el-icon><DocumentChecked /></el-icon> 提交OA审核
          </button>
        </div>
      </div>

      <!-- Table -->
      <el-table 
        :data="ruleList" 
        class="rule-table"
        style="width: 100%"
        :header-cell-style="{ background: '#f2f2f2', color: '#333333' }"
      >
        <el-table-column type="selection" width="55" />
        <el-table-column label="文件" min-width="400">
          <template #header>
            <span>全部产品 / 产品名称</span>
          </template>
          <template #default="{ row }">
            <div class="rule-name-cell">
              <img src="@/assets/product/icon_file.png" class="rule-icon" />
              <span class="rule-name">{{ row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="size" label="文件大小" width="150" />
        <el-table-column prop="updateTime" label="更新时间" width="200" />
        <el-table-column label="操作" width="350">
          <template #default>
            <div class="action-links">
              <span class="link"><el-icon><Delete /></el-icon> 删除</span>
              <span class="link"><el-icon><Rank /></el-icon> 移动</span>
              <span class="link"><el-icon><Edit /></el-icon> 重命名</span>
              <span class="link"><el-icon><Download /></el-icon> 下载</span>
              <span class="link"><el-icon><Share /></el-icon> 分享</span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- Pagination -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="prev, pager, next, sizes"
          background
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { 
  Close, Delete, Star, FolderAdd, Upload, Plus, 
  Document, DocumentChecked, Rank, Edit, Download, Share
} from '@element-plus/icons-vue'

// Filters
const filters = ref({
  department: 'all',
  auditStatus: 'all',
  validStatus: 'all',
  insuranceType: 'all',
  chapter: 'all',
  region: 'all',
  category: '',
  keyword: ''
})

// Table Data - Matching Axure Prototype
const ruleList = ref([
  { id: 1, name: '项目APP交互设计文档', size: '-', updateTime: '9月7日 20:11' },
  { id: 2, name: '项目APP交互设计文档', size: '-', updateTime: '9月7日 22:03' },
  { id: 3, name: '项目APP交互设计文档', size: '-', updateTime: '9月7日 22:03' },
  { id: 4, name: '项目APP交互设计文档', size: '-', updateTime: '9月7日 22:03' },
  { id: 5, name: '项目APP交互设计文档', size: '-', updateTime: '9月7日 22:03' },
  { id: 6, name: '项目APP交互设计文档', size: '-', updateTime: '9月7日 22:03' },
  { id: 7, name: '项目APP交互设计文档', size: '-', updateTime: '9月7日 22:03' },
  { id: 8, name: '项目APP交互设计文档', size: '-', updateTime: '9月7日 22:03' },
  { id: 9, name: '项目APP交互设计文档', size: '-', updateTime: '9月7日 20:11' },
  { id: 10, name: '项目APP交互设计文档', size: '-', updateTime: '9月7日 22:03' },
])

// Pagination
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(50)
</script>

<style scoped>
@import '@/styles/axure/rule-list.scss';
</style>
