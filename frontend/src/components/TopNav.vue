<template>
 

  <header class="topNav" :dir="isRtl ? 'rtl' : 'ltr'">
    <!-- Hamburger -->
    <button
       v-if="!hideMenu"
       class="menuBtn"
       type="button"
      @click.stop="open = true"
       aria-label="Open menu"
     >
      <span></span>
      <span></span>
      <span></span>
    </button>

    <!-- LOGO CENTER -->
    <div class="logoWrap">
      <img class="logo" :src="logoSrc" alt="Harmony logo" />
    </div>

    <!-- spacer -->
    <div class="spacer"></div>

   <!-- Overlay + Drawer -->
<Teleport to="body">
  <transition name="fade">
    <div v-if="open" class="overlay" @click="open = false">
      <aside class="drawer" :class="{ right: isRtl }" @click.stop>
          <div class="drawerGlow"></div>

          <div class="drawerTop">
            <div class="brandMini">
              <div class="drawerLogoWrap">
                <img
                  class="drawerLogo"
                  :src="userImage || logoSrc"
                  alt="Profile"
                 @click="goToProfile"
               />
              </div>
              <div class="brandText">
                <p class="brandEyebrow">Harmony</p>
                <h3 class="brandTitle">Navigation</h3>
              </div>
            </div>

            <button class="closeBtn" @click="open = false" aria-label="Close menu">✕</button>
          </div>

          <nav class="drawerNav">
            <router-link
              :to="pidStr ? `/event/${eventId}/matches/${pidStr}` : `/event/${eventId}/login`"
              class="item"
              @click="open = false"
            >
              <span class="itemLabel">{{ t.matches }}</span>
              <span class="itemArrow">›</span>
            </router-link>

            <router-link
              :to="pidStr ? `/event/${eventId}/profile/${pidStr}` : `/event/${eventId}/login`"
              class="item"
              @click="open = false"
            >
              <span class="itemLabel">{{ t.profile }}</span>
              <span class="itemArrow">›</span>
            </router-link>

            <router-link
              :to="pidStr ? `/event/${eventId}/saved-met/${pidStr}` : `/event/${eventId}/login`"
              class="item"
              @click="open = false"
            >
            <span class="itemLabel">{{ t.savedMet }}</span>
            <span class="itemArrow">›</span>
            </router-link>
              <button class="item logoutItem" @click="logout">
              <span class="itemLabel">{{ t.logout }}</span>
              <span class="itemArrow">›</span>
              </button>
            

            <router-link
              :to="`/event/${eventId}/privacy`"
              class="item secondary"
              @click="open = false"
            >
              <span class="itemLabel">{{ t.privacy }}</span>
              <span class="itemArrow">›</span>
            </router-link>

            <router-link
              :to="`/event/${eventId}/terms`"
              class="item secondary"
              @click="open = false"
            >
              <span class="itemLabel">{{ t.terms }}</span>
              <span class="itemArrow">›</span>
            </router-link>
           
          </nav>
            </aside>
    </div>
  </transition>
</Teleport>
  </header>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
 import { buildSystemApiUrl } from '@/services/api'
import { useRoute, useRouter } from 'vue-router'
import logoSrc from '../assets/harmony-logo.png'
 

const userImage = ref('')

onMounted(async () => {
  try {
    const participantId = localStorage.getItem('harmony_pid')
    const eventId = localStorage.getItem('harmony_eventId')

    if (!participantId || !eventId) return

    const res = await fetch(
      buildSystemApiUrl(
        `/api/eventParticipants/${participantId}?eventId=${eventId}`
      )
    )

    const data = await res.json()

    userImage.value = data.photoUrl || ''
  } catch (err) {
    console.error(err)
  }
})

const props = defineProps({
  lang: { type: String, default: 'en' },
  pid: { type: [String, Number], default: '' },
  hideMenu: { type: Boolean, default: false },
})

const route = useRoute()
const router = useRouter()
function goToProfile() {
  open.value = false

  router.push(
    `/event/${eventId.value}/profile/${pidStr.value}`
  )
}

const eventId = computed(() =>
  String(route.params.eventId || localStorage.getItem('harmony_eventId') || '').trim()
)

watch(
  () => route.params.eventId,
  (v) => {
    const eid = String(v || '').trim()
    if (eid) localStorage.setItem('harmony_eventId', eid)
  },
  { immediate: true }
)

const open = ref(false)

watch(open, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

onUnmounted(() => {
  document.body.style.overflow = ''
})

function logout() {
  localStorage.removeItem('harmony_pid')
  open.value = false
  router.push(`/event/${eventId.value}/login`)
}

const isRtl = computed(() => props.lang === 'he' || props.lang === 'ar')

const pidStr = computed(() => {
  const pid =
    String(props.pid || route.params.id || localStorage.getItem('harmony_pid') || '').trim()
  return pid
})

watch(
  () => route.params.id,
  (v) => {
    const pid = String(v || '').trim()
    if (pid) localStorage.setItem('harmony_pid', pid)
  },
  { immediate: true }
)

const t = computed(() => {
  if (props.lang === 'he') {
  return {
    matches: 'התאמות',
    profile: 'פרופיל',
    met: 'נפגשנו',
    saved: 'שמורים',
    savedMet: 'שמורים / נפגשנו',
    logout: 'התנתק',
    privacy: 'מדיניות פרטיות',
    terms: 'תנאי שימוש',
  }
}
  if (props.lang === 'ar') {
  return {
    matches: 'المطابقات',
    profile: 'الملف الشخصي',
    met: 'تم اللقاء',
    saved: 'المحفوظات',
    savedMet: 'المحفوظات / تم اللقاء',
    logout: 'تسجيل الخروج',
    privacy: 'سياسة الخصوصية',
    terms: 'شروط الاستخدام',
  }
}

  return {
  matches: 'Matches',
  profile: 'Profile',
  met: 'Met',
  saved: 'Saved',
  savedMet: 'Saved / Met',
  logout: 'Logout',
  privacy: 'Privacy Policy',
  terms: 'Terms of Use',
}
})
</script>

<style scoped>
.logoutBtn {
  margin-bottom: 12px;
  padding: 11px 16px;
  border: 1px solid rgba(47, 107, 79, 0.18);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.78);
  color: #244636;
  font-weight: 800;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 0 10px 28px rgba(31, 63, 50, 0.08);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
}

.logoutBtn:hover {
  transform: translateY(-1px);
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 14px 32px rgba(31, 63, 50, 0.12);
}

.topNav {
  position: static;
  top: 12px;
  z-index: 120;

  display: grid;
  grid-template-columns: 56px 1fr 56px;
  align-items: center;
  padding: 10px 14px;
  border-radius: 24px;

  background: linear-gradient(135deg, #eef8f2 0%, #e3f2e8 100%) !important;
  border: 1px solid rgba(95, 159, 127, 0.16);
  box-shadow:
    0 10px 28px rgba(47, 107, 79, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.55);

  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.menuBtn {
  width: 56px;
  height: 44px;
  border-radius: 14px;
  background: linear-gradient(135deg, #2f6b4f, #4f8a69);
  border: 1px solid rgba(255,255,255,0.16);
  display: grid;
  place-content: center;
  gap: 5px;
  cursor: pointer;
  box-shadow: 0 12px 24px rgba(47, 107, 79, 0.22);
  transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;
}

.menuBtn:hover {
  transform: translateY(-1px) scale(1.01);
  box-shadow: 0 16px 30px rgba(47, 107, 79, 0.28);
  filter: brightness(1.03);
}

.menuBtn span {
  width: 22px;
  height: 2.8px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 999px;
}

.logoWrap {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 58px;
  height: 58px;
  border-radius: 50%;
  padding: 3px;
  background: linear-gradient(135deg, rgba(47,107,79,0.18), rgba(255,255,255,0.92));
  box-shadow: 0 10px 26px rgba(31, 63, 50, 0.10);
}

.logo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  display: block;
  background: #fff;
}

.spacer {
  width: 56px;
  height: 44px;
}

.overlay {
  position: fixed;
  inset: 0;
  background: rgba(16, 24, 20, 0.46);
  z-index: 9999;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.drawer {
  position: absolute;
  top: 0;
  left: 0;
  width: min(360px, 88vw);
  height: 100vh;
  overflow-y: auto;
  padding: 18px;
  display: flex;
  flex-direction: column;
  background:
    linear-gradient(180deg, rgba(248,252,249,0.96) 0%, rgba(235,244,238,0.96) 100%);
  border-right: 1px solid rgba(90, 129, 104, 0.16);
  box-shadow: 24px 0 60px rgba(20, 41, 31, 0.14);
}

.drawer.right {
  left: auto;
  right: 0;
  border-right: none;
  border-left: 1px solid rgba(90, 129, 104, 0.16);
  box-shadow: -24px 0 60px rgba(20, 41, 31, 0.14);
}

.drawerGlow {
  position: absolute;
  top: -80px;
  left: -60px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: rgba(88, 153, 117, 0.14);
  filter: blur(38px);
  pointer-events: none;
}

.drawerTop {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px;
  border-radius: 22px;
  background: rgba(255,255,255,0.78);
  border: 1px solid rgba(111, 153, 121, 0.14);
  box-shadow:
    0 14px 34px rgba(31, 63, 50, 0.08),
    inset 0 1px 0 rgba(255,255,255,0.7);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.brandMini {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.drawerLogoWrap {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  overflow: hidden;
  padding: 2px;
  background: linear-gradient(135deg, rgba(47,107,79,0.16), rgba(255,255,255,0.9));
}

.drawerLogo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid #2f6b4f;
}
.brandText {
  min-width: 0;
}

.brandEyebrow {
  margin: 0;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #6c8a79;
}

.brandTitle {
  margin: 4px 0 0;
  font-size: 19px;
  line-height: 1.1;
  font-weight: 900;
  color: #1f3f32;
}

.closeBtn {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  border: 1px solid rgba(47, 107, 79, 0.14);
  background: rgba(255,255,255,0.86);
  color: #244636;
  font-size: 18px;
  font-weight: 900;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.18s ease, background 0.18s ease;
}

.closeBtn:hover {
  transform: scale(1.03);
  background: #ffffff;
}

.drawerNav {
  position: relative;
  z-index: 1;
  margin-top: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}

.item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 18px;
  border-radius: 18px;
  text-decoration: none;
  background: rgba(255,255,255,0.82);
  border: 1px solid rgba(111, 153, 121, 0.14);
  color: #1f3f32;
  box-shadow:
    0 12px 28px rgba(31, 63, 50, 0.07),
    inset 0 1px 0 rgba(255,255,255,0.65);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
}

.item:hover {
  transform: translateY(-2px);
  background: rgba(255,255,255,0.96);
  box-shadow:
    0 18px 32px rgba(31, 63, 50, 0.10),
    inset 0 1px 0 rgba(255,255,255,0.76);
}

.item.secondary {
  background: rgba(246, 250, 247, 0.88);
}

.itemLabel {
  font-size: 15px;
  font-weight: 800;
  line-height: 1.2;
}

.itemArrow {
  font-size: 24px;
  line-height: 1;
  color: #6b8f7a;
  flex-shrink: 0;
  transform: translateY(-1px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
  .logoutItem {
  color: #b42318;
  background: rgba(255, 240, 240, 0.9);
  border: 1px solid rgba(180, 35, 24, 0.2);
  margin-bottom: 4px;
}

.logoutItem:hover {
  background: rgba(255, 230, 230, 1);
  transform: translateY(-2px);
}

.logoutItem .itemArrow {
  color: #b42318;
}

@media (max-width: 600px) {

  .topNav {
    top: 8px;
    padding: 6px 10px;
    border-radius: 18px;

    grid-template-columns: 48px 1fr 48px;
  }

  /* כפתור תפריט */
  .menuBtn {
    width: 44px;
    height: 34px;
    border-radius: 10px;
    gap: 4px;
  }

  .menuBtn span {
    width: 18px;
    height: 2.4px;
  }

  /* לוגו */
  .logoWrap {
    width: 44px;
    height: 44px;
  }

  /* spacer */
  .spacer {
    width: 44px;
    height: 34px;
  }

  /* drawer */
  .drawer {
    width: 85vw;
    padding: 12px;
  }

  .drawerTop {
    padding: 10px;
    border-radius: 16px;
  }

  .drawerLogoWrap {
    width: 42px;
    height: 42px;
  }

  .brandTitle {
    font-size: 15px;
  }

  /* items */
  .item {
    padding: 12px 14px;
    border-radius: 14px;
  }

  .itemLabel {
    font-size: 13px;
  }

  .itemArrow {
    font-size: 20px;
  }
   .drawer {
    width: min(280px, 76vw);
    padding: 10px;
  }

  .drawerNav {
    margin-top: 14px;
    gap: 10px;
  }

  .item {
    padding: 11px 13px;
  }
}
.item.secondary {
  background: transparent;
  border: none;
  box-shadow: none;
  padding: 4px 10px;
  min-height: auto;
}
 .item.secondary .itemLabel {
  font-size: 12px;
  font-weight: 500;
  color: #7a8b82;
}
 .item.secondary .itemArrow {
  font-size: 14px;
  color: #a0aca5;
}
 .item.secondary:hover {
  background: transparent;
  transform: none;
  box-shadow: none;
}
 .bottomLinks {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
</style>
