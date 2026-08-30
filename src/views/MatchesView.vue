<template>
  <div class="matches-page" :dir="isRtl ? 'rtl' : 'ltr'">
    <TopNav :lang="lang" :pid="participantId()" />

    <main class="matches-wrap">
       <section class="page-head">
 <div class="title-box modern-title-box">
    <h1 class="page-title modern-page-title">
    {{ pageTitle }}
    </h1>
  <p class="page-subtitle modern-page-subtitle">{{ t.subtitle }}</p>
</div>
       
<div class="head-actions">
  <div class="filters-bar">
    <button class="filters-toggle" @click="showFilters = !showFilters">
      {{ t.filters }}
    </button>

<div v-if="showFilters" class="filters-dropdown">
  <div class="filters-top">
    <select v-model="filterType" class="filters-select">
      <option value="name">{{ t.searchByName }}</option>
      <option value="freeText">{{ t.freeSearch }}</option>
    </select>

    <button class="filters-close" @click="showFilters = false">
      ✕
    </button>
  </div>

  <input
    v-model="filterValue"
    class="filters-input"
    type="text"
    :placeholder="filterType === 'name' ? t.typeNameHere : t.typeHere"
  />

  <div class="filters-actions">
    <button class="filters-submit" @click="showFilters = false">
      {{ t.searchBtn }}
    </button>

    <button class="filters-clear" @click="clearFilters">
      {{ t.clearFilters }}
    </button>
  </div>
</div>
  </div>

  <div class="language-box">
    <span class="language-icon" aria-hidden="true">🌐</span>
    <select class="language-select" v-model="lang">
      <option value="en">English</option>
      <option value="ar">العربية</option>
      <option value="he">עברית</option>
    </select>
  </div>
</div>
      </section>

      <div v-if="loading" class="state-box">
        <div class="state-icon" aria-hidden="true">⏳</div>
        <div>
          <div class="state-title">{{ t.loadingTitle }}</div>
          <div class="state-sub">{{ t.loadingSub }}</div>
        </div>
      </div>
     <div v-else-if="noticeKey" class="state-box">
  <div class="state-icon" aria-hidden="true">ℹ️</div>

  <div>
    <div class="state-title">{{ t[noticeKey] }}</div>

    <div class="state-sub">
  {{ t.emptySub }}

  <router-link
    class="inline-saved-link"
    :to="`/event/${eventId}/saved-met/${participantId()}?tab=saved`"
  >
    {{ t.viewSavedMet }}
  </router-link>
</div>
  </div>
</div>
          <div v-else-if="errorMsg" class="state-box">
        <div class="state-icon" aria-hidden="true">⚠️</div>
        <div>
          <div class="state-title">{{ t.errorTitle }}</div>
          <div class="state-sub">{{ errorMsg }}</div>
        </div>
      </div>

<div v-else-if="filteredMatches.length === 0" class="state-box">
  <div class="state-icon" aria-hidden="true">✨</div>
  <div>
    <div class="state-title">{{ t.emptyTitle }}</div>

   <div class="state-sub">
  {{ t.emptySub }}
</div>

<router-link
  class="finished-link"
  :to="`/event/${eventId}/saved-met/${participantId()}?tab=saved`"
>
  {{ t.viewSavedMet }}
</router-link>
  </div>
</div>

      <section v-else class="matches-list">
        <article
v-for="(m, idx) in filteredMatches"
          :key="m.id"
          class="match-card"
        >
          <div class="match-top">
            <div class="match-main">
              <div class="name-row">
  <h2 class="match-name">{{ getName(m) }}</h2>
                

  <span
  class="online-badge"
  :class="m.isOnline ? 'online' : 'offline'"
>
  <span class="online-dot"></span>
  {{ m.isOnline ? t.online : t.offline }}
</span>

  <span v-if="idx === 0" class="best-badge">
                   <span class="best-badge-star">★ </span>
                  {{ t.bestMatch }}
                </span>
              </div>

              <div v-if="getWhy(m)" class="why-section">
                <div class="why-title">{{ t.why }}</div>
                <div class="why-text">{{ getWhy(m) }}</div>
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

       <div class="match-score ltrNum">
          <span>{{ m.matchPercent }}% {{ t.matchSuffix }}</span>
              </div>
          </div>
            </div>

          <div v-if="m.saved || m.met" class="status-row">
        <div class="statussc-pills">
          <span v-if="m.saved" class="status-pill">{{ t.saved }}</span>
          <span v-if="m.met" class="status-pill">{{ t.met }}</span>
        </div>

    <router-link
  v-if="m.linkedInUrl"
  class="contact-link"
  :to="`/event/${eventId}/saved-met/${participantId()}?tab=${m.met ? 'met' : 'saved'}&target=${m.id}`"
>
  {{ t.contactLink }}
</router-link>
        </div>

          <div class="actions-row">
            <button class="action-btn save-btn" @click="save(m)">
              {{ m.saved ? t.unsave : t.save }}
            </button>

            <button class="action-btn met-btn" @click="markMet(m)">
              {{ m.met ? t.unmetBtn : t.metBtn }}
            </button>

            <button
              class="action-btn skip-btn"
              :disabled="m.saved || m.met"
              @click="openSkipPopup(m)"
            >
              {{ t.skip }}
            </button>
          </div>
        </article>
       <div
  v-if="!finishedAllMatches && handledCount < visibleMatches.length"
  class="progress-note"
>
  {{ handledCount }} / {{ visibleMatches.length }}
  {{ t.matchesHandled }}
</div>
       <div
  v-if="isPrefetching"
  class="finished-message"
>
 <div class="generateProgressWrap">
  <div class="generateProgressBar">
    <div
      class="generateProgressFill"
      :style="{ width: prefetchProgress + '%' }"
    ></div>
  </div>

  <div class="generateProgressText">
    {{ prefetchProgress }}% - {{ t.loadingMoreMatches }}
  </div>
</div>
</div>
       <div
  v-else-if="finishedAllMatches && !canLoadMore"
  class="finished-message"
>
  <div>{{ t.noMoreMatchesNow }}</div>

  <router-link
    class="finished-link"
    :to="`/event/${eventId}/saved-met/${participantId()}?tab=saved`"
  >
    {{ t.viewSavedMet }}
  </router-link>
</div>


       <div class="refresh-row">
  <button
    v-if="canLoadMore && !isPrefetching"
    class="refresh-btn"
    @click="loadMoreMatches"
  >
    {{ t.loadMore }}
  </button>
</div>
      </section>
    </main>
    <!-- Skip Popup -->
    <div v-if="showSkipPopup" class="skip-modal-backdrop">
      <div class="skip-modal">
        <h3 class="skip-modal-title">
          {{ t.skipConfirmTitle }}
        </h3>

        <p class="skip-modal-sub">
          {{ t.skipConfirmSub }}
        </p>

        <div class="skip-options">
          <label class="skip-option">
            <input
              type="radio"
              value="not_relevant"
              v-model="selectedSkipReason"
            />
            <span>{{ t.skipReasonNotRelevant }}</span>
          </label>

          <label class="skip-option">
            <input
              type="radio"
              value="not_available"
              v-model="selectedSkipReason"
            />
            <span>{{ t.skipReasonNotAvailable }}</span>
          </label>
        </div>

        <div class="skip-modal-actions">
          <button
            class="skip-cancel-btn"
            @click="closeSkipPopup"
          >
            {{ t.skipCancel }}
          </button>

          <button
            class="skip-confirm-btn"
            :disabled="!selectedSkipReason"
            @click="confirmSkip"
          >
            {{ t.skipConfirm }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import TopNav from '@/components/TopNav.vue'
import { buildApiUrl, buildMatchApiUrl } from '@/services/api'
import defaultAvatar from '@/assets/default-avatar.png'


const route = useRoute()
const eventId = computed(() =>
  String(route.params.eventId || localStorage.getItem('harmony_eventId') || '').trim()
)
const showFilters = ref(false)

const filterType = ref('name') // name | freeText
const filterValue = ref('')
const LANG_KEY = 'harmony_lang'
const lang = ref(localStorage.getItem(LANG_KEY) || 'en')


const allMatches = ref([])
const visibleMatches = ref([])
const nextIndex = ref(0)

const handledMatchIds = ref([])

const PREFETCH_LIMIT = 5
const PREFETCH_THRESHOLD = 5

const isPrefetching = ref(false)
const hasMoreMatches = ref(true)
const prefetchProgress = ref(0)
let prefetchProgressTimer = null
const participantNameI18n = ref(null)
  

// Match IDs that have already appeared on screen
const appearedMatchIds = ref(new Set())

const unappearedMatches = computed(() => {
  return allMatches.value
    .filter(m => {
      if (!m?.id) return false

      return (
        !appearedMatchIds.value.has(String(m.id)) &&
        !m.skipped
      )
    })
    .sort((a, b) => {
      return (b.matchPercent ?? 0) - (a.matchPercent ?? 0)
    })
})
  
function markMatchesAsAppeared(list) {
  const nextSet = new Set(appearedMatchIds.value)

  list.forEach(m => {
    if (m?.id) {
      nextSet.add(String(m.id))
    }
  })

  appearedMatchIds.value = nextSet
}

function shouldPrefetchMoreMatches() {
  if (isPrefetching.value) return false
  if (!hasMoreMatches.value) return false

  return unappearedMatches.value.length <= PREFETCH_THRESHOLD
}

async function prefetchMoreMatches(force = false) {
  if (!force && !shouldPrefetchMoreMatches()) return

  const pid = participantId()
  if (!pid || !eventId.value) return

  isPrefetching.value = true
  prefetchProgress.value = 5

  clearInterval(prefetchProgressTimer)

  prefetchProgressTimer = setInterval(() => {
    if (prefetchProgress.value < 90) {
      prefetchProgress.value += 5
    }
  }, 500)

  try {
    const beforeIds = new Set(
      allMatches.value.map(m => String(m.id))
    )

    const res = await fetch(
      buildMatchApiUrl(`/api/match/more/${eventId.value}/${pid}`),
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          limit: PREFETCH_LIMIT
        })
      }
    )

    if (!res.ok) {
      const txt = await res.text()
      throw new Error(`prefetch failed: ${res.status} - ${txt}`)
    }

    const data = await res.json()
    const rawMatches = normalizeResponse(data)

    const currentStatusById = new Map(
      allMatches.value.map(m => [
        String(m.id),
        {
          saved: m.saved,
          met: m.met,
          skipped: m.skipped
        }
      ])
    )

    const updatedMatches = rawMatches.map(raw => {
      const m = Match(raw)
      const currentStatus = currentStatusById.get(String(m.id))

      return {
        ...m,
        saved: currentStatus?.saved ?? false,
        met: currentStatus?.met ?? false,
        skipped: currentStatus?.skipped ?? false
      }
    })

    const hasNewMatches = updatedMatches.some(
      m => !beforeIds.has(String(m.id))
    )

    if (!hasNewMatches) {
      hasMoreMatches.value = false
      return
    }

    allMatches.value = updatedMatches
    matches.value = updatedMatches

    prefetchProgress.value = 100


  } catch (e) {
    console.error('prefetchMoreMatches error:', e)
  } finally {
    clearInterval(prefetchProgressTimer)

    
  }
}


function setMatches(matchesFromBackend) {
  const sorted = [...matchesFromBackend].sort((a, b) => {
    return (b.matchPercent ?? 0) - (a.matchPercent ?? 0)
  })

  allMatches.value = sorted

  handledMatchIds.value = sorted
    .filter(m => m.saved || m.met || m.skipped)
    .map(m => String(m.id))

  const savedState = loadMatchesState()
  const matchesById = new Map(
    sorted.map(m => [String(m.id), m])
  )

  if (
    savedState &&
    Array.isArray(savedState.visibleMatchIds) &&
    Array.isArray(savedState.appearedMatchIds)
  ) {
    const restoredVisibleMatches = savedState.visibleMatchIds
      .map(id => matchesById.get(String(id)))
      .filter(Boolean)

    const restoredAppearedIds = savedState.appearedMatchIds
      .map(id => String(id))
      .filter(id => matchesById.has(id))

    if (restoredVisibleMatches.length > 0) {
      visibleMatches.value = restoredVisibleMatches
      appearedMatchIds.value = new Set(restoredAppearedIds)

      // Make sure currently visible matches are marked as appeared
      markMatchesAsAppeared(visibleMatches.value)

      hasMoreMatches.value = true
      nextIndex.value = visibleMatches.value.length

      return
    }
  }

  // No valid saved state, start from the first 5 matches
  appearedMatchIds.value = new Set()
  visibleMatches.value = sorted.slice(0, 5)
  nextIndex.value = visibleMatches.value.length
  hasMoreMatches.value = true

  // Mark initially visible matches as appeared
  markMatchesAsAppeared(visibleMatches.value)

  saveMatchesState()
}


const finishedAllMatches = computed(() => {
  return (
    visibleMatches.value.length > 0 &&
    visibleMatches.value.every(m =>
      m.saved || m.met || m.skipped || handledMatchIds.value.includes(String(m.id))
    ) &&
    unappearedMatches.value.length === 0
  )
})


watch(
  lang,
  (v, prev) => {
    localStorage.setItem(LANG_KEY, v)

    if (prev !== undefined && v !== prev) {
      fetchMatches()
    }
  }
)
  watch(
  eventId,
  v => {
    if (v) localStorage.setItem('harmony_eventId', v)
  },
  { immediate: true }
)

const TEXTS = {
  en: {
    title: 'Matches',
    subtitle: 'People you may want to meet',
    emptyTitle: 'No more matches',
    noEventNow: 'No matches available right now',
    emptySub: '',
    viewSavedMet: 'Saved & Met profiles',
    loadingTitle: 'Loading matches…',
    loadingSub: 'Please wait a moment.',
    errorTitle: 'Could not load matches',
    why: 'Why matched:',
    saved: '⭐ Saved',
    met: '🤝 Met',
    save: 'Save',
    unsave: 'Unsave',
    metBtn: 'Met',
    unmetBtn: 'Unmet',
    skip: 'Skip',
    matchSuffix: 'match',
    bestMatch: 'BEST MATCH',
    contactLink: 'Contact',
    online: 'Online',
    offline: 'Offline',
    filtersTitle: 'Filters',
    searchByName: 'Search by name',
    freeSearch: 'Search by interests or keywords',
    clearFilters: 'Clear filters',
    filters: 'Filters',
    typeHere: 'Search by interests or keywords',
    typeNameHere: 'Type a name...',
    typeHere: 'Type here...',
    searchBtn: 'Search',
    skipConfirmTitle: 'Are you sure you want to skip?',
    skipConfirmSub: 'Please choose a reason:',
    skipReasonNotRelevant: 'Not relevant',
    skipReasonNotAvailable: 'Not available',
    skipCancel: 'Cancel',
    skipConfirm: 'Confirm skip',
    loadMore: 'Load More',
    matchesHandled: 'matches reviewed. Review all current matches to unlock more.',
    finishedAllMatches: 'You reviewed all available matches.',
    viewSavedMet: 'Click here to view your Saved and Met contacts',
    loadingMoreMatches: 'Loading more matches...',
    noMoreMatchesNow: 'No new matches at the moment.',
        
    
  },
  ar: {
    title: 'المطابقات',
    subtitle: 'أشخاص قد ترغب بلقائهم',
    emptyTitle: 'لا توجد مطابقات أخرى',
    noEventNow: 'لا توجد مطابقات متاحة حالياً',
    emptySub: '',
    viewSavedMet: 'الأشخاص المحفوظين والذين تم لقاؤهم',
    loadingTitle: 'جارٍ تحميل المطابقات…',
    loadingSub: 'انتظر لحظة من فضلك.',
    errorTitle: 'تعذّر تحميل المطابقات',
    why: 'لماذا تم التطابق:',
    saved: '⭐ محفوظ',
    met: '🤝 تم اللقاء',
    save: 'حفظ',
    unsave: 'إلغاء الحفظ',
    metBtn: 'تم اللقاء',
    unmetBtn: 'إلغاء تم اللقاء',
    skip: 'تخطي',
    matchSuffix: 'تطابق',
    bestMatch: 'أفضل تطابق',
    contactLink: 'للتواصل',
    online: 'متصل الآن',
    offline: 'غير متصل',
    refresh: 'تحديث',
    filtersTitle: 'عوامل التصفية',
    searchByName: 'ابحث بالاسم',
    freeSearch: 'ابحث حسب الاهتمامات أو الكلمات المفتاحية',
    clearFilters: 'مسح عوامل التصفية',
    filters: 'عوامل التصفية',
    typeHere: 'ابحث حسب الاهتمامات أو الكلمات المفتاحية',
    typeNameHere: 'اكتب الاسم هنا...',
    typeHere: 'اكتب هنا...',
    searchBtn: 'بحث',
    skipConfirmTitle: 'هل أنت متأكد أنك تريد التخطي؟',
    skipConfirmSub: 'اختر السبب:',
    skipReasonNotRelevant: 'غير ملائم',
    skipReasonNotAvailable: 'غير متواجد',
    skipCancel: 'إلغاء',
    skipConfirm: 'تأكيد التخطي',
    loadMore: 'عرض المزيد',
    matchesHandled: 'تمت مراجعة المطابقات. أكمل مراجعة جميع المطابقات الحالية لعرض المزيد.',
    finishedAllMatches: 'لقد انهيت مراجعة جميع المطابقات المتاحة.',
    viewSavedMet: 'اضغط هنا لعرض الأشخاص الذين حفظتهم أو التقيت بهم',
    loadingMoreMatches: 'جارٍ تحميل مطابقات إضافية...',
    noMoreMatchesNow: 'لا توجد مطابقات جديدة حالياً.',

      },
  he: {
    title: 'התאמות',
    subtitle: 'אנשים שאולי תרצי/תרצה לפגוש',
    emptyTitle: 'אין עוד התאמות',
    noEventNow: 'אין התאמות זמינות כרגע',
    emptySub: '',
    viewSavedMet: 'אנשים ששמרת ופגשת',
    loadingTitle: 'טוען התאמות…',
    loadingSub: 'רק רגע.',
    errorTitle: 'לא הצלחנו לטעון התאמות',
    why: 'למה הותאמתם:',
    saved: '⭐ נשמר',
    met: '🤝 נפגשנו',
    save: 'שמור',
    unsave: 'בטל שמירה',
    metBtn: 'נפגשנו',
    unmetBtn: 'בטל נפגשנו',
    skip: 'דלג',
    matchSuffix: 'התאמה',
    bestMatch: 'ההתאמה הטובה ביותר',
    contactLink: 'ליצירת קשר',
    online: 'מחובר/ת',
    offline: 'לא מחובר/ת',
    filtersTitle: 'סינון',
    searchByName: 'חיפוש לפי שם',
    freeSearch: 'חיפוש לפי תחומי עניין או מילות מפתח',
    clearFilters: 'נקה סינון',
    filters: 'סינון',
    typeHere: 'חיפוש לפי תחומי עניין או מילות מפתח',
    typeNameHere: 'הקלד/י שם...',
    typeHere: 'הקלד/י כאן...',
    searchBtn: 'חפש',
    skipConfirmTitle: 'האם את/ה בטוח/ה שתרצה/י לדלג?',
    skipConfirmSub: 'בחר/י סיבה:',
    skipReasonNotRelevant: 'לא רלוונטי',
    skipReasonNotAvailable: 'לא זמין',
    skipCancel: 'ביטול',
    skipConfirm: 'אישור דילוג',
    loadMore: 'טען עוד',
    matchesHandled: 'התאמות טופלו. יש לטפל בכל ההתאמות הנוכחיות כדי לטעון נוספות.',
    finishedAllMatches: 'סיימת לעבור על כל ההתאמות הזמינות.',
    viewSavedMet: 'לחץ כאן לצפייה באנשים ששמרת או סימנת שנפגשת איתם',
    loadingMoreMatches: 'טוען התאמות נוספות...',
    noMoreMatchesNow: 'אין התאמות חדשות כרגע.',
   
  },
}

const t = computed(() => TEXTS[lang.value] ?? TEXTS.en)
const isRtl = computed(() => lang.value === 'ar' || lang.value === 'he')

function firstNameOnly(fullName) {
  return String(fullName || '').trim().split(/\s+/)[0] || ''
}
const pageTitle = computed(() => {
  const firstMatch = matches.value?.[0]
  const pn = firstMatch?.participant_name || {}

  const ar = pn.ar || participantNameI18n.value?.ar || ''
  const en = pn.en || participantNameI18n.value?.en || ''
  const he = pn.he || participantNameI18n.value?.he || ''

  let name = ''

  if (lang.value === 'ar') {
    name = firstNameOnly(ar || participantName.value || en || he || '')
    return name ? `مرحبا ${name} 👋` : 'مرحبا 👋'
  }

  if (lang.value === 'he') {
    name = firstNameOnly(he || participantName.value || en || ar || '')
    return name ? `שלום ${name} 👋` : 'שלום 👋'
  }

  name = firstNameOnly(en || participantName.value || ar || he || '')
  return name ? `Hi ${name} 👋` : 'Hi 👋'
})

const loading = ref(false)
const errorMsg = ref('')
const noticeKey = ref('')
const matches = ref([])
const participantName = ref('')
const showSkipPopup = ref(false)
const selectedSkipMatch = ref(null)
const selectedSkipReason = ref('')


const placeholderAvatar = defaultAvatar

function participantId() {
  return String(route.params.id || '').trim()
}


function matchesStateKey() {
  return `harmony_matches_state_${eventId.value}_${participantId()}`
}

function saveMatchesState() {
  if (!eventId.value || !participantId()) return

  const state = {
    visibleMatchIds: visibleMatches.value.map(m => String(m.id)),
    appearedMatchIds: Array.from(appearedMatchIds.value),
    hasMoreMatches: hasMoreMatches.value
  }

  localStorage.setItem(matchesStateKey(), JSON.stringify(state))
}

function loadMatchesState() {
  if (!eventId.value || !participantId()) return null

  try {
    const raw = localStorage.getItem(matchesStateKey())
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    return null
  }
}

function clearMatchesState() {
  if (!eventId.value || !participantId()) return

  localStorage.removeItem(matchesStateKey())
}

async function fetchParticipantName() {
  const pid = participantId()
  if (!pid || !eventId.value) return

  try {
    const res = await fetch(
      buildApiUrl(`/api/eventParticipants/${pid}?eventId=${eventId.value}`)
    )

    if (!res.ok) return

    const data = await res.json()
    participantName.value = data?.name || data?.participant?.name || ''

participantNameI18n.value =
  data?.name_i18n ||
  data?.participant?.name_i18n ||
  null
  } catch (e) {
    console.error('fetchParticipantName error:', e)
  }
}

function normalizeResponse(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.matches)) return data.matches
  return []
}
function clearFilters() {
  filterType.value = 'name'
  filterValue.value = ''
}

function getWhy(m) {
  if (!m) return ''
  if (lang.value === 'en') return m.whyMatched_en || m.whyMatched || m.whyMatched_he || ''
  if (lang.value === 'he') return m.whyMatched_he || m.whyMatched_en || m.whyMatched || ''
  return m.whyMatched || m.whyMatched_en || m.whyMatched_he || ''
}
function hasLinkedIn(m) {
  return String(m?.linkedInUrl || '').trim() !== ''
}
function getName(m) {
  if (!m) return ''

  const mn = m.match_name || {}

  const ar = mn.ar || ''
  const en = mn.en || ''
  const he = mn.he || ''
  const original = mn.original || m.name || ''

  if (lang.value === 'ar') return ar || en || original || he || ''
  if (lang.value === 'en') return en || ar || original || he || ''
  if (lang.value === 'he') return he || en || original || ar || ''

  return original || en || he || ar || ''
}

function toUiMatch(raw) {
  const score = Number(raw?.score)
  const matchPercent = Number.isFinite(score) ? Math.round(score * 100) : 0

  const explanation = raw?.explanation || {}
  const actualId = raw?.matchId ?? raw?.id
  console.log('BACK LINK:', raw?.name, raw?.linkedinUrl)
const linkedin =
  raw?.linkedInUrl ||
  raw?.linkedinUrl ||
  raw?.linkedIn ||
  raw?.linkedin ||
  ''
  return {
    id: actualId ?? Math.random().toString(16).slice(2),
    name: raw?.name ?? '',
    match_name: raw?.match_name ?? null,
    participant_name: raw?.participant_name ?? null,
     linkedInUrl: linkedin,
    role: '',
    company: raw?.jobTitle ?? raw?.job ?? raw?.company ?? '',
    jobTitle_i18n: raw?.jobTitle_i18n ?? raw?.translated?.jobTitle ?? null,
    skills: raw?.skills ?? raw?.professional ?? '',
    interests: raw?.interests ?? raw?.personal ?? '',
    languages: raw?.languages ?? '',
    matchPercent,

    whyMatched:
      raw?.reason ||
      explanation?.ar ||
      explanation?.en ||
      explanation?.he ||
      explanation?.text ||
      '',

    whyMatched_en:
      raw?.reason_en ||
      explanation?.en ||
      '',

    whyMatched_he:
      raw?.reason_he ||
      explanation?.he ||
      '',

    avatar:
  (raw?.photoUrl && String(raw.photoUrl).trim()) ||
  placeholderAvatar,

    isOnline: Boolean(raw?.isOnline),
    lastSeenAt: raw?.lastSeenAt || null,
    saved: false,
    met: false,
    skipped: false,
  }
}

async function fetchMatches() {
  const pid = participantId()
  if (!pid || !eventId.value) return

  loading.value = true
  errorMsg.value = ''
  noticeKey.value = ''

  try {
    const matchUrl = buildMatchApiUrl(`/api/match/${eventId.value}/${pid}`)
    const savedUrl = buildApiUrl(`/api/eventParticipants/${pid}/saved?eventId=${eventId.value}`)
    const metUrl = buildApiUrl(`/api/eventParticipants/${pid}/met?eventId=${eventId.value}`)
    const skippedUrl = buildApiUrl(`/api/eventParticipants/${pid}/skipped?eventId=${eventId.value}`)
    

    console.log("matchUrl:", matchUrl)
    console.log("savedUrl:", savedUrl)
    console.log("metUrl:", metUrl)
    console.log("skippedUrl:", skippedUrl)

    const matchRes = await fetch(matchUrl)
    console.log("matchRes status:", matchRes.status)

    if (!matchRes.ok) {
      let errorData = null

      try {
        errorData = await matchRes.json()
      } catch (e) {
        errorData = null
      }

      const isCacheMissing =
        matchRes.status === 404 &&
        errorData?.error === 'Participant is marked ready but no cached matches were found.'

      if (isCacheMissing) {
        noticeKey.value = 'noEventNow'

        matches.value = []
        allMatches.value = []
        visibleMatches.value = []
        nextIndex.value = 0
        handledMatchIds.value = []
        hasMoreMatches.value = false

        return
      }

      throw new Error(
        `match failed: ${matchRes.status} - ${errorData?.error || 'Unknown error'}`
      )
    }

    const savedRes = await fetch(savedUrl)
    console.log("savedRes status:", savedRes.status)
    if (!savedRes.ok) {
      const txt = await savedRes.text()
      throw new Error(`saved failed: ${savedRes.status} - ${txt}`)
    }

    const metRes = await fetch(metUrl)
    console.log("metRes status:", metRes.status)
    if (!metRes.ok) {
      const txt = await metRes.text()
      throw new Error(`met failed: ${metRes.status} - ${txt}`)
    }

    const skippedRes = await fetch(skippedUrl)
    console.log("skippedRes status:", skippedRes.status)
    if (!skippedRes.ok) {
      const txt = await skippedRes.text()
      throw new Error(`skipped failed: ${skippedRes.status} - ${txt}`)
    }

    const [matchData, savedData, metData, skippedData] = await Promise.all([
      matchRes.json(),
      savedRes.json(),
      metRes.json(),
      skippedRes.json(),
    ])

    const savedIds = new Set(((savedData?.saved) || []).map(String))
    const metIds = new Set(((metData?.met) || []).map(String))
    const skippedIds = new Set(((skippedData?.skipped) || []).map(String))

    const rawMatches = normalizeResponse(matchData)
    console.log(
  'LINKEDIN CHECK:',
  rawMatches.map(x => ({
    name: x.name,
    matchId: x.matchId || x.id,
    linkedInUrl: x.linkedInUrl
  }))
)

const filteredRawMatches = rawMatches.filter(
  raw => String(raw?.matchId || raw?.id) !== String(pid)
  
)
      console.log("rawMatches:", rawMatches)
console.log("filteredRawMatches:", filteredRawMatches)
console.log("first shown match:", filteredRawMatches[0])
console.log("first shown explanation:", filteredRawMatches[0]?.explanation)

    const uiMatches = filteredRawMatches.map(raw => {
  const m = toUiMatch(raw)
  return {
    ...m,
    saved: savedIds.has(String(m.id)),
    met: metIds.has(String(m.id)),
    skipped: skippedIds.has(String(m.id)),
  }
})

matches.value = uiMatches
setMatches(uiMatches.filter(m => !m.skipped))

  } catch (e) {
    console.error("fetchMatches error:", e)
    errorMsg.value = e?.message || 'Failed to fetch'
    matches.value = []
allMatches.value = []
visibleMatches.value = []
nextIndex.value = 0
handledMatchIds.value = []
  } finally {
    loading.value = false
  }
  
}

onMounted(() => {
  fetchParticipantName()
  fetchMatches()
})

watch(
  () => route.params.id,
  () => {
    fetchParticipantName()
    fetchMatches()
  }
)

const sortedMatches = computed(() => visibleMatches.value)

const filteredMatches = computed(() => {
  if (!filterValue.value.trim()) return sortedMatches.value

  const q = filterValue.value.toLowerCase().trim()

  return sortedMatches.value.filter((m) => {
    if (filterType.value === 'name') {
      return getName(m).toLowerCase().includes(q)
    }

    if (filterType.value === 'freeText') {
      return getWhy(m).toLowerCase().includes(q)
    }

    return true
  })
})
const canLoadMore = computed(() => {
  const allCurrentHandled =
    visibleMatches.value.length > 0 &&
    visibleMatches.value.every(m =>
      m.saved || m.met || m.skipped || handledMatchIds.value.includes(String(m.id))
    )

  return allCurrentHandled && hasMoreMatches.value
})


async function loadMoreMatches() {
  isPrefetching.value = true
  prefetchProgress.value = 5

  try {
    if (unappearedMatches.value.length === 0) {
      await prefetchMoreMatches(true)
    }

    prefetchProgress.value = 100

    const nextBatch = unappearedMatches.value.slice(0, 5)

    if (nextBatch.length === 0) {
      hasMoreMatches.value = false
      return
    }

    visibleMatches.value = nextBatch

    markMatchesAsAppeared(visibleMatches.value)

    saveMatchesState()

  } finally {
    setTimeout(() => {
      isPrefetching.value = false
      prefetchProgress.value = 0
    }, 300)
  }
}

async function save(m) {
  const pid = participantId()

  try {
 const url = buildApiUrl(`/api/eventParticipants/${pid}/save/${m.id}?eventId=${eventId.value}`)

    const res = await fetch(url, {
      method: m.saved ? 'DELETE' : 'POST'
    })

    if (!res.ok) throw new Error(`API error: ${res.status}`)

    m.saved = !m.saved
   if (m.saved) {
  if (!handledMatchIds.value.includes(String(m.id))) {
    handledMatchIds.value.push(String(m.id))
    saveMatchesState()
  }
} else {
  handledMatchIds.value = handledMatchIds.value.filter(id => id !== String(m.id))
}
  } catch (e) {
    errorMsg.value = e?.message || 'Save failed'
  }
}

async function markMet(m) {
  const pid = participantId()

  try {
 const url = buildApiUrl(`/api/eventParticipants/${pid}/met/${m.id}?eventId=${eventId.value}`)
    const res = await fetch(url, {
      method: m.met ? 'DELETE' : 'POST'
    })

    if (!res.ok) throw new Error(`API error: ${res.status}`)

    m.met = !m.met
    if (m.met) {
  if (!handledMatchIds.value.includes(String(m.id))) {
    handledMatchIds.value.push(String(m.id))
    saveMatchesState()
  }
} else {
  handledMatchIds.value = handledMatchIds.value.filter(id => id !== String(m.id))
}
  } catch (e) {
    errorMsg.value = e?.message || 'Met failed'
  }
}
  function openSkipPopup(m) {
  if (m.saved || m.met) return

  selectedSkipMatch.value = m
  selectedSkipReason.value = ''
  showSkipPopup.value = true
}

function closeSkipPopup() {
  showSkipPopup.value = false
  selectedSkipMatch.value = null
  selectedSkipReason.value = ''
}

async function confirmSkip() {
  if (!selectedSkipMatch.value || !selectedSkipReason.value) return

  await skip(selectedSkipMatch.value, selectedSkipReason.value)
  closeSkipPopup()
}

async function skip(m, reason) {
  if (m.saved || m.met) return
  console.log('skip reason:', reason)

  const pid = participantId()

  try {
    const url = buildApiUrl(
      `/api/eventParticipants/${pid}/skipped/${m.id}?eventId=${eventId.value}`
    )

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        reason
      })
    })

    if (!res.ok) throw new Error(`API error: ${res.status}`)

    m.skipped = true
if (!handledMatchIds.value.includes(String(m.id))) {
  handledMatchIds.value.push(String(m.id))
}

visibleMatches.value = visibleMatches.value.filter(
  x => String(x.id) !== String(m.id)
)

const nextMatch = unappearedMatches.value[0]

if (nextMatch) {
  visibleMatches.value.push(nextMatch)

  // Mark the newly visible match as appeared
  markMatchesAsAppeared([nextMatch])
}

visibleMatches.value.sort((a, b) => {
  return (b.matchPercent ?? 0) - (a.matchPercent ?? 0)
})

matches.value = matches.value.filter(x => String(x.id) !== String(m.id))

// Save the current screen state
saveMatchesState()

  } catch (e) {
    errorMsg.value = e?.message || 'Skip failed'
  }
}

function onAvatarError(e) {
  e.target.src = placeholderAvatar
}
  const handledCount = computed(() => {
  return visibleMatches.value.filter(
    m => m.saved || m.met || m.skipped
  ).length
})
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
.head-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-inline-start: auto;
  position: relative;
}

:dir(rtl) .head-actions {
  flex-direction: row-reverse;
}

.modern-title-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.modern-page-title {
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

.modern-page-title::after {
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

:dir(rtl) .modern-page-title::after {
  left: auto;
  right: 0;
}

.title-icon {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: linear-gradient(135deg, #eef6f0, #dceadf);
  box-shadow: 0 8px 20px rgba(80, 120, 96, 0.14);
  font-size: 18px;
  flex-shrink: 0;
}

.modern-page-subtitle {
  margin: 10px 0 0;
  font-size: 15px;
  color: #7c8b84;
  font-weight: 600;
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
.filters-bar {
  position: relative;
  display: inline-flex;
  align-items: center;
  margin-bottom: 0;
}

.filters-toggle {
  border: 1px solid rgba(95, 159, 127, 0.25);
  background: linear-gradient(135deg, #eef8f2 0%, #e3f2e8 100%);
  color: #355f4a;

  border-radius: 999px;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 700;

  box-shadow:
    0 4px 10px rgba(47, 107, 79, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);

  cursor: pointer;
  transition: all 0.2s ease;
}

.filters-toggle:hover {
  background: #eef3ee;
}
  .filters-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;
}

.filters-submit {
  border: 1px solid #8fb89c;
  background: #8fb89c;
  color: #ffffff;
  border-radius: 999px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.filters-submit:hover {
  background: #7aa889;
  border-color: #7aa889;
}

.filters-dropdown {
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  width: 320px;
  background: #ffffff;
  border: 1px solid #d8ddd8;
  border-radius: 16px;
  padding: 14px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  z-index: 20;
  box-sizing: border-box;
}

:dir(rtl) .filters-dropdown {
  left: auto;
  right: 0;
}

.filters-select,
.filters-input {
  display: block;
  width: 100%;
  max-width: 100%;
  height: 42px;
  border: 1px solid #d3d9d3;
  border-radius: 12px;
  padding: 0 30px 0 10px;
  font-size: 14px;
  color: #4f5f65;
  background: #fafbf9;
  margin-bottom: 10px;
  outline: none;
  box-sizing: border-box;
}

.filters-select:focus,
.filters-input:focus {
  border-color: #8fb89c;
  background: #ffffff;
}

.filters-actions {
  display: flex;
  justify-content: flex-end;
}

.filters-clear {
  border: 1px solid #cfd6cf;
  background: #ffffff;
  color: #56656a;
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.filters-clear:hover {
  background: #eef3ee;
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
  gap: 10px;
}

:dir(rtl) .match-top {
  flex-direction: row-reverse;
}
.avatar-side {
  width: 80px;
  min-width: 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.match-avatar {
  width: 60px;
  height: 60px;
}

.match-score {
  margin-top: -6px;
  font-size: 11px;
  padding: 5px 8px;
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

.best-badge {
  display: inline-flex;
  align-items: center;
  background: #8fb89c;
  color: #ffffff;
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
}


.why-title {
  margin-bottom: 8px;
  font-size: 15px;
  font-weight: 700;
  color: #6c8778;
}

  .why-section {
  width: 100%;
  min-width: 0;
}

.why-text {
  width: 100%;
  max-width: 100%;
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

.match-score {
  margin-top: -8px;
  background: #6f9979;
  color: #ffffff;
  border-radius: 999px;
  padding: 7px 12px;
  font-size: 14px;
  font-weight: 700;
  line-height: 1;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.16);
}

.ltrNum {
  direction: ltr;
  unicode-bidi: embed;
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

.action-btn {
  min-width: 96px;
  height: 34px;
  padding: 0 16px;
  border: 1px solid #cfd6cf;
  background: #ffffff;
  color: #58666b;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.action-btn:first-child {
  border-radius: 999px 0 0 999px;
}

.action-btn:last-child {
  border-radius: 0 999px 999px 0;
}

:dir(rtl) .action-btn:first-child {
  border-radius: 0 999px 999px 0;
}

:dir(rtl) .action-btn:last-child {
  border-radius: 999px 0 0 999px;
}

.action-btn + .action-btn {
  border-inline-start: 0;
}

.save-btn {
  background: #dfe9df;
}

.met-btn,
.skip-btn {
  background: #fafaf8;
}

.action-btn:hover {
  background: #eef3ee;
}

.refresh-row {
  display: flex;
  justify-content: center;
  margin-top: 10px;
}

.refresh-btn {
  border: 1px solid #cfd6cf;
  background: #ffffff;
  color: #56656a;
  border-radius: 999px;
  padding: 9px 18px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.refresh-btn:hover {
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
.filters-top {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filters-top .filters-select {
  margin-bottom: 10px;
  flex: 1;
}

.filters-close {
  width: 38px;
  height: 38px;
  margin-bottom: 10px;
  border: 1px solid #d3d9d3;
  border-radius: 12px;
  background: #ffffff;
  color: #56656a;
  font-size: 18px;
  cursor: pointer;
  flex-shrink: 0;
}

.filters-close:hover {
  background: #eef3ee;
}
@media (max-width: 700px) {
  .matches-wrap {
    max-width: 100%;
    padding: 8px 8px 20px;
  }

  .page-head {
    align-items: stretch;
    flex-direction: column;
    gap: 10px;
    margin: 10px 0 12px;
    padding-bottom: 10px;
  }

  .modern-page-title {
    font-size: 20px;
  }

  .modern-page-subtitle {
    margin-top: 6px;
    font-size: 12px;
  }

  .head-actions {
    width: 100%;
    justify-content: space-between;
    margin-inline-start: 0;
    gap: 8px;
  }

  .filters-toggle {
    min-height: 38px;
    padding: 8px 12px;
    font-size: 13px;
  }

  .language-box {
    min-height: 38px;
    padding: 6px 10px;
    gap: 6px;
  }

  .language-select {
    font-size: 13px;
  }

  .filters-dropdown {
    position: fixed;

    top: 140px;
    left: 50%;
    right: auto;

    transform: translateX(-50%);

    width: calc(100vw - 32px);
    max-width: 420px;

    padding: 16px;
    border-radius: 18px;

    background: #ffffff;
    border: 1px solid #d8ddd8;

    box-shadow:
      0 20px 40px rgba(0, 0, 0, 0.12),
      0 4px 12px rgba(0, 0, 0, 0.08);

    z-index: 3000;
  }

  :dir(rtl) .filters-dropdown {
    left: 50%;
    right: auto;
  }

  .filters-actions {
    display: flex;
    gap: 10px;
    margin-top: 12px;
  }

  .filters-submit,
  .filters-clear {
    flex: 1;
    min-height: 42px;
  }

  .filters-select,
  .filters-input {
    width: 100%;
    margin-bottom: 12px;
  }


  .filters-select,
  .filters-input {
    height: 38px;
    font-size: 13px;
    padding: 0 10px;
  }

  .filters-clear {
    padding: 7px 12px;
    font-size: 12px;
  }

  .matches-list {
    gap: 12px;
  }

  .match-card {
    padding: 12px 10px 10px;
    border-radius: 14px;
  }

  .match-top {
    align-items: flex-start;
    gap: 8px;
  }

  :dir(rtl) .match-top {
    flex-direction: row-reverse;
  }

  .match-main {
    flex: 1;
    min-width: 0;
  }

  .name-row {
    margin-bottom: 8px;
    gap: 5px;
  }

  .match-name {
    font-size: 15px;
    line-height: 1.25;
  }

  .best-badge {
    font-size: 9px;
    padding: 3px 7px;
  }

  .why-section {
    width: 100%;
    text-align: start;
  }

  .why-title {
    margin-bottom: 4px;
    font-size: 13px;
  }

  .why-text {
    width: 100%;
    max-width: none;
    font-size: 12px;
    line-height: 1.55;
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  .avatar-side {
    width: 68px;
    min-width: 68px;
    padding-top: 0;
    gap: 4px;
  }

  .match-avatar {
    width: 54px;
    height: 54px;
    border-width: 2px;
  }

  .match-score {
    margin-top: -4px;
    font-size: 10px;
    padding: 5px 8px;
    white-space: nowrap;
  }

  .status-row {
    margin-top: 10px;
    padding-top: 8px;
    gap: 5px;
  }

  .status-pill {
    font-size: 11px;
    padding: 4px 7px;
  }

  .actions-row {
    margin-top: 10px;
    padding-top: 8px;
  }

  .action-btn {
    min-width: 0;
    flex: 1;
    height: 34px;
    padding: 0 6px;
    font-size: 12px;
  }

  .refresh-row {
    margin-top: 4px;
  }

  .refresh-btn {
    width: 100%;
    max-width: 180px;
    padding: 8px 12px;
    font-size: 13px;
  }

  .state-box {
    padding: 12px 10px;
    border-radius: 12px;
  }

  .state-icon {
    width: 36px;
    height: 36px;
    font-size: 16px;
  }

  .state-title {
    font-size: 14px;
  }

  .state-sub {
    font-size: 12px;
  }
}
  /* הקטנת השורה של שפה + פילטר */
.head-actions {
  width: 100%;
  display: flex;
  gap: 6px;
}

/* הפילטר */
.filters-toggle {
  padding: 6px 10px;
  font-size: 12px;
  height: 34px;
}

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
  .head-actions {
  display: flex;
}

.head-actions {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  width: auto;
  margin-inline-start: auto;
  margin-inline-end: 0;
}

:dir(rtl) .head-actions {
  margin-inline-start: auto;
  margin-inline-end: 0;
  flex-direction: row;
}

.filters-bar,
.language-box {
  order: unset;
}
.filters-close {
  width: 36px;
  height: 36px;
  font-size: 16px;
}
 .online-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
}

.online-badge.online {
  background: #e9f8ef;
  color: #2f7d4f;
  border: 1px solid #b9e2c8;
}

.online-badge.offline {
  background: #f3f4f3;
  color: #8b9490;
  border: 1px solid #d8ddd8;
}

.online-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}

.status-row {
  align-items: center;
  justify-content: space-between;
}

.status-pills {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.contact-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #b9d4bf;
  background: #eef8f2;
  color: #355f4a;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
}

.contact-link:hover {
  background: #dfe9df;
}

.action-btn:disabled,
.action-btn.disabled {
  opacity: 0.45;
  cursor: not-allowed;
  pointer-events: none;
}
  .skip-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 16px;
}

.skip-modal {
  width: 100%;
  max-width: 380px;
  background: #ffffff;
  border-radius: 18px;
  padding: 22px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
  border: 1px solid #d8ddd8;
}

.skip-modal-title {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 800;
  color: #355f4a;
}

.skip-modal-sub {
  margin: 0 0 16px;
  font-size: 14px;
  color: #6f7d82;
}

.skip-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.skip-option {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #f7f9f7;
  border: 1px solid #d8ddd8;
  border-radius: 12px;
  padding: 10px;
  cursor: pointer;
  font-size: 14px;
  color: #4f5f65;
}

.skip-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 18px;
}

.skip-cancel-btn,
.skip-confirm-btn {
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.skip-cancel-btn {
  border: 1px solid #cfd6cf;
  background: #ffffff;
  color: #56656a;
}

.skip-confirm-btn {
  border: 1px solid #8fb89c;
  background: #8fb89c;
  color: white;
}

.skip-confirm-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
  .progress-note {
  text-align: center;
  margin-top: 12px;
  margin-bottom: 10px;
  font-size: 13px;
  color: #6f7d82;
  font-weight: 600;
}
  .finished-message {
  text-align: center;
  margin-top: 14px;
  margin-bottom: 14px;
  color: #5d6d72;
  font-size: 15px;
  font-weight: 600;
}

.finished-link {
  display: block;
  margin-top: 8px;
  color: #355f4a;
  text-decoration: underline;
  font-weight: 700;
  cursor: pointer;
}

.finished-link:hover {
  opacity: 0.8;
}
  .smallSpinner {
  width: 26px;
  height: 26px;
  border: 3px solid #d8ddd8;
  border-top-color: #5f8d70;
  border-radius: 50%;
  margin: 0 auto 10px;
  animation: spin 0.9s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
 .generateProgressWrap {
  width: 260px;
  margin: 0 auto 10px;
}

.generateProgressBar {
  width: 100%;
  height: 8px;
  background: #eef3ee;
  border-radius: 999px;
  overflow: hidden;
  border: 1px solid #d8ddd8;
}

.generateProgressFill {
  height: 100%;
  background: linear-gradient(90deg, #8fb89c, #5f8d70);
  border-radius: 999px;
  transition: width 0.4s ease;
}

.generateProgressText {
  margin-top: 8px;
  font-size: 13px;
  color: #6f7d82;
  font-weight: 600;
}

.loadingTitle {
  margin-top: 8px;
  font-size: 16px;
  font-weight: 700;
  color: #355f4a;
}
  .inline-saved-link {
  color: #355f4a;
  font-weight: 700;
  text-decoration: underline;
  margin-inline-start: 4px;
}

</style>
