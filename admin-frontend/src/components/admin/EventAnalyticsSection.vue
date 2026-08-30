<script setup>
const props = defineProps({
  event: {
    type: Object,
    default: null,
  },
  analytics: {
    type: Object,
    default: null,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  showHeader: {
    type: Boolean,
    default: true,
  },
});
import { Info } from "lucide-vue-next";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
</script>
<template>
  <section class="event-secondary-card analytics-card">
    <div v-if="showHeader" class="analytics-header">
      <div>
        <h3>{{ t('eventAnalytics') }}</h3>
        <p>{{ t('eventAnalyticsSubtitle') }}</p>
      </div>

      <span v-if="event?.status" class="event-status-pill" :class="event.status">
        {{ event.status }}
      </span>
    </div>

    <div v-if="loading" class="analytics-loading">
      {{ t('loadingAnalytics') }}
    </div>

    <div v-else-if="!analytics && !loading" class="analytics-empty">
      {{ t('noAnalyticsAvailable') }}
    </div>

    <div v-else class="kpi-grid">
      <div class="kpi-card">
        <p class="kpi-label">
          {{ t('totalParticipants') }}
          <span class="info-wrapper">
            <Info class="info-icon" :size="14" />
            <span class="tooltip">{{ t('participantsTooltip') }}</span>
          </span>
        </p>
        <h2 class="kpi-value">{{ analytics.totalParticipants }}</h2>
      </div>

      <div class="kpi-card">
        <p class="kpi-label">
          {{ t('arrivedParticipants') }}
          <span class="info-wrapper">
            <Info class="info-icon" :size="14" />
            <span class="tooltip">{{ t('arrivedParticipantsTooltip') }}</span>
          </span>
        </p>
        <h2 class="kpi-value">{{ analytics.arrivedParticipants }}</h2>
      </div>

      <div class="kpi-card circle-kpi-card">
        <p class="kpi-label">
          {{ t('arrivalRate') }}
          <span class="info-wrapper">
            <Info class="info-icon" :size="14" />
            <span class="tooltip">{{ t('arrivalRateTooltip') }}</span>
          </span>
        </p>

        <div
          class="progress-circle"
          :style="{ background: `conic-gradient(#2f8f5b ${analytics.arrivalRate}%, #eef2ef 0%)` }"
        >
          <div class="progress-circle-inner">
            {{ analytics.arrivalRate }}%
          </div>
        </div>
      </div>

      <div class="kpi-card">
        <p class="kpi-label">
          {{ t('activeUsers') }}
          <span class="info-wrapper">
            <Info class="info-icon" :size="14" />
            <span class="tooltip">{{ t('activeUsersTooltip') }}</span>
          </span>
        </p>

        <h2 class="kpi-value">{{ analytics.activeUsersCount }}</h2>

        <div class="rate-bar">
          <div
            class="rate-fill online"
            :style="{ width: `${analytics.activeUsersRate}%` }"
          ></div>
        </div>

        <p class="kpi-sub">
          {{ analytics.activeUsersRate }}% {{ t('ofArrivedParticipants') }}
        </p>
      </div>

<div class="kpi-card engagement-card full-span">
  <p class="kpi-label">
    {{ t('engagementBreakdown') }}
  </p>

  <!-- Total Interactions -->
  <p class="engagement-section-title">
    {{ t('totalInteractions') }}
    <span class="info-wrapper">
      <Info class="info-icon" :size="14" />
      <span class="tooltip">{{ t('totalInteractionsTooltip') }}</span>
    </span>
  </p>

  <div class="engagement-item">
    <div class="engagement-head">
      <span>{{ t('saved') }}</span>
      <strong>{{ analytics.totals.saved }}</strong>
    </div>

    <div class="rate-bar">
      <div
        class="rate-fill saved"
        :style="{
          width: `${(analytics.totals.saved / Math.max(analytics.totals.totalInteractions, 1)) * 100}%`
        }"
      ></div>
    </div>
  </div>

  <div class="engagement-item">
    <div class="engagement-head">
      <span>{{ t('met') }}</span>
      <strong>{{ analytics.totals.met }}</strong>
    </div>

    <div class="rate-bar">
      <div
        class="rate-fill met"
        :style="{
          width: `${(analytics.totals.met / Math.max(analytics.totals.totalInteractions, 1)) * 100}%`
        }"
      ></div>
    </div>
  </div>

  <div class="engagement-item">
    <div class="engagement-head">
      <span>{{ t('skipped') }}</span>
      <strong>{{ analytics.totals.skipped }}</strong>
    </div>

    <div class="rate-bar">
      <div
        class="rate-fill skipped"
        :style="{
          width: `${(analytics.totals.skipped / Math.max(analytics.totals.totalInteractions, 1)) * 100}%`
        }"
      ></div>
    </div>
  </div>

  <div class="engagement-item">
    <div class="engagement-head">
      <span>{{ t('total') }}</span>
      <strong>{{ analytics.totals.totalInteractions }}</strong>
    </div>

    <div class="rate-bar">
      <div class="rate-fill online" style="width: 100%"></div>
    </div>
  </div>

  <div class="engagement-divider"></div>

  <!-- Average per arrived participant -->
  <p class="engagement-section-title">
    {{ t('averagePerArrivedParticipant') }}
    <span class="info-wrapper">
      <Info class="info-icon" :size="14" />
      <span class="tooltip">{{ t('averagePerParticipantTooltip') }}</span>
    </span>
  </p>

  <div class="engagement-totals">
    <span class="engagement-total-pill saved-pill">
      {{ t('saved') }} {{ analytics.averages.savedPerParticipant }}
    </span>

    <span class="engagement-total-pill met-pill">
      {{ t('met') }} {{ analytics.averages.metPerParticipant }}
    </span>

    <span class="engagement-total-pill skipped-pill">
      {{ t('skipped') }} {{ analytics.averages.skippedPerParticipant }}
    </span>

    <span class="engagement-total-pill neutral-pill">
      {{ t('total') }} {{ analytics.averages.totalInteractionsPerParticipant }}
    </span>
  </div>
</div>
    </div>
  </section>
</template>

<style scoped>
.analytics-card {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.analytics-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  flex-wrap: wrap;
}

.analytics-header h3 {
  margin: 0;
  color: #234532;
}

.analytics-header p {
  margin: 0.35rem 0 0;
  color: #5f6f66;
}

.event-status-pill {
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  text-transform: capitalize;
  white-space: nowrap;
}

.event-status-pill.draft {
  background: #fff4cc;
  color: #b38f00;
}

.event-status-pill.Ready {
  background: #d9f7e6;
  color: #1f7a4d;
}

.event-status-pill.archived {
  background: #eef1ef;
  color: #6b7a71;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(180px, 1fr));
  gap: 18px;
}

.kpi-card {
  background: white;
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.06);
}

.full-span {
  grid-column: 1 / -1;
}

.kpi-label {
  margin: 0 0 10px;
  color: #6b7a71;
  font-size: 14px;
  font-weight: 600;
}

.kpi-value {
  margin: 0;
  color: #173524;
  font-size: 32px;
  font-weight: 700;
}

.kpi-sub {
  margin-top: 12px;
  color: #7a8c81;
  font-size: 13px;
}

.rate-bar {
  margin-top: 16px;
  width: 100%;
  height: 10px;
  background: #eef2ef;
  border-radius: 999px;
  overflow: hidden;
}

.rate-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.3s ease;
}

.rate-fill.online {
  background: linear-gradient(90deg, #8fd3a8, #2f8f5b);
}

.rate-fill.saved {
  background: linear-gradient(90deg, #c8e6ff, #4d9de0);
}

.rate-fill.met {
  background: linear-gradient(90deg, #cfeccf, #3aa76d);
}

.rate-fill.skipped {
  background: linear-gradient(90deg, #ffd4d4, #d96b6b);
}

.circle-kpi-card {
  display: flex;
  flex-direction: column;
}

.progress-circle {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 18px;
  align-self: center;
}

.progress-circle-inner {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 700;
  color: #173524;
}

.engagement-card {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.engagement-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.engagement-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 15px;
  color: #173524;
}

.engagement-head strong {
  font-size: 22px;
  font-weight: 700;
}

.engagement-section-title {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  color: #6b7a71;
}

.engagement-divider {
  height: 1px;
  background: #e7ece8;
  margin: 4px 0 2px;
}

.engagement-totals {
  margin-top: 8px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.engagement-total-pill {
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
}

.saved-pill {
  background: #e8f3ff;
  color: #4d9de0;
}

.met-pill {
  background: #e3f5e8;
  color: #3aa76d;
}

.skipped-pill {
  background: #fde8e8;
  color: #d96b6b;
}

.neutral-pill {
  background: #eef1ef;
  color: #516057;
}

@media (max-width: 900px) {
  .kpi-grid {
    grid-template-columns: 1fr;
  }

  .full-span {
    grid-column: auto;
  }
}

.analytics-loading,
.analytics-empty {
  padding: 40px;
  text-align: center;
  color: #6b7a71;
  font-weight: 600;
}


.info-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
  margin-left: 6px;
}

.info-icon {
  color: #8a9b91;
  cursor: pointer;
}

.tooltip {
  position: absolute;
  bottom: 125%;
  left: 50%;
  transform: translateX(-50%);

  width: 260px;
  padding: 12px 14px;

  background: #1e293b;
  color: #fff;

  border-radius: 10px;
  font-size: 13px;
  line-height: 1.5;

  opacity: 0;
  visibility: hidden;
  transition: all 0.2s ease;

  z-index: 1000;
}

.info-wrapper:hover .tooltip {
  opacity: 1;
  visibility: visible;
}
</style>