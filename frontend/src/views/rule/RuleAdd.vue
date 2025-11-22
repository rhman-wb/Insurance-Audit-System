<template>
  <div class="rule-add-page">
    <!-- Back Button -->
    <div class="back-btn" @click="$router.back()">
      <el-icon><ArrowLeft /></el-icon> 返回
    </div>

    <!-- Tabs -->
    <div class="tabs-container">
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'single' }"
        @click="activeTab = 'single'"
      >
        单句规则
      </div>
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'double' }"
        @click="activeTab = 'double'"
      >
        双句规则
      </div>
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'advanced' }"
        @click="activeTab = 'advanced'"
      >
        高级规则
      </div>
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'format' }"
        @click="activeTab = 'format'"
      >
        格式规则
      </div>
    </div>

    <!-- Form Container -->
    <div class="form-container">
      <div class="form-section-title">规则内容</div>

      <!-- Single Rule Specifics -->
      <template v-if="activeTab === 'single'">
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>规则描述：</div>
          <div class="form-content">
            <textarea class="axure-textarea" v-model="form.description" placeholder="请输入规则描述" maxlength="300"></textarea>
            <div class="char-count">已输入{{ form.description.length }}/300</div>
          </div>
        </div>
        <div class="form-row two-col-row">
          <div class="col-item">
            <div class="form-label"><span class="required">*</span>匹配章节：</div>
            <el-select v-model="form.matchChapter" placeholder="请选择匹配章节" class="axure-select">
              <el-option label="第一章" value="ch1" />
              <el-option label="第二章" value="ch2" />
            </el-select>
          </div>
          <div class="col-item">
            <div class="form-label"><span class="required">*</span>匹配类型：</div>
            <el-select v-model="form.matchType" placeholder="请选择匹配类型" class="axure-select">
              <el-option label="包含" value="include" />
              <el-option label="等于" value="equal" />
            </el-select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>匹配内容：</div>
          <div class="form-content">
            <input type="text" class="axure-input" v-model="form.matchContent" placeholder="请填写匹配内容" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>触发条件：</div>
          <div class="form-content" style="width: 400px; flex: none;">
            <el-select v-model="form.triggerCondition" placeholder="请选择触发条件" class="axure-select">
              <el-option label="条件A" value="condA" />
              <el-option label="条件B" value="condB" />
            </el-select>
          </div>
        </div>
      </template>

      <!-- Double Rule Specifics -->
      <template v-if="activeTab === 'double'">
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>规则描述：</div>
          <div class="form-content">
            <textarea class="axure-textarea" v-model="form.description" placeholder="请输入规则描述" maxlength="300"></textarea>
            <div class="char-count">已输入{{ form.description.length }}/300</div>
          </div>
        </div>
        <!-- Match A -->
        <div class="form-row two-col-row">
          <div class="col-item">
            <div class="form-label"><span class="required">*</span>匹配章节A：</div>
            <el-select v-model="form.matchChapterA" placeholder="请选择匹配章节" class="axure-select">
              <el-option label="第一章" value="ch1" />
              <el-option label="第二章" value="ch2" />
            </el-select>
          </div>
          <div class="col-item">
            <div class="form-label"><span class="required">*</span>匹配类型A：</div>
            <el-select v-model="form.matchTypeA" placeholder="请选择匹配类型" class="axure-select">
              <el-option label="包含" value="include" />
              <el-option label="等于" value="equal" />
            </el-select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>匹配内容A：</div>
          <div class="form-content">
            <input type="text" class="axure-input" v-model="form.matchContentA" placeholder="请填写匹配内容" />
          </div>
        </div>
        <!-- Match B -->
        <div class="form-row two-col-row">
          <div class="col-item">
            <div class="form-label"><span class="required">*</span>匹配章节B：</div>
            <el-select v-model="form.matchChapterB" placeholder="请选择匹配章节" class="axure-select">
              <el-option label="第一章" value="ch1" />
              <el-option label="第二章" value="ch2" />
            </el-select>
          </div>
          <div class="col-item">
            <div class="form-label"><span class="required">*</span>匹配类型B：</div>
            <el-select v-model="form.matchTypeB" placeholder="请选择匹配类型" class="axure-select">
              <el-option label="包含" value="include" />
              <el-option label="等于" value="equal" />
            </el-select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>匹配内容B：</div>
          <div class="form-content">
            <input type="text" class="axure-input" v-model="form.matchContentB" placeholder="请填写匹配内容" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>触发条件：</div>
          <div class="form-content" style="width: 400px; flex: none;">
            <el-select v-model="form.triggerCondition" placeholder="请选择触发条件" class="axure-select">
              <el-option label="条件A" value="condA" />
              <el-option label="条件B" value="condB" />
            </el-select>
          </div>
        </div>
      </template>

      <!-- Advanced Rule Specifics -->
      <template v-if="activeTab === 'advanced'">
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>规则描述：</div>
          <div class="form-content">
            <textarea class="axure-textarea" v-model="form.description" placeholder="请输入规则描述" maxlength="300"></textarea>
            <div class="char-count">已输入{{ form.description.length }}/300</div>
          </div>
        </div>
      </template>

      <!-- Format Rule Specifics -->
      <template v-if="activeTab === 'format'">
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>规则描述：</div>
          <div class="form-content">
            <textarea class="axure-textarea" v-model="form.description" placeholder="请输入规则描述" maxlength="300"></textarea>
            <div class="char-count">已输入{{ form.description.length }}/300</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>匹配位置：</div>
          <div class="form-content">
            <input type="text" class="axure-input" v-model="form.matchPosition" placeholder="请填写匹配位置（如段落，序号，标题）" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>字体格式要求：</div>
          <div class="form-content">
            <input type="text" class="axure-input" v-model="form.fontFormat" placeholder="字体格式要求（支持识别字号字体加粗等）" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>段落格式要求：</div>
          <div class="form-content">
            <input type="text" class="axure-input" v-model="form.paragraphFormat" placeholder="段落格式要求（支持识别缩进，居中，对齐等）" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>行文格式要求：</div>
          <div class="form-content">
            <input type="text" class="axure-input" v-model="form.writingFormat" placeholder="行文格式要求，及其他要求" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-label"><span class="required">*</span>匹配内容：</div>
          <div class="form-content">
            <input type="text" class="axure-input" v-model="form.specificMatchContent" placeholder="具体文本匹配内容" />
          </div>
        </div>
      </template>

      <!-- Common Fields (Prompt, Insurance, etc.) -->
      <div class="form-row">
        <div class="form-label"><span class="required">*</span>提示类型：</div>
        <div class="form-content" style="width: 400px; flex: none;">
          <el-select v-model="form.promptType" placeholder="请选择提示类型" class="axure-select">
            <el-option label="警告" value="warning" />
            <el-option label="错误" value="error" />
          </el-select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-label"><span class="required">*</span>提示内容：</div>
        <div class="form-content">
          <textarea class="axure-textarea" v-model="form.promptContent" placeholder="请输入提示内容" maxlength="300" style="min-height: 100px;"></textarea>
          <div class="char-count">已输入{{ form.promptContent.length }}/300</div>
        </div>
      </div>
      <div class="form-row two-col-row">
        <div class="col-item">
          <div class="form-label">适用险种：</div>
          <el-select v-model="form.insuranceType" placeholder="请选择险种类型" class="axure-select">
            <el-option label="车险" value="car" />
            <el-option label="非车险" value="non-car" />
          </el-select>
        </div>
        <div class="col-item">
          <div class="form-label">适用经营区域：</div>
          <el-select v-model="form.region" placeholder="请选择经营区域" class="axure-select">
            <el-option label="全国" value="national" />
            <el-option label="区域" value="regional" />
          </el-select>
        </div>
      </div>
      <div class="form-row two-col-row">
        <div class="col-item">
          <div class="form-label">具体地方区域：</div>
          <el-select v-model="form.specificRegion" placeholder="请选择具体地方区域" class="axure-select">
            <el-option label="北京" value="beijing" />
            <el-option label="上海" value="shanghai" />
          </el-select>
        </div>
        <div class="col-item">
          <div class="form-label">产品性质：</div>
          <input type="text" class="axure-input" v-model="form.productNature" placeholder="请填写产品性质" />
        </div>
      </div>
      <div class="form-row two-col-row">
        <div class="col-item">
          <div class="form-label"><span class="required">*</span>适用要件：</div>
          <el-select v-model="form.requirements" placeholder="请选择适用要件" class="axure-select">
            <el-option label="要件A" value="reqA" />
            <el-option label="要件B" value="reqB" />
          </el-select>
        </div>
        <div class="col-item">
          <div class="form-label">规则管理部门：</div>
          <input type="text" class="axure-input" v-model="form.department" placeholder="请填写规则管理部门" />
        </div>
      </div>
      <div class="form-row">
        <div class="form-label">规则来源：</div>
        <div class="form-content" style="width: 400px; flex: none;">
          <input type="text" class="axure-input" v-model="form.source" placeholder="请填写规则来源" />
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="action-bar">
        <button class="btn-submit" @click="handleSubmit">提交</button>
        <button class="btn-reset">重置</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const activeTab = ref('single')

const form = ref({
  // Single Rule Fields
  description: '',
  matchChapter: '',
  matchType: '',
  matchContent: '',
  
  // Double Rule Fields
  matchChapterA: '',
  matchTypeA: '',
  matchContentA: '',
  matchChapterB: '',
  matchTypeB: '',
  matchContentB: '',
  
  // Format Rule Fields
  matchPosition: '',
  fontFormat: '',
  paragraphFormat: '',
  writingFormat: '',
  specificMatchContent: '',

  // Common Fields
  triggerCondition: '',
  promptType: '',
  promptContent: '',
  insuranceType: '',
  region: '',
  specificRegion: '',
  productNature: '',
  requirements: '',
  department: '',
  source: ''
})

const handleSubmit = () => {
  // Basic validation for Single Rule tab (as an example)
  if (activeTab.value === 'single') {
    if (!form.value.description || 
        !form.value.matchChapter || 
        !form.value.matchType || 
        !form.value.matchContent || 
        !form.value.triggerCondition || 
        !form.value.promptType || 
        !form.value.promptContent || 
        !form.value.requirements) {
      ElMessage.warning('请填写所有必填项')
      return
    }
  }
  
  // Simulate save
  ElMessage.success('保存成功')
  router.push('/rule')
}
</script>

<style scoped>
@import '@/styles/axure/rule-add.scss';

/* Element Plus Override for Select to match Axure style */
:deep(.el-select .el-input__wrapper) {
  box-shadow: none !important;
  background-color: transparent;
  padding: 0;
}

:deep(.el-select .el-input__inner) {
  height: 100%;
  border: none;
}
</style>
