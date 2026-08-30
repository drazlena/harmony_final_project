<script setup>

import { ref, onMounted, onUnmounted, computed } from "vue";
import { useRoute } from "vue-router";
import {
  getEventById,
  getParticipants,
  uploadParticipantsFile as uploadParticipantsFileApi,
  processParticipantsFile as processParticipantsFileApi,
  deleteParticipantsFile as deleteParticipantsFileApi,
  createParticipant as createParticipantApi,
  updateParticipant as updateParticipantApi,
  deleteParticipant as deleteParticipantApi,
  updateEvent as updateEventApi,
  calculateMatchesForEvent as calculateMatchesForEventApi,
  recalculateAddedParticipantMatches as recalculateAddedParticipantMatchesApi,
recalculateUpdatedParticipantMatches as recalculateUpdatedParticipantMatchesApi,
  deleteEventById,
  downloadParticipantsOriginalFile as downloadParticipantsOriginalFileApi,
  
} from "@/services/adminEventsService";
import AdminLayout from "@/components/admin/AdminLayout.vue";
import { useRouter } from "vue-router";
import ParticipantsModal from "@/components/admin/ParticipantsModal.vue";
import EditParticipantModal from "@/components/admin/EditParticipantModal.vue";
import DeleteParticipantConfirmModal from "@/components/admin/DeleteParticipantConfirmModal.vue";
import ParticipantsDataFileSection from "@/components/admin/ParticipantsDataFileSection.vue";
import EventQrModal from "@/components/admin/EventQrModal.vue";  
import { QrCode } from "lucide-vue-next";
import EventAnalyticsSection from "@/components/admin/EventAnalyticsSection.vue";
import { getEventAnalytics as getEventAnalyticsApi } from "@/services/adminEventsService";
import { Info } from "lucide-vue-next";

import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const router = useRouter()
const route = useRoute();
const eventId = route.params.id;
const event = ref(null);
const loading = ref(true);
const errorMessage = ref("");
const isEditing = ref(false);
const showDeleteConfirm = ref(false);
const showDeleteParticipantsFileConfirm = ref(false);
const showReplaceParticipantsFileConfirm = ref(false);
const pendingParticipantsFile = ref(null);
const selectedParticipantsFile = ref(null);
const isUploadingParticipantsFile = ref(false);
const editForm = ref({
  name: "",
  date: "",
  location: "",
  description: "",
  status: "draft",
  supportedLanguages: [],
});
const participantsFileInput = ref(null);
const participants = ref([]);
const participantsLoading = ref(false);
const showParticipantsPreview = ref(false);
const previewParticipants = ref([]);
const showParticipantsModal = ref(false);
const participantsSearch = ref("");
const filteredParticipants = computed(() => {
  const search = participantsSearch.value.trim().toLowerCase();

  if (!search) return participants.value;

  return participants.value.filter((participant) => {
    return [
      participant.name,
      participant.phoneNumber,
      participant.jobTitle,
      participant.academicResume,
      participant.professionalResume,
      participant.personalResume,
      participant.iWantToMeet,
      participant.photoUrl,
      participant.linkedInUrl,
    ]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(search));
  });
});
const showEditParticipantModal = ref(false);
const selectedParticipant = ref(null);
const participantEditForm = ref({
  name: "",
  phoneNumber: "",
  jobTitle: "",
  academicResume: "",
  professionalResume: "",
  personalResume: "",
  iWantToMeet: "",
  photoUrl: "",
  linkedInUrl: "",
});
const isSavingParticipant = ref(false);
const isCreatingParticipant = ref(false);
const participantFormErrors = ref({
  name: "",
  phoneNumber: "",
  jobTitle: "",
  academicResume: "",
  professionalResume: "",
  personalResume: "",
  iWantToMeet: "",
});
const participantFormGeneralError = ref("");
const pageNotice = ref({
  type: "", // "success" | "error"
  message: "",
});
const showDeleteParticipantConfirm = ref(false);
const participantToDelete = ref(null);
const isDeletingParticipant = ref(false);
const isDeletingParticipantsFile = ref(false);
const isCalculatingMatches = ref(false);
const showParticipantRecalcModal = ref(false);
const participantRecalcMode = ref(""); // "created" | "updated"
const participantToRecalculate = ref(null);
const isRecalculatingParticipant = ref(false);
const showQrModal = ref(false);
const isProcessingParticipantsFile = ref(false);
const eventAnalytics = ref(null);
let eventRefreshInterval = null;
async function deleteEvent() {
  try {
    clearPageNotice();

    await deleteEventById(eventId);

    showDeleteConfirm.value = false;
    router.push("/admin/events");
  } catch (error) {
    console.error("Delete failed:", error);
  }
}
async function loadEvent() {
  try {
    loading.value = true;
    errorMessage.value = "";

    const data = await getEventById(eventId);

    event.value = data;

    editForm.value = {
      name: data.name || "",
      date: data.date || "",
      location: data.location || "",
      description: data.description || "",
      status: data.status || "draft",
      supportedLanguages: data.supportedLanguages || [],
    };
  } catch (error) {
    console.error("Load event failed:", error);
    errorMessage.value = error.message || "Failed to load event";
  } finally {
    loading.value = false;
  }
}
function cancelEdit() {
  if (!event.value) return;

  editForm.value = {
  name: event.value.name || "",
  date: event.value.date || "",
  location: event.value.location || "",
  description: event.value.description || "",
  status: event.value.status || "draft",
  supportedLanguages: event.value.supportedLanguages || [],
};

  isEditing.value = false;
}
async function updateEvent() {
  try {
    clearPageNotice();

    const data = await updateEventApi(eventId, editForm.value);

    event.value = data;

    editForm.value = {
      name: event.value.name || "",
      date: event.value.date || "",
      location: event.value.location || "",
      description: event.value.description || "",
      status: event.value.status || "draft",
      supportedLanguages: event.value.supportedLanguages || [],
    };

    isEditing.value = false;
  } catch (error) {
    console.error("Update failed:", error);
    
  }
}
async function updateStatus(newStatus) {
  try {
    clearPageNotice();

    const data = await updateEventApi(eventId, {
      ...event.value,
      status: newStatus,
    });

    event.value = data;

    editForm.value = {
      name: event.value.name || "",
      date: event.value.date || "",
      location: event.value.location || "",
      description: event.value.description || "",
      status: event.value.status || "draft",
      supportedLanguages: event.value.supportedLanguages || [],
    };

  } catch (error) {
    console.error("Status update failed:", error);
  }
}
function handleParticipantsFileChange(e) {
  const file = e.target.files?.[0] || null;

  if (!file) return;

  if (event.value?.participantsFile?.storageKey) {
    pendingParticipantsFile.value = file;
    showReplaceParticipantsFileConfirm.value = true;

    if (participantsFileInput.value) {
      participantsFileInput.value.value = "";
    }

    return;
  }

  selectedParticipantsFile.value = file;
  uploadParticipantsFile();
}

function cancelReplaceParticipantsFile() {
  pendingParticipantsFile.value = null;
  showReplaceParticipantsFileConfirm.value = false;

  if (participantsFileInput.value) {
    participantsFileInput.value.value = "";
  }
}

function confirmReplaceParticipantsFile() {
  selectedParticipantsFile.value = pendingParticipantsFile.value;
  pendingParticipantsFile.value = null;
  showReplaceParticipantsFileConfirm.value = false;

  uploadParticipantsFile();
}
async function uploadParticipantsFile() {
  if (!event.value?.id) {
    return;
  }

  if (!selectedParticipantsFile.value) {
    return;
  }

  clearPageNotice();

  try {
    isUploadingParticipantsFile.value = true;

    const data = await uploadParticipantsFileApi(
    event.value.id,
    selectedParticipantsFile.value
    );

    event.value = data.event;
    selectedParticipantsFile.value = null;

    if (participantsFileInput.value) {
      participantsFileInput.value.value = "";
    }

  } catch (error) {
    console.error("Upload failed:", error);
  } finally {
    isUploadingParticipantsFile.value = false;
  }
}
function formatDateTime(value) {
  if (!value) return "—";

  return new Date(value).toLocaleString();
}
function formatFileSize(bytes) {
  if (!bytes && bytes !== 0) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
onMounted(async () => {
  await loadEvent();
  await loadParticipants();
  await loadEventAnalytics();
});
eventRefreshInterval = setInterval(async () => {
  try {
    const data = await getEventById(eventId);

    if (event.value) {
      event.value.matchingStatus = data.matchingStatus;
      event.value.ProgressPercent= data.ProgressPercent;
    }
  } catch (error) {
    console.error("Polling failed:", error);
  }
}, 5000);
async function processParticipantsFile() {
  clearPageNotice();

  try {
    isProcessingParticipantsFile.value = true;

    if (event.value) {
      event.value = {
        ...event.value,
        participantsImport: {
          ...(event.value.participantsImport || {}),
          status: "processing",
        },
      };
    }

    const data = await processParticipantsFileApi(event.value.id);

    event.value = data.event;
    await loadParticipants();
    await loadEventAnalytics();
    previewParticipants.value = (data.previewParticipants || []).slice(0, 8);
    showParticipantsPreview.value = true;

  } catch (error) {
    console.error(error);
    // showPageNotice("error", error.message || t("failedToProcessParticipantsFile"));
  } finally {
    isProcessingParticipantsFile.value = false;
  }
}
async function loadParticipants() {
  try {
    participantsLoading.value = true;

    const data = await getParticipants(eventId);

    participants.value = data.participants || [];
  } catch (error) {
    console.error("Load participants failed:", error);
  } finally {
    participantsLoading.value = false;
  }
}
async function deleteParticipantsFile() {
  try {
    clearPageNotice();
    isDeletingParticipantsFile.value = true;

    const data = await deleteParticipantsFileApi(event.value.id);

    event.value = data.event;
    participants.value = [];
    await loadEventAnalytics();
    previewParticipants.value = [];
    showParticipantsPreview.value = false;
    selectedParticipantsFile.value = null;

    if (participantsFileInput.value) {
      participantsFileInput.value.value = "";
    }

    // showPageNotice("success", t("participantsFileDeletedSuccessfully"));
    showDeleteParticipantsFileConfirm.value = false;
  } catch (error) {
    console.error(error);
    // showPageNotice("error", error.message || t("failedToDeleteParticipantsFile"));
  } finally {
    isDeletingParticipantsFile.value = false;
  }
}
function triggerParticipantsFileUpload() {
  participantsFileInput.value?.click();
}
function openEditParticipantModal(participant) {
  selectedParticipant.value = participant;

  participantEditForm.value = {
    name: participant.name || "",
    phoneNumber: participant.phoneNumber || "",
    jobTitle: participant.jobTitle || "",
    academicResume: participant.academicResume || "",
    professionalResume: participant.professionalResume || "",
    personalResume: participant.personalResume || "",
    iWantToMeet: participant.iWantToMeet || "",
    photoUrl: participant.photoUrl || "",
    linkedInUrl: participant.linkedInUrl || "",
  };

  showEditParticipantModal.value = true;
}
async function saveParticipantEdit() {
  if (!selectedParticipant.value) return;

  clearPageNotice();

  try {
    isSavingParticipant.value = true;

    const data = await updateParticipantApi(
      event.value.id,
      selectedParticipant.value.id,
      participantEditForm.value
    );

   const updatedParticipant = data.participant;

    participants.value = participants.value.map((participant) =>
      participant.id === updatedParticipant.id ? updatedParticipant : participant
    );
await loadEventAnalytics();
    previewParticipants.value = previewParticipants.value.map((participant) =>
      participant.id === updatedParticipant.id ? updatedParticipant : participant
    );

    showEditParticipantModal.value = false;
    selectedParticipant.value = null;

    // showPageNotice("success", t('participantUpdated'));

    if (event.value?.matchingStatus === "completed") {
      openParticipantRecalcModal(updatedParticipant, "updated");
    }
  } catch (error) {
    console.error(error);
    // showPageNotice("error", error.message || t('failedToUpdateParticipant'));
  } finally {
    isSavingParticipant.value = false;
  }
}
function closeEditParticipantModal() {
  showEditParticipantModal.value = false;
  selectedParticipant.value = null;
}
function openDeleteParticipantConfirm(participant) {
  participantToDelete.value = participant;
  showDeleteParticipantConfirm.value = true;
}
async function deleteParticipant() {
  if (!participantToDelete.value) return;

  try {
    clearPageNotice();
    isDeletingParticipant.value = true;

    await deleteParticipantApi(
      event.value.id,
      participantToDelete.value.id
    );

    participants.value = participants.value.filter(
      (item) => item.id !== participantToDelete.value.id
    );
    await loadEventAnalytics();
    previewParticipants.value = previewParticipants.value.filter(
      (item) => item.id !== participantToDelete.value.id
    );

    showDeleteParticipantConfirm.value = false;
    participantToDelete.value = null;

    // showPageNotice("success", t('participantDeleted'));
  } catch (error) {
    console.error(error);
    // showPageNotice("error", error.message || t('failedToDeleteParticipant'));
  } finally {
    isDeletingParticipant.value = false;
  }
}
function closeDeleteParticipantConfirm() {
  showDeleteParticipantConfirm.value = false;
  participantToDelete.value = null;
}
function openCreateParticipantModal() {
  selectedParticipant.value = null;

  participantEditForm.value = {
    name: "",
    phoneNumber: "",
    jobTitle: "",
    academicResume: "",
    professionalResume: "",
    personalResume: "",
    iWantToMeet: "",
    photoUrl: "",
    linkedInUrl: "",
  };

  showEditParticipantModal.value = true;
}
async function createParticipant() {
  clearPageNotice();

  try {
    isCreatingParticipant.value = true;

    const data = await createParticipantApi(
      event.value.id,
      participantEditForm.value
    );

    const createdParticipant = data.participant;

    participants.value = [createdParticipant, ...participants.value];
await loadEventAnalytics(); 
    showEditParticipantModal.value = false;
    selectedParticipant.value = null;

    // showPageNotice("success", t('participantCreated'));

    if (event.value?.matchingStatus === "completed") {
      openParticipantRecalcModal(createdParticipant, "created");
    }
  } catch (error) {
    console.error(error);
    // showPageNotice("error", error.message || t("failedToCreateParticipant"));
  } finally {
    isCreatingParticipant.value = false;
  }
}
async function saveParticipantForm() {
  if (!validateParticipantForm()) return;

  if (selectedParticipant.value) {
    await saveParticipantEdit();
  } else {
    await createParticipant();
  }
}
function validateParticipantForm() {
  participantFormErrors.value = {
    name: "",
    phoneNumber: "",
    jobTitle: "",
    professionalResume: "",
    academicResume: "",
    personalResume: "",
    iWantToMeet: "",
  };

  participantFormGeneralError.value = "";

  let isValid = true;

  if (!participantEditForm.value.name.trim()) {
  participantFormErrors.value.name = t("nameRequired");
  isValid = false;
}

if (!participantEditForm.value.phoneNumber.trim()) {
  participantFormErrors.value.phoneNumber = t("phoneRequired");
  isValid = false;
}

if (!participantEditForm.value.jobTitle.trim()) {
  participantFormErrors.value.jobTitle = t("jobTitleRequired");
  isValid = false;
}

if (!participantEditForm.value.professionalResume.trim()) {
  participantFormErrors.value.professionalResume =
    t("professionalResumeRequired");
  isValid = false;
}

if (!participantEditForm.value.academicResume.trim()) {
  participantFormErrors.value.academicResume =
    t("academicResumeRequired");
  isValid = false;
}

if (!participantEditForm.value.personalResume.trim()) {
  participantFormErrors.value.personalResume =
    t("personalResumeRequired");
  isValid = false;
}

if (!participantEditForm.value.iWantToMeet.trim()) {
  participantFormErrors.value.iWantToMeet =
    t("fieldRequired");
  isValid = false;
}

if (!isValid) {
  participantFormGeneralError.value =
    t("fillRequiredFields");
}

  return isValid;
}
function showPageNotice(type, message) {
  pageNotice.value = { type, message };
}
function clearPageNotice() {
  pageNotice.value = { type: "", message: "" };
}
async function calculateMatchesForEvent() {
  try {
    clearPageNotice();
    isCalculatingMatches.value = true;

    // מיד עם הלחיצה
    event.value = {
      ...event.value,
      matchingStatus: "processing",
    };

    await calculateMatchesForEventApi(event.value.id);

    // מיד אחרי שהרוט חזר
    event.value = {
      ...event.value,
      matchingStatus: "generating matches",
    };

    // // showPageNotice("success", t("matchGenerationStartedSuccessfully"));
  } catch (error) {
    console.error(error);

    event.value = {
      ...event.value,
      matchingStatus: "failed",
    };

    // // showPageNotice("error", error.message || t("failedToStartMatchGeneration"));
  } finally {
    isCalculatingMatches.value = false;
  }
}
function openParticipantRecalcModal(participant, mode) {
  participantToRecalculate.value = participant;
  participantRecalcMode.value = mode;
  showParticipantRecalcModal.value = true;
}
async function handleParticipantRecalculation() {
  if (!participantToRecalculate.value) return;

  try {
    isRecalculatingParticipant.value = true;
    clearPageNotice();

    if (participantRecalcMode.value === "created") {
      await recalculateAddedParticipantMatchesApi(
        event.value.id,
        participantToRecalculate.value.id
      );
    } else if (participantRecalcMode.value === "updated") {
      await recalculateUpdatedParticipantMatchesApi(
        event.value.id,
        participantToRecalculate.value.id
      );
    }

    showParticipantRecalcModal.value = false;

    // showPageNotice(
    //   "success",
    //   t("participantRecalculationCompleted", {
    //     name: participantToRecalculate.value?.name || "participant"
    //   })
    // );

    participantToRecalculate.value = null;
    participantRecalcMode.value = "";
  } catch (error) {
    console.error(error);
    // showPageNotice(
    //   "error",
    //   t("failedToRecalculateParticipantMatches")
    // );
  } finally {
    isRecalculatingParticipant.value = false;
  }
}
async function downloadOriginalParticipantsFile() {
  try {
    clearPageNotice();

    if (!event.value?.id || !event.value?.participantsFile?.originalName) {
      // showPageNotice("error", t("noOriginalFileAvailable"));
      return;
    }

    await downloadParticipantsOriginalFileApi(
      event.value.id,
      event.value.participantsFile.originalName
    );
  } catch (error) {
    console.error(error);
    // // showPageNotice("error", error.message || t("failedToDownloadOriginalFile"));
  }
}
function normalizeExportValue(value) {
  if (value == null) return "";

  return String(value)
    .replace(/\r\n/g, " | ")
    .replace(/\n/g, " | ")
    .replace(/\r/g, " | ")
    .trim();
}
function escapeCsvValue(value) {
  const stringValue = normalizeExportValue(value);

  if (
    stringValue.includes(",") ||
    stringValue.includes('"') ||
    stringValue.includes("\n")
  ) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }

  return stringValue;
}

function exportParticipantsToCsv() {
  try {
    clearPageNotice();

    if (!participants.value.length) {
      // showPageNotice("error", t("noParticipantsAvailableToExport"));
      return;
    }

    const headers = [
  "Name",
  "Phone Number",
  "Job Title",
  "Status",
  "Is Online",
  "Source",
  "I Want To Meet",
  "Academic Resume",
  "Professional Resume",
  "Personal Resume",
  "Photo URL",
  "Row Number",
  "Created At",
  "Updated At",
];

    const rows = participants.value.map((participant) => [
  participant.name || "",
  participant.phoneNumber ? `="${participant.phoneNumber}"` : "",
  participant.jobTitle || "",
  participant.status === "pending" ? "Pending" : participant.status || "",
  participant.isOnline ? "Yes" : "No",
  participant.source === "manual" ? "Manual" : "File",
  participant.iWantToMeet || "",
  participant.academicResume || "",
  participant.professionalResume || "",
  participant.personalResume || "",
  participant.photoUrl || "",
  participant.linkedInUrl || "",
  participant.rowNumber ?? "",
  participant.createdAt || "",
  participant.updatedAt || "",
]);

    const csvContent = [
      headers.map(escapeCsvValue).join(","),
      ...rows.map((row) => row.map(escapeCsvValue).join(",")),
    ].join("\n");

    const BOM = "\uFEFF";

    const blob = new Blob([BOM + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");

    const safeEventName = (event.value?.name || "event")
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "_");

    a.href = url;
    const today = new Date().toISOString().slice(0, 10);
    a.download = `${safeEventName}_participants_${today}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    window.URL.revokeObjectURL(url);

    // showPageNotice("success", t("participantsExportedSuccessfully"));
  } catch (error) {
    console.error("Export participants failed:", error);
    // showPageNotice("error", t("failedToExportParticipants"));
  }
}

const eventAnalyticsLoading = ref(true); // 👈

async function loadEventAnalytics() {
  try {
    eventAnalyticsLoading.value = true;
    eventAnalytics.value = null;

    const data = await getEventAnalyticsApi(eventId);
    eventAnalytics.value = data.analytics || null;
  } catch (error) {
    console.error("Load event analytics failed:", error);
    eventAnalytics.value = null;
  } finally {
    eventAnalyticsLoading.value = false;
  }
}
onUnmounted(() => {
  if (eventRefreshInterval) {
    clearInterval(eventRefreshInterval);
  }
});
</script>

<template>
  <AdminLayout>
    <div class="event-details-page">
      <div class="page-header">
        <button class="back-btn" @click="$router.push('/admin/events')">
          ←{{ $t('backToEvents') }}
        </button>

        <div class="page-title-block">
          <h1>{{ $t('eventDetails') }}</h1>
          <p>{{ $t('eventDetailsSubtitle') }}</p>
        </div>
      </div>
      <div
        v-if="pageNotice.message"
        class="page-notice"
        :class="pageNotice.type === 'success' ? 'notice-success' : 'notice-error'"
      >
        {{ pageNotice.message }}
      </div>
      <p v-if="loading">{{ $t('loadingEvent') }}</p>
      <p v-else-if="errorMessage" class="error-message">{{ errorMessage }}</p>

      <div v-else-if="event" class="event-details-layout">
        <section class="event-main-card">
          <div class="card-header">
            <div class="card-title-wrap">
              <h2 v-if="!isEditing">{{ event.name }}</h2>
              <input
                v-else
                v-model="editForm.name"
                class="title-input"
                type="text"
:placeholder="$t('eventName')"              />
            </div>

            <div class="card-actions">
              <template v-if="!isEditing">
  <button
    class="icon-action-btn"
:title="$t('editEvent')"
    @click="isEditing = true"
  >
    ✎
  </button>

  <button
  class="icon-action-btn"
title="$t('generateQrCode')"
  @click="showQrModal = true"
>
  <QrCode :size="18" />
</button>

  <button
    class="icon-action-btn danger"
title="$t('deleteEvent')"
    @click="showDeleteConfirm = true"
  >
    🗑
  </button>
</template>

              <template v-else>
                <button class="save-btn" @click="updateEvent">
                  {{ $t('save') }}
                </button>

                <button class="cancel-btn" @click="cancelEdit">
                  {{ $t('cancel') }}
                </button>
              </template>
            </div>
          </div>

          <div v-if="!isEditing" class="details-grid">
            <div class="detail-item">
              <label>{{ $t('date') }}</label>
              <p>{{ event.date || "—" }}</p>
            </div>

            <div class="detail-item">
              <label>{{ $t('location') }}</label>
              <p>{{ event.location || "—" }}</p>
            </div>

            <div class="detail-item">
<div class="label-with-info">
  <label>{{ $t('status') }}</label>

  <div class="info-wrapper">
    <Info class="info-icon" :size="16" />

    <div class="tooltip">
      <p><strong>{{ $t('draft') }}</strong>{{ $t('draftDescription') }}</p>

      <p><strong>{{ $t('ready') }}</strong>{{ $t('readyDescription') }}</p>

      <p><strong>{{ $t('archived') }}</strong> {{ $t('archivedDescription') }}</p>
    </div>
  </div>
</div>
              <div class="status-switch">
                <button
  class="status-option"
  :class="{ active: event.status === 'draft', draft: event.status === 'draft' }"
  :disabled="event.matchingStatus === 'completed'"
  @click="updateStatus('draft')"
>
  {{ $t('draft') }}
</button>
               <button
  class="status-option"
  :class="{ active: event.status === 'Ready', Ready: event.status === 'Ready' }"
  disabled
>
  {{ $t('ready') }}
</button>

<button
  class="status-option"
  :class="{ active: event.status === 'archived', archived: event.status === 'archived' }"
  @click="updateStatus('archived')"
>
  {{ $t('archived') }}
</button>
              </div>
            </div>

            <div class="detail-item full-width">
              <label>{{ $t('description') }}</label>
              <p>{{ event.description || "—" }}</p>
            </div>

            <div class="detail-item full-width">
              <label>{{ $t('languages') }}</label>

              <p v-if="event.supportedLanguages?.length">
                {{ event.supportedLanguages.join(", ") }}
              </p>

              <p v-else>—</p>
            </div>
          </div>

          <div v-else class="details-grid">
            <div class="detail-item">
              <label>{{ $t('date') }}</label>
              <input v-model="editForm.date" type="date" />
            </div>

            <div class="detail-item">
              <label>{{ $t('location') }}</label>
              <input v-model="editForm.location" type="text" />
            </div>

            <div class="detail-item">
              <label>{{ $t('status') }}</label>
        <select v-model="editForm.status">
  <option value="draft">{{ $t('draft') }}</option>
  <option value="archived">{{ $t('archived') }}</option>
</select>
            </div>

            <div class="detail-item full-width">
              <label>{{ $t('supportedLanguages') }}</label>

              <div class="languages-grid">
                <label>
                  <input type="checkbox" value="he" v-model="editForm.supportedLanguages" />
                  {{ $t('hebrew') }}
                </label>

                <label>
                  <input type="checkbox" value="en" v-model="editForm.supportedLanguages" />
                  {{ $t('english') }}
                </label>

                <label>
                  <input type="checkbox" value="ar" v-model="editForm.supportedLanguages" />
                  {{ $t('arabic') }}
                </label>
              </div>
            </div>

            <div class="detail-item full-width">
              <label>{{ $t('description') }}</label>
              <textarea
                v-model="editForm.description"
                placeholder="Event description"
              ></textarea>
            </div>
          </div>
        </section>

<ParticipantsDataFileSection
  :event="event"
  :participants="participants"
  :participantsLoading="participantsLoading"
  :isUploadingParticipantsFile="isUploadingParticipantsFile"
  :isDeletingParticipantsFile="isDeletingParticipantsFile"
  :isProcessingParticipantsFile="isProcessingParticipantsFile"
  :formatDateTime="formatDateTime"
  :formatFileSize="formatFileSize"
  @process-file="processParticipantsFile"
@delete-file="showDeleteParticipantsFileConfirm = true"
  @view-participants="showParticipantsModal = true"
  @trigger-upload="triggerParticipantsFileUpload"
  :matchingLoading="isCalculatingMatches"
  @calculate-matches="calculateMatchesForEvent"
  @download-original-file="downloadOriginalParticipantsFile"
  @export-participants="exportParticipantsToCsv"
/>
<EventAnalyticsSection
  :event="event"
  :analytics="eventAnalytics"
  :loading="eventAnalyticsLoading" 
  :showHeader="true"
/>
        <input
          ref="participantsFileInput"
          type="file"
          accept=".csv,.xls,.xlsx"
          @change="handleParticipantsFileChange"
          style="display: none"
        />
      </div>
      <div v-if="showDeleteConfirm" class="modal-overlay">
        <div class="modal-card delete-modal">
         <h3>{{ $t('deleteEvent') }}</h3>
         <p>{{ $t('deleteEventConfirm') }}</p>

          <div class="modal-actions">
            <button class="cancel-btn" @click="showDeleteConfirm = false">
              {{ $t('cancel') }}
            </button>
            <button class="delete-btn" @click="deleteEvent">
              {{ $t('delete') }}
            </button>
          </div>
        </div>
      </div>
      <div v-if="showDeleteParticipantsFileConfirm" class="modal-overlay">
  <div class="modal-card delete-modal">
    <h3>{{ $t('deleteParticipantsFile') }}</h3>

    <p>
      {{ $t('deleteParticipantsFileConfirm') }}
    </p>

    <div class="modal-actions">
      <button
        class="cancel-btn"
        @click="showDeleteParticipantsFileConfirm = false"
      >
        {{ $t('cancel') }}
      </button>

      <button
        class="delete-btn"
        :disabled="isDeletingParticipantsFile"
        @click="deleteParticipantsFile"
      >
        {{ isDeletingParticipantsFile ? "Deleting..." : "Delete" }}
      </button>
    </div>
  </div>
</div>

<div v-if="showReplaceParticipantsFileConfirm" class="modal-overlay">
  <div class="modal-card delete-modal">
    <h3>{{ $t('replaceParticipantsFile') }}</h3>

    <p>
      {{ $t('replaceParticipantsFileConfirm') }}
    </p>

    <div class="modal-actions">
      <button
        class="cancel-btn"
        @click="cancelReplaceParticipantsFile"
      >
        {{ $t('cancel') }}
      </button>

      <button
        class="delete-btn"
        @click="confirmReplaceParticipantsFile"
      >
        {{ $t('replace') }}
      </button>
    </div>
  </div>
</div>
      <div v-if="showParticipantsPreview" class="modal-overlay">
        <div class="modal-card preview-modal">
          <h3>{{ $t('processedParticipantsPreview') }}</h3>
          <p>
            {{ $t('processedParticipantsPreviewConfirm') }}
          </p>

          <div v-if="previewParticipants.length" class="preview-list">
            <div
              v-for="participant in previewParticipants"
              :key="participant.id"
              class="preview-card"
            >
              <p><strong>Name:</strong> {{ participant.name || "—" }}</p>
              <p><strong>Phone:</strong> {{ participant.phoneNumber || "—" }}</p>
              <p><strong>Job Title:</strong> {{ participant.jobTitle || "—" }}</p>
              <p><strong>I want to meet:</strong> {{ participant.iWantToMeet || "—" }}</p>
              <p><strong>Academic Resume:</strong> {{ participant.academicResume || "—" }}</p>
              <p><strong>Professional Resume:</strong> {{ participant.professionalResume || "—" }}</p>
              <p><strong>Personal Resume:</strong> {{ participant.personalResume || "—" }}</p>
            </div>
          </div>

          <div v-else>
            <p>{{ $t('noPreviewData') }}</p>
          </div>

          <div class="modal-actions">
            <button class="cancel-btn" @click="showParticipantsPreview = false">
              {{ $t('close') }}
            </button>
          </div>
        </div>
      </div>
      <div v-if="showParticipantRecalcModal" class="modal-overlay">
        <div class="modal-card delete-modal">
            <h3>{{ $t('participantRecalculationRequired') }}</h3>
         <p>
  {{
    $t('participantRecalcMessage', {
      action: $t(participantRecalcMode === 'created' ? 'added' : 'updated'),
      name: participantToRecalculate?.name || $t('thisParticipant')
    })
  }}
</p>

          <div class="modal-actions">
           
            <button
              class="save-btn"
              @click="handleParticipantRecalculation"
              :disabled="isRecalculatingParticipant"
            >
              {{ isRecalculatingParticipant ? $t('recalculating') : $t('recalculateNow') }}
            </button>
          </div>
        </div>
      </div>
<ParticipantsModal
  :show="showParticipantsModal"
  :participants="participants"
  :filteredParticipants="filteredParticipants"
  :participantsSearch="participantsSearch"
  :participantsLoading="participantsLoading"
  @close="
    showParticipantsModal = false;
    participantsSearch = '';
  "
  @search="participantsSearch = $event"
  @edit="openEditParticipantModal"
  @delete="openDeleteParticipantConfirm"
  @create="openCreateParticipantModal"
/>
<EditParticipantModal
  :show="showEditParticipantModal"
  :selectedParticipant="selectedParticipant"
  :participantEditForm="participantEditForm"
  :participantFormErrors="participantFormErrors"
  :participantFormGeneralError="participantFormGeneralError"
  :isSavingParticipant="isSavingParticipant"
  :isCreatingParticipant="isCreatingParticipant"
  @close="closeEditParticipantModal"
  @save="saveParticipantForm"
  @update:name="participantEditForm.name = $event"
  @update:phoneNumber="participantEditForm.phoneNumber = $event"
  @update:jobTitle="participantEditForm.jobTitle = $event"
  @update:academicResume="participantEditForm.academicResume = $event"
  @update:professionalResume="participantEditForm.professionalResume = $event"
  @update:personalResume="participantEditForm.personalResume = $event"
  @update:iWantToMeet="participantEditForm.iWantToMeet = $event"
  @update:photoUrl="participantEditForm.photoUrl = $event"
  @update:linkedInUrl="participantEditForm.linkedInUrl = $event"
/>
<DeleteParticipantConfirmModal
  :show="showDeleteParticipantConfirm"
  :participant="participantToDelete"
  :isDeletingParticipant="isDeletingParticipant"
  @close="closeDeleteParticipantConfirm"
  @confirm="deleteParticipant"
/>
<EventQrModal
  :show="showQrModal"
  :event="event"
  @close="showQrModal = false"
/>
    </div>
  </AdminLayout>
</template>


<style scoped>
.event-details-page h1 {
  margin: 0;
  color: #1f3b2d;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}
.card-title-wrap {
  flex: 1;
  min-width: 220px;
}
.card-title-wrap h2 {
  margin: 0;
  color: #234532;
}
.card-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  align-items: center;
}
.details-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}
.detail-item {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}
.detail-item.full-width {
  grid-column: 1 / -1;
}
.detail-item label {
  font-weight: 600;
  color: #234532;
}
.detail-item p {
  margin: 0;
  color: #4f5f57;
  line-height: 1.5;
}
.title-input,
.detail-item input,
.detail-item select,
.detail-item textarea {
  padding: 0.85rem 1rem;
  border: 1px solid #d5ddd8;
  border-radius: 12px;
  font-size: 1rem;
  width: 100%;
  box-sizing: border-box;
  outline: none;
}
.detail-item textarea {
  min-height: 120px;
  resize: vertical;
}
.edit-btn,
.save-btn,
.cancel-btn {
  padding: 0.85rem 1.1rem;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
}
.edit-btn,
.save-btn {
  background: #2e8b57;
  color: white;
}
.cancel-btn {
  background: #e7ece9;
  color: #234532;
}
.event-secondary-card h3 {
  margin-top: 0;
  color: #234532;
}
.event-secondary-card p {
  margin-bottom: 0;
  color: #5f6f66;
}
.error-message {
  color: #c0392b;
}
@media (max-width: 700px) {
  .details-grid {
    grid-template-columns: 1fr;
  }
}
.event-details-page {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 2rem;
}
.page-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.6rem;
}
.page-title-block h1 {
  margin: 0;
  color: #1f3b2d;
}
.page-title-block p {
  margin: 0;
  color: #5f6f66;
  font-size: 0.98rem;
}
.back-btn {
  background: none;
  border: none;
  padding: 0;
  color: #2e8b57;
  font-weight: 600;
  cursor: pointer;
  font-size: 0.95rem;
}
.back-btn:hover {
  text-decoration: underline;
}
.event-details-layout {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.event-main-card,
.event-secondary-card {
  background: white;
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
}
.status-badge.draft {
  background: #f3f4f6;
  color: #4b5563;
}
.status-badge.Ready {
  background: #dcfce7;
  color: #166534;
}
.status-badge.archived {
  background: #fee2e2;
  color: #991b1b;
}
.delete-btn {
  background: #991b1b;
  color: white;
  border: 1px solid #f1caca;
  padding: 0.85rem 1.1rem;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
}
.card-actions button {
  min-width: 96px;
}
.status-switch {
  display: inline-flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.status-option {
  border: none;
  background: #e5e7eb;
  color: #4b5563;
  padding: 0.55rem 0.9rem;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}
.status-option.active.draft {
  background: #facc15;
  color: #3f3f1a;
}
.status-option.active.Ready {
  background: #22c55e;
  color: white;
}
.status-option.active.archived {
  background: #ef4444;
  color: white;
}
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 2000;
}
.modal-card {
  width: 100%;
  max-width: 420px;
  background: white;
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.18);
}
.delete-modal {
  max-width: 420px;
}
.languages-grid {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}
.languages-grid label {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.9rem;
}
.participants-list {
  display: grid;
  gap: 1rem;
}
.participant-card {
  border: 1px solid #dfe6e2;
  border-radius: 14px;
  padding: 1rem;
  background: #fafcfb;
}
.participant-card p {
  margin: 0 0 0.45rem 0;
}
.preview-modal {
  max-width: 720px;
}
.preview-list {
  display: grid;
  gap: 0.75rem;
  margin-top: 1rem;
  max-height: 420px;
  overflow-y: auto;
}
.preview-card {
  border: 1px solid #dfe6e2;
  border-radius: 12px;
  padding: 0.9rem;
  background: #fafcfb;
}
.preview-card p {
  margin: 0 0 0.35rem 0;
}
button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.page-notice {
  padding: 0.9rem 1rem;
  border-radius: 12px;
  font-weight: 600;
}
.notice-success {
  background: #dcfce7;
  color: #166534;
  border: 1px solid #bbf7d0;
}
.notice-error {
  background: #fee2e2;
  color: #991b1b;
  border: 1px solid #fecaca;
}
.icon-action-btn {
  width: 42px;
  height: 42px;
  border: none;
  border-radius: 12px;
  background: #eef4f0;
  color: #234532;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: 0.2s ease;
}

.icon-action-btn:hover {
  background: #e1ece5;
  transform: translateY(-1px);
}

.icon-action-btn.qr {
  font-size: 13px;
  letter-spacing: 0.02em;
}

.icon-action-btn.danger {
  background: #fde8e8;
  color: #991b1b;
}

.icon-action-btn.danger:hover {
  background: #f8d7d7;
}

.icon-action-btn svg {
  transition: transform 0.2s ease;
}

.icon-action-btn:hover svg {
  transform: scale(1.1);
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

@media (max-width: 700px) {
  .event-details-page {
    padding: 0;
    gap: 1rem;
  }

  .page-header {
    gap: 0.45rem;
  }

  .page-title-block h1 {
    font-size: 2rem;
  }

  .page-title-block p {
    font-size: 0.95rem;
  }

  .event-main-card,
  .event-secondary-card {
    width: 100%;
    border-radius: 16px;
    padding: 14px;

  }

  .card-header {
    flex-direction: column;
    gap: 1rem;
  }

  .card-title-wrap {
    min-width: 0;
    width: 100%;
  }

  .card-title-wrap h2 {
    font-size: 1.4rem;
  }

  .card-actions {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.6rem;

  }

  .card-actions button,
  .icon-action-btn {
    width: 100%;
    min-width: 0;
  }

  .details-grid {
    grid-template-columns: 1fr;
    gap: 0.8rem;
  }

  .detail-item p,
  .detail-item input,
  .detail-item select,
  .detail-item textarea {
    font-size: 0.95rem;
  }

  .status-switch {
    grid-template-columns: 1fr;
     display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .status-option {
    padding: 0.55rem 0.75rem;
      font-size: 13px;
    width: auto;
    min-width: 90px;
  }

  .status-switch {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}


  .participants-list {
    gap: 0.75rem;
  }

  .participant-card {
    padding: 0.85rem;
    border-radius: 12px;
  }

  .modal-card {
    max-width: 100%;
    padding: 1rem;
    border-radius: 16px;
    max-height: 90dvh;
    overflow-y: auto;
  }

  .preview-modal {
    max-width: 100%;
  }

  .modal-actions {
    flex-direction: column;
  }

  .cancel-btn,
  .save-btn,
  .delete-btn {
    width: 100%;
  }

  .file-stage {
  padding: 12px;
  font-size: 14px;
    min-height: 50px;

}

.participants-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.file-info-grid {
  grid-template-columns: 1fr;
}

}

.label-with-info {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.info-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.info-icon {
  color: #7b8d84;
  cursor: help;
  transition: color 0.2s ease;
}

.info-wrapper:hover .info-icon {
  color: #2e8b57;
}

.tooltip {
  position: absolute;
  left: 100%;
  top: 50%;
  transform: translateY(-50%);
  margin-left: 10px;

  width: 280px;
  padding: 14px 16px;

  background: #1e293b;
  color: white;
  color: #ffffff;

  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,.25);

  opacity: 0;
  visibility: hidden;

  transition: all .2s ease;

  z-index: 1000;
}


.tooltip p,
.tooltip li,
.tooltip strong,
.tooltip ul,
.tooltip ol {
  color: #ffffff !important;
}
.info-wrapper:hover .tooltip {
  opacity: 1;
  visibility: visible;
}
</style>