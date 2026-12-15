<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  Mail,
  Ticket,
  Lock,
  Unlock,
  Calendar,
  MapPin,
  KeyRound,
  LogOut,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-vue-next'
import EmailPreviewModal from '../components/EmailPreviewModal.vue'
import {
  PRODUCT,
  state,
  myReservations,
  myEmails,
  openLoginModal,
  logout,
  getScheduleById,
  formatKoreanDate,
  formatCurrency,
} from '../store/specialXStore'

const router = useRouter()
const activeTab = ref('reservations')
const previewMail = ref(null)

const visibleEmails = computed(() => {
  if (state.user) return myEmails.value
  return state.sentEmails
})

function openEmail(mail) {
  mail.read = true
  previewMail.value = mail
}

function statusMeta(status) {
  if (status === 'paid') {
    return {
      label: '예약 확정 · PASS 발급',
      cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    }
  }
  if (status === 'payment_sent') {
    return {
      label: '결제 메일 도착',
      cls: 'bg-[#D91E36]/20 text-[#FF5C74] border-[#D91E36]/40',
    }
  }
  return {
    label: '사전 신청 완료 (결제 대기)',
    cls: 'bg-white/[0.06] text-zinc-300 border-white/10',
  }
}
</script>

<template>
  <div class="flex-1 flex flex-col px-5 pt-5 pb-12 space-y-5">
    <!-- User Profile / Sign-in Banner -->
    <section
      v-if="state.user"
      class="rounded-2xl bg-gradient-to-br from-[#14141A] to-[#0D0D12] border border-white/[0.08] p-4 flex items-center justify-between"
    >
      <div class="flex items-center gap-3">
        <div
          class="w-11 h-11 rounded-full bg-gradient-to-br from-[#E11D38] to-[#7F1D1D] flex items-center justify-center text-[15px] font-bold text-white shadow-[0_0_20px_rgba(225,29,56,0.3)]"
        >
          {{ state.user.avatarInitial }}
        </div>
        <div>
          <div class="flex items-center gap-1.5">
            <h1 class="text-[15px] font-semibold text-white">{{ state.user.name }}</h1>
            <span
              class="px-1.5 py-0.5 rounded bg-white/[0.07] text-[10px] font-medium text-zinc-300"
            >
              {{ state.user.providerLabel }}
            </span>
          </div>
          <p class="text-[12px] text-zinc-400">{{ state.user.email }}</p>
          <p class="text-[10px] font-mono text-zinc-500 mt-0.5">
            MEMBER {{ state.user.memberNo }}
          </p>
        </div>
      </div>

      <button
        @click="logout"
        class="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white transition cursor-pointer"
        title="로그아웃"
      >
        <LogOut class="w-4 h-4" />
      </button>
    </section>

    <section
      v-else
      class="rounded-2xl bg-[#101015] border border-white/[0.08] p-5 text-center space-y-3"
    >
      <div
        class="w-10 h-10 rounded-full bg-[#D91E36]/15 border border-[#D91E36]/30 flex items-center justify-center mx-auto"
      >
        <Lock class="w-4 h-4 text-[#FF4D67]" />
      </div>
      <div>
        <h1 class="text-[16px] font-semibold text-white">로그인이 필요합니다</h1>
        <p class="text-[12.5px] text-zinc-400 mt-1">
          Google, Facebook, LINE 테스트 계정으로 간편 로그인 후 내 초대장과 결제 메일함을 확인하세요.
        </p>
      </div>
      <button
        @click="openLoginModal()"
        class="h-10 px-5 rounded-xl bg-[#D91E36] hover:bg-[#E11D38] text-white text-[13px] font-semibold transition cursor-pointer"
      >
        간편 로그인하기
      </button>
    </section>

    <!-- Tabs -->
    <div class="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#0E0E13] border border-white/[0.07]">
      <button
        @click="activeTab = 'reservations'"
        class="h-10 rounded-lg text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
        :class="
          activeTab === 'reservations'
            ? 'bg-white/[0.09] text-white shadow'
            : 'text-zinc-500 hover:text-zinc-300'
        "
      >
        <Ticket class="w-3.5 h-3.5" />
        <span>내 예약 ({{ myReservations.length }})</span>
      </button>
      <button
        @click="activeTab = 'inbox'"
        class="h-10 rounded-lg text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
        :class="
          activeTab === 'inbox'
            ? 'bg-white/[0.09] text-white shadow'
            : 'text-zinc-500 hover:text-zinc-300'
        "
      >
        <Mail class="w-3.5 h-3.5" />
        <span>수신 메일함 ({{ visibleEmails.length }})</span>
      </button>
    </div>

    <!-- Tab 1: My Reservations & Passes -->
    <section v-if="activeTab === 'reservations'" class="space-y-3.5">
      <div
        v-if="!state.user || myReservations.length === 0"
        class="rounded-2xl bg-[#0D0D12] border border-white/[0.07] p-7 text-center space-y-3"
      >
        <p class="text-[13.5px] text-zinc-400">
          아직 사전 신청한 이벤트가 없습니다.
        </p>
        <router-link
          to="/experience/fukuoka-highball"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-white text-[12.5px] font-medium transition"
        >
          <span>후쿠오카 하이볼 파티 보러가기</span>
          <ArrowRight class="w-3.5 h-3.5" />
        </router-link>
      </div>

      <div
        v-for="rsv in myReservations"
        :key="rsv.id"
        class="rounded-2xl bg-[#101015] border border-white/[0.09] overflow-hidden"
      >
        <!-- Card Header -->
        <div class="p-4 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <span
              class="px-2.5 py-0.5 rounded-full border text-[10.5px] font-semibold"
              :class="statusMeta(rsv.status).cls"
            >
              {{ statusMeta(rsv.status).label }}
            </span>
            <span class="text-[11px] font-mono text-zinc-500">{{ rsv.id }}</span>
          </div>

          <div>
            <h2 class="text-[17px] font-semibold text-white">{{ PRODUCT.title }}</h2>
            <div class="flex items-center gap-3 text-[12px] text-zinc-400 mt-1 flex-wrap">
              <span class="flex items-center gap-1">
                <Calendar class="w-3.5 h-3.5 text-[#E11D38]" />
                {{ formatKoreanDate(getScheduleById(rsv.scheduleId)?.date) }}
                {{ getScheduleById(rsv.scheduleId)?.time }}
              </span>
              <span>·</span>
              <span>{{ rsv.guests }}명 ({{ formatCurrency(rsv.totalPrice) }})</span>
              <template v-if="rsv.nickname">
                <span>·</span>
                <span class="text-zinc-300">
                  {{ rsv.nickname }} ({{ rsv.gender === 'M' ? '남' : '여' }} · {{ rsv.birthYear }})
                </span>
              </template>
            </div>
          </div>

          <!-- 3-step Progress Pipeline -->
          <div class="grid grid-cols-3 gap-1.5 pt-1">
            <div class="space-y-1">
              <div class="h-1 rounded-full bg-[#E11D38]" />
              <p class="text-[10px] text-zinc-300">1. 사전 신청</p>
            </div>
            <div class="space-y-1">
              <div
                class="h-1 rounded-full"
                :class="
                  rsv.status === 'payment_sent' || rsv.status === 'paid'
                    ? 'bg-[#E11D38]'
                    : 'bg-white/10'
                "
              />
              <p
                class="text-[10px]"
                :class="
                  rsv.status === 'payment_sent' || rsv.status === 'paid'
                    ? 'text-zinc-300'
                    : 'text-zinc-600'
                "
              >
                2. 결제 메일
              </p>
            </div>
            <div class="space-y-1">
              <div
                class="h-1 rounded-full"
                :class="rsv.status === 'paid' ? 'bg-emerald-400' : 'bg-white/10'"
              />
              <p
                class="text-[10px]"
                :class="rsv.status === 'paid' ? 'text-emerald-300' : 'text-zinc-600'"
              >
                3. 패스 발급
              </p>
            </div>
          </div>

          <!-- Action according to state -->
          <div v-if="rsv.status === 'pre_registered'" class="pt-1">
            <div
              class="rounded-xl bg-white/[0.03] border border-white/[0.06] px-3.5 py-2.5 flex items-center justify-between gap-2 text-[11.5px] text-zinc-400"
            >
              <span class="flex items-center gap-1.5">
                <Clock class="w-3.5 h-3.5 text-zinc-500" />
                행사 전 결제 메일 발송 대기 중
              </span>
              <router-link
                to="/admin"
                class="text-[#FF4D67] hover:underline shrink-0 font-medium"
              >
                관리자 발송 테스트 →
              </router-link>
            </div>
          </div>

          <div v-else-if="rsv.status === 'payment_sent'" class="pt-1">
            <button
              @click="router.push(`/pay/${rsv.id}`)"
              class="w-full h-11 rounded-xl bg-gradient-to-r from-[#D91E36] to-[#B0162B] hover:from-[#E6223C] hover:to-[#C41930] text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 shadow-[0_8px_24px_rgba(217,30,54,0.3)] transition cursor-pointer"
            >
              <Sparkles class="w-4 h-4" />
              <span>전용 결제 페이지에서 결제 완료하기</span>
              <ArrowRight class="w-4 h-4" />
            </button>
          </div>
        </div>

        <!-- Unlocked Secret Venue Pass (when paid) -->
        <div
          v-if="rsv.status === 'paid'"
          class="bg-gradient-to-br from-[#170A0E] via-[#120C10] to-[#0B0B0F] border-t border-[#D91E36]/30 p-4 space-y-3"
        >
          <div class="flex items-center justify-between">
            <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#FF4D67] uppercase">
              <Unlock class="w-3.5 h-3.5" />
              Private Pass Unlocked
            </span>
            <span class="font-mono text-[12px] font-bold text-white tracking-wider">
              {{ rsv.passCode }}
            </span>
          </div>

          <div class="rounded-xl bg-black/50 border border-white/10 p-3.5 space-y-2 text-[12px]">
            <div class="flex items-start gap-2">
              <MapPin class="w-3.5 h-3.5 text-[#E11D38] shrink-0 mt-0.5" />
              <div>
                <p class="text-white font-semibold">{{ PRODUCT.secretVenue.name }}</p>
                <p class="text-zinc-400 text-[11.5px] mt-0.5">
                  {{ PRODUCT.secretVenue.address }}
                </p>
              </div>
            </div>
            <div class="flex items-center justify-between pt-2 border-t border-white/[0.07]">
              <span class="text-zinc-400 flex items-center gap-1.5">
                <KeyRound class="w-3.5 h-3.5 text-zinc-500" />
                Entrance Door Code
              </span>
              <span class="font-mono font-bold text-[#FF4D67] tracking-widest">
                {{ PRODUCT.secretVenue.doorCode }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tab 2: Simulated Email Inbox -->
    <section v-else class="space-y-3">
      <div class="flex items-center justify-between px-1">
        <p class="text-[11.5px] text-zinc-400">
          관리자가 발송한 결제 안내 메일을 여기서 바로 열어볼 수 있습니다.
        </p>
      </div>

      <div
        v-if="visibleEmails.length === 0"
        class="rounded-2xl bg-[#0D0D12] border border-white/[0.07] p-7 text-center space-y-2"
      >
        <Mail class="w-6 h-6 text-zinc-600 mx-auto" />
        <p class="text-[13px] text-zinc-400">수신된 결제 안내 메일이 없습니다.</p>
        <p class="text-[11.5px] text-zinc-500">
          사전 신청 후 관리자 페이지에서 [결제 페이지 메일 발송]을 누르면 이곳에 도착합니다.
        </p>
      </div>

      <button
        v-for="mail in visibleEmails"
        :key="mail.id"
        @click="openEmail(mail)"
        class="w-full text-left rounded-2xl bg-[#101015] hover:bg-[#15151C] border border-white/[0.08] hover:border-[#E11D38]/40 p-4 transition space-y-2 cursor-pointer"
      >
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span
              v-if="!mail.read"
              class="w-2 h-2 rounded-full bg-[#E11D38] shrink-0"
            />
            <span class="text-[11px] font-semibold text-zinc-300 truncate">
              Special X Concierge
            </span>
          </div>
          <span class="text-[10.5px] text-zinc-500 shrink-0 font-mono">
            {{ mail.reservationId }}
          </span>
        </div>

        <p class="text-[13.5px] font-semibold text-white leading-snug">
          {{ mail.subject }}
        </p>

        <div class="flex items-center justify-between text-[11.5px] text-zinc-400 pt-1">
          <span>To: {{ mail.toEmail }}</span>
          <span class="text-[#FF4D67] font-medium flex items-center gap-0.5">
            열어보기 <ArrowRight class="w-3 h-3" />
          </span>
        </div>
      </button>
    </section>

    <!-- Email Preview Modal -->
    <EmailPreviewModal :mail="previewMail" @close="previewMail = null" />
  </div>
</template>
