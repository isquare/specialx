<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  ShieldCheck,
  CalendarPlus,
  Users,
  Mail,
  Send,
  Trash2,
  ExternalLink,
  RotateCcw,
  CheckCircle2,
  Clock,
  ArrowLeft,
  Plus,
  Minus,
  Sparkles,
} from 'lucide-vue-next'
import EmailPreviewModal from '../components/EmailPreviewModal.vue'
import {
  PRODUCT,
  state,
  addSchedule,
  updateSchedule,
  deleteSchedule,
  getScheduleBookedCount,
  getScheduleRemaining,
  getScheduleGenderStats,
  getScheduleById,
  sendPaymentEmail,
  sendPaymentEmailsForSchedule,
  resetDemoData,
  computePaymentOpenDate,
  formatKoreanDate,
  formatCurrency,
  showToast,
} from '../store/specialXStore'

const router = useRouter()

// Form state for adding a new schedule
const newDate = ref('2027-02-12')
const newTime = ref('20:00')
const newCapacity = ref(12)
const newPrice = ref(89000)
const newPaymentOpenDate = ref(computePaymentOpenDate('2027-02-12'))
const newEdition = ref('Private Lounge Edition')

watch(newDate, (val) => {
  if (val) {
    newPaymentOpenDate.value = computePaymentOpenDate(val)
  }
})

// Filters for reservation list
const filterScheduleId = ref('all')
const filterStatus = ref('all')
const activeSection = ref('schedules') // mobile friendly tab toggle, both visible or switched cleanly
const previewMail = ref(null)

// KPI stats
const stats = computed(() => {
  const totalSchedules = state.schedules.length
  const totalReservations = state.reservations.length
  const waitingMail = state.reservations.filter((r) => r.status === 'pre_registered').length
  const paidCount = state.reservations.filter((r) => r.status === 'paid').length
  return { totalSchedules, totalReservations, waitingMail, paidCount }
})

const sortedSchedules = computed(() =>
  [...state.schedules].sort((a, b) => a.date.localeCompare(b.date))
)

const filteredReservations = computed(() => {
  return state.reservations.filter((r) => {
    if (filterScheduleId.value !== 'all' && r.scheduleId !== filterScheduleId.value) return false
    if (filterStatus.value !== 'all' && r.status !== filterStatus.value) return false
    return true
  })
})

function handleAddSchedule() {
  if (!newDate.value) {
    showToast('날짜를 선택해주세요.')
    return
  }
  addSchedule({
    date: newDate.value,
    time: newTime.value,
    capacity: newCapacity.value,
    price: newPrice.value,
    paymentOpenDate: newPaymentOpenDate.value,
    edition: newEdition.value,
  })

  // Advance suggested next date by +7 days for convenient multi-entry
  const d = new Date(`${newDate.value}T00:00:00`)
  if (!Number.isNaN(d.getTime())) {
    d.setDate(d.getDate() + 7)
    newDate.value = d.toISOString().slice(0, 10)
  }
}

function adjustCapacity(sch, delta) {
  const booked = getScheduleBookedCount(sch.id)
  const next = Math.max(booked, Number(sch.capacity) + delta)
  updateSchedule(sch.id, { capacity: next })
}

function toggleScheduleStatus(sch) {
  updateSchedule(sch.id, { status: sch.status === 'open' ? 'closed' : 'open' })
}

function handleSendSingleMail(rsvId) {
  const mail = sendPaymentEmail(rsvId)
  if (mail) {
    previewMail.value = mail
  }
}

function handleSendBulkForSchedule(scheduleId) {
  const sent = sendPaymentEmailsForSchedule(scheduleId)
  if (sent.length > 0) {
    previewMail.value = sent[0]
  }
}

function waitingCountForSchedule(scheduleId) {
  return state.reservations.filter(
    (r) => r.scheduleId === scheduleId && r.status === 'pre_registered'
  ).length
}

function statusPill(status) {
  if (status === 'paid') {
    return { text: '결제 완료 (확정)', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' }
  }
  if (status === 'payment_sent') {
    return { text: '결제 메일 발송됨', cls: 'bg-amber-500/15 text-amber-300 border-amber-500/30' }
  }
  return { text: '사전 신청 (발송 대기)', cls: 'bg-[#D91E36]/15 text-[#FF5C74] border-[#D91E36]/35' }
}
</script>

<template>
  <div class="min-h-[100dvh] bg-[#07070A] text-[#F5F5F7] pb-16">
    <!-- Top Admin Bar -->
    <header class="sticky top-0 z-40 glass-nav">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <router-link
            to="/"
            class="w-8 h-8 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition"
            title="유저 프론트로 돌아가기"
          >
            <ArrowLeft class="w-4 h-4" />
          </router-link>
          <div class="flex items-center gap-2">
            <ShieldCheck class="w-4 h-4 text-[#E11D38]" />
            <span class="text-[13px] font-semibold tracking-[0.18em] uppercase text-white">
              SPECIAL <span class="text-[#E11D38]">X</span>
              <span class="text-zinc-500 font-normal ml-1.5">ADMIN</span>
            </span>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <button
            @click="resetDemoData"
            class="h-8 px-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-[11.5px] text-zinc-400 hover:text-white flex items-center gap-1.5 transition cursor-pointer"
            title="데모 데이터 초기화"
          >
            <RotateCcw class="w-3.5 h-3.5" />
            <span class="hidden sm:inline">초기화</span>
          </button>

          <router-link
            to="/experience/fukuoka-highball"
            class="h-8 px-3 rounded-lg bg-[#D91E36] hover:bg-[#E11D38] text-white text-[11.5px] font-semibold flex items-center gap-1.5 transition"
          >
            <span>상품 프론트 보기</span>
            <ExternalLink class="w-3 h-3" />
          </router-link>
        </div>
      </div>
    </header>

    <div class="max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
      <!-- MVP Single Product Context Header -->
      <section
        class="rounded-2xl bg-gradient-to-r from-[#130C0F] via-[#101016] to-[#0D0D12] border border-white/[0.08] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div class="flex items-center gap-3.5">
          <img
            :src="PRODUCT.heroImage"
            alt="후쿠오카 하이볼 파티"
            class="w-14 h-14 rounded-xl object-cover border border-white/10 shrink-0"
          />
          <div>
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-[#D91E36]/20 border border-[#D91E36]/35 text-[10px] font-semibold tracking-wider text-[#FF5C74] uppercase">
                MVP LIVE · 1 PRODUCT
              </span>
              <span class="text-[11px] text-zinc-500">{{ PRODUCT.city }}</span>
            </div>
            <h1 class="text-[19px] font-semibold text-white mt-0.5">{{ PRODUCT.title }}</h1>
            <p class="text-[12px] text-zinc-400">
              일정·정원 다건 등록 및 예약일 도래 시 결제 링크 메일 발송 콘솔
            </p>
          </div>
        </div>

        <!-- KPI Chips -->
        <div class="grid grid-cols-4 gap-2 sm:gap-2.5 shrink-0">
          <div class="rounded-xl bg-black/40 border border-white/[0.07] px-3 py-2 text-center">
            <p class="text-[10px] text-zinc-500">등록 일정</p>
            <p class="text-[16px] font-bold text-white mt-0.5">{{ stats.totalSchedules }}</p>
          </div>
          <div class="rounded-xl bg-black/40 border border-white/[0.07] px-3 py-2 text-center">
            <p class="text-[10px] text-zinc-500">총 신청</p>
            <p class="text-[16px] font-bold text-white mt-0.5">{{ stats.totalReservations }}</p>
          </div>
          <div class="rounded-xl bg-[#D91E36]/10 border border-[#D91E36]/25 px-3 py-2 text-center">
            <p class="text-[10px] text-[#FF6B81]">메일 대기</p>
            <p class="text-[16px] font-bold text-[#FF4D67] mt-0.5">{{ stats.waitingMail }}</p>
          </div>
          <div class="rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3 py-2 text-center">
            <p class="text-[10px] text-emerald-400">결제 확정</p>
            <p class="text-[16px] font-bold text-emerald-300 mt-0.5">{{ stats.paidCount }}</p>
          </div>
        </div>
      </section>

      <!-- Section Switcher Tabs -->
      <div class="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#0F0F14] border border-white/[0.07] max-w-md">
        <button
          @click="activeSection = 'schedules'"
          class="h-10 rounded-lg text-[13px] font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
          :class="
            activeSection === 'schedules'
              ? 'bg-white/[0.1] text-white'
              : 'text-zinc-500 hover:text-zinc-300'
          "
        >
          <CalendarPlus class="w-4 h-4 text-[#E11D38]" />
          <span>일정 · 정원 설정 ({{ state.schedules.length }})</span>
        </button>
        <button
          @click="activeSection = 'reservations'"
          class="h-10 rounded-lg text-[13px] font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
          :class="
            activeSection === 'reservations'
              ? 'bg-white/[0.1] text-white'
              : 'text-zinc-500 hover:text-zinc-300'
          "
        >
          <Mail class="w-4 h-4 text-[#E11D38]" />
          <span>신청자 · 결제 메일 ({{ state.reservations.length }})</span>
        </button>
      </div>

      <!-- TAB 1: SCHEDULE & CAPACITY MANAGER -->
      <div v-if="activeSection === 'schedules'" class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- Left: Add New Schedule Form -->
        <section class="lg:col-span-5">
          <div class="rounded-2xl bg-[#101016] border border-white/[0.08] p-5 space-y-4">
            <div class="flex items-center gap-2">
              <CalendarPlus class="w-4 h-4 text-[#E11D38]" />
              <h2 class="text-[15px] font-semibold text-white">새 일정 다건 등록</h2>
            </div>

            <form @submit.prevent="handleAddSchedule" class="space-y-3.5">
              <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                  <label class="text-[11.5px] font-medium text-zinc-400">행사 날짜</label>
                  <input
                    v-model="newDate"
                    type="date"
                    required
                    class="w-full h-10 px-3 rounded-xl bg-[#09090D] border border-white/10 focus:border-[#E11D38] focus:outline-none text-[13px] text-white"
                  />
                </div>
                <div class="space-y-1">
                  <label class="text-[11.5px] font-medium text-zinc-400">시작 시간</label>
                  <input
                    v-model="newTime"
                    type="time"
                    required
                    class="w-full h-10 px-3 rounded-xl bg-[#09090D] border border-white/10 focus:border-[#E11D38] focus:outline-none text-[13px] text-white"
                  />
                </div>
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                  <label class="text-[11.5px] font-medium text-zinc-400">최대 참가 인원 (명)</label>
                  <input
                    v-model.number="newCapacity"
                    type="number"
                    min="2"
                    max="100"
                    required
                    class="w-full h-10 px-3 rounded-xl bg-[#09090D] border border-white/10 focus:border-[#E11D38] focus:outline-none text-[13px] text-white"
                  />
                </div>
                <div class="space-y-1">
                  <label class="text-[11.5px] font-medium text-zinc-400">1인 참가비 (KRW)</label>
                  <input
                    v-model.number="newPrice"
                    type="number"
                    step="1000"
                    min="10000"
                    required
                    class="w-full h-10 px-3 rounded-xl bg-[#09090D] border border-white/10 focus:border-[#E11D38] focus:outline-none text-[13px] text-white"
                  />
                </div>
              </div>

              <div class="space-y-1">
                <label class="text-[11.5px] font-medium text-zinc-400">
                  결제 메일 발송 예정일 (예약일 도래 시점)
                </label>
                <input
                  v-model="newPaymentOpenDate"
                  type="date"
                  class="w-full h-10 px-3 rounded-xl bg-[#09090D] border border-white/10 focus:border-[#E11D38] focus:outline-none text-[13px] text-white"
                />
              </div>

              <div class="space-y-1">
                <label class="text-[11.5px] font-medium text-zinc-400">세션 테마 / 에디션명</label>
                <input
                  v-model="newEdition"
                  type="text"
                  placeholder="예: Friday Midnight Edition"
                  class="w-full h-10 px-3 rounded-xl bg-[#09090D] border border-white/10 focus:border-[#E11D38] focus:outline-none text-[13px] text-white placeholder:text-zinc-600"
                />
              </div>

              <button
                type="submit"
                class="w-full h-11 rounded-xl bg-gradient-to-r from-[#D91E36] to-[#B0162B] hover:from-[#E6223C] hover:to-[#C41930] text-white text-[13.5px] font-semibold flex items-center justify-center gap-1.5 shadow-[0_8px_24px_rgba(217,30,54,0.28)] transition cursor-pointer"
              >
                <Plus class="w-4 h-4" />
                <span>프론트에 새 일정 추가하기</span>
              </button>
            </form>
          </div>
        </section>

        <!-- Right: Registered Schedule List -->
        <section class="lg:col-span-7 space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="text-[15px] font-semibold text-white">
              등록된 일정 목록 ({{ sortedSchedules.length }}건)
            </h2>
            <span class="text-[11.5px] text-zinc-500">변경 시 프론트에 즉시 반영됩니다</span>
          </div>

          <div
            v-for="sch in sortedSchedules"
            :key="sch.id"
            class="rounded-2xl bg-[#101016] border border-white/[0.08] p-4 space-y-3.5"
          >
            <div class="flex items-start justify-between gap-3">
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="text-[15px] font-semibold text-white">
                    {{ formatKoreanDate(sch.date) }}
                  </span>
                  <span class="text-[12.5px] text-zinc-400 font-mono">{{ sch.time }}</span>
                  <span
                    class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold border"
                    :class="
                      sch.status === 'open'
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                        : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                    "
                  >
                    {{ sch.status === 'open' ? '모집중' : '마감됨' }}
                  </span>
                </div>
                <p class="text-[12px] text-zinc-400 mt-1">
                  {{ sch.edition }} · {{ formatCurrency(sch.price) }} · 결제 오픈 {{ sch.paymentOpenDate }}
                </p>
              </div>

              <div class="flex items-center gap-1.5 shrink-0">
                <button
                  @click="toggleScheduleStatus(sch)"
                  class="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[11px] text-zinc-300 transition cursor-pointer"
                >
                  {{ sch.status === 'open' ? '마감 전환' : '오픈 전환' }}
                </button>
                <button
                  @click="deleteSchedule(sch.id)"
                  class="w-7 h-7 rounded-lg bg-white/[0.04] hover:bg-red-500/20 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-red-400 transition cursor-pointer"
                  title="일정 삭제"
                >
                  <Trash2 class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <!-- Capacity Progress & Inline Adjuster -->
            <div class="space-y-1.5">
              <div class="flex items-center justify-between text-[12px]">
                <span class="text-zinc-400 flex items-center gap-1.5">
                  <Users class="w-3.5 h-3.5 text-zinc-500" />
                  신청 현황:
                  <strong class="text-white">{{ getScheduleBookedCount(sch.id) }}명</strong> /
                  정원 {{ sch.capacity }}명 (잔여 {{ getScheduleRemaining(sch.id) }}석)
                  <span class="text-sky-300 ml-1">남 {{ getScheduleGenderStats(sch.id).male }}</span>
                  <span class="text-zinc-600">·</span>
                  <span class="text-rose-300">여 {{ getScheduleGenderStats(sch.id).female }}</span>
                </span>

                <div class="flex items-center gap-1.5">
                  <button
                    @click="adjustCapacity(sch, -1)"
                    class="w-6 h-6 rounded bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-zinc-300 cursor-pointer"
                    title="정원 1명 줄이기"
                  >
                    <Minus class="w-3 h-3" />
                  </button>
                  <button
                    @click="adjustCapacity(sch, 1)"
                    class="w-6 h-6 rounded bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-zinc-300 cursor-pointer"
                    title="정원 1명 늘리기"
                  >
                    <Plus class="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div class="h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                <div
                  class="h-full rounded-full bg-gradient-to-r from-[#D91E36] to-[#FF4D67] transition-all"
                  :style="{
                    width: `${Math.min(100, (getScheduleBookedCount(sch.id) / Math.max(1, sch.capacity)) * 100)}%`,
                  }"
                />
              </div>
            </div>

            <!-- Bulk Send Payment Mail Trigger for this Date -->
            <div class="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-2 flex-wrap">
              <span class="text-[11.5px] text-zinc-500">
                결제 메일 미발송 대기자:
                <strong class="text-zinc-200">{{ waitingCountForSchedule(sch.id) }}건</strong>
              </span>
              <button
                @click="handleSendBulkForSchedule(sch.id)"
                :disabled="waitingCountForSchedule(sch.id) === 0"
                class="h-8 px-3 rounded-lg bg-[#D91E36]/18 hover:bg-[#D91E36]/30 disabled:opacity-35 disabled:cursor-not-allowed border border-[#D91E36]/40 text-[#FF5C74] text-[11.5px] font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                <Send class="w-3 h-3" />
                <span>이 날짜 대기자에게 결제 메일 일괄 발송</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      <!-- TAB 2: RESERVATIONS & PAYMENT EMAIL DISPATCH -->
      <section v-else class="space-y-4">
        <!-- Filters -->
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <select
              v-model="filterScheduleId"
              class="h-9 px-3 rounded-xl bg-[#101016] border border-white/10 text-[12.5px] text-zinc-200 focus:outline-none focus:border-[#E11D38]"
            >
              <option value="all">전체 일정 보기</option>
              <option v-for="sch in sortedSchedules" :key="sch.id" :value="sch.id">
                {{ formatKoreanDate(sch.date) }} ({{ sch.time }})
              </option>
            </select>

            <select
              v-model="filterStatus"
              class="h-9 px-3 rounded-xl bg-[#101016] border border-white/10 text-[12.5px] text-zinc-200 focus:outline-none focus:border-[#E11D38]"
            >
              <option value="all">전체 상태</option>
              <option value="pre_registered">사전 신청 (발송 대기)</option>
              <option value="payment_sent">결제 메일 발송됨</option>
              <option value="paid">결제 완료 (확정)</option>
            </select>
          </div>

          <p class="text-[12px] text-zinc-400">
            발송 버튼 클릭 시 실제 메일 UI 미리보기와 테스트 결제 링크가 생성됩니다.
          </p>
        </div>

        <!-- Applicant Cards -->
        <div
          v-if="filteredReservations.length === 0"
          class="rounded-2xl bg-[#101016] border border-white/[0.08] p-8 text-center text-[13px] text-zinc-400"
        >
          조건에 해당하는 신청 내역이 없습니다.
        </div>

        <div class="space-y-3">
          <div
            v-for="rsv in filteredReservations"
            :key="rsv.id"
            class="rounded-2xl bg-[#101016] border border-white/[0.08] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div class="space-y-1.5 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-mono text-[11.5px] text-zinc-500">{{ rsv.id }}</span>
                <span
                  class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold border"
                  :class="statusPill(rsv.status).cls"
                >
                  {{ statusPill(rsv.status).text }}
                </span>
                <span class="px-1.5 py-0.5 rounded bg-white/[0.06] text-[10px] text-zinc-400 uppercase">
                  {{ rsv.provider }}
                </span>
              </div>

              <div class="flex items-baseline gap-2 flex-wrap">
                <h3 class="text-[15px] font-semibold text-white">
                  {{ rsv.nickname || rsv.userName }}
                </h3>
                <span
                  v-if="rsv.gender"
                  class="px-1.5 py-0.5 rounded text-[10px] font-semibold"
                  :class="
                    rsv.gender === 'M'
                      ? 'bg-sky-500/15 text-sky-300'
                      : 'bg-rose-500/15 text-rose-300'
                  "
                >
                  {{ rsv.gender === 'M' ? '남' : '여' }} · {{ rsv.birthYear }}년생
                </span>
                <span class="text-[12.5px] text-zinc-400">{{ rsv.userEmail }}</span>
              </div>

              <div class="text-[12px] text-zinc-400 flex items-center gap-2 flex-wrap">
                <span class="text-zinc-200 font-medium">
                  {{ formatKoreanDate(getScheduleById(rsv.scheduleId)?.date) }}
                  {{ getScheduleById(rsv.scheduleId)?.time }}
                </span>
                <span>·</span>
                <span>{{ rsv.guests }}명</span>
                <span>·</span>
                <span class="text-white font-semibold">{{ formatCurrency(rsv.totalPrice) }}</span>
              </div>

              <p v-if="rsv.note" class="text-[11.5px] text-zinc-500 italic">
                "{{ rsv.note }}"
              </p>
            </div>

            <!-- Action Controls -->
            <div class="flex items-center gap-2 shrink-0 flex-wrap">
              <template v-if="rsv.status === 'pre_registered'">
                <button
                  @click="handleSendSingleMail(rsv.id)"
                  class="h-10 px-4 rounded-xl bg-gradient-to-r from-[#D91E36] to-[#B0162B] hover:from-[#E6223C] hover:to-[#C41930] text-white text-[12.5px] font-semibold flex items-center gap-1.5 shadow-[0_6px_20px_rgba(217,30,54,0.3)] transition cursor-pointer"
                >
                  <Send class="w-3.5 h-3.5" />
                  <span>결제 페이지 메일 발송</span>
                </button>
              </template>

              <template v-else-if="rsv.status === 'payment_sent'">
                <button
                  @click="handleSendSingleMail(rsv.id)"
                  class="h-9 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-zinc-300 text-[12px] font-medium flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Mail class="w-3.5 h-3.5" />
                  <span>메일 재발송</span>
                </button>
                <button
                  @click="router.push(`/pay/${rsv.id}`)"
                  class="h-9 px-3.5 rounded-xl bg-[#D91E36]/20 hover:bg-[#D91E36]/30 border border-[#D91E36]/40 text-[#FF5C74] text-[12px] font-semibold flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Sparkles class="w-3.5 h-3.5" />
                  <span>결제 페이지 열기</span>
                </button>
              </template>

              <template v-else>
                <div class="flex items-center gap-2">
                  <span
                    class="h-9 px-3 rounded-xl bg-emerald-500/12 border border-emerald-500/30 text-emerald-300 text-[12px] font-semibold flex items-center gap-1.5"
                  >
                    <CheckCircle2 class="w-3.5 h-3.5" />
                    <span>PASS {{ rsv.passCode }}</span>
                  </span>
                  <button
                    @click="router.push(`/pay/${rsv.id}`)"
                    class="h-9 px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-300 text-[12px] transition cursor-pointer"
                  >
                    확인
                  </button>
                </div>
              </template>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- Email Preview Modal right after sending -->
    <EmailPreviewModal :mail="previewMail" @close="previewMail = null" />
  </div>
</template>
