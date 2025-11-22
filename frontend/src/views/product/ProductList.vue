<template>
  <div class="product-list-page">
    <!-- Page Header -->
    <div class="page-header">
      <div class="title-bar">
        <div class="blue-mark"></div>
        <span class="page-title">产品管理主界面</span>
      </div>
      <div class="header-actions">
        <button class="action-btn close-btn">关闭</button>
        <button class="action-btn return-btn" @click="handleReturn">
          <el-icon><ArrowLeft /></el-icon> 返回
        </button>
      </div>
    </div>

    <!-- Main Content Card -->
    <div class="main-card">
      <!-- Filter Section -->
      <div class="filter-section">
        <div class="section-title">筛选查询</div>
        <div class="filter-grid">
          <div class="filter-item">
            <div class="filter-label">产品类别：</div>
            <el-select v-model="filters.category" placeholder="请选择产品类别" class="filter-control" clearable>
              <el-option label="全部" value="" />
              <el-option label="农险" value="农险" />
              <el-option label="健康险" value="健康险" />
              <el-option label="意外险" value="意外险" />
            </el-select>
          </div>
          
          <div class="filter-item">
            <div class="filter-label">产品类型：</div>
            <el-select v-model="filters.type" placeholder="全部" class="filter-control" clearable>
              <el-option label="全部" value="" />
              <el-option label="主险" value="主险" />
              <el-option label="附加险" value="附加险" />
            </el-select>
          </div>
          
          <div class="filter-item">
            <div class="filter-label">开发类型：</div>
            <el-select v-model="filters.devType" placeholder="全部" class="filter-control" clearable>
              <el-option label="全部" value="" />
              <el-option label="自主开发" value="自主开发" />
              <el-option label="合作开发" value="合作开发" />
            </el-select>
          </div>
          
          <div class="filter-item">
            <div class="filter-label">险种类型：</div>
            <el-select v-model="filters.insuranceType" placeholder="全部" class="filter-control" clearable>
              <el-option label="全部" value="" />
              <el-option label="健康险" value="健康险" />
              <el-option label="意外险" value="意外险" />
              <el-option label="农险" value="农险" />
            </el-select>
          </div>
          
          <div class="filter-item">
            <div class="filter-label">创建时间：</div>
            <el-date-picker
              v-model="filters.startDate"
              type="date"
              placeholder="09-12-21"
              class="filter-control"
              format="MM-DD-YY"
              value-format="YYYY-MM-DD"
            />
          </div>
          
          <div class="filter-item">
            <div class="filter-label">修订类型：</div>
            <el-date-picker
              v-model="filters.endDate"
              type="date"
              placeholder="08-12-21"
              class="filter-control"
              format="MM-DD-YY"
              value-format="YYYY-MM-DD"
            />
          </div>
          
          <div class="filter-item">
            <div class="filter-label">修订类型：</div>
            <el-select v-model="filters.revisionType" placeholder="全部" class="filter-control" clearable>
              <el-option label="全部" value="" />
              <el-option label="新产品" value="新产品" />
              <el-option label="修订产品" value="修订产品" />
            </el-select>
          </div>
          
          <div class="filter-item">
            <div class="filter-label">输入框搜索：</div>
            <el-input
              v-model="filters.keyword"
              placeholder="请输入关键词"
              class="filter-control"
              clearable
            />
          </div>
          
          <div class="filter-item">
            <div class="filter-label">检核状态：</div>
            <el-select v-model="filters.auditStatus" placeholder="全部" class="filter-control" clearable>
              <el-option label="全部" value="" />
              <el-option label="已检核" value="已检核" />
              <el-option label="未检核" value="未检核" />
            </el-select>
          </div>
        </div>
        
        <div class="filter-actions">
          <el-button class="filter-btn primary" @click="handleSearch">查询</el-button>
          <el-button class="filter-btn default" @click="handleReset">重置</el-button>
          <el-button class="filter-btn default">导出全部</el-button>
        </div>
      </div>

      <!-- Toolbar -->
      <div class="toolbar">
        <div class="toolbar-left">全部文件</div>
        <div class="toolbar-right">
          <button class="toolbar-btn add-btn" @click="$router.push('/product/add-agri')">
            <el-icon><Plus /></el-icon> 添加
          </button>
          <button class="toolbar-btn import-btn" @click="handleImport">
            <el-icon><Upload /></el-icon> 引用检核结果
          </button>
        </div>
      </div>

      <!-- Product Table -->
      <el-table
        :data="tableData"
        style="width: 100%"
        class="product-table"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="50" />
        <el-table-column label="文件" min-width="300">
          <template #default="scope">
            <div class="file-cell" @click="handleViewProduct(scope.row)">
              <img src="@/assets/product/icon_file.png" class="file-icon" />
              <span class="file-name">{{ scope.row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="产品类型" width="100" prop="productType" />
        <el-table-column label="报送类型" width="100" prop="submissionType" />
        <el-table-column label="修订类型" width="100" prop="revisionType" />
        <el-table-column label="主险情况" width="100" prop="mainInsurance" />
        <el-table-column label="经营区域" width="100" prop="operatingArea" />
        <el-table-column label="检核状态" width="100" align="center">
          <template #default="scope">
            <span :class="['status-dot', scope.row.auditStatus === '已检核' ? 'green' : 'gray']"></span>
          </template>
        </el-table-column>
        <el-table-column label="年度" width="80" prop="year" />
        <el-table-column label="更新时间" width="120" prop="updateTime" />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <div class="action-links">
              <span class="link" @click="handleViewProduct(scope.row)">查看详细信息</span>
              <span class="link" @click="handleAudit(scope.row)">智能检核</span>
              <span class="link" @click="handleDelete(scope.row)">删除</span>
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
          layout="total, sizes, prev, pager, next, jumper"
          :total="100"
          background
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Plus, Upload } from '@element-plus/icons-vue'

const router = useRouter()

const filters = ref({
  category: '',
  type: '',
  devType: '',
  insuranceType: '',
  startDate: '',
  endDate: '',
  revisionType: '',
  keyword: '',
  auditStatus: ''
})

const currentPage = ref(1)
const pageSize = ref(10)

const tableData = ref([
  { 
    id: 1, 
    name: '包·中国人寿财产保险股份有限公司西藏自治区中央财政补贴型羊养殖保险-修订（修）', 
    productType: '自主开发',
    submissionType: '修订产品',
    revisionType: '主险',
    mainInsurance: '全国或多个',
    operatingArea: '主险',
    auditStatus: '已检核',
    year: '2022',
    updateTime: '9月7日 20:11'
  },
  { 
    id: 2, 
    name: '包·中国人寿财产保险股份有限公司重大疾病医疗保险（互联网专属）-修订（修）', 
    productType: '自主开发',
    submissionType: '修订产品',
    revisionType: '主险',
    mainInsurance: '全国或多个',
    operatingArea: '主险',
    auditStatus: '已检核',
    year: '2022',
    updateTime: '9月7日 22:03'
  },
  { 
    id: 3, 
    name: '包·中国人寿财产保险股份有限公司安徽省地方财政补贴型鸭养殖保险', 
    productType: '自主开发',
    submissionType: '修订产品',
    revisionType: '主险',
    mainInsurance: '全国或多个',
    operatingArea: '主险',
    auditStatus: '已检核',
    year: '2022',
    updateTime: '9月7日 22:03'
  },
  { 
    id: 4, 
    name: '包·中国人寿财产保险股份有限公司个人眼镜损坏保险', 
    productType: '自主开发',
    submissionType: '修订产品',
    revisionType: '主险',
    mainInsurance: '全国或多个',
    operatingArea: '主险',
    auditStatus: '已检核',
    year: '2022',
    updateTime: '9月7日 22:03'
  },
  { 
    id: 5, 
    name: '包·中国人寿财产保险股份有限公司广西壮族自治区中央财政补贴型能繁母猪养殖保险', 
    productType: '自主开发',
    submissionType: '修订产品',
    revisionType: '主险',
    mainInsurance: '全国或多个',
    operatingArea: '主险',
    auditStatus: '已检核',
    year: '2022',
    updateTime: '9月7日 22:03'
  },
  { 
    id: 6, 
    name: '包·中国人寿财产保险股份有限公司贵州省商业性犊牛养殖保险', 
    productType: '自主开发',
    submissionType: '修订产品',
    revisionType: '主险',
    mainInsurance: '全国或多个',
    operatingArea: '主险',
    auditStatus: '已检核',
    year: '2022',
    updateTime: '9月7日 22:03'
  },
  { 
    id: 7, 
    name: '包·中国人寿财产保险股份有限公司机动车驾乘人员人身意外伤害保险（2022版）', 
    productType: '自主开发',
    submissionType: '修订产品',
    revisionType: '主险',
    mainInsurance: '全国或多个',
    operatingArea: '主险',
    auditStatus: '未检核',
    year: '2022',
    updateTime: '9月7日 22:03'
  },
  { 
    id: 8, 
    name: '包·中国人寿财产保险股份有限公司内蒙古自治区中央财政补贴型小麦制（繁）种保险', 
    productType: '自主开发',
    submissionType: '修订产品',
    revisionType: '主险',
    mainInsurance: '全国或多个',
    operatingArea: '主险',
    auditStatus: '未检核',
    year: '2022',
    updateTime: '9月7日 22:03'
  },
  { 
    id: 9, 
    name: '包·中国人寿财产保险股份有限公司内蒙古自治区中央财政补贴型小麦制（繁）种保险', 
    productType: '自主开发',
    submissionType: '修订产品',
    revisionType: '主险',
    mainInsurance: '全国或多个',
    operatingArea: '主险',
    auditStatus: '未检核',
    year: '2022',
    updateTime: '9月7日 22:03'
  },
  { 
    id: 10, 
    name: '包·中国人寿财产保险股份有限公司内蒙古自治区中央财政补贴型小麦制（繁）种保险', 
    productType: '自主开发',
    submissionType: '新产品',
    revisionType: '主险',
    mainInsurance: '全国或多个',
    operatingArea: '主险',
    auditStatus: '未检核',
    year: '2022',
    updateTime: '9月7日 20:11'
  },
])

const handleSelectionChange = (val: any) => {
  console.log(val)
}

const handleViewProduct = (row: any) => {
  router.push(`/product/operations/${row.id}`)
}

const handleAudit = (row: any) => {
  router.push('/import/batch')
}

const handleDelete = (row: any) => {
  console.log('Delete product:', row.id)
}

const handleReturn = () => {
  router.push('/dashboard')
}

const handleSearch = () => {
  console.log('Search with filters:', filters.value)
}

const handleReset = () => {
  filters.value = {
    category: '',
    type: '',
    devType: '',
    insuranceType: '',
    startDate: '',
    endDate: '',
    revisionType: '',
    keyword: '',
    auditStatus: ''
  }
}

const handleImport = () => {
  router.push('/import/batch')
}
</script>

<style scoped>
@import '@/styles/axure/product-list.scss';
</style>
