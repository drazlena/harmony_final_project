<template>
  <aside class="admin-sidebar">
    <div class="sidebar-header">
      <h2>Harmony</h2>
      <p>{{ $t('adminPanel') }}</p>
    </div>

    <div class="language-box">
      <select
        class="language-select"
        :value="locale"
        @change="changeLanguage($event.target.value)"
      >
        <option value="he">עברית</option>
        <option value="en">English</option>
        <option value="ar">العربية</option>
      </select>
    </div>

    <nav class="sidebar-nav">
      <RouterLink to="/admin/dashboard" class="nav-link">
        {{ $t('dashboard') }}
      </RouterLink>

      <RouterLink to="/admin/events" class="nav-link">
        {{ $t('events') }}
      </RouterLink>

      <RouterLink to="/admin/profile" class="nav-link">
        {{ $t('profile') }}
      </RouterLink>

      <hr class="divider" />

      <RouterLink to="/admin/privacy" class="nav-link">
        {{ $t('privacyPolicy') }}
      </RouterLink>

      <RouterLink to="/admin/terms" class="nav-link">
        {{ $t('termsOfUse') }}
      </RouterLink>

      <hr class="divider" />

      <button class="logout-btn" @click="logout">
        {{ $t('logout') }}
      </button>
    </nav>
  </aside>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { msalInstance } from "../../auth/msal";

const { locale } = useI18n()

function changeLanguage(lang) {
  locale.value = lang
  localStorage.setItem('lang', lang)

  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl'
}

async function logout() {
  try {
    localStorage.clear();
    sessionStorage.clear();

    await msalInstance.logoutRedirect({
      postLogoutRedirectUri: `${import.meta.env.VITE_APP_BASE_URL}/admin/login`,
    });
  } catch (error) {
    console.error("Logout error:", error);

    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/admin/login";
  }
}
</script>

<style scoped>
.admin-sidebar {
  position: fixed;
  top: 0;
  inset-inline-start: 0;

  width: 250px;
  height: 100vh;

  background: #1f3b2d;
  color: white;
  padding: 20px;
  overflow-y: auto;
  box-sizing: border-box;
  z-index: 1000;
}

.sidebar-header h2 {
  margin: 0;
  font-size: 22px;
}

.sidebar-header p {
  font-size: 13px;
  opacity: 0.7;
}

.sidebar-nav {
  margin-top: 30px;
  display: flex;
  flex-direction: column;
}

.nav-link {
  padding: 12px;
  border-radius: 8px;
  text-decoration: none;
  color: white;
  margin-bottom: 5px;
  transition: background 0.2s;
}

.nav-link:hover {
  background: #2e8b57;
}

.divider {
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  margin: 15px 0;
}

.logout-btn {
  margin-top: 10px;
  padding: 12px;
  background: #d9534f;
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
}

.logout-btn:hover {
  background: #c9302c;
}

.router-link-active {
  background: #2e8b57;
}

@media (max-width: 700px) {
  .admin-sidebar {
    width: 260px;
    padding: 20px;

    height: 100vh;
    min-height: 100vh;
  }


.sidebar-header {
  padding-left: 58px;
  min-height: 44px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.sidebar-header h2 {
  font-size: 20px;
  line-height: 1.1;
}

.sidebar-header p {
  font-size: 12px;
  margin-top: 4px;
}

}


  .admin-sidebar {
    height: 100vh;
    min-height: 100vh;
  }


.language-box {
  margin-top: 18px;
}

.language-select {
  width: 100%;
  padding: 10px 12px;
  border-radius: 8px;
  border: none;
  background: white;
  color: #1f3b2d;
  font-weight: 600;
  cursor: pointer;
}
</style>