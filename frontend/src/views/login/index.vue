<template>
  <div class="login-page-bg">
    <!-- 登录面板 -->
    <div class="login-panel">
      <!-- 左侧插图 -->
      <div class="login-illustration">
        <img src="@/assets/login/illustration.png" alt="Illustration" />
      </div>

      <!-- 右侧表单区域 -->
      <div class="login-form-area">
        <!-- 系统标题 -->
        <div class="login-title">
          <span>保险产品智能检核系统</span>
        </div>

        <!-- 用户名输入框 -->
        <div class="login-input-username">
          <el-icon class="login-input-icon"><User /></el-icon>
          <input
            v-model="loginForm.username"
            type="text"
            class="login-input-field"
            placeholder="请输入用户名"
            @keyup.enter="handleLogin"
          />
        </div>

        <!-- 密码输入框 -->
        <div class="login-input-password">
          <el-icon class="login-input-icon"><Lock /></el-icon>
          <input
            v-model="loginForm.password"
            type="password"
            class="login-input-field"
            placeholder="请输入密码"
            @keyup.enter="handleLogin"
          />
        </div>

        <!-- 登录按钮 -->
        <button class="login-button" @click="handleLogin">
          登录
        </button>
      </div>
    </div>

    <!-- 版权信息 -->
    <div class="login-copyright">
      <p>Copyright © www.sinosoft.com.cn, All Rights Reserved.</p>
      <p>AI驱动的智能检核应用</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'

const router = useRouter()

const loginForm = reactive({
  username: '',
  password: ''
})

const handleLogin = () => {
  if (!loginForm.username || !loginForm.password) {
    ElMessage.warning('请输入用户名和密码')
    return
  }
  
  // 模拟登录
  ElMessage.success('登录成功')
  router.push('/dashboard')
}
</script>

<style scoped>
@import '@/styles/axure/login.scss';
</style>
