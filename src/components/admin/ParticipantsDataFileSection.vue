<script setup>
import { computed } from "vue";
import { Info } from "lucide-vue-next";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const props = defineProps({
  event: {
    type: Object,
    default: null,
  },
  participants: {
    type: Array,
    default: () => [],
  },
  participantsLoading: Boolean,
  isUploadingParticipantsFile: Boolean,
  isDeletingParticipantsFile: Boolean,
  matchingLoading: Boolean,
  formatDateTime: {
    type: Function,
    required: true,
  },
  formatFileSize: {
    type: Function,
    required: true,
  },
  isProcessingParticipantsFile: Boolean,
});

const emit = defineEmits([
  "process-file",
  "delete-file",
  "view-participants",
  "trigger-upload",
  "calculate-matches",
  "download-original-file",
  "export-participants",
]);

const hasFile = computed(() => {
  return !!props.event?.participantsFile?.originalName;
});

const isProcessed = computed(() => {
  return (props.event?.participantsImport?.processedRows ?? 0) > 0;
});

const hasParticipants = computed(() => {
  return props.participants.length > 0;
});

const isMatchingCompleted = computed(() => {
  return props.event?.matchingStatus === "completed";
});

const importStatusLabel = computed(() => {
  const status = props.event?.participantsImport?.status || "not_started";

  if (status === "processing") return t("processing");
  if (status === "completed") return t("completed");
  if (status === "failed") return t("failed");
  return t("notStarted");
});

const matchingStatusLabel = computed(() => {
  const status = props.event?.matchingStatus || "pending";

  if (status === "processing") return t("processing");
  if (status === "generating matches") return t("generatingMatches");
  if (status === "completed") return t("completed");
  if (status === "failed") return t("failed");
  return t("pending");
});

const importStatusClass = computed(() => {
  const status = props.event?.participantsImport?.status || "not_started";

  if (status === "processing") return "warning";
  if (status === "completed") return "success";
  if (status === "failed") return "danger";
  return "neutral";
});

const matchingStatusClass = computed(() => {
  const status = props.event?.matchingStatus || "pending";

  if (status === "processing") return "warning";
  if (status === "completed") return "success";
  if (status === "failed") return "danger";
  return "neutral";
});

const uploadState = computed(() => {
  if (props.isUploadingParticipantsFile) return "loading";
  if (hasFile.value) return "completed";
  return "active";
});

const processState = computed(() => {
  if (!hasFile.value) return "disabled";

  if (
    props.isProcessingParticipantsFile ||
    props.event?.participantsImport?.status === "processing"
  ) {
    return "loading";
  }

  if (isProcessed.value) return "completed";
  return "active";
});

const viewState = computed(() => {
  if (!isProcessed.value) return "disabled";
  if (props.participantsLoading) return "loading";
  if (hasParticipants.value) return "active";
  return "disabled";
});

const generateState = computed(() => {
  if (!hasParticipants.value) return "disabled";

  if (
    props.matchingLoading ||
    props.event?.matchingStatus === "processing" ||
    props.event?.matchingStatus === "generating matches"
  ) {
    return "loading";
  }

  if (isMatchingCompleted.value) return "completed";
  return "active";
});

const uploadLabel = computed(() => {
  if (uploadState.value === "loading") return t("uploading");
  if (uploadState.value === "completed") return t("uploaded");
  return t("upload");
});

const processLabel = computed(() => {
  if (processState.value === "loading") return t("processing");
  if (processState.value === "completed") return t("processed");
  return t("process");
});

const viewLabel = computed(() => {
  if (viewState.value === "loading") return t("loading");
  return t("view");
});

const generateLabel = computed(() => {
  if (generateState.value === "loading") {
    return `${t("generating")} (${props.event?.ProgressPercent ?? 0}%)`;
  }

  if (generateState.value === "completed") {
    return t("generated");
  }

  return t("generateMatches");
});

function handleUploadClick() {
  if (uploadState.value === "loading") return;
  emit("trigger-upload");
}

function handleProcessClick() {
  if (processState.value !== "active") return;
  emit("process-file");
}

function handleViewClick() {
  if (viewState.value !== "active") return;
  emit("view-participants");
}

function handleGenerateClick() {
  if (generateState.value !== "active") return;
  emit("calculate-matches");
}
</script>
<template>
  <section class="event-secondary-card file-workflow-card">
    <div class="workflow-header">
      <div class="file-thumbnail">
        <div class="file-icon">📄</div>
      </div>

      <div class="workflow-header-text">
        <div class="section-title">
          <h3>{{ $t('participantsDataFile') }}</h3>

          <div class="info-wrapper">
            <Info class="info-icon" :size="16" />

            <div class="tooltip">
              <p>{{ $t('participantsFileTooltipIntro') }}</p>
              <p>{{ $t('participantsFileTooltipColumns') }}</p>

              <ul>
                <li>{{ $t('name') }}</li>
                <li>{{ $t('phoneNumber') }}</li>
                <li>{{ $t('jobTitle') }}</li>
                <li>{{ $t('academicResume') }}</li>
                <li>{{ $t('professionalResume') }}</li>
                <li>{{ $t('personalResume') }}</li>
                <li>{{ $t('iWantToMeet') }}</li>
                <li>{{ $t('photoUrl') }}</li>
                <li>{{ $t('linkedIn') }}</li>
              </ul>

              <p><strong>{{ $t('workflow') }}:</strong></p>

              <ol>
                <li>{{ $t('uploadFile') }}</li>
                <li>{{ $t('processFile') }}</li>
                <li>{{ $t('generateMatches') }}</li>
              </ol>

              <p>{{ $t('generateBeforeProcessNotPossible') }}</p>
            </div>
          </div>
        </div>

        <p class="workflow-subtitle">
          {{ $t('participantsWorkflowSubtitle') }}
        </p>

        <div v-if="event?.participantsFile" class="file-name-row">
          <button
            class="file-name-button"
            type="button"
            :title="$t('downloadOriginalFile')"
            @click="$emit('download-original-file')"
          >
            {{ event.participantsFile.originalName }}
          </button>
        </div>
      </div>

      <div v-if="event?.participantsFile" class="workflow-top-actions">
        <button
          class="icon-btn"
          :title="$t('replaceParticipantsFileTooltip')"
          @click="$emit('trigger-upload')"
        >
          ↻
        </button>

        <button
          class="icon-btn danger"
          :title="$t('deleteParticipantsFileTooltip')"
          @click="$emit('delete-file')"
          :disabled="isDeletingParticipantsFile"
        >
          🗑
        </button>
      </div>
    </div>

    <div class="workflow-steps">
      <button class="step-chip" :class="uploadState" @click="handleUploadClick">
        <span>{{ uploadLabel }}</span>
      </button>

      <button class="step-chip" :class="processState" @click="handleProcessClick">
        <span>{{ processLabel }}</span>
      </button>

      <button class="step-chip" :class="generateState" @click="handleGenerateClick">
        <span>{{ generateLabel }}</span>
      </button>
    </div>

    <div class="workflow-secondary-actions">
      <button
        class="secondary-link-btn"
        @click="$emit('view-participants')"
        :disabled="!participants.length || participantsLoading || !isProcessed"
      >
        {{
          participantsLoading
            ? $t('loadingParticipants')
            : `${$t('viewParticipants')} (${participants.length})`
        }}
      </button>

      <button
        class="secondary-link-btn"
        @click="$emit('export-participants')"
        :disabled="!participants.length || participantsLoading"
      >
        {{ $t('exportParticipants') }}
      </button>
    </div>

    <div v-if="event?.participantsFile" class="file-sections">
      <div class="info-section">
        <h4>{{ $t('fileInfo') }}</h4>

        <div class="info-row">
          <span class="label">{{ $t('currentFile') }}</span>
          <span class="value">{{ event.participantsFile.originalName }}</span>
        </div>

        <div class="info-row">
          <span class="label">{{ $t('uploadedAt') }}</span>
          <span class="value">
            {{ formatDateTime(event.participantsFile.uploadedAt) }}
          </span>
        </div>

        <div class="info-row">
          <span class="label">{{ $t('size') }}</span>
          <span class="value">
            {{ formatFileSize(event.participantsFile.size) }}
          </span>
        </div>
      </div>

      <div class="info-section">
        <h4>{{ $t('processingStatus') }}</h4>

        <div class="info-row">
          <span class="label">{{ $t('importStatus') }}</span>
          <span class="status-pill" :class="importStatusClass">
            {{ importStatusLabel }}
          </span>
        </div>

        <div class="info-row">
          <span class="label">{{ $t('matchingStatus') }}</span>
          <span class="status-pill" :class="matchingStatusClass">
            {{ matchingStatusLabel }}
          </span>
        </div>

        <div class="info-row">
          <span class="label">{{ $t('totalRows') }}</span>
          <span class="value">{{ event.participantsImport?.totalRows ?? 0 }}</span>
        </div>

        <div class="info-row">
          <span class="label">{{ $t('processedRows') }}</span>
          <span class="value">{{ event.participantsImport?.processedRows ?? 0 }}</span>
        </div>

        <div class="info-row">
          <span class="label">{{ $t('failedRows') }}</span>
          <span class="value">{{ event.participantsImport?.failedRows ?? 0 }}</span>
        </div>
      </div>
    </div>

    <div v-else class="participants-file-empty">
      <p>{{ $t('noParticipantsFileUploaded') }}</p>
      <p class="empty-subtitle">
        {{ $t('uploadParticipantsFileFirst') }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.file-workflow-card {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.workflow-header {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.file-thumbnail {
  width: 58px;
  height: 58px;
  border-radius: 16px;
  background: #f1f6f3;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.file-icon {
  font-size: 24px;
}

.workflow-header-text {
  flex: 1;
  min-width: 0;
}

.workflow-header-text h3 {
  margin: 0;
  color: #234532;
}

.workflow-subtitle {
  margin: 6px 0 0;
  color: #5f6f66;
  font-size: 0.95rem;
}

.file-name-row {
  margin-top: 10px;
}

.file-name {
  display: inline-block;
  font-weight: 700;
  color: #173524;
  word-break: break-word;
}

.workflow-top-actions {
  display: flex;
  gap: 8px;
}

.icon-btn {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 12px;
  background: #eef4f0;
  color: #234532;
  cursor: pointer;
  font-size: 16px;
  font-weight: 700;
}

.icon-btn:hover {
  background: #e1ece5;
}

.icon-btn.danger {
  background: #fde8e8;
  color: #991b1b;
}

.icon-btn.danger:hover {
  background: #f8d7d7;
}

.workflow-steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(120px, 1fr));
  gap: 10px;
}

.step-chip {
  min-height: 48px;
  padding: 10px 14px;
  border: none;
  border-radius: 999px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: 0.2s ease;
}

.step-chip.active {
  background: #2e8b57;
  color: white;
}

.step-chip.loading {
  background: #fff4cc;
  color: #8a6d00;
}

.step-chip.completed {
  background: #dcfce7;
  color: #166534;
}

.step-chip.disabled {
  background: #f3f4f6;
  color: #9ca3af;
  cursor: not-allowed;
}

.file-sections {
  display: grid;
  grid-template-columns: repeat(2, minmax(260px, 1fr));
  gap: 20px;
}

.info-section {
  background: #f8faf8;
  border: 1px solid #e7ece8;
  border-radius: 18px;
  padding: 18px;
}

.info-section h4 {
  margin: 0 0 14px;
  color: #234532;
}

.info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #edf1ee;
}

.info-row:last-child {
  border-bottom: none;
}

.label {
  color: #6b7a71;
  font-size: 14px;
}

.value {
  color: #173524;
  font-size: 14px;
  font-weight: 600;
  text-align: right;
  word-break: break-word;
}

.status-pill {
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}

.status-pill.neutral {
  background: #eef1ef;
  color: #5f6f65;
}

.status-pill.warning {
  background: #fff4cc;
  color: #8a6d00;
}

.status-pill.success {
  background: #dcfce7;
  color: #166534;
}

.status-pill.danger {
  background: #fee2e2;
  color: #991b1b;
}

.participants-file-empty {
  padding: 16px 18px;
  border-radius: 16px;
  background: #f8faf8;
  border: 1px dashed #d8e1db;
}

.participants-file-empty p {
  margin: 0;
  color: #5f6f66;
}

.empty-subtitle {
  margin-top: 6px !important;
  font-size: 0.92rem;
}

.workflow-footer {
  display: flex;
  justify-content: flex-start;
}

.secondary-link-btn {
  padding: 0.85rem 1.1rem;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  background: #eef4f0;
  color: #234532;
}

.secondary-link-btn:disabled,
.icon-btn:disabled,
.step-chip:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 900px) {
  .file-sections {
    grid-template-columns: 1fr;
  }

  .workflow-steps {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .workflow-header {
    flex-direction: column;
  }

  .workflow-top-actions {
    align-self: flex-end;
  }

  .workflow-steps {
    grid-template-columns: 1fr;
  }
}
.workflow-secondary-actions {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-top: -4px;
  flex-wrap: wrap;
}

.file-name-button {
  border: none;
  background: transparent;
  padding: 0;
  margin: 0;
  font: inherit;
  font-weight: 700;
  color: #173524;
  cursor: pointer;
  text-align: left;
}

.file-name-button:hover {
  text-decoration: underline;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-icon {
  color: #7b8d84;
  cursor: help;
  flex-shrink: 0;
  transition: color 0.2s ease;
}

.info-wrapper:hover .info-icon {
  color: #2e8b57;
}

.tooltip {
  position: absolute;
  top: 24px;
  left: -20px;

  width: 360px;
  max-width: 90vw;

  background: #1f2937;
  color: white;

  padding: 14px;
  border-radius: 10px;

  font-size: 13px;
  line-height: 1.45;
  font-weight: 400;

  opacity: 0;
  visibility: hidden;
  pointer-events: none;

  transition: 0.2s ease;
  z-index: 5000;
}

.info-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.info-wrapper:hover .tooltip {
  opacity: 1;
  visibility: visible;
}

.action-with-info {
  display: flex;
  align-items: center;
  gap: 6px;
}

</style>