<template>
  <div class="matches-page" :dir="isRtl ? 'rtl' : 'ltr'">
    <TopNav :lang="lang" :pid="route.params.id" />

    <main class="matches-wrap">
      <section class="page-head">
        <div class="title-box">
          <h1 class="page-title">{{ t.title }}</h1>
          <p class="page-subtitle">{{ t.subtitle }}</p>
        </div>

        <div class="language-box">
          <span class="language-icon" aria-hidden="true">🌐</span>
          <select class="language-select" v-model="lang">
            <option value="en">English</option>
            <option value="ar">العربية</option>
            <option value="he">עברית</option>
          </select>
        </div>
      </section>

      <div class="tabs-row">
        <button
          class="tab-btn"
          :class="{ active: activeTab === 'saved' }"
          @click="activeTab = 'saved'"
        >
          {{ t.saved }}
        </button>

        <button
          class="tab-btn"
          :class="{ active: activeTab === 'met' }"
          @click="activeTab = 'met'"
        >
          {{ t.met }}
        </button>
      </div>

      <SavedView
        v-if="activeTab === 'saved'"
        :key="'saved-' + lang"
        embedded
      />

      <MetView
        v-else
        :key="'met-' + lang"
        embedded
      />
    </main>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import TopNav from '@/components/TopNav.vue'
import SavedView from './SavedView.vue'
import MetView from './MetView.vue'

const route = useRoute()

const LANG_KEY = 'harmony_lang'
const lang = ref(localStorage.getItem(LANG_KEY) || 'en')

watch(lang, v => localStorage.setItem(LANG_KEY, v), { immediate: true })

const activeTab = ref(route.query.tab === 'met' ? 'met' : 'saved')
const TEXTS = {
  en: {
    title: 'Saved / Met',
    subtitle: 'View people you saved or already met',
    saved: 'Saved',
    met: 'Met',
  },
  ar: {
    title: 'المحفوظات / تم اللقاء',
    subtitle: 'عرض الأشخاص المحفوظين أو الذين تم لقاؤهم',
    saved: 'المحفوظات',
    met: 'تم اللقاء',
  },
  he: {
    title: 'שמורים / נפגשנו',
    subtitle: 'צפייה באנשים ששמרת או שכבר פגשת',
    saved: 'שמורים',
    met: 'נפגשנו',
  },
}

const t = computed(() => TEXTS[lang.value] ?? TEXTS.en)
const isRtl = computed(() => lang.value === 'ar' || lang.value === 'he')
</script>

<style scoped>
.matches-page {
  min-height: 100vh;
  background: #f5f6f4;
  color: #45545a;
  font-family: Arial, sans-serif;
}

.matches-wrap {
  max-width: 920px;
  margin: 0 auto;
  padding: 18px 18px 40px;
}

.page-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin: 18px 0 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid #d9ddd9;
}
  .title-box {
  min-width: 0;
}

.page-title {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 25px;
  font-weight: 800;
  color: #355f4a;
  letter-spacing: 0.2px;
  position: relative;
}

.page-title::after {
  content: "";
  position: absolute;
  bottom: -10px;
  left: 0;
  width: 11%;
  height: 4px;
  border-radius: 999px;
  background: linear-gradient(90deg, #8fb89c, #5f8d70);
  opacity: 0.95;
}

:dir(rtl) .page-title::after {
  left: auto;
  right: 0;
}

.page-subtitle {
  margin: 10px 0 0;
  font-size: 15px;
  color: #7c8b84;
  font-weight: 600;
}

:dir(rtl) .page-head {
  text-align: right;
}


.language-box {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  background: linear-gradient(135deg, #eef8f2 0%, #e3f2e8 100%);
  border: 1px solid rgba(95, 159, 127, 0.25);

  border-radius: 999px;
  padding: 7px 12px;

  box-shadow:
    0 4px 10px rgba(47, 107, 79, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);

  transition: all 0.2s ease;
}

.language-icon {
  font-size: 15px;
  line-height: 1;
}

.language-select {
  border: 0;
  outline: 0;
  background: transparent;
  font-size: 14px;
  color: #5a666b;
  cursor: pointer;
}

.tabs-row {
  display: flex;
  justify-content: center;
  margin: 18px 0;
  border: 1px solid #cfd6cf;
  border-radius: 999px;
  overflow: hidden;
  background: #ffffff;
}

.tab-btn {
  flex: 1;
  max-width: 260px;
  height: 42px;
  border: none;
  background: #ffffff;
  color: #58666b;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
}

.tab-btn.active {
  background: #dfe9df;
  color: #355f4a;
}

.tab-btn + .tab-btn {
  border-inline-start: 1px solid #cfd6cf;
}

@media (max-width: 700px) {
  .matches-wrap {
    padding: 14px 12px 30px;
  }

.page-head {
  align-items: stretch;
  flex-direction: column;
  gap: 10px;
}

.language-box {
  align-self: flex-end;
}

  .tabs-row {
    width: 100%;
  }

  .tab-btn {
    max-width: none;
  }
}
  /* same language selector size as Matches page */
.language-box {
  padding: 3px 6px;
  gap: 3px;
  height: 30px;
}

.language-select {
  font-size: 11px;
}

.language-icon {
  font-size: 11px;
}
</style>
