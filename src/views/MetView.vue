<template>
  <div :class="props.embedded ? 'embedded-page' : 'matches-page'" :dir="isRtl ? 'rtl' : 'ltr'">
  <TopNav v-if="!props.embedded" :lang="lang" :pid="route.params.id" />

  <main :class="props.embedded ? 'embedded-wrap' : 'matches-wrap'">
    <section v-if="!props.embedded" class="page-head">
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
      <div v-if="isLoading" class="state-box">
        <div class="state-icon" aria-hidden="true">⏳</div>
        <div>
          <div class="state-title">{{ t.loadingTitle }}</div>
          <div class="state-sub">{{ t.loadingSub }}</div>
        </div>
      </div>

      <div v-else-if="allMetMatches.length === 0" class="state-box">
        <div class="state-icon" aria-hidden="true">🤝</div>
        <div>
          <div class="state-title">{{ t.emptyTitle }}</div>
          <div class="state-sub">{{ t.emptySub }}</div>
        </div>
      </div>

      <div v-else class="searchWrap">
  <div class="searchBox">
    <span class="searchIcon">🔍</span>

    <input
      v-model="searchText"
      class="searchInput"
      type="text"
      :placeholder="t.searchPlaceholder"
    />
  </div>

  <div
  v-if="searchText.trim() && metMatches.length === 0"
  class="state-box"
>
    <div class="state-icon" aria-hidden="true">🔍</div>
    <div>
      <div class="state-title">{{ t.userNotFound }}</div>
      <div class="state-sub">{{ t.userNotFoundSub }}</div>
    </div>
  </div>

  <section v-else class="matches-list">
       <article
          v-for="m in metMatches"
          :key="m.id"
          :id="`match-${m.id}`"
          class="match-card"
          :class="{ highlighted: highlightedId === String(m.id) }"        >
          <div class="match-top">
            <div class="match-main">
              <div class="name-row">
                <h2 class="match-name">{{ getName(m) }}</h2>
              </div>

            <div v-if="getJobTitle(m)" class="job-title">
  {{ getJobTitle(m) }}
</div>
            </div>

            <div class="avatar-side">
              <img
                class="match-avatar"
                :src="m.avatar"
                alt="avatar"
                loading="lazy"
                @error="onAvatarError"
              />
            </div>
          </div>

<div v-if="m.linkedinUrl && m.linkedinUrl.trim()" class="links-row">
  <a
    class="linkedin-btn"
    :href="m.linkedinUrl"
    target="_blank"
    rel="noopener noreferrer"
  >
    🔗 {{ t.linkedin }}
  </a>
</div>

<div class="actions-row single-action">
            <button class="action-btn met-btn" @click="unmarkMet(m)">
              {{ t.remove }}
            </button>
          </div>
        </article>
      </section>
        </div>
    </main>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import TopNav from '@/components/TopNav.vue'
import { buildApiUrl, buildMatchApiUrl } from '@/services/api'
import defaultAvatar from '@/assets/default-avatar.png'

const route = useRoute()
const router = useRouter()

async function scrollToTarget() {
  await nextTick()

  const target = route.query.target
  if (!target) return

  highlightedId.value = String(target)

  const el = document.getElementById(`match-${target}`)
  if (el) {
    el.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    })
  }

  // remove target from URL so highlight happens only once
  router.replace({
    query: {
      ...route.query,
      target: undefined
    }
  })

  setTimeout(() => {
    highlightedId.value = null
  }, 5000)
}

const props = defineProps({
  embedded: { type: Boolean, default: false }
})
const eventId = computed(() =>
  String(route.params.eventId || localStorage.getItem('harmony_eventId') || '').trim()
)

watch(
  eventId,
  v => {
    if (v) localStorage.setItem('harmony_eventId', v)
  },
  { immediate: true }
)
const highlightedId = ref(null)
/* ===== Language ===== */
const LANG_KEY = 'harmony_lang'
const lang = ref(localStorage.getItem(LANG_KEY) || 'en')

watch(lang, v => localStorage.setItem(LANG_KEY, v), { immediate: true })

const TEXTS = {
  en: {
    title: 'Met',
    subtitle: 'People you already met',
    loadingTitle: 'Loading...',
    loadingSub: 'Please wait a moment.',
    emptyTitle: 'No met profiles yet',
    emptySub: 'Go to Matches and tap “Met” after you meet someone.',
    why: 'Why matched:',
    remove: 'Remove from Met',
    linkedin: 'LinkedIn',
    searchPlaceholder: 'Search by name...',
    userNotFound: 'User not found',
    userNotFoundSub: 'Try searching another name.',
  },
  ar: {
    title: 'تم اللقاء',
    subtitle: 'الأشخاص الذين قابلتهم',
    loadingTitle: 'جارٍ التحميل...',
    loadingSub: 'لحظة من فضلك.',
    emptyTitle: 'لا توجد ملفات تم اللقاء بها',
    emptySub: 'اذهب إلى المطابقات واضغط “تم اللقاء” بعد مقابلة شخص.',
    why: 'لماذا تم التطابق:',
    remove: 'إزالة من تم اللقاء',
    linkedin: 'لينكدإن',
    searchPlaceholder: 'ابحث بالاسم...',
userNotFound: 'المستخدم غير موجود',
userNotFoundSub: 'جرّب البحث عن اسم آخر.',
    
  },
  he: {
    title: 'נפגשנו',
    subtitle: 'אנשים שכבר פגשת',
    loadingTitle: 'טוען...',
    loadingSub: 'רגע בבקשה.',
    emptyTitle: 'אין אנשים שסומנו כנפגשנו',
    emptySub: 'חזרי/חזור להתאמות ולחצי “נפגשנו” אחרי שפגשת מישהו.',
    why: 'למה הותאמתם:',
    remove: 'הסר מנפגשנו',
    linkedin: 'לינקדאן',
    searchPlaceholder: 'חיפוש לפי שם...',
userNotFound: 'המשתמש לא נמצא',
userNotFoundSub: 'נסה/נסי לחפש שם אחר.',
  },
}

const t = computed(() => TEXTS[lang.value] ?? TEXTS.en)
const isRtl = computed(() => lang.value === 'ar' || lang.value === 'he')

function pick(field) {
  if (!field) return ''
  if (typeof field === 'string') return field
  return field[lang.value] || field.en || field.he || field.ar || ''
}

function getName(m) {
  if (!m) return ''

  const mn = m.match_name || {}
  const original = mn.original || m.name || ''
  const ar = mn.ar || ''
  const en = mn.en || ''
  const he = mn.he || ''

  if (lang.value === 'ar') return ar || original || en || he || ''
  if (lang.value === 'en') return en || original || ar || he || ''
  if (lang.value === 'he') return he || en || original || ar || ''

  return original || ar || en || he || ''
}
function getJobTitle(m) {
  const job = m?.jobTitle_i18n || {}

  if (lang.value === 'ar') {
    return job.ar || job.original || m.jobTitle || ''
  }

  if (lang.value === 'he') {
    return job.he || job.original || m.jobTitle || ''
  }

  return job.en || job.original || m.jobTitle || ''
}
function getWhy(m) {
  if (!m) return ''
  if (lang.value === 'en') return m.whyMatched_en || m.whyMatched || m.whyMatched_he || ''
  if (lang.value === 'he') return m.whyMatched_he || m.whyMatched_en || m.whyMatched || ''
  return m.whyMatched || m.whyMatched_en || m.whyMatched_he || ''
}

/* ===== Per participant keys ===== */
function participantId() {
  return String(route.params.id || '').trim()
}

function metKey() {
  return `harmony_met_${participantId()}`
}

function loadMetIds() {
  try {
    return new Set(JSON.parse(localStorage.getItem(metKey()) || '[]').map(String))
  } catch {
    return new Set()
  }
}

/* ===== Data ===== */
const allMetMatches = ref([])
const searchText = ref('')
const isLoading = ref(true)
const placeholderAvatar = defaultAvatar

function normalizeResponse(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.matches)) return data.matches
  return []
}
async function fetchMetMatches() {
  const pid = participantId()
  isLoading.value = true

  if (!pid || !eventId.value) {
    allMetMatches.value = []
    isLoading.value = false
    return
  }

  try {
    const res = await fetch(
      buildApiUrl(`/api/eventParticipants/${pid}/met/full?eventId=${eventId.value}`)
    )

    if (!res.ok) throw new Error(`API error: ${res.status}`)

    const raw = await res.json()

    allMetMatches.value = raw.map(r => ({
      id: r.id,
      name: r.name || '',
      match_name: r.name_i18n || r.match_name || null,
      jobTitle: r.jobTitle || r.job || '',
      jobTitle_i18n: r.jobTitle_i18n || null,
      linkedinUrl: r.linkedinUrl || r.linkedInUrl || '',
      avatar:
        (r.photoUrl && String(r.photoUrl).trim()) ||
        (r.image && String(r.image).trim()) ||
        (r.imageUrl && String(r.imageUrl).trim()) ||
        placeholderAvatar
    }))
  } catch (err) {
    console.error("fetchMetMatches failed:", err)
    allMetMatches.value = []
  } finally {
    isLoading.value = false
    await scrollToTarget()
  }
}

onMounted(fetchMetMatches)

watch(
  () => [route.params.id, route.params.eventId],
  () => fetchMetMatches()
)
watch(lang, () => fetchMetMatches())

const metMatches = computed(() => {
  const q = searchText.value.trim().toLowerCase()

  if (!q) return allMetMatches.value

  return allMetMatches.value.filter(m =>
    getName(m).toLowerCase().includes(q)
  )
})
async function unmarkMet(m) {
  const pid = participantId()

  const url = buildApiUrl(
  `/api/eventParticipants/${pid}/met/${m.id}?eventId=${eventId.value}`
)

  const res = await fetch(url, {
    method: 'DELETE'
  })

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`)
  }

  allMetMatches.value =
    allMetMatches.value.filter(x => String(x.id) !== String(m.id))
}

function onAvatarError(e) {
  e.target.src = placeholderAvatar
}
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

:dir(rtl) .page-head {
  text-align: right;
}

.title-box {
  min-width: 0;
}

.page-title {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  margin: 0;
  font-size: 25px; /* כמו MATCHES */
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
  width: 80%;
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
.language-box {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  background: #eef6f1; /* ירוק בהיר */
  border: 1px solid #cfe3d8;
  border-radius: 999px;

  padding: 6px 12px;
  flex-shrink: 0;
}

.language-icon {
  font-size: 15px;
  line-height: 1;
  color: #3b5d5a;
}

.language-select {
  border: 0;
  outline: 0;
  background: transparent;

  font-size: 14px;
  font-weight: 600;
  color: #3b5d5a;

  cursor: pointer;
}

.matches-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.match-card {
  background: #ffffff;
  border: 1px solid #d8ddd8;
  border-radius: 16px;
  padding: 18px 18px 14px;
  box-shadow: 0 2px 7px rgba(0, 0, 0, 0.06);
}

.match-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
}

:dir(rtl) .match-top {
  flex-direction: row-reverse;
}

.match-main {
  flex: 1;
  min-width: 0;
}

.name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

:dir(rtl) .name-row {
  justify-content: flex-start;
}

.match-name {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #4f5f65;
}

.why-section {
  text-align: start;
}

.why-title {
  margin-bottom: 8px;
  font-size: 15px;
  font-weight: 700;
  color: #6c8778;
}

.why-text {
  font-size: 15px;
  line-height: 1.65;
  color: #5c6a6f;
  word-break: break-word;
}

.avatar-side {
  width: 132px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 2px;
}

.match-avatar {
  width: 92px;
  height: 92px;
  object-fit: cover;
  border-radius: 50%;
  border: 4px solid #f2f2ef;
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.15);
}

.status-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid #e3e7e2;
}

.status-pill {
  background: #f3f6f3;
  border: 1px solid #d7ddd8;
  color: #536268;
  border-radius: 999px;
  padding: 5px 10px;
  font-size: 13px;
  font-weight: 600;
}

.actions-row {
  display: flex;
  justify-content: center;
  margin-top: 14px;
  border-top: 1px solid #e3e7e2;
  padding-top: 12px;
  gap: 0;
}

.single-action {
  justify-content: flex-start;
}

:dir(rtl) .single-action {
  justify-content: flex-end;
}

.action-btn {
  min-width: 140px;
  height: 34px;
  padding: 0 16px;
  border: 1px solid #cfd6cf;
  background: #ffffff;
  color: #58666b;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 999px;
}

.met-btn {
  background: #fafaf8;
}

.action-btn:hover {
  background: #eef3ee;
}

.state-box {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #ffffff;
  border: 1px solid #d8ddd8;
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 2px 7px rgba(0, 0, 0, 0.05);
}

.state-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: #eef3ee;
  font-size: 18px;
}

.state-title {
  font-size: 16px;
  font-weight: 700;
  color: #506066;
}

.state-sub {
  margin-top: 4px;
  font-size: 14px;
  color: #6f7d82;
}
.links-row {
  display: flex;
  justify-content: flex-start;
  margin-top: 12px;
}

:dir(rtl) .links-row {
  justify-content: flex-end;
}

.linkedin-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 120px;
  height: 34px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1px solid #b9d3c4;
  background: #eef6f1;
  color: #2f6b50;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
}

.linkedin-btn:hover {
  background: #dfeee5;
}
  
@media (max-width: 700px) {
  .matches-wrap {
    padding: 14px 12px 30px;
  }

  .page-head {
    align-items: flex-start;
    flex-direction: column;
  }

  .language-box {
    align-self: flex-start;
  }

  :dir(rtl) .language-box {
    align-self: flex-end;
  }

  .match-top {
    gap: 12px;
  }

  .avatar-side {
    width: 104px;
  }

  .match-avatar {
    width: 78px;
    height: 78px;
  }

  .match-name {
    font-size: 17px;
  }

  .why-text {
    font-size: 14px;
  }

  .action-btn {
    min-width: 120px;
    font-size: 14px;
  }
}
  
.job-title {
  margin-top: 6px;
  font-size: 15px;
  font-weight: 600;
  color: #6c7a7f;
  line-height: 1.5;
  word-break: break-word;
}

.match-card.highlighted {
  background: #f8fcf9;
  border: 7px solid #7ed097;
  box-shadow: 0 0 16px rgba(143, 193, 157, 0.25);
  transition: all 1s ease;
}
  .searchWrap {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.searchBox {
  position: relative;
  width: 280px;
  max-width: 100%;
}

.searchIcon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #8fb89c;
  font-size: 14px;
  pointer-events: none;
}

.searchInput {
  width: 100%;
  height: 40px;
  padding-left: 36px;
  padding-right: 12px;
  border: 1px solid #d7ddd8;
  border-radius: 999px;
  background: white;
  font-size: 14px;
}

.searchInput:focus {
  outline: none;
  border-color: #8fb89c;
  box-shadow: 0 0 0 3px rgba(143, 184, 156, 0.18);
}

:dir(rtl) .searchIcon {
  left: auto;
  right: 12px;
}

:dir(rtl) .searchInput {
  text-align: right;
  padding-right: 36px;
  padding-left: 12px;
}
</style>
