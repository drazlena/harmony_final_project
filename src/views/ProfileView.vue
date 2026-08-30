<template>
  <div class="matches-page" :dir="isRtl ? 'rtl' : 'ltr'">
    <TopNav
  :lang="lang"
  :pid="pid || 'new'"
  :hide-menu="isNewParticipant"
/>

    <main class="matches-wrap">
<div
  v-if="isNewParticipant"
  class="backLink"
  @click="goToLogin"
>
  <template v-if="isRtl">
    <span>{{ t.backToLogin }}</span>
    <span class="backIcon">➜</span>
  </template>

  <template v-else>
    <span class="backIcon">⬅</span>
    <span>{{ t.backToLogin }}</span>
  </template>
</div>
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

      <div class="card">
        <div class="cardGlow" aria-hidden="true"></div>

        <div class="topProfileRow">
          <div class="profileAvatarWrap">
            <img
              class="profileAvatar"
              :src="profileAvatar"
              alt="Profile avatar"
              @error="onAvatarError"
            />
          </div>

  <div class="actionsWrap">
    <button
      v-if="!isEditing && !isNewParticipant"
      class="btn"
      @click="startEdit"
    >
      {{ t.edit }}
    </button>
  </div>
</div>

        <div v-if="loading" class="statusText">{{ t.loading }}</div>
        <div v-else-if="errorMsg" class="statusText errorText">{{ errorMsg }}</div>

        <template v-else>
          <div class="fieldsGrid">
            <div class="fieldBlock">
              <label class="fieldLabel">
                {{ t.name }} <span class="required">*</span>
              </label>

              <template v-if="isEditing">
                <input
                  v-model="form.name"
                  
                  :class="['input', errors.name && 'error']"
                  type="text"
                  dir="auto"
                />
                <div v-if="errors.name" class="errorField">
                  {{ errors.name }}
                </div>
              </template>

              <div v-else class="fieldValue" dir="auto">
                {{ profile.name || t.empty }}
              </div>
            </div>

            <div class="fieldBlock">
              <label class="fieldLabel">
                {{ t.phone }} <span class="required">*</span>
              </label>

              <template v-if="isEditing">
                <input
                  v-model="form.phone"
                  :class="['input ltrNum', errors.phone && 'error']"
                  type="text"
                />
                <div v-if="errors.phone" class="errorField">
                  {{ errors.phone }}
                </div>
              </template>

              <div v-else class="fieldValue ltrNum">
                {{ profile.phone || t.empty }}
              </div>
            </div>
           <div class="fieldBlock">
  <label class="fieldLabel">LinkedIn</label>
  <input
  v-model="form.linkedinUrl"
  class="input"
  type="url"
  placeholder="https://www.linkedin.com/in/..."
/>
</div>

            <div class="fieldBlock">
              <label class="fieldLabel">
                {{ t.job }} <span class="required">*</span>
              </label>

              <template v-if="isEditing">
                <select
  v-model="form.job"
  :class="['input', errors.job && 'error']"
  dir="auto"
>
  <option value="">{{ t.selectJob }}</option>

  <option v-for="job in jobOptions" :key="job" :value="job">
  {{ t.jobs[job] }}
</option>

<option value="other">{{ t.jobs.other }}</option>
</select>

<input
  v-if="form.job === 'other'"
  v-model="form.customJob"
  class="input"
  type="text"
  dir="auto"
  :placeholder="t.writeJob"
/>
                <div v-if="errors.job" class="errorField">
                  {{ errors.job }}
                </div>
              </template>

              <div v-else class="fieldValue" dir="auto">
                {{ displayJob(profile.job) }}
              </div>
            </div>

            <div class="fieldBlock">
  <label class="fieldLabel">{{ t.image }}</label>

  <template v-if="isEditing">

  <label class="uploadBox">
  <span class="uploadBtn">
    {{ t.chooseImage }}
  </span>

  <span class="uploadText">
    {{ form.image ? t.imageSelected : t.noImageSelected }}
  </span>

  <input
    class="hiddenFileInput"
    type="file"
    accept="image/*"
    @change="handleImageUpload"
  />
</label>
    <button
  v-if="form.image"
  type="button"
  class="removeImageBtn"
  @click="removeImage"
>
  {{ t.removeImage }}
</button>

  <div v-if="form.image" class="imagePreviewBox">
    <img class="imagePreview" :src="form.image" alt="Preview" />
  </div>

</template>

  <div v-else class="fieldValue">
    {{ profile.image ? t.imageUploaded : t.empty }}
  </div>
</div>

            <div class="fieldBlock fullWidth">
              <label class="fieldLabel">
  <span class="infoWrap">
    <span class="infoIcon">ⓘ</span>
    <span class="exampleBox">{{ t.academicExample }}</span>
  </span>
  {{ t.academic }} <span class="required">*</span>
</label>

              <template v-if="isEditing">
                <textarea
                  v-model="form.academic"
                  :placeholder="t.academicPlaceholder"
minlength="20"
maxlength="1200"
                  :class="['textarea mixedInput', errors.academic && 'error']"
                  rows="5"
                  dir="auto"
                ></textarea>
                <div v-if="errors.academic" class="errorField">
                  {{ errors.academic }}
                </div>
                <div class="limitNote">{{ t.backgroundLimitNote }}</div>
                <div class="charCounter">
  {{ remainingChars(form.academic) }} {{ t.charsRemaining }}
</div>
              </template>

              <div v-else class="fieldValue multiline mixedText" dir="auto">
                {{ formatMixedText(profile.academic || t.empty) }}
              </div>
            </div>

            <div class="fieldBlock fullWidth">
              <label class="fieldLabel">
  <span class="infoWrap">
    <span class="infoIcon">ⓘ</span>
    <span class="exampleBox">{{ t.professionalExample }}</span>
  </span>
  {{ t.professional }} <span class="required">*</span>
</label>

              <template v-if="isEditing">
                <textarea
                  v-model="form.professional"
                  :placeholder="t.professionalPlaceholder"
minlength="20"
maxlength="1200"
                  :class="['textarea mixedInput', errors.professional && 'error']"
                  rows="5"
                  dir="auto"
                ></textarea>
                <div v-if="errors.professional" class="errorField">
                  {{ errors.professional }}
                </div>
                <div class="limitNote">{{ t.backgroundLimitNote }}</div>
                <div class="charCounter">
  {{ remainingChars(form.professional) }} {{ t.charsRemaining }}
</div>
              </template>

              <div v-else class="fieldValue multiline mixedText" dir="auto">
                {{ formatMixedText(profile.professional || t.empty) }}
              </div>
            </div>

            <div class="fieldBlock fullWidth">
             <label class="fieldLabel">
  <span class="infoWrap">
    <span class="infoIcon">ⓘ</span>
    <span class="exampleBox">{{ t.personalExample }}</span>
  </span>
  {{ t.personal }} <span class="required">*</span>
</label>

              <template v-if="isEditing">
                <textarea
                  v-model="form.personal"
                  :placeholder="t.personalPlaceholder"
minlength="20"
maxlength="1200"
                  :class="['textarea mixedInput', errors.personal && 'error']"
                  rows="5"
                  dir="auto"
                ></textarea>
                <div v-if="errors.personal" class="errorField">
                  {{ errors.personal }}
                </div>
                <div class="limitNote">{{ t.backgroundLimitNote }}</div>
                <div class="charCounter">
  {{ remainingChars(form.personal) }} {{ t.charsRemaining }}
</div>
              </template>

              <div v-else class="fieldValue multiline mixedText" dir="auto">
                {{ formatMixedText(profile.personal || t.empty) }}
              </div>
            </div>

            <div v-if="!isNewParticipant" class="privacyCard">
              <div class="privacyTitle">{{ t.privacyTitle }}</div>
              <div class="privacyText">
                {{ profile.hidden ? t.hiddenNow : t.visibleNow }}
              </div>

              <div class="privacyActions">
                <button class="btnOutline" :disabled="savingPrivacy" @click="togglePrivacy">
                  {{
                    savingPrivacy
                      ? t.saving
                      : profile.hidden
                      ? t.unhideProfile
                      : t.hideProfile
                  }}
                </button>

                <button class="btnDanger" :disabled="deleting" @click="deleteMyData">
                  {{ deleting ? t.deleting : t.deleteMyData }}
                </button>
              </div>
            </div>
            <div v-if="isEditing" class="bottomActions fullWidth">
  <button class="btn" :disabled="saving" @click="saveProfile">
    {{ saving ? t.saving : t.save }}
  </button>

  <button
    v-if="!isNewParticipant"
    class="btnOutline"
    :disabled="saving"
    @click="cancelEdit"
  >
    {{ t.cancel }}
  </button>
</div>
            

            <div v-if="successMsg" class="statusText successText">
              {{ successMsg }}
            </div>
          </div>
        </template>
      </div>

      <div class="spacerBottom"></div>
    </main>

    <div v-if="showGeneratePopup" class="popupOverlay">
      <div class="popupCard">
        <h3 class="popupTitle">{{ t.generateRequiredTitle }}</h3>
        <p class="popupText">{{ t.generateRequiredText }}</p>

        <button
  class="generateBtn"
  :disabled="generating"
  @click="generateMatches"
>
  {{ generating ? t.generating : t.generateNow }}
</button>

<div v-if="generating" class="generateProgressWrap">
  <div class="generateProgressBar">
    <div
      class="generateProgressFill"
      :style="{ width: generateProgress + '%' }"
    ></div>
  </div>

  <div class="generateProgressText">
    {{ generateProgress }}% - {{ t.generateWaitText }}
  </div>
</div>
        
      </div>
    </div>
  </div>
</template>

<script setup>
import { buildSystemApiUrl, buildMatchApiUrl } from '@/services/api'

import defaultAvatar from '@/assets/default-avatar.png'
import { computed, ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import TopNav from '@/components/TopNav.vue'
                  
const route = useRoute()

const eventId = computed(() =>
  String(route.params.eventId || localStorage.getItem('harmony_eventId') || '').trim()
)
const isNewParticipant = computed(() => String(route.params.id || '').trim() === 'new')
const pid = computed(() => {
  const routeId = String(route.params.id || '').trim()

  if (routeId === 'new') return ''

  return String(routeId || localStorage.getItem('harmony_pid') || '').trim()
})

watch(
  pid,
  v => {
    if (v) localStorage.setItem('harmony_pid', v)
  },
  { immediate: true }
)
watch(
  eventId,
  v => {
    if (v) localStorage.setItem('harmony_eventId', v)
  },
  { immediate: true }
)
const errors = ref({
  name: '',
  phone: '',
  job: '',
  academic: '',
  professional: '',
  personal: '',
})

const LANG_KEY = 'harmony_lang'
const lang = ref(localStorage.getItem(LANG_KEY) || 'en')
watch(lang, v => localStorage.setItem(LANG_KEY, v), { immediate: true })

const TEXTS = {
  en: {
    title: 'Profile',
    backToLogin: 'Back to Login',
    subtitle: 'View and edit your personal information',
    loading: 'Loading profile...',
    edit: 'Edit',
    save: 'Save',
    saving: 'Saving...',
    cancel: 'Cancel',
    deleting: 'Deleting...',
    name: 'Full Name',
    phone: 'Phone',
    job: 'Job',
    image: 'Profile Image',
    imageUploaded: 'Image uploaded',
    chooseImage: 'Choose image',
    noImageSelected: 'No image selected',
    imageSelected: 'Image selected',
    imageFileOnly: 'Please upload an image file only.',
    imageTooLarge: 'Image is too large. Please upload an image up to 2MB.',
    removeImage: 'Remove image',
    academic: 'Academic Background',
    professional: 'Professional Background',
    personal: 'Personal Background',
    empty: 'No data',
    privacyTitle: 'Privacy Controls',
    visibleNow: 'Your profile is currently visible to others.',
    hiddenNow: 'Your profile is currently hidden from others.',
    hideProfile: 'Hide Profile',
    unhideProfile: 'Show Profile',
    deleteMyData: 'Delete My Data',
    deleteConfirm: 'Are you sure you want to remove your information?',
    saveSuccess: 'Profile updated successfully.',
    privacyUpdated: 'Privacy updated successfully.',
    deleteSuccess: 'Your data was removed successfully.',
    loadError: 'Failed to load profile.',
    generate: 'Generate Matches',
    generating: 'Generating...',
    generateRequiredTitle: 'Generate Matches Required',
    generateRequiredText: 'Your profile was saved successfully. Please click "Generate Matches".',
    generateNow: 'Generate Now',
    generateSuccess: 'Matches generated successfully.',
    generateError: 'Failed to generate matches.',
    generateWaitText: 'This may take up to a minute. Please keep this window open.',
    required: 'is required',
    selectJob: 'Select job',
    other: 'Other',
    writeJob: 'Write your job',
    namePlaceholder: 'Example: Lina Ahmad',
    phonePlaceholder: 'Example: 0521234567',
    academicPlaceholder:
    'Write in detail, using bullet points, about your academic background, including degrees, educational institutions, different certifications and specializations, scholarships, academic activities, awards, and any other educational achievement you would like to mention on the website.',
    professionalPlaceholder:
    'Write in detail, using bullet points, about your professional experience, including your job at work, different specializations, names of companies you worked or currently work for, and any other special professional achievement you would like to mention on the website.',
    personalPlaceholder:
    'Write in bullet points about your personal background, including your hobbies, interests, activities you do or enjoy, how many languages you speak and your level of proficiency, things that arouse your curiosity, and any other information about yourself you would like to mention on the website.',customJobPlaceholder: 'Example: UX Designer',
    professionalExample:
`Example:

I previously worked at @ company as @ role/job @
Today I work at @ company as @ role/job @
I contributed to my work by participating in developing @ project @`,
academicExample:
`Example:

I hold a bachelor's degree in @ field @ from @ university @
I am currently studying a second degree in @ field @ at @ university @
I published an article about @ topic @
I received a scholarship during my studies
I took an external course through @ platform or academic institution @`,
personalExample:
`Example:

I previously volunteered at @ association @
Currently, I volunteer at @
I enjoy watching football
I like hiking
I love traveling, especially beach tourism
I enjoy reading books in @ field @
I love traveling and learning about new cultures
My hobby is collecting @ from trips @
I like listening to @ type @ music`,
    backgroundLimitNote: 'Please write at least 20 characters and up to 1200 characters.',
    charsRemaining: 'characters remaining',
    tooShort: 'must be at least 20 characters',
    tooLong: 'must be less than 1200 characters',
    jobs: {
  doctor: 'Doctor',
  nurse: 'Nurse',
  dentist: 'Dentist',
  pharmacist: 'Pharmacist',
  psychologist: 'Psychologist',
  occupational_therapist: 'Occupational Therapist',
  speech_therapist: 'Speech Therapist',
  software_engineer: 'Software Engineer',
  software_developer: 'Software Developer',
  qa_engineer: 'QA Engineer',
  devops_engineer: 'DevOps Engineer',
  data_engineer: 'Data Engineer',
  firmware_engineer: 'Firmware Engineer',
  product_specialist: 'Product Specialist',
  electrical_engineer: 'Electrical Engineer',
  mechanical_engineer: 'Mechanical Engineer',
  civil_engineer: 'Civil Engineer',
  chemical_engineer: 'Chemical Engineer',
  biomedical_engineer: 'Biomedical Engineer',
  architect: 'Architect',
  transportation_engineer: 'Transportation Engineer',
  process_engineer: 'Process Engineer',
  accountant: 'Accountant',
  auditor: 'Auditor',
  financial_advisor: 'Financial Advisor',
  lawyer: 'Lawyer',
  legal_advisor: 'Legal Advisor',
  marketing: 'Marketing',
  social_media_manager: 'Social Media Manager',
  graphic_designer: 'Graphic Designer',
  industrial_designer: 'Industrial Designer',
  project_manager: 'Project Manager',
  team_lead: 'Team Lead',
  teacher: 'Teacher',
  lecturer: 'Lecturer',
  researcher: 'Researcher',
  phd_student: 'PhD Student',
  business_owner: 'Business Owner',
  entrepreneur: 'Entrepreneur',
  consultant: 'Consultant',

  other: 'Other'
},
  },
  ar: {
    title: 'الملف الشخصي',
    backToLogin: 'العودة لتسجيل الدخول',
    subtitle: 'عرض وتعديل معلوماتك الشخصية',
    loading: 'جاري تحميل الملف...',
    edit: 'تعديل',
    save: 'حفظ',
    saving: 'جارٍ الحفظ...',
    cancel: 'إلغاء',
    deleting: 'جارٍ الحذف...',
    name: 'الاسم الكامل',
    phone: 'رقم الهاتف',
    job: 'العمل',
    image: 'صورة شخصية',
    imageUploaded: 'تم رفع الصورة',
    chooseImage: 'اختيار صورة',
    noImageSelected: 'لم يتم اختيار صورة',
    imageSelected: 'تم اختيار صورة',
    imageFileOnly: 'يرجى رفع ملف صورة فقط.',
    imageTooLarge: 'الصورة كبيرة جداً. يرجى رفع صورة حتى 2MB.',
    removeImage: 'حذف الصورة',
    academic: 'الخلفية الأكاديمية',
    professional: 'الخلفية المهنية',
    personal: 'نبذة شخصية',
    empty: 'لا توجد بيانات',
    privacyTitle: 'إعدادات الخصوصية',
    visibleNow: 'ملفك الشخصي ظاهر للآخرين حالياً.',
    hiddenNow: 'ملفك الشخصي مخفي عن الآخرين حالياً.',
    hideProfile: 'إخفاء الملف',
    unhideProfile: 'إظهار الملف',
    deleteMyData: 'حذف بياناتي',
    deleteConfirm: 'هل أنت متأكد أنك تريد حذف معلوماتك؟',
    saveSuccess: 'تم تحديث الملف بنجاح.',
    privacyUpdated: 'تم تحديث الخصوصية بنجاح.',
    deleteSuccess: 'تم حذف بياناتك بنجاح.',
    loadError: 'فشل تحميل الملف.',
    generate: 'إنشاء المطابقات',
    generating: 'جارٍ إنشاء المطابقات...',
    generateWaitText: 'قد تستغرق العملية حتى دقيقة. يرجى إبقاء هذه النافذة مفتوحة.',
    generateRequiredTitle: 'يجب إنشاء المطابقات',
    generateRequiredText: 'تم حفظ الملف بنجاح. اضغط على "إنشاء المطابقات".',
    generateNow: 'إنشاء الآن',
    generateSuccess: 'تم إنشاء المطابقات بنجاح.',
    generateError: 'فشل إنشاء المطابقات.',
    required: 'مطلوب',
    selectJob: 'اختيار العمل',
    other: 'أخرى',
    writeJob: 'اكتب العمل',
    namePlaceholder: 'مثال: لينا أحمد',
    phonePlaceholder: 'مثال: 0521234567',
    academicPlaceholder:
    'اكتب بتوسع على شكل نقاط عن كل ما يتعلق بسيرتك الذاتية الأكاديمية، بالألقاب والدرجات الأكاديمية، الشهادات والاختصاصات المختلفة، أبحاث أكاديمية، جوائز ومنح، أنشطة أكاديمية، وفي أي مؤسسات أكاديمية تمت هذه الإنجازات، وأي إنجاز تعليمي آخر خاص بك الذي ترغب في ذكره في الموقع.',
    professionalPlaceholder:
    'اكتب بتوسع على شكل نقاط عن كل ما يتعلق بخبراتك المهنية، ما هي وظيفتك في العمل، مع الاختصاصات المختلفة، أسماء الشركات التي عملت أو تعمل بها، وأي إنجاز مهني آخر خاص بك الذي ترغب في ذكره في الموقع.',
    personalPlaceholder:
    'اكتب على شكل نقاط عن سيرتك الذاتية الشخصية متضمناً: هواياتك، اهتماماتك، فعاليات لا منهجية تقوم بها، والأنشطة التي تستمتع بها، كم لغة تتحدث ودرجة إتقانك لهم، الأمور التي تثير فضولك، وأي معلومة تعبر عنك ترغب في ذكرها في الموقع.',customJobPlaceholder: 'مثال: مصمم UX',
    professionalExample:
`مثال:

عملت في السابق بشركة @ في وظيفة/منصب @
اليوم أنا أعمل بشركة @ في وظيفة/منصب @
ساهمت بعملي @ بالاشتراك بتطوير مشروع @`,
academicExample:
`مثال:

حاصل على لقب أول بموضوع @ من جامعة @
حالياً أتعلم لقب ثاني في موضوع @ في جامعة @
نشرت مقال عن موضوع @
حصلت على منحة @ خلال فترة تعليمي
تعلمت كورس خارجي @ عبر منصة أو المؤسسة الأكاديمية`,
personalExample:
`مثال:

تطوعت في السابق في جمعية @
في الوقت الحالي أتطوع في @
أحب مشاهدة رياضة كرة القدم
أحب تسلق الجبال
أحب السياحة وتحديداً نوع سياحة الشاطئ
أحب قراءة الكتب في مجالات الـ @
أحب السفر والتعرف على ثقافات جديدة
هوايتي في جمع @ من السفرات
أحب الاستماع لموسيقى من نوع @`,
    backgroundLimitNote: 'يرجى كتابة 20 حرفاً على الأقل وحتى 1200 حرف.',
    charsRemaining: 'حرف متبقٍ',
    tooShort: 'يجب أن يكون 20 حرفاً على الأقل',
    tooLong: 'يجب ألا يزيد عن 1200 حرف',
    jobs: {
  doctor: 'طبيب',
  nurse: 'ممرض',
  dentist: 'طبيب أسنان',
  pharmacist: 'صيدلي',
  psychologist: 'أخصائي نفسي',
  occupational_therapist: 'معالج وظيفي',
  speech_therapist: 'معالج نطق وسمع',
  software_engineer: 'مهندس برمجيات',
  software_developer: 'مطور برمجيات',
  qa_engineer: 'مهندس فحص برمجيات',
  devops_engineer: 'مهندس DevOps',
  data_engineer: 'مهندس بيانات',
  firmware_engineer: 'مهندس Firmware',
  product_specialist: 'أخصائي منتج',
  electrical_engineer: 'مهندس كهرباء',
  mechanical_engineer: 'مهندس ميكانيكا',
  civil_engineer: 'مهندس مدني',
  chemical_engineer: 'مهندس كيمياء',
  biomedical_engineer: 'مهندس بيو طبي',
  architect: 'مهندس معماري',
  transportation_engineer: 'مهندس مواصلات',
  process_engineer: 'مهندس عمليات',
  accountant: 'محاسب',
  auditor: 'مدقق حسابات',
  financial_advisor: 'مستشار مالي',
  lawyer: 'محامي',
  legal_advisor: 'مستشار قانوني',
  marketing: 'تسويق',
  social_media_manager: 'مدير سوشال ميديا',
  graphic_designer: 'مصمم جرافيك',
  industrial_designer: 'مصمم صناعي',
  project_manager: 'مدير مشاريع',
  team_lead: 'مدير فريق',
  teacher: 'معلم',
  lecturer: 'محاضر',
  researcher: 'باحث',
  phd_student: 'طالب دكتوراه',
  business_owner: 'صاحب عمل',
  entrepreneur: 'ريادي',
  consultant: 'مستشار',
  other: 'أخرى'
  
},
  },
  he: {
    title: 'פרופיל',
    backToLogin: 'חזרה להתחברות',
    subtitle: 'צפייה ועריכה של המידע האישי שלך',
    loading: 'טוען פרופיל...',
    edit: 'עריכה',
    save: 'שמור',
    saving: 'שומר...',
    cancel: 'ביטול',
    deleting: 'מוחק...',
    name: 'שם מלא',
    phone: 'טלפון',
    job: 'תפקיד',
    image: 'תמונה אישית',
    imageUploaded: 'התמונה הועלתה',
    chooseImage: 'בחרי תמונה',
    noImageSelected: 'לא נבחרה תמונה',
    imageSelected: 'נבחרה תמונה',
    imageFileOnly: 'נא להעלות קובץ תמונה בלבד.',
    imageTooLarge: 'התמונה גדולה מדי. נא להעלות תמונה עד 2MB.',
    removeImage: 'מחיקת תמונה',
    academic: 'רקע אקדמי',
    professional: 'רקע מקצועי',
    personal: 'רקע אישי',
    empty: 'אין נתונים',
    privacyTitle: 'בקרות פרטיות',
    visibleNow: 'הפרופיל שלך כרגע גלוי לאחרים.',
    hiddenNow: 'הפרופיל שלך כרגע מוסתר מאחרים.',
    hideProfile: 'הסתר פרופיל',
    unhideProfile: 'הצג פרופיל',
    deleteMyData: 'מחק את המידע שלי',
    deleteConfirm: 'בטוחה שברצונך למחוק את המידע שלך?',
    saveSuccess: 'הפרופיל עודכן בהצלחה.',
    privacyUpdated: 'הפרטיות עודכנה בהצלחה.',
    deleteSuccess: 'המידע שלך נמחק בהצלחה.',
    loadError: 'טעינת הפרופיל נכשלה.',
    generate: 'צור התאמות מחדש',
    generating: 'מחשב התאמות...',
    generateWaitText: 'הפעולה עשויה לקחת עד דקה. נא להשאיר את החלון פתוח.',
    generateRequiredTitle: 'חובה ליצור התאמות מחדש',
    generateRequiredText: 'הפרופיל נשמר בהצלחה. יש ללחוץ על "צור התאמות".',
    generateNow: 'צור עכשיו',
    generateSuccess: 'ההתאמות נוצרו בהצלחה.',
    generateError: 'יצירת ההתאמות נכשלה.',
    required: 'שדה חובה',
    selectJob: 'בחרי תפקיד',
    other: 'אחר',
    writeJob: 'כתבי תפקיד',
    namePlaceholder: 'לדוגמה: לינה אחמד',
    phonePlaceholder: 'לדוגמה: 0521234567',
    academicPlaceholder:
    'כתבי בהרחבה בצורת נקודות על כל מה שקשור לרקע האקדמי שלך, כולל תארים ודרגות אקדמיות, תעודות והתמחויות שונות, מחקרים אקדמיים, פרסים ומלגות, פעילויות אקדמיות, באילו מוסדות אקדמיים ההישגים האלו התקיימו, וכל הישג לימודי אחר אישי שתרצי להזכיר באתר.',
    professionalPlaceholder:
    'כתבי בהרחבה בצורת נקודות על כל מה שקשור לניסיון המקצועי שלך, מהו התפקיד שלך בעבודה, ההתמחויות השונות, שמות החברות שבהן עבדת או שאת עובדת בהן, וכל הישג מקצועי אחר אישי שתרצי להזכיר באתר.',
    personalPlaceholder:
    'כתבי בצורת נקודות על הרקע האישי שלך, כולל: התחביבים שלך, תחומי העניין שלך, פעילויות לא פורמליות שאת עושה, הפעילויות שאת נהנית מהן, כמה שפות את מדברת ומה רמת השליטה שלך בהן, הדברים שמסקרנים אותך, וכל מידע שמבטא אותך ושתרצי להזכיר באתר.',customJobPlaceholder: 'לדוגמה: מעצבת UX',
    professionalExample:
`דוגמה:

עבדתי בעבר בחברת @ בתפקיד @
כיום אני עובד/ת בחברת @ בתפקיד @
תרמתי בעבודתי @ בהשתתפות בפיתוח פרויקט @`,
academicExample:
`דוגמה:

בעל/ת תואר ראשון בתחום @ מאוניברסיטת @
כיום אני לומד/ת תואר שני בתחום @ באוניברסיטת @
פרסמתי מאמר בנושא @
קיבלתי מלגה @ במהלך תקופת הלימודים שלי
למדתי קורס חיצוני @ דרך פלטפורמה או מוסד אקדמי`,
personalExample:
`דוגמה:

התנדבתי בעבר בעמותת @
כיום אני מתנדב/ת ב־@
אני אוהב/ת לצפות בכדורגל
אני אוהב/ת טיפוס הרים
אני אוהב/ת תיירות ובמיוחד תיירות חופים
אני אוהב/ת לקרוא ספרים בתחומי @
אני אוהב/ת לטייל ולהכיר תרבויות חדשות
התחביב שלי הוא לאסוף @ מטיולים
אני אוהב/ת להאזין למוזיקה מסוג @`,
    backgroundLimitNote: 'נא לכתוב לפחות 20 תווים ועד 1200 תווים.',
    charsRemaining: 'תווים נשארו',
    tooShort: 'חייב להיות לפחות 20 תווים',
    tooLong: 'חייב להיות עד 1200 תווים',
    jobs: {
  doctor: 'רופא',
  nurse: 'אח/אחות',
  dentist: 'רופא שיניים',
  pharmacist: 'רוקח',
  psychologist: 'פסיכולוג',
  occupational_therapist: 'מרפא בעיסוק',
  speech_therapist: 'קלינאי תקשורת',
  software_engineer: 'מהנדס תוכנה',
  software_developer: 'מפתח תוכנה',
  qa_engineer: 'מהנדס בדיקות',
  devops_engineer: 'מהנדס DevOps',
  data_engineer: 'מהנדס נתונים',
  firmware_engineer: 'מהנדס Firmware',
  product_specialist: 'מומחה מוצר',
  electrical_engineer: 'מהנדס חשמל',
  mechanical_engineer: 'מהנדס מכונות',
  civil_engineer: 'מהנדס אזרחי',
  chemical_engineer: 'מהנדס כימיה',
  biomedical_engineer: 'מהנדס ביו־רפואי',
  architect: 'אדריכל',
  transportation_engineer: 'מהנדס תחבורה',
  process_engineer: 'מהנדס תהליך',
  accountant: 'רואה חשבון',
  auditor: 'מבקר חשבונות',
  financial_advisor: 'יועץ פיננסי',
  lawyer: 'עורך דין',
  legal_advisor: 'יועץ משפטי',
  marketing: 'שיווק',
  social_media_manager: 'מנהל סושיאל',
  graphic_designer: 'מעצב גרפי',
  industrial_designer: 'מעצב תעשייתי',
  project_manager: 'מנהל פרויקטים',
  team_lead: 'ראש צוות',
  teacher: 'מורה',
  lecturer: 'מרצה',
  researcher: 'חוקר',
  phd_student: 'דוקטורנט',
  business_owner: 'בעל עסק',
  entrepreneur: 'יזם',
  consultant: 'יועץ',
  other: 'אחר'
},
  },
}
  
const jobOptions = [
  'doctor',
  'nurse',
  'dentist',
  'pharmacist',
  'psychologist',
  'occupational_therapist',
  'speech_therapist',
  'software_engineer',
  'software_developer',
  'qa_engineer',
  'devops_engineer',
  'data_engineer',
  'firmware_engineer',
  'product_specialist',
  'electrical_engineer',
  'mechanical_engineer',
  'civil_engineer',
  'chemical_engineer',
  'biomedical_engineer',
  'architect',
  'transportation_engineer',
  'process_engineer',
  'accountant',
  'auditor',
  'financial_advisor',
  'lawyer',
  'legal_advisor',
  'marketing',
  'social_media_manager',
  'graphic_designer',
  'industrial_designer',
  'project_manager',
  'team_lead',
  'teacher',
  'lecturer',
  'researcher',
  'phd_student',
  'business_owner',
  'entrepreneur',
  'consultant'
]
  const BACKGROUND_MIN = 20
const BACKGROUND_MAX = 1200

function remainingChars(value) {
  return BACKGROUND_MAX - String(value || '').length
}
  function goToLogin() {
  window.history.back()
}

const t = computed(() => TEXTS[lang.value] ?? TEXTS.en)
const isRtl = computed(() => lang.value === 'ar' || lang.value === 'he')
  function displayJob(job) {
  const value = String(job || '').trim()

  if (!value) return t.value.empty

  return t.value.jobs?.[value] || value
}
  
const originalMatchingProfile = ref(null)
  function getMatchingProfileSnapshot(source) {
  return {
    job: source.job || '',
    customJob: source.customJob || '',
    academic: source.academic || '',
    professional: source.professional || '',
    personal: source.personal || '',
  }
}
const loading = ref(false)
const saving = ref(false)
const savingPrivacy = ref(false)
const deleting = ref(false)
const isEditing = ref(false)
const errorMsg = ref('')
const successMsg = ref('')
const imageVersion = ref(Date.now())
const generating = ref(false)
const showGeneratePopup = ref(false)
const generateProgress = ref(0)
const generateWaitText = ref('')
let generateProgressTimer = null
let resumeCheckTimer = null
function generationKey(eventIdValue, participantIdValue) {
  const cleanId = String(participantIdValue || '').replace(/^p/, '').trim()
  return `harmony_generating_${eventIdValue}_${cleanId}`
}

function cleanParticipantId(value) {
  return String(value || '').replace(/^p/, '').trim()
}

const profile = ref({
  id: '',
  name: '',
  phone: '',
  job: '',
  academic: '',
  professional: '',
  personal: '',
  image: '',
  linkedinUrl: '',
  hidden: false,
  status: '',
})

const form = ref({
  name: '',
  phone: '',
  job: '',
  academic: '',
  professional: '',
  personal: '',
  image: '',
  customJob: '',
  linkedinUrl: '',
})

const profileAvatar = computed(() => {
  const imageUrl = isEditing.value
    ? (form.value.image || profile.value.image)
    : profile.value.image

  if (!imageUrl) return defaultAvatar

  if (String(imageUrl).startsWith('data:image')) {
    return imageUrl
  }

  return `${imageUrl}${imageUrl.includes('?') ? '&' : '?'}t=${imageVersion.value}`
})
  
function isFormValid() {
  return (
    name.value.trim() &&
    job.value.trim() &&
    academicResume.value.trim() &&
    professionalResume.value.trim() &&
    personalResume.value.trim()
  )
}

function validateForm() {
  errors.value = {
    name: '',
    phone: '',
    job: '',
    academic: '',
    professional: '',
    personal: '',
  }

  let isValid = true

  if (!form.value.name.trim()) {
    errors.value.name = `${t.value.name} ${t.value.required}`
    isValid = false
  }

  if (!form.value.phone.trim()) {
    errors.value.phone = `${t.value.phone} ${t.value.required}`
    isValid = false
  }

  if (!form.value.job.trim()) {
  errors.value.job = `${t.value.job} ${t.value.required}`
  isValid = false
} else if (form.value.job === 'other' && !form.value.customJob.trim()) {
  errors.value.job = `${t.value.job} ${t.value.required}`
  isValid = false
}

  if (!form.value.academic.trim()) {
  errors.value.academic = `${t.value.academic} ${t.value.required}`
  isValid = false
} else if (form.value.academic.trim().length < BACKGROUND_MIN) {
  errors.value.academic = `${t.value.academic} ${t.value.tooShort}`
  isValid = false
} else if (form.value.academic.trim().length > BACKGROUND_MAX) {
  errors.value.academic = `${t.value.academic} ${t.value.tooLong}`
  isValid = false
}

  if (!form.value.professional.trim()) {
  errors.value.professional = `${t.value.professional} ${t.value.required}`
  isValid = false
} else if (form.value.professional.trim().length < BACKGROUND_MIN) {
  errors.value.professional = `${t.value.professional} ${t.value.tooShort}`
  isValid = false
} else if (form.value.professional.trim().length > BACKGROUND_MAX) {
  errors.value.professional = `${t.value.professional} ${t.value.tooLong}`
  isValid = false
}

  if (!form.value.personal.trim()) {
  errors.value.personal = `${t.value.personal} ${t.value.required}`
  isValid = false
} else if (form.value.personal.trim().length < BACKGROUND_MIN) {
  errors.value.personal = `${t.value.personal} ${t.value.tooShort}`
  isValid = false
} else if (form.value.personal.trim().length > BACKGROUND_MAX) {
  errors.value.personal = `${t.value.personal} ${t.value.tooLong}`
  isValid = false
}

  return isValid
}
function onAvatarError(event) {
  event.target.src = defaultAvatar
}
function formatMixedText(value) {
  if (!value) return ''

  return String(value).replace(
    /([A-Za-z0-9][A-Za-z0-9\s.,:;()\-_/#+&]*[A-Za-z0-9]|[A-Za-z0-9])/g,
    '\u2068$1\u2069'
  )
}

function fillFormFromProfile() {
  const currentJob = String(profile.value.job || '').trim()
  const isKnownJob = jobOptions.includes(currentJob)

  form.value = {
    name: profile.value.name || '',
    phone: profile.value.phone || '',
    job: isKnownJob ? currentJob : currentJob ? 'other' : '',
    customJob: isKnownJob ? '' : currentJob,
    academic: profile.value.academic || '',
    professional: profile.value.professional || '',
    personal: profile.value.personal || '',
    image: profile.value.image || '',
    linkedinUrl: profile.value.linkedinUrl || '',
  }
}

async function loadProfile() {
  if (isNewParticipant.value) {
    profile.value = {
      id: '',
      name: '',
      phone: '',
      job: '',
      academic: '',
      professional: '',
      personal: '',
      image: '',
      hidden: false,
      linkedinUrl: '',
      status: '',
    }

    fillFormFromProfile()
    imageVersion.value = Date.now()
    originalMatchingProfile.value = getMatchingProfileSnapshot(form.value) 
    isEditing.value = true
    loading.value = false
    errorMsg.value = ''
    successMsg.value = ''
    return
  }

  if (!pid.value) return

  loading.value = true
  errorMsg.value = ''
  successMsg.value = ''

  try {
    const res = await fetch(
      buildSystemApiUrl(`/api/eventParticipants/${pid.value}?eventId=${eventId.value}`)
    )
    if (!res.ok) throw new Error('load failed')

    const data = await res.json()
    profile.value = {
      id: data.id || '',
      name: data.name || '',
      phone: data.phoneNumber || '',
      job:
  data.jobTitle ||
  data.job ||
  data.rawData?.["تعريف مهني"] ||
  data.rawData?.["תפקיד"] ||
  data.rawData?.["Job"] ||
  data.rawData?.["job"] ||
  '',
      academic: data.academicResume || '',
      professional: data.professionalResume || '',
      personal: data.personalResume || '',
      image: data.photoUrl || '',
      linkedinUrl: data.linkedinUrl || data.rawData?.LinkedIn || '',
      hidden: Boolean(data.hidden),
      
    }

    fillFormFromProfile()
    imageVersion.value = Date.now()
    originalMatchingProfile.value = getMatchingProfileSnapshot(form.value)
  } catch (error) {
    errorMsg.value = t.value.loadError
  } finally {
    loading.value = false
  }
}

function startEdit() {
  successMsg.value = ''
  errorMsg.value = ''
  fillFormFromProfile()
  imageVersion.value = Date.now()
  isEditing.value = true
}

function cancelEdit() {
  fillFormFromProfile()
  imageVersion.value = Date.now()
  isEditing.value = false
}

watch(
  () => form.value.image,
  () => {
    imageVersion.value = Date.now()
  }
)
  function handleImageUpload(event) {
  const file = event.target.files?.[0]
  if (!file) return

  if (!file.type.startsWith('image/')) {
    errorMsg.value = t.value.imageFileOnly
    event.target.value = ''
    return
  }

  const reader = new FileReader()

  reader.onload = e => {
    const img = new Image()

    img.onload = () => {
      const canvas = document.createElement('canvas')
      const maxSize = 500

      let width = img.width
      let height = img.height

      if (width > height) {
        if (width > maxSize) {
          height = Math.round((height * maxSize) / width)
          width = maxSize
        }
      } else {
        if (height > maxSize) {
          width = Math.round((width * maxSize) / height)
          height = maxSize
        }
      }

      canvas.width = width
      canvas.height = height

      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, width, height)

      form.value.image = canvas.toDataURL('image/jpeg', 0.65)
      imageVersion.value = Date.now()
      errorMsg.value = ''
    }

    img.src = e.target.result
  }

  reader.readAsDataURL(file)
}
function removeImage() {
  form.value.image = ''
  imageVersion.value = Date.now()
  errorMsg.value = ''
}
  
async function saveProfile() {
 const isValid = validateForm()
      if (!isValid) return
  saving.value = true
  errorMsg.value = ''
  successMsg.value = ''
  

  try {
    if (!form.value.name.trim() || !form.value.phone.trim()) {
      throw new Error('Name and phone are required')
    }

    const isNew = isNewParticipant.value
    const currentMatchingProfileBeforeSave =
  getMatchingProfileSnapshot(form.value)

const matchingChangedBeforeSave =
  JSON.stringify(currentMatchingProfileBeforeSave) !==
  JSON.stringify(originalMatchingProfile.value)

    const url = isNew
      ? buildSystemApiUrl('/api/eventParticipants')
      : buildSystemApiUrl(`/api/eventParticipants/${pid.value}?eventId=${eventId.value}`)

    const method = isNew ? 'POST' : 'PUT'

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventId: eventId.value,
        name: form.value.name,
        phoneNumber: form.value.phone,
        jobTitle: form.value.job === 'other'
        ? form.value.customJob
        : form.value.job,
        academicResume: form.value.academic,
        professionalResume: form.value.professional,
        personalResume: form.value.personal,
        photoUrl: form.value.image,
        linkedinUrl: form.value.linkedinUrl?.trim() || '',
      }),
    })

    const text = await res.text()

    if (!res.ok) {
      throw new Error(`Save failed: ${res.status} ${text}`)
    }

    const data = text ? JSON.parse(text) : {}
    const participant = data.participant || data || {}

    profile.value = {
      id: participant.id || profile.value.id || pid.value || '',
      name: participant.name || '',
      phone: participant.phoneNumber || '',
      job:
  participant.jobTitle ||
  participant.job ||
  participant.rawData?.["تعريف مهني"] ||
  participant.rawData?.["תפקיד"] ||
  participant.rawData?.["Job"] ||
  participant.rawData?.["job"] ||
  '',
      academic: participant.academicResume || '',
      professional: participant.professionalResume || '',
      personal: participant.personalResume || '',
      image: participant.photoUrl || '',
      hidden: Boolean(participant.hidden),
      linkedinUrl: participant.linkedinUrl || participant.rawData?.LinkedIn || '',
    }


    fillFormFromProfile()
    imageVersion.value = Date.now()
    isEditing.value = false
    successMsg.value = t.value.saveSuccess
    errorMsg.value = ''
    originalMatchingProfile.value =
  getMatchingProfileSnapshot(form.value)

const finalParticipantId = participant.id || profile.value.id || pid.value

if (finalParticipantId) {
  const cleanId = cleanParticipantId(finalParticipantId)
  profile.value.id = cleanId
  localStorage.setItem('harmony_pid', cleanId)

  if (isNew) {
    window.history.replaceState(
      null,
      '',
      `/event/${eventId.value}/profile/${cleanId}`
    )
  }
}

if (isNew || matchingChangedBeforeSave) {
  showGeneratePopup.value = true
  generating.value = false
  generateProgress.value = 0
  errorMsg.value = ''

  localStorage.setItem('harmony_profile_updated_at', String(Date.now()))
  localStorage.setItem('harmony_matches_refresh_needed', '1')
}


  } catch (error) {
    errorMsg.value = error?.message || 'Save failed'
  } finally {
    saving.value = false
  }
}

async function generateMatches() {
  generating.value = true
  generateProgress.value = 5
  errorMsg.value = ''
  successMsg.value = ''

  clearInterval(generateProgressTimer)

  generateProgressTimer = setInterval(() => {
    if (generateProgress.value < 90) {
      generateProgress.value += 5
    }
  }, 2500)

  const currentEventId = String(eventId.value || '').trim()
  const participantDocId = String(profile.value.id || '').trim()
  const cleanId = participantDocId.replace(/^p/, '')

  try {
    if (!currentEventId) throw new Error('Missing eventId')
    if (!participantDocId) throw new Error('Missing participant id')

    localStorage.setItem(`harmony_generating_${currentEventId}_${cleanId}`, '1')

    const route = isNewParticipant.value
      ? `/api/match/add/${currentEventId}/${participantDocId}`
      : `/api/match/update/${currentEventId}/${participantDocId}`

    const res = await fetch(buildMatchApiUrl(route), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })

    const text = await res.text()
    const data = text ? JSON.parse(text) : {}

    if (!res.ok) {
      throw new Error(data?.error || data?.message || `Generate failed: ${res.status}`)
    }

    clearInterval(generateProgressTimer)
    generateProgress.value = 100

    localStorage.removeItem(`harmony_generating_${currentEventId}_${cleanId}`)

    localStorage.setItem('harmony_matches_refresh_needed', '1')
    localStorage.setItem('harmony_pid', cleanId)

    window.location.href = `/event/${currentEventId}/matches/${cleanId}`

    } catch (error) {
    clearInterval(generateProgressTimer)

    const wasGeneratingKey = `harmony_generating_${currentEventId}_${cleanId}`

    if (localStorage.getItem(wasGeneratingKey) === '1') {
      errorMsg.value = ''
      showGeneratePopup.value = true
      generating.value = true
      generateProgress.value = Math.max(generateProgress.value, 10)

      await resumeGeneratingIfNeeded()
      return
    }

    errorMsg.value = error?.message || t.value.generateError
    generating.value = false
    generateProgress.value = 0
  }
}

async function togglePrivacy() {
  savingPrivacy.value = true
  errorMsg.value = ''
  successMsg.value = ''

  try {
    const res = await fetch(buildSystemApiUrl(`/api/eventParticipants/${pid.value}/privacy?eventId=${eventId.value}`), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hidden: !profile.value.hidden,
        eventId: eventId.value
      }),
    })

    if (!res.ok) throw new Error('privacy failed')

    const data = await res.json()
    profile.value = {
      ...profile.value,
      ...(data.participant || {}),
    }

    successMsg.value = t.value.privacyUpdated
  } catch (error) {
    errorMsg.value = error?.message || 'Privacy update failed'
  } finally {
    savingPrivacy.value = false
  }
}

async function deleteMyData() {
  const ok = window.confirm(t.value.deleteConfirm)
  if (!ok) return

  deleting.value = true
  errorMsg.value = ''
  successMsg.value = ''

  try {
    const res = await fetch(buildSystemApiUrl(`/api/eventParticipants/${pid.value}?eventId=${eventId.value}`), {
      method: 'DELETE',
    })

    if (!res.ok) throw new Error('delete failed')

    const data = await res.json()
    profile.value = {
      ...profile.value,
      ...(data.participant || {}),
    }

    fillFormFromProfile()
    imageVersion.value = Date.now()
    isEditing.value = false
    successMsg.value = t.value.deleteSuccess
    localStorage.setItem('harmony_matches_refresh_needed', '1')
  } catch (error) {
    errorMsg.value = error?.message || 'Delete failed'
  } finally {
    deleting.value = false
  }
}
async function resumeGeneratingIfNeeded() {
  const currentEventId = String(eventId.value || '').trim()
  const currentPid = cleanParticipantId(
    profile.value.id || pid.value || localStorage.getItem('harmony_pid')
  )

  if (!currentEventId || !currentPid) return

  const key1 = `harmony_generating_${currentEventId}_${currentPid}`

  if (localStorage.getItem(key1) !== '1') return

  showGeneratePopup.value = true
  generating.value = true
  generateProgress.value = 10
  errorMsg.value = ''
  successMsg.value = ''

  clearInterval(generateProgressTimer)
  clearInterval(resumeCheckTimer)

  generateProgressTimer = setInterval(() => {
    if (generateProgress.value < 90) {
      generateProgress.value += 5
    }
  }, 2500)

  resumeCheckTimer = setInterval(async () => {
    try {
      const res = await fetch(
  buildMatchApiUrl(`/api/match/${currentEventId}/${currentPid}`)
)

      if (res.ok) {
        clearInterval(generateProgressTimer)
        clearInterval(resumeCheckTimer)

       localStorage.removeItem(key1)
localStorage.setItem('harmony_pid', currentPid)

window.location.href = `/event/${currentEventId}/matches/${currentPid}`
      }
    } catch (e) {
      console.error('resumeGeneratingIfNeeded error:', e)
    }
  }, 5000)
}
  async function checkIfMatchesAlreadyExist() {
  if (!eventId.value || !profile.value.id) return

  const cleanId = String(profile.value.id).replace(/^p/, '')

  try {
    const res = await fetch(
      buildMatchApiUrl(`/api/match/${eventId.value}/${cleanId}`)
    )

    if (res.ok) {
      showGeneratePopup.value = false
      generating.value = false
      generateProgress.value = 0

      localStorage.setItem('harmony_pid', cleanId)

      window.location.href = `/event/${eventId.value}/matches/${cleanId}`
    }
  } catch (e) {
    console.error('checkIfMatchesAlreadyExist error:', e)
  }
}
onMounted(async () => {
  await loadProfile()
  await resumeGeneratingIfNeeded()
})

watch(pid, async () => {
  await loadProfile()
  await resumeGeneratingIfNeeded()
})
  const debugState = computed(() => {
  const currentEventId = String(eventId.value || localStorage.getItem('harmony_eventId') || '').trim()

  const currentPid = cleanParticipantId(
    profile.value.id ||
    pid.value ||
    localStorage.getItem('harmony_pid')
  )

  const key = `harmony_generating_${currentEventId}_${currentPid}`

  return {
    eventId: currentEventId,
    pid: pid.value,
    profileId: profile.value.id,
    key,
    keyValue: localStorage.getItem(key),
    allKeys: Object.keys(localStorage).join('\n'),
  }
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



.language-icon {
  font-size: 15px;
  line-height: 1;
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
}

.language-select {
  border: 0;
  outline: 0;
  background: transparent;
  font-size: 14px;
  color: #5a666b;
  cursor: pointer;
}

/* ===== PROFILE CARD ===== */

.card {
  background: #ffffff;
  border: 1px solid #d8ddd8;
  border-radius: 16px;
  padding: 18px 18px 14px;
  box-shadow: 0 2px 7px rgba(0, 0, 0, 0.06);
}

.cardGlow {
  display: none;
}
.required {
  color: #d93025;
  margin-left: 4px;
  font-weight: 700;
}

:dir(rtl) .required {
  margin-left: 0;
  margin-right: 4px;
}

.topProfileRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 18px;
}

.profileAvatarWrap {
  width: 132px;
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  align-items: center;
}

.profileAvatar {
  width: 92px;
  height: 92px;
  object-fit: cover;
  border-radius: 50%;
  border: 4px solid #f2f2ef;
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.15);
}

.actionsWrap {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

/* ===== FIELDS ===== */

.fieldsGrid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.fieldBlock {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fullWidth {
  grid-column: 1 / -1;
}

.fieldLabel {
  font-size: 15px;
  font-weight: 700;
  color: #6c8778;
}

.fieldValue,
.input,
.textarea {
  border-radius: 12px;
  background: #fafbf9;
  border: 1px solid #d7ddd8;
  padding: 12px;

  min-height: 56px;

  color: #5c6a6f;
  font-size: 15px;
  line-height: 1.8;
  box-sizing: border-box;
}
  
.input,
.textarea {
  width: 100%;
  outline: none;
  font-family: inherit;
}

.input:focus,
.textarea:focus {
  border-color: #8fb89c;
  background: #ffffff;
}

.textarea {
  min-height: 120px;
  resize: vertical;
}
.errorField {
  color: #d93025;
  font-size: 12px;
  margin-top: 4px;
  font-weight: 600;
}

.input.error,
.textarea.error {
  border-color: #d93025;
  background: #fff5f5;
}

.multiline {
  white-space: pre-wrap;
  line-height: 1.6;
}
.mixedText {
  direction: inherit;
  text-align: start;
  unicode-bidi: plaintext;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
  line-height: 1.8;
}

.mixedInput {
  direction: inherit;
  text-align: start;
  unicode-bidi: plaintext;
}

.breakAll {
  word-break: break-all;
}

.ltrNum {
  direction: ltr;
  unicode-bidi: embed;
}

/* ===== PRIVACY ===== */

.privacyCard {
  margin-top: 18px;
  padding: 18px;
  background: #ffffff;
  border: 1px solid #d8ddd8;
  border-radius: 16px;
  box-shadow: 0 2px 7px rgba(0, 0, 0, 0.05);
}

.privacyTitle {
  font-size: 16px;
  font-weight: 700;
  color: #506066;
  margin-bottom: 8px;
}

.privacyText {
  margin-bottom: 12px;
  color: #6f7d82;
  line-height: 1.55;
}

.privacyActions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

/* ===== STATUS ===== */

.statusText {
  margin-top: 12px;
  font-weight: 700;
}

.successText {
  color: #355f4a;
}

.errorText {
  color: #a12626;
}

/* ===== BUTTONS ===== */

.btn,
.btnOutline {
  min-width: 120px;
  height: 36px;
  padding: 0 16px;
  border: 1px solid #cfd6cf;
  background: #ffffff;
  color: #58666b;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 999px;
}

.btn:hover,
.btnOutline:hover {
  background: #eef3ee;
}

.btnDanger {
  min-width: 140px;
  height: 36px;
  padding: 0 16px;
  border: 1px solid #e0b4b4;
  background: #ffffff;
  color: #a12626;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 999px;
}

.btnDanger:hover {
  background: #f9f1f1;
}

.btn:disabled,
.btnOutline:disabled,
.btnDanger:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* ===== POPUP ===== */

.spacerBottom {
  height: 10px;
}

.popupOverlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.popupCard {
  width: 100%;
  max-width: 360px;
  background: #ffffff;
  border: 1px solid #d8ddd8;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.18);
  text-align: center;
}

.popupTitle {
  margin: 0 0 12px;
  font-size: 24px;
  font-weight: 800;
  color: #355f4a;
}

.popupText {
  margin: 0 0 20px;
  color: #6f7d82;
  line-height: 1.6;
}

.generateBtn {
  min-width: 180px;
  height: 44px;
  padding: 0 24px;
  border: 1px solid #cfd6cf;
  background: #eef3ee;
  color: #56656a;
  font-size: 16px;
  font-weight: 700;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.generateBtn:hover {
  background: #e3ebe3;
  transform: translateY(-1px);
}

.generateBtn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}
  .backLink {
  display: inline-flex;
  align-items: center;
  gap: 7px;

  margin: 4px 0 12px;
  padding: 7px 13px;

  background: linear-gradient(135deg, #eef8f2, #e3f2e8);
  color: #355f4a;

  border: 1px solid rgba(95, 141, 112, 0.28);
  border-radius: 999px;

  font-size: 13px;
  font-weight: 800;

  width: fit-content;
  cursor: pointer;

  box-shadow: 0 4px 10px rgba(47, 107, 79, 0.08);
}

.backLink {
  direction: ltr !important;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.backIcon {
  direction: ltr !important;
  unicode-bidi: isolate;
}
 
  

/* ===== MOBILE ===== */
@media (max-width: 700px) {

  .matches-wrap {
    max-width: 100%;
    padding: 10px 10px 24px;
  }

  /* ===== HEADER ===== */
  .page-head {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    margin: 10px 0 12px;
    padding-bottom: 10px;
  }

.page-title {
  font-size: 20px;
  padding-bottom: 10px;
  line-height: 1.3;
}

.page-title::after {
  bottom: 0;
  height: 3px;
  width: 58%;
}

.page-subtitle {
  margin-top: 6px;
  font-size: 12px;
  line-height: 1.4;
}

@media (max-width: 700px) {
  .language-box {
    height: 30px !important;
    min-height: 30px !important;
    padding: 3px 6px !important;
    gap: 3px !important;
    align-self: flex-end !important;
  }

  .language-icon {
    font-size: 11px !important;
  }

  .language-select {
    font-size: 11px !important;
  }
}
.backLink {
  display: inline-flex;
  align-items: center;
  gap: 7px;

  margin: 4px 0 12px;
  padding: 7px 13px;

  background: linear-gradient(135deg, #eef8f2, #e3f2e8);
  color: #355f4a;

  border: 1px solid rgba(95, 141, 112, 0.28);
  border-radius: 999px;

  font-size: 13px;
  font-weight: 800;
  line-height: 1;

  width: fit-content;
  cursor: pointer;

  box-shadow: 0 4px 10px rgba(47, 107, 79, 0.08);
}

.backLink:hover {
  background: #e3f2e8;
  transform: translateY(-1px);
}
  /* ===== CARD ===== */
  .card {
    padding: 12px;
    border-radius: 14px;
  }

  /* ===== PROFILE TOP ===== */
  .topProfileRow {
    flex-direction: column;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
  }

  .profileAvatarWrap {
    width: 90px;
  }

  .profileAvatar {
    width: 70px;
    height: 70px;
  }

  .actionsWrap {
    width: 100%;
    justify-content: center;
  }

  /* ===== FIELDS ===== */
  .fieldsGrid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .fieldLabel {
    font-size: 13px;
  }

  .input,
  .textarea,
  .fieldValue {
    font-size: 14px;
    padding: 10px;
  }

  .textarea {
    min-height: 90px;
  }

  /* ===== BUTTONS ===== */
  .btn,
  .btnOutline,
  .btnDanger {
    width: 100%;
    min-width: unset;
    height: 34px;
    font-size: 13px;
  }

  /* ===== PRIVACY ===== */
  .privacyCard {
    padding: 12px;
  }

  .privacyActions {
    flex-direction: column;
  }

  /* ===== POPUP ===== */
  .popupCard {
    max-width: 90%;
    padding: 18px;
  }

  .popupTitle {
    font-size: 18px;
  }

  .popupText {
    font-size: 13px;
  }

  .generateBtn {
    width: 100%;
    height: 40px;
    font-size: 14px;
  }
}
  .imagePreviewBox {
  margin-top: 8px;
}

.imagePreview {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #f2f2ef;
}
.uploadBox {
  width: 100%;
  height: 56px;
  min-height: 56px;

  border-radius: 12px;
  border: 1px solid #d7ddd8;
  background: #fafbf9;

  display: flex;
  align-items: center;
  gap: 12px;

  padding: 0 12px;
  box-sizing: border-box;
  cursor: pointer;
}

.uploadBtn {
  height: 36px;
  min-width: 140px;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  border: 1px solid #cfd6cf;
  background: #ffffff;

  border-radius: 10px;
  padding: 0 16px;

  font-weight: 700;
  color: #45545a;

  flex-shrink: 0;
}

.uploadText {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hiddenFileInput {
  display: none;
}
  .removeImageBtn {
  margin-top: 8px;
  border: 1px solid #e0b4b4;
  background: #ffffff;
  color: #a12626;
  padding: 7px 12px;
  border-radius: 999px;
  font-weight: 700;
  cursor: pointer;
  width: fit-content;
}

.removeImageBtn:hover {
  background: #f9f1f1;
}
  .limitNote {
  font-size: 12px;
  color: #7c8b84;
  font-weight: 600;
}

.charCounter {
  font-size: 12px;
  color: #7c8b84;
  text-align: end;
  margin-top: 4px;
}
  .infoWrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  margin-inline-end: 6px;
}

.infoIcon {
  cursor: pointer;
  font-size: 18px;
  color: #9fc2b0;
  font-weight: 800;
}

.exampleBox {
  display: none;
  position: absolute;
  top: 24px;
  inset-inline-start: 0;

  width: 280px;
  max-width: 70vw;

  background: #2f2f2f;
  color: white;

  padding: 12px 16px;
  border-radius: 10px;

  z-index: 999;
  white-space: pre-line;

  line-height: 1.55;
  font-size: 13px;
  font-weight: 700;

  text-align: start;
  box-shadow: 0 8px 22px rgba(0,0,0,0.22);
}

.infoWrap:hover .exampleBox {
  display: block;
}
  .generateProgressWrap {
  margin-top: 16px;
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
  line-height: 1.5;
}
  .bottomActions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

</style>
