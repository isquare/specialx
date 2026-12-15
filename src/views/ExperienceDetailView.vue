<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  MapPin,
  Clock,
  Globe,
  Lock,
  Calendar,
  Minus,
  Plus,
  Mail,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  X,
} from 'lucide-vue-next'
import {
  PRODUCT,
  state,
  openLoginModal,
  getScheduleRemaining,
  getScheduleBookedCount,
  createPreRegistration,
  formatKoreanDate,
  formatCurrency,
  showToast,
} from '../store/specialXStore'

const router = useRouter()

const activeSlide = ref(0)
const selectedScheduleId = ref(null)
const guests = ref(1)
const email = ref(state.user?.email || '')
const note = ref('')
const completedReservation = ref(null)

// Sync email automatically when user logs in
watch(
  () => state.user,
  (u) => {
    if (u && !email.value) {
      email.value = u.email
    }
  },
  { immediate: true }
)

// Auto-select first open schedule with remaining capacity
const sortedSchedules = computed(() =>
  [...state.schedules].sort((a, b) => a.date.localeCompare(b.date))
)

watch(
  sortedSchedules,
  (list) => {
    if (!selectedScheduleId.value || !list.some((s) => s.id === selectedScheduleId.value)) {
      const firstAvail = list.find(
        (s) => s.status === 'open' && getScheduleRemaining(s.id) > 0
      )
      selectedScheduleId.value = firstAvail?.id || null
    }
  },
  { immediate: true }
)

const selectedSchedule = computed(() =>
  state.schedules.find((s) => s.id === selectedScheduleId.value) || null
)

const selectedRemaining = computed(() =>
  selectedSchedule.value ? getScheduleRemaining(selectedSchedule.value.id) : 0
)

const maxGuests = computed(() => Math.min(4, Math.max(1, selectedRemaining.value)))

watch(selectedScheduleId, () => {
  if (guests.value > maxGuests.value) {
    guests.value = Math.max(1, maxGuests.value)
  }
})

const estimatedTotal = computed(() => {
  const unit = selectedSchedule.value?.price || PRODUCT.price
  return unit * guests.value
})

function selectSchedule(sch) {
  if (sch.status !== 'open' || getScheduleRemaining(sch.id) <= 0) return
  selectedScheduleId.value = sch.id
}

function submitPreRegistration() {
  if (!selectedSchedule.value) {
    showToast('참가 가능한 날짜를 먼저 선택해주세요.')
    return
  }

  if (!state.user) {
    openLoginModal((loggedUser) => {
      if (!email.value) email.value = loggedUser.email
      finalizePreRegistration()
    })
    return
  }

  finalizePreRegistration()
}

function finalizePreRegistration() {
  const targetEmail = (email.value || state.user?.email || '').trim()
  if (!targetEmail || !targetEmail.includes('@')) {
    showToast('결제 링크를 수신할 유효한 이메일을 입력해주세요.')
    return
  }

  try {
    const rsv = createPreRegistration({
      scheduleId: selectedSchedule.value.id,
      guests: guests.value,
      email: targetEmail,
      note: note.value,
    })
    completedReservation.value = rsv
    note.value = ''
  } catch (err) {
    showToast(err.message || '신청 처리 중 오류가 발생했습니다.')
  }
}
</script>

<template>
  <div class="flex-1 flex flex-col pb-28">
    <!-- Full-Bleed Image Carousel -->
    <section class="relative">
      <div class="relative h-[370px] overflow-hidden bg-black">
        <img
          :src="PRODUCT.gallery[activeSlide].url"
          :alt="PRODUCT.gallery[activeSlide].caption"
          class="w-full h-full object-cover transition-all duration-500"
        />
        <div
          class="absolute inset-0 bg-gradient-to-t from-[#07070A] via-transparent to-black/45"
        />

        <!-- Top Pill -->
        <div class="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span
            class="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10 text-[10px] font-semibold tracking-[0.2em] text-[#FF4D67] uppercase"
          >
            {{ PRODUCT.code }} · PRIVATE
          </span>
          <span
            class="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10 text-[11px] font-medium text-zinc-200"
          >
            {{ activeSlide + 1 }} / {{ PRODUCT.gallery.length }}
          </span>
        </div>

        <!-- Caption & Dots -->
        <div class="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
          <div>
            <p class="text-[11px] font-semibold tracking-[0.14em] text-zinc-200 uppercase">
              {{ PRODUCT.gallery[activeSlide].caption }}
            </p>
            <p class="text-[12px] text-zinc-400 mt-0.5">
              {{ PRODUCT.gallery[activeSlide].sub }}
            </p>
          </div>
          <div class="flex items-center gap-1.5 pb-1 shrink-0">
            <button
              v-for="(_, idx) in PRODUCT.gallery"
              :key="idx"
              @click="activeSlide = idx"
              class="h-1.5 rounded-full transition-all cursor-pointer"
              :class="
                activeSlide === idx
                  ? 'w-5 bg-[#E11D38]'
                  : 'w-1.5 bg-white/30 hover:bg-white/60'
              "
              :aria-label="`사진 ${idx + 1}`"
            />
          </div>
        </div>
      </div>

      <!-- Thumbnail strip -->
      <div class="px-5 pt-3 flex gap-2 overflow-x-auto no-scrollbar">
        <button
          v-for="(item, idx) in PRODUCT.gallery"
          :key="item.url"
          @click="activeSlide = idx"
          class="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border transition cursor-pointer"
          :class="
            activeSlide === idx
              ? 'border-[#E11D38] ring-1 ring-[#E11D38]/50'
              : 'border-white/10 opacity-55 hover:opacity-90'
          "
        >
          <img :src="item.url" :alt="item.caption" class="w-full h-full object-cover" />
        </button>
      </div>
    </section>

    <!-- Title & Quick Specs -->
    <section class="px-5 pt-5 space-y-4">
      <div>
        <p class="text-[11px] font-semibold tracking-[0.2em] text-[#FF3B56] uppercase mb-1">
          {{ PRODUCT.englishTitle }}
        </p>
        <h1 class="text-[26px] font-semibold tracking-[-0.025em] text-white leading-tight">
          {{ PRODUCT.title }}
        </h1>
        <p class="text-[13.5px] text-zinc-400 leading-relaxed mt-2">
          {{ PRODUCT.tagline }}
        </p>
      </div>

      <!-- Key Pills -->
      <div class="flex flex-wrap gap-2">
        <span
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11.5px] text-zinc-300"
        >
          <MapPin class="w-3.5 h-3.5 text-[#E11D38]" />
          {{ PRODUCT.area }}
        </span>
        <span
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11.5px] text-zinc-300"
        >
          <Clock class="w-3.5 h-3.5 text-zinc-400" />
          {{ PRODUCT.duration }}
        </span>
        <span
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11.5px] text-zinc-300"
        >
          <Globe class="w-3.5 h-3.5 text-zinc-400" />
          {{ PRODUCT.language }}
        </span>
      </div>

      <!-- Price & Deferred Payment Info -->
      <div class="rounded-2xl bg-[#101015] border border-white/[0.08] p-4 flex items-center justify-between">
        <div>
          <p class="text-[11px] text-zinc-400">1인 참가비 (행사 전 메일 결제)</p>
          <div class="flex items-baseline gap-2 mt-0.5">
            <span class="text-[20px] font-bold text-white tracking-tight">
              {{ formatCurrency(selectedSchedule?.price || PRODUCT.price) }}
            </span>
            <span class="text-[11px] text-[#FF4D67] font-medium">지금 결제 ₩0</span>
          </div>
        </div>
        <div
          class="px-2.5 py-1.5 rounded-xl bg-[#D91E36]/12 border border-[#D91E36]/30 text-[11px] font-medium text-[#FF5C74] text-right leading-tight"
        >
          선신청 · 후결제
        </div>
      </div>
    </section>

    <!-- Curated Experience Highlights -->
    <section class="px-5 mt-7 space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="text-[11px] font-semibold tracking-[0.22em] text-zinc-400 uppercase">
          Experience Concept
        </h2>
        <span class="text-[11px] text-zinc-500">Exclusive Only</span>
      </div>

      <div class="space-y-2.5">
        <div
          v-for="hl in PRODUCT.highlights"
          :key="hl.num"
          class="rounded-2xl bg-[#0D0D12] border border-white/[0.07] p-4 flex gap-3.5"
        >
          <span class="text-[12px] font-bold text-[#E11D38] tracking-widest pt-0.5">
            {{ hl.num }}
          </span>
          <div>
            <h3 class="text-[14px] font-semibold text-white">{{ hl.title }}</h3>
            <p class="text-[12.5px] text-zinc-400 leading-relaxed mt-1">
              {{ hl.desc }}
            </p>
          </div>
        </div>
      </div>

      <!-- Locked Secret Venue Teaser -->
      <div
        class="rounded-2xl bg-gradient-to-br from-[#140B0E] via-[#0F0D12] to-[#0B0B0F] border border-[#D91E36]/25 p-4 flex items-center gap-3.5"
      >
        <div
          class="w-10 h-10 rounded-xl bg-[#D91E36]/15 border border-[#D91E36]/30 flex items-center justify-center shrink-0"
        >
          <Lock class="w-4 h-4 text-[#FF4D67]" />
        </div>
        <div>
          <p class="text-[12.5px] font-semibold text-white">Secret Venue · Fukuoka Tenjin</p>
          <p class="text-[11.5px] text-zinc-400 mt-0.5 leading-snug">
            정확한 주소와 도어 코드는 행사 직전 결제를 완료한 게스트의 초대장에서 잠금 해제됩니다.
          </p>
        </div>
      </div>
    </section>

    <!-- Live Schedule Selection (Synced with Admin) -->
    <section id="schedule-section" class="px-5 mt-8 space-y-3.5">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-[11px] font-semibold tracking-[0.22em] text-[#FF3B56] uppercase">
            Select Date
          </h2>
          <p class="text-[17px] font-semibold text-white mt-0.5">신청 가능 일정 선택</p>
        </div>
        <router-link
          to="/admin"
          class="text-[11px] text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition"
        >
          일정 추가(Admin)
        </router-link>
      </div>

      <div v-if="sortedSchedules.length === 0" class="rounded-2xl bg-[#101015] border border-white/[0.08] p-6 text-center text-[13px] text-zinc-400">
        현재 등록된 일정이 없습니다. 관리자에서 새 일정을 등록해주세요.
      </div>

      <div v-else class="space-y-2.5">
        <button
          v-for="sch in sortedSchedules"
          :key="sch.id"
          @click="selectSchedule(sch)"
          :disabled="sch.status !== 'open' || getScheduleRemaining(sch.id) <= 0"
          class="w-full text-left rounded-2xl p-4 border transition-all relative overflow-hidden"
          :class="[
            selectedScheduleId === sch.id
              ? 'bg-[#170C10] border-[#E11D38] shadow-[0_0_24px_rgba(225,29,56,0.18)] cursor-pointer'
              : sch.status !== 'open' || getScheduleRemaining(sch.id) <= 0
              ? 'bg-[#0C0C10] border-white/[0.05] opacity-45 cursor-not-allowed'
              : 'bg-[#101015] border-white/[0.08] hover:border-white/20 cursor-pointer',
          ]"
        >
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="flex items-center gap-2">
                <Calendar class="w-3.5 h-3.5 text-[#E11D38]" />
                <span class="text-[15px] font-semibold text-white">
                  {{ formatKoreanDate(sch.date) }}
                </span>
                <span class="text-[12px] font-medium text-zinc-400">{{ sch.time }}</span>
              </div>
              <p class="text-[11.5px] text-zinc-400 mt-1">
                {{ sch.edition }} · 결제 메일 {{ sch.paymentOpenDate }} 발송 예정
              </p>
            </div>

            <div class="text-right shrink-0">
              <span
                v-if="sch.status !== 'open' || getScheduleRemaining(sch.id) <= 0"
                class="inline-block px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[10.5px] font-medium"
              >
                마감
              </span>
              <span
                v-else-if="getScheduleRemaining(sch.id) <= 3"
                class="inline-block px-2 py-0.5 rounded-full bg-[#D91E36]/20 border border-[#D91E36]/40 text-[#FF5C74] text-[10.5px] font-semibold"
              >
                잔여 {{ getScheduleRemaining(sch.id) }}석 · 임박
              </span>
              <span
                v-else
                class="inline-block px-2 py-0.5 rounded-full bg-white/[0.06] text-zinc-200 text-[10.5px] font-medium"
              >
                잔여 {{ getScheduleRemaining(sch.id) }}석 / {{ sch.capacity }}석
              </span>

              <div class="text-[11px] text-zinc-500 mt-1">
                현재 {{ getScheduleBookedCount(sch.id) }}명 신청
              </div>
            </div>
          </div>
        </button>
      </div>
    </section>

    <!-- Applicant Details (Guest Count + Email for Payment Link) -->
    <section v-if="selectedSchedule" class="px-5 mt-6 space-y-4">
      <div class="rounded-2xl bg-[#101015] border border-white/[0.08] p-4 space-y-4">
        <!-- Guest Count -->
        <div class="flex items-center justify-between">
          <div>
            <p class="text-[13px] font-semibold text-white">참가 인원</p>
            <p class="text-[11px] text-zinc-500">1회 최대 {{ maxGuests }}명까지 사전 신청 가능</p>
          </div>
          <div class="flex items-center gap-3">
            <button
              @click="guests = Math.max(1, guests - 1)"
              class="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-white transition cursor-pointer"
              aria-label="인원 감소"
            >
              <Minus class="w-3.5 h-3.5" />
            </button>
            <span class="w-6 text-center text-[15px] font-semibold text-white">{{ guests }}</span>
            <button
              @click="guests = Math.min(maxGuests, guests + 1)"
              class="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-white transition cursor-pointer"
              aria-label="인원 증가"
            >
              <Plus class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div class="h-px bg-white/[0.06]" />

        <!-- Email Input -->
        <div class="space-y-1.5">
          <label class="flex items-center gap-1.5 text-[12px] font-medium text-zinc-300">
            <Mail class="w-3.5 h-3.5 text-[#E11D38]" />
            결제 링크 수신 이메일
          </label>
          <input
            v-model="email"
            type="email"
            placeholder="example@email.com (로그인 시 자동 입력)"
            class="w-full h-11 px-3.5 rounded-xl bg-[#09090D] border border-white/10 focus:border-[#E11D38] focus:outline-none text-[13.5px] text-white placeholder:text-zinc-600 transition"
          />
          <p class="text-[11px] text-zinc-500 leading-snug">
            지금은 결제되지 않습니다. 행사일이 가까워지면 입력하신 이메일로 전용 결제 페이지 링크를 보내드립니다.
          </p>
        </div>

        <!-- Optional Note -->
        <div class="space-y-1.5">
          <label class="text-[12px] font-medium text-zinc-400">
            호스트에게 남길 한마디 <span class="text-zinc-600">(선택)</span>
          </label>
          <input
            v-model="note"
            type="text"
            placeholder="선호하는 위스키나 기대하는 분위기를 적어주세요"
            class="w-full h-10 px-3.5 rounded-xl bg-[#09090D] border border-white/10 focus:border-[#E11D38] focus:outline-none text-[13px] text-white placeholder:text-zinc-600 transition"
          />
        </div>
      </div>
    </section>

    <!-- Sticky Mobile Bottom CTA Bar -->
    <div
      class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[460px] z-30 bg-[#08080C]/92 backdrop-blur-xl border-t border-white/[0.08] px-5 py-3.5"
    >
      <div class="flex items-center justify-between gap-3">
        <div class="min-w-0">
          <p class="text-[11px] text-zinc-400 truncate">
            <template v-if="selectedSchedule">
              {{ formatKoreanDate(selectedSchedule.date) }} · {{ guests }}명
            </template>
            <template v-else>일정을 선택하세요</template>
          </p>
          <div class="flex items-baseline gap-1.5">
            <span class="text-[16px] font-bold text-white">₩0</span>
            <span class="text-[11px] text-zinc-500">
              (추후 {{ formatCurrency(estimatedTotal) }})
            </span>
          </div>
        </div>

        <button
          @click="submitPreRegistration"
          :disabled="!selectedSchedule"
          class="h-11 px-6 rounded-xl bg-gradient-to-r from-[#D91E36] to-[#B0162B] hover:from-[#E6223C] hover:to-[#C41930] disabled:opacity-40 disabled:cursor-not-allowed text-white text-[13.5px] font-semibold tracking-wide shadow-[0_8px_24px_rgba(217,30,54,0.35)] transition active:scale-[0.98] shrink-0 cursor-pointer"
        >
          사전 신청하기
        </button>
      </div>
    </div>

    <!-- Pre-Registration Complete Modal -->
    <Transition name="fade">
      <div
        v-if="completedReservation"
        class="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/85 backdrop-blur-md p-0 sm:p-4"
        @click.self="completedReservation = null"
      >
        <div
          class="w-full max-w-[440px] bg-[#0F0F14] border-t sm:border border-white/10 rounded-t-3xl sm:rounded-3xl p-6 pb-8 shadow-2xl relative overflow-hidden"
        >
          <div
            class="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-40 rounded-full bg-[#D91E36]/25 blur-3xl"
          />

          <div class="relative flex justify-end">
            <button
              @click="completedReservation = null"
              class="w-8 h-8 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <div class="relative text-center space-y-2 mb-6">
            <div
              class="w-12 h-12 rounded-2xl bg-[#D91E36]/15 border border-[#D91E36]/35 flex items-center justify-center mx-auto mb-3"
            >
              <CheckCircle2 class="w-6 h-6 text-[#FF4D67]" />
            </div>
            <p class="text-[11px] font-semibold tracking-[0.2em] text-[#FF4D67] uppercase">
              Pre-Registration Confirmed
            </p>
            <h3 class="text-[21px] font-semibold text-white">사전 신청이 접수되었습니다</h3>
            <p class="text-[13px] text-zinc-400 leading-relaxed">
              예약일이 가까워지면 <span class="text-white font-medium">{{ completedReservation.userEmail }}</span> 으로
              전용 결제 페이지 링크가 발송됩니다.
            </p>
          </div>

          <div class="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4 space-y-2 text-[12.5px] mb-5">
            <div class="flex justify-between">
              <span class="text-zinc-400">신청 번호</span>
              <span class="text-white font-mono font-medium">{{ completedReservation.id }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-zinc-400">선택 일정</span>
              <span class="text-white font-medium">
                {{ formatKoreanDate(selectedSchedule?.date) }} · {{ selectedSchedule?.time }}
              </span>
            </div>
            <div class="flex justify-between">
              <span class="text-zinc-400">신청 인원</span>
              <span class="text-white font-medium">{{ completedReservation.guests }}명</span>
            </div>
            <div class="flex justify-between pt-2 border-t border-white/[0.06]">
              <span class="text-zinc-400">현재 결제 상태</span>
              <span class="text-[#FF4D67] font-semibold">결제 대기 (₩0)</span>
            </div>
          </div>

          <div class="space-y-2.5">
            <button
              @click="router.push('/my')"
              class="w-full h-11 rounded-xl bg-gradient-to-r from-[#D91E36] to-[#B0162B] text-white text-[13.5px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Sparkles class="w-4 h-4" />
              <span>내 초대장 & 메일함 보기</span>
            </button>

            <button
              @click="router.push('/admin')"
              class="w-full h-11 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-zinc-200 text-[12.5px] font-medium flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <ShieldCheck class="w-4 h-4 text-[#FF4D67]" />
              <span>[테스트] 관리자에서 결제 메일 바로 발송해보기</span>
              <ChevronRight class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>
