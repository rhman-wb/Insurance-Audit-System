<template>
  <div class="min-h-screen flex flex-col bg-gray-100">
    <!-- Header -->
    <header class="header">
      <div class="header-content">
        <!-- Logo Area -->
        <div class="logo-area">
          <span class="system-title">产品检核系统</span>
        </div>

        <!-- Navigation -->
        <nav class="nav-menu">
          <router-link 
            v-for="item in navItems" 
            :key="item.path" 
            :to="item.path"
            class="nav-item"
            :class="{ 'active': route.path.startsWith(item.path) }"
          >
            {{ item.name }}
          </router-link>
        </nav>

        <!-- Right Actions -->
        <div class="right-actions">
          <el-icon class="action-icon" color="#fff" :size="18"><Search /></el-icon>
          <img src="@/assets/layout/notification.png" class="action-icon" />
          <div class="user-profile">
            <el-avatar :size="32" class="bg-gray-400">JL</el-avatar>
            <span class="username">Jay.Liu</span>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Search } from '@element-plus/icons-vue'

const route = useRoute()

const navItems = [
  { name: '主页', path: '/dashboard' },
  { name: '产品管理', path: '/product' },
  { name: '规则管理', path: '/rule' },
  { name: '设置', path: '/settings' }
]
</script>

<style scoped>
@import '@/styles/axure/header.scss';

.header {
  height: 64px;
  background-color: #001529;
  width: 100%;
  position: fixed;
  top: 0;
  z-index: 1000;
}

.header-content {
  max-width: 1706px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0 20px;
}

.logo-area {
  display: flex;
  align-items: center;
  width: 250px;
}

.system-title {
  font-family: 'Microsoft YaHei Bold', 'Microsoft YaHei';
  font-weight: 700;
  font-size: 28px;
  color: #FFFFFF;
  letter-spacing: 1px;
}

.nav-menu {
  flex: 1;
  display: flex;
  height: 100%;
  margin-left: 50px;
}

.nav-item {
  padding: 0 30px;
  height: 100%;
  display: flex;
  align-items: center;
  font-family: 'Microsoft YaHei';
  font-size: 14px;
  color: rgba(255, 255, 255, 0.65);
  text-decoration: none;
  transition: color 0.3s;
}

.nav-item:hover {
  color: #ffffff;
}

.nav-item.active {
  color: #F7F7F7;
  font-weight: 400;
}

.right-actions {
  display: flex;
  align-items: center;
  gap: 25px;
}

.action-icon {
  cursor: pointer;
  opacity: 0.8;
}

.action-icon:hover {
  opacity: 1;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.username {
  font-family: 'Microsoft YaHei';
  font-size: 14px;
  color: rgba(255, 255, 255, 0.65);
}

.main-content {
  margin-top: 64px;
  min-height: calc(100vh - 64px);
  background-color: #f5f5f5;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
