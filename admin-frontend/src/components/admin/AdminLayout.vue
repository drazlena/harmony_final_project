<template>
  <div class="admin-page">
    <button
  class="mobile-menu-btn"
  :class="{ open: isSidebarOpen }"
  @click="isSidebarOpen = !isSidebarOpen"
>
  {{ isSidebarOpen ? '×' : '☰' }}
</button>

    <div
      v-if="isSidebarOpen"
      class="sidebar-overlay"
      @click="isSidebarOpen = false"
    ></div>

    <AdminSidebar :class="{ 'sidebar-open': isSidebarOpen }" />

    <main class="admin-content">
      <slot />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AdminSidebar from './AdminSidebar.vue'

const isSidebarOpen = ref(false)
</script>

<style scoped>
.admin-page {
  min-height: 100vh;
  background: #f5f7f9;
}

.admin-content {
  margin-inline-start: 250px;
  padding: 2rem;
  background: #f5f7f9;
  min-width: 0;
}

.mobile-menu-btn {
  display: none;
}

.sidebar-overlay {
  display: none;
}

/* ONLY MOBILE */
@media (max-width: 700px) {
  .admin-page {
    display: block;
  }

  .admin-content {
  width: 100%;
  padding: 4.5rem 1rem 1.5rem;
}
.mobile-menu-btn {
  display: block;
  position: fixed;
  top: 12px;
  left: 12px;

  width: 44px;
  height: 44px;

  z-index: 1003;
  border: none;
  border-radius: 10px;

  background: white;
  color: #1f3b2d;

  font-size: 22px;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  cursor: pointer;
}

.mobile-menu-btn.open {
  left: 24px;
}

:deep(.admin-sidebar) {
  position: fixed;
  top: 0;
  left: 0;
  width: min(280px, 80vw);
  height: 100dvh;
  z-index: 1000;
  transform: translateX(-100%);
  transition: transform 0.3s ease;
  overflow-y: auto;
}

:deep(.admin-sidebar.sidebar-open) {
  transform: translateX(0);
}
  .sidebar-overlay {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.35);
    z-index: 999;
  }

  
  @media (max-width: 700px) {
 
  .sidebar-header h2 {
    font-size: 1.4rem;
  }

  .sidebar-header p {
    font-size: 0.8rem;
    opacity: 0.8;
  }
  .admin-content {
  overflow-x: hidden;
}
}
}
</style>