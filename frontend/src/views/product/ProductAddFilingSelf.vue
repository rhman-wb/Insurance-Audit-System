<template>
  <div class="product-add-filing-page">
    <!-- Header -->
    <div class="page-header">
      <div class="title-bar">
        <div class="blue-mark"></div>
        <span class="page-title">新增产品</span>
      </div>
      <div class="back-btn" @click="$router.back()">
        <el-icon><ArrowLeft /></el-icon> 返回
      </div>
    </div>

    <div class="required-hint">
      <span class="red">*</span> <span class="grey">为必填项</span>
    </div>

    <!-- Form Container -->
    <div class="form-container">
      <div class="form-section-title">
        <span class="main-title">产品内容</span>
      </div>

      <!-- Form Fields -->
      <div class="form-row">
        <div class="form-label"><span class="required">*</span>模板选择：</div>
        <div class="form-content">
          <el-select v-model="form.template" placeholder="请选择模板" class="axure-select">
            <el-option label="农险产品信息登记表/备案产品自主注册信息登记表" value="filing_template" />
          </el-select>
        </div>
      </div>

      <div class="form-row">
        <div class="form-label"><span class="required">*</span>开发类型：</div>
        <div class="form-content">
          <el-select v-model="form.devType" placeholder="请选择开发类型" class="axure-select">
            <el-option label="自主开发" value="self" />
            <el-option label="合作开发" value="coop" />
          </el-select>
        </div>
      </div>

      <div class="form-row">
        <div class="form-label">产品性质：</div>
        <div class="form-content">
          <el-select v-model="form.productNature" placeholder="请选择产品性质" class="axure-select">
            <el-option label="强制性" value="mandatory" />
            <el-option label="商业性" value="commercial" />
          </el-select>
        </div>
      </div>

      <div class="form-row">
        <div class="form-label">年度：</div>
        <div class="form-content">
          <el-input v-model="form.year" placeholder="请填写年度" class="axure-input" />
        </div>
      </div>

      <div class="form-row">
        <div class="form-label"><span class="required">*</span>产品名称：</div>
        <div class="form-content">
          <el-input v-model="form.productName" placeholder="请填写产品名称" class="axure-input" />
        </div>
      </div>

      <div class="form-row">
        <div class="form-label"><span class="required">*</span>修订类型：</div>
        <div class="form-content">
          <el-select v-model="form.revisionType" placeholder="请选择修订类型" class="axure-select">
            <el-option label="新产品" value="new" />
            <el-option label="修订" value="revision" />
          </el-select>
        </div>
      </div>

      <div class="form-row">
        <div class="form-label">原产品名称和备案编号：</div>
        <div class="form-content">
          <el-input v-model="form.originalProduct" placeholder="请填写原产品名称和备案编号" class="axure-input" />
        </div>
      </div>

      <div class="form-row">
        <div class="form-label">报送类型：</div>
        <div class="form-content">
          <el-select v-model="form.submissionType" placeholder="请选择报送类型" class="axure-select">
            <el-option label="备案" value="filing" />
            <el-option label="注册" value="registration" />
          </el-select>
        </div>
      </div>

      <div class="form-row">
        <div class="form-label">主附险类型：</div>
        <div class="form-content">
          <el-select v-model="form.mainRiderType" placeholder="请选择主附险类型" class="axure-select">
            <el-option label="主险" value="main" />
            <el-option label="附加险" value="rider" />
          </el-select>
        </div>
      </div>

      <div class="form-row">
        <div class="form-label">主险情况：</div>
        <div class="form-content">
          <el-input v-model="form.mainInsuranceInfo" placeholder="请填写主险情况" class="axure-input" />
        </div>
      </div>

      <div class="form-row">
        <div class="form-label">产品类别：</div>
        <div class="form-content">
          <el-select v-model="form.category" placeholder="请选择产品类别" class="axure-select">
            <el-option label="类别A" value="A" />
            <el-option label="类别B" value="B" />
          </el-select>
        </div>
      </div>

      <div class="form-row">
        <div class="form-label">经营范围：</div>
        <div class="form-content">
          <el-input v-model="form.businessScope" placeholder="请填写经营范围" class="axure-input" />
        </div>
      </div>

      <div class="form-row">
        <div class="form-label"><span class="required">*</span>示范条款名称：</div>
        <div class="form-content">
          <el-input v-model="form.modelClauseName" placeholder="请填写示范条款名称" class="axure-input" />
        </div>
      </div>

      <div class="form-row">
        <div class="form-label">经营区域1：</div>
        <div class="form-content">
          <el-input v-model="form.businessArea1" placeholder="请填写经营范围" class="axure-input" />
        </div>
      </div>

      <div class="form-row">
        <div class="form-label">经营区域2：</div>
        <div class="form-content">
          <el-input v-model="form.businessArea2" placeholder="请填写经营范围" class="axure-input" />
        </div>
      </div>

      <div class="form-row">
        <div class="form-label">销售推广名称：</div>
        <div class="form-content">
          <el-input v-model="form.salesName" placeholder="请填写销售推广名称" class="axure-input" />
        </div>
      </div>

      <div class="form-row">
        <div class="form-label">上传产品信息登记表：</div>
        <div class="form-content file-upload-wrapper">
          <el-input v-model="form.registrationFile" placeholder="选择产品信息登记表路径" class="axure-input" readonly />
          <el-button class="upload-btn">浏览...</el-button>
        </div>
      </div>

      <div class="section-divider"></div>

      <!-- Document Uploads -->
      <div class="form-row">
        <div class="form-label"><span class="required">*</span>条款路径：</div>
        <div class="form-content file-upload-wrapper">
          <el-input v-model="form.clausePath" placeholder="请填写条款文档路径" class="axure-input" readonly />
          <el-button class="upload-btn">浏览...</el-button>
        </div>
      </div>

      <div class="form-row">
        <div class="form-label"><span class="required">*</span>可行性报告路径：</div>
        <div class="form-content file-upload-wrapper">
          <el-input v-model="form.feasibilityPath" placeholder="请填写可行性报告文档路径" class="axure-input" readonly />
          <el-button class="upload-btn">浏览...</el-button>
        </div>
      </div>

      <div class="form-row">
        <div class="form-label"><span class="required">*</span>精算报告路径：</div>
        <div class="form-content file-upload-wrapper">
          <el-input v-model="form.actuarialPath" placeholder="请填写精算报告文档路径" class="axure-input" readonly />
          <el-button class="upload-btn">浏览...</el-button>
        </div>
      </div>

      <div class="form-row">
        <div class="form-label"><span class="required">*</span>费率表路径：</div>
        <div class="form-content file-upload-wrapper">
          <el-input v-model="form.rateTablePath" placeholder="请填写费率表文档路径" class="axure-input" readonly />
          <el-button class="upload-btn">浏览...</el-button>
        </div>
      </div>

      <!-- Actions -->
      <div class="action-bar">
        <button class="btn-submit" @click="handleSubmit">提交</button>
        <button class="btn-reset" @click="handleReset">重置</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ArrowLeft } from '@element-plus/icons-vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const form = ref({
  template: 'filing_template',
  devType: '',
  productNature: '',
  year: '',
  productName: '',
  revisionType: '',
  originalProduct: '',
  submissionType: '',
  mainRiderType: '',
  mainInsuranceInfo: '',
  category: '',
  businessScope: '',
  modelClauseName: '',
  businessArea1: '',
  businessArea2: '',
  salesName: '',
  registrationFile: '',
  clausePath: '',
  feasibilityPath: '',
  actuarialPath: '',
  rateTablePath: ''
});

const handleSubmit = () => {
  console.log('Submit form:', form.value);
  router.push('/product/add-success');
};

const handleReset = () => {
  form.value = {
    template: 'filing_template',
    devType: '',
    productNature: '',
    year: '',
    productName: '',
    revisionType: '',
    originalProduct: '',
    submissionType: '',
    mainRiderType: '',
    mainInsuranceInfo: '',
    category: '',
    businessScope: '',
    modelClauseName: '',
    businessArea1: '',
    businessArea2: '',
    salesName: '',
    registrationFile: '',
    clausePath: '',
    feasibilityPath: '',
    actuarialPath: '',
    rateTablePath: ''
  };
};
</script>

<style scoped>
@import '@/styles/axure/product-add-filing.scss';

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.title-bar {
  display: flex;
  align-items: center;
}

.blue-mark {
  width: 4px;
  height: 20px;
  background-color: #1890ff;
  margin-right: 10px;
}

.page-title {
  font-size: 20px;
  font-weight: bold;
  color: #333;
}

.required-hint {
  margin-bottom: 20px;
  font-size: 14px;
}

.red {
  color: #ff4d4f;
}

.grey {
  color: #999;
}
</style>
