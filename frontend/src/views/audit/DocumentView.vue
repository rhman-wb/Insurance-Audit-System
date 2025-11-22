<template>
  <div class="document-view-page">
    <!-- Back Button -->
    <div class="back-button-container">
      <div class="back-btn" @click="handleBack">
        <el-icon><ArrowLeft /></el-icon> 返回
      </div>
    </div>

    <!-- Main Content Column (Centered, 910px) -->
    <div class="main-content-column">
      <!-- Product Details Section -->
      <div class="product-details-section">
        <div class="section-header">产品详情</div>
        <div class="details-grid">
          <div class="detail-item">
            <span class="label">要件名称：</span>
            <span class="value">中国人寿财产保险股份有限公司住院医疗费用保险（水滴专用版）条款</span>
          </div>
          <div class="detail-item">
            <span class="label">要件类型：</span>
            <span class="value">条款</span>
          </div>
          <div class="detail-item">
            <span class="label">修订类型：</span>
            <span class="value">/</span>
          </div>
          <div class="detail-item">
            <span class="label">险种类型：</span>
            <span class="value">健康险</span>
          </div>
          <div class="detail-item">
            <span class="label">主附险：</span>
            <span class="value">主险</span>
          </div>
          <div class="detail-item">
            <span class="label">开发方式：</span>
            <span class="value">自主开发</span>
          </div>
          <div class="detail-item">
            <span class="label">主险情况：</span>
            <span class="value">/</span>
          </div>
          <div class="detail-item">
            <span class="label">报送类型：</span>
            <span class="value">新产品</span>
          </div>
          <div class="detail-item">
            <span class="label">经营区域：</span>
            <span class="value">全国</span>
          </div>
        </div>
      </div>

      <!-- Document Preview Section -->
      <div class="document-preview-section">
        <div class="section-header">产品预览</div>
        <!-- Chapter Navigation Bar -->
        <div class="chapter-nav-bar">
          <div class="nav-label">章节跳转：</div>
          <div class="nav-items">
            <div 
              v-for="chapter in chapters" 
              :key="chapter.id" 
              class="nav-item"
              :class="{ active: currentChapter === chapter.id }"
              @click="scrollToChapter(chapter.id)"
            >
              {{ chapter.name }}
            </div>
          </div>
        </div>

        <!-- Document Content -->
        <div class="document-content" id="document-content">
          <div class="doc-title">
            <span>中国人寿财产保险股份有限公司<br>住院医疗费用保险（水滴专用版）条款</span>
          </div>
          
          <h2 id="chapter-general">总则</h2>
          <p><strong>第一条</strong> 本保险合同由保险条款、投保单、保险单或其他保险凭证、批单等组成。凡涉及本保险合同的约定，均应采用书面形式。</p>
          
          <p><strong>第二条</strong> <span class="highlight-text">凡投保时年龄在0周岁（应当为出生满30日且已健康出院的婴儿）至100周岁（含），身体健康、能正常工作、生活的自然人可作为本保险合同的被保险人。</span></p>
          
          <p><span class="highlight-text">首次投保的被保险人年龄上限为65周岁（含），续保本保险的被保险人的年龄上限为100周岁（含）。</span></p>
          
          <p><strong>第三条</strong> 具有完全民事行为能力的被保险人本人、对被保险人具有保险利益的其他自然人可作为本保险合同的投保人。</p>
          
          <p><strong>第四条</strong> 除另有约定外，本合同的各项保险金受益人均为被保险人本人。</p>
          
          <p><strong><span class="highlight-text">第五条</span></strong> 本合同的保险区域为中国境内（不包含香港、澳门和台湾地区），<span class="highlight-text">保险人仅对被保险人在保险区域内发生的保险事故承担保险责任。</span></p>
          
          <h2 id="chapter-responsibility"><span class="highlight-text">保险责任</span></h2>
          
          <p><strong>第六条</strong> 本合同的保险责任包括一般医疗保险金、重大疾病医疗保险金。</p>
        </div>
      </div>
    </div>

    <!-- Right Column: Hit Rules Panel -->
    <div class="side-panel-column">
      <div class="panel-header">命中规则</div>
      <!-- Added Header Row -->
      <div class="rule-list-header">
        <div class="header-item col-id">规则ID</div>
        <div class="header-item col-type">规则类型</div>
        <div class="header-item col-source">规则来源</div>
        <div class="header-item col-chapter">适用章节</div>
        <div class="header-item col-action">操作</div>
      </div>
      <div class="rules-list-container">
        <div class="rule-item" v-for="rule in rulesList" :key="rule.id">
          <div class="rule-header">
            <div class="rule-id">{{ rule.id }}</div>
            <div class="rule-type">{{ rule.type }}</div>
            <div class="rule-source">{{ rule.source }}</div>
            <div class="rule-chapter">{{ rule.chapter }}</div>
            <div class="rule-action" @click="handleJump(rule.id)">跳转</div>
          </div>
          <div class="rule-content-row">
            <div class="label">原文内容：</div>
            <div class="value">{{ rule.content }}</div>
          </div>
          <div class="rule-content-row">
            <div class="label">修改建议：</div>
            <div class="value" style="white-space: pre-line;">{{ rule.suggestion }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ArrowLeft } from '@element-plus/icons-vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const currentChapter = ref('');

const chapters = [
  { id: 'general', name: '总则' },
  { id: 'responsibility', name: '保险责任' },
  { id: 'exclusion', name: '责任免除' },
  { id: 'amount', name: '保险金额、免赔额和给付比例' },
  { id: 'period', name: '保险期间' },
  { id: 'obligation', name: '投保人、被保险人义务' }
];

const rulesList = [
  {
    id: 'CC001',
    type: '格式规则',
    source: '行政监管措施决定书（京银保监发〔2022〕36号）',
    chapter: '总则',
    content: '中国人寿财产保险股份有限公司住院医疗费用保险（水滴专用版）条款',
    suggestion: '(1) 标题格式错误（应为宋体）\n(2) 标题与正文之间需空一行，请核实'
  },
  {
    id: 'CC002',
    type: '格式规则',
    source: '行政监管措施决定书（京银保监发〔2022〕36号）',
    chapter: '总则',
    content: '凡投保时年龄在0周岁（应当为出生满30日且已健康出院的婴儿）至100周岁（含），身体健康、能正常工作、生',
    suggestion: '正文格式错误（行间距应为28磅），请核实'
  },
  {
    id: 'CC003',
    type: '格式规则',
    source: '行政监管措施决定书（京银保监发〔2022〕36号）',
    chapter: '总则',
    content: '首次投保的被保险人年龄上限为65周岁（含），续保本保险的被保险人的年龄上限为100周岁（含）。',
    suggestion: '正文格式错误（段前段后间距应为0行），请核实'
  },
  {
    id: 'CC004',
    type: '格式规则',
    source: '行政监管措施决定书（京银保监发〔2022〕36号）',
    chapter: '总则',
    content: '第五条',
    suggestion: '正文格式错误'
  }
];

const handleBack = () => {
  router.push('/audit/results');
};

const scrollToChapter = (chapterId: string) => {
  currentChapter.value = chapterId;
  const element = document.getElementById(`chapter-${chapterId}`);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
};

const handleJump = (ruleId: string) => {
  console.log('Jump to rule:', ruleId);
  // Logic to scroll to specific rule location in document
};
</script>

<style scoped>
@import '@/styles/axure/document-view.scss';
</style>
