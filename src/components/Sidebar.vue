<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const menuItems = [
  {
    name: '首页',
    route: '/'
  },
  {
    name: '证书生成',
    route: '/certificate-generate'
  },
  {
    name: '资源管理',
    route: '/resource-management'
  }
]

const navigateTo = (route) => {
  router.push(route)
}
</script>

<template>
  <div class="sidebar">
    <div class="sidebar-header">
      <h2>电子证书生成器</h2>
    </div>
    <nav class="sidebar-nav">
      <div
        v-for="item in menuItems"
        :key="item.route"
        class="nav-item"
        :class="{ active: $route.path === item.route }"
        @click="navigateTo(item.route)"
      >
        <span>{{ item.name }}</span>
      </div>
    </nav>
  </div>
</template>

<style scoped>
.sidebar {
  width: 240px;
  height: 100vh;
  background-color: #ab9d78;
  background-image: url("https://www.transparenttextures.com/patterns/45-degree-fabric-dark.png");
  color: white;
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
}

.sidebar-header {
  padding: 24px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar-header h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.sidebar-nav {
  flex: 1;
  padding: 20px 0;
}

.nav-item {
  padding: 14px 24px;
  cursor: pointer;
  transition: all 0.3s ease;
  border-left: 3px solid transparent;
}

.nav-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-item.active {
  background-color: rgba(255, 255, 255, 0.15);
  border-left-color: #3498db;
}

.nav-item span {
  font-size: 15px;
}
</style>
