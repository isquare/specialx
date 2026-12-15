<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  ShieldCheck,
  CreditCard,
  Smartphone,
  Wallet,
  Calendar,
  Users,
  Lock,
  Unlock,
  CheckCircle2,
  MapPin,
  KeyRound,
  Loader2,
  ArrowRight,
} from 'lucide-vue-next'
import {
  PRODUCT,
  state,
  getScheduleById,
  completeTestPayment,
  formatKoreanDate,
  formatCurrency,
} from '../store/specialXStore'

const route = useRoute()
const router = useRouter()

const reservation = computed(() =>
  state.reservations.find((r) => r.id === route.params.id) || null
)

const schedule = computed(() =>
  reservation.value ? getScheduleById(reservation.value.scheduleId) : null
)

const paymentMethods = [
  { id: 'card', label: '신용 / 체크카드', sub: '국내 및 해외 발급 카드 (TEST PG)', icon: CreditCard },
  { id: 'apple', label: 'Apple Pay / 간편결제', sub: '터치 한 번으로 즉시 승인 (TEST)', icon: Smartphone },
  { id: 'toss', label: '토스페이 / 카카오페이', sub: '간편 결제 연동 예정 (TEST)', icon: Wallet },
]

const selectedMethod = ref('card')
const isProcessing = ref(false)

function handleTestPayment() {
  if (!reservation.value || isProcessing.value) return
  isProcessing.value = true

  const methodObj = paymentMethods.find((m) => m.id === selectedMethod.value)
  setTimeout(() => {
    completeTestPayment(
      reservation.value.id,
      `${methodObj?.label || '신용카드'} (TEST PG)`
    )
    isProcessing.value = false
  }, 1100)
}
</script>

<template>
  <div class="flex-1 flex flex-col px-5 pt-5 pb-12">
    <!-- Not found state -->
    <div
      v-if="!reservation"
      class="my-auto rounded-2xl bg-[#101015] border border-white/[0.08] p-6 text-center space-y-3"
    >
      <Lock class="w-6 h-6 text-zinc-500 mx-auto" />
      <h1 class="text-[17px] font-semibold text-white">유효하지 않은 결제 링크입니다</h1>
      <p class="text-[13px] text-zinc-400">
        예약 번호를 다시 확인하거나 내 예약 목록에서 접속해주세요.
      </p>
      <router-link
        to="/"
        class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D91E36] text-white text-[13px] font-semibold"
      >
        홈으로 이동
      </router-link>
    </div>

    <!-- Already Paid: Unlocked Private Pass -->
    <div v-else-if="reservation.status === 'paid'" class="space-y-5">
      <div class="text-center space-y-2 pt-2">
        <div
          class="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center mx-auto"
        >
          <CheckCircle2 class="w-7 h-7 text-emerald-400" />
        </div>
        <p class="text-[11px] font-semibold tracking-[0.22em] text-emerald-400 uppercase">
          Payment Approved · Confirmed
        </p>
        <h1 class="text-[22px] font-semibold text-white">예약이 최종 확정되었습니다</h1>
        <p class="text-[13px] text-zinc-400">
          시크릿 베뉴 주소와 프라이빗 입장 패스가 잠금 해제되었습니다.
        </p>
      </div>

      <!-- Private Digital Pass Card -->
      <div
        class="rounded-3xl overflow-hidden border border-[#D91E36]/40 bg-gradient-to-b from-[#170B0F] via-[#100D12] to-[#0B0B0F] shadow-[0_24px_60px_rgba(217,30,54,0.18)]"
      >
        <div class="relative h-36 overflow-hidden">
          <img
            :src="PRODUCT.heroImage"
            alt="Pass"
            class="w-full h-full object-cover opacity-55"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#150B0F] via-[#150B0F]/40 to-transparent" />
          <div class="absolute top-4 left-4 right-4 flex items-center justify-between">
            <span class="text-[11px] font-semibold tracking-[0.22em] text-white uppercase">
              SPECIAL <span class="text-[#E11D38]">X</span> PASS
            </span>
            <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[10px] font-semibold">
              CONFIRMED
            </span>
          </div>
          <div class="absolute bottom-3 left-4 right-4">
            <h2 class="text-[20px] font-semibold text-white">{{ PRODUCT.title }}</h2>
            <p class="text-[11.5px] text-zinc-300">
              {{ formatKoreanDate(schedule?.date) }} · {{ schedule?.time }} · {{ reservation.guests }}명
            </p>
          </div>
        </div>

        <div class="p-5 space-y-4">
          <!-- Pass Code -->
          <div class="flex items-center justify-between py-3 px-4 rounded-xl bg-black/50 border border-white/10">
            <div>
              <p class="text-[10px] tracking-[0.18em] text-zinc-500 uppercase">Invitation Code</p>
              <p class="text-[17px] font-mono font-bold text-white tracking-widest mt-0.5">
                {{ reservation.passCode }}
              </p>
            </div>
            <div class="text-right">
              <p class="text-[10px] tracking-[0.18em] text-zinc-500 uppercase">Guest</p>
              <p class="text-[13px] font-semibold text-zinc-200 mt-0.5">
                {{ reservation.userName }}
              </p>
            </div>
          </div>

          <!-- Secret Venue Unlocked -->
          <div class="space-y-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] p-4">
            <div class="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#FF4D67] uppercase">
              <Unlock class="w-3.5 h-3.5" />
              Secret Venue Details
            </div>
            <div class="flex items-start gap-2.5 text-[12.5px]">
              <MapPin class="w-4 h-4 text-[#E11D38] shrink-0 mt-0.5" />
              <div>
                <p class="text-white font-semibold">{{ PRODUCT.secretVenue.name }}</p>
                <p class="text-zinc-400 text-[12px] mt-0.5">{{ PRODUCT.secretVenue.address }}</p>
              </div>
            </div>
            <div class="flex items-center justify-between pt-2.5 border-t border-white/[0.07] text-[12.5px]">
              <span class="text-zinc-400 flex items-center gap-1.5">
                <KeyRound class="w-3.5 h-3.5 text-zinc-500" />
                도어 입장 코드
              </span>
              <span class="font-mono font-bold text-[#FF4D67] text-[14px] tracking-widest">
                {{ PRODUCT.secretVenue.doorCode }}
              </span>
            </div>
          </div>

          <div class="text-[11.5px] text-zinc-500 flex items-center justify-between pt-1">
            <span>결제 수단: {{ reservation.paymentMethod }}</span>
            <span class="text-zinc-300 font-semibold">{{ formatCurrency(reservation.totalPrice) }}</span>
          </div>
        </div>
      </div>

      <button
        @click="router.push('/my')"
        class="w-full h-12 rounded-xl bg-white/[0.08] hover:bg-white/[0.13] border border-white/10 text-white text-[13.5px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
      >
        <span>내 초대장 목록으로 이동</span>
        <ArrowRight class="w-4 h-4" />
      </button>
    </div>

    <!-- Payment Checkout Form (Test PG) -->
    <div v-else class="space-y-5">
      <!-- Header Banner -->
      <div class="space-y-1.5">
        <div
          class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#D91E36]/15 border border-[#D91E36]/35 text-[10.5px] font-semibold tracking-[0.14em] text-[#FF5C74] uppercase"
        >
          <ShieldCheck class="w-3.5 h-3.5" />
          Private Payment Link · Test PG
        </div>
        <h1 class="text-[22px] font-semibold tracking-tight text-white">
          예약 확정 결제
        </h1>
        <p class="text-[12.5px] text-zinc-400">
          결제 완료 즉시 좌석이 확정되며 시크릿 베뉴 주소가 공개됩니다.
        </p>
      </div>

      <!-- Order Summary Card -->
      <div class="rounded-2xl bg-[#101015] border border-white/[0.08] overflow-hidden">
        <div class="p-4 flex gap-3.5 items-center border-b border-white/[0.06]">
          <img
            :src="PRODUCT.heroImage"
            alt="Fukuoka Highball Night"
            class="w-16 h-16 rounded-xl object-cover shrink-0 border border-white/10"
          />
          <div class="min-w-0">
            <p class="text-[10.5px] font-semibold tracking-[0.16em] text-[#FF4D67] uppercase">
              {{ PRODUCT.code }}
            </p>
            <h2 class="text-[16px] font-semibold text-white truncate">{{ PRODUCT.title }}</h2>
            <p class="text-[12px] text-zinc-400 mt-0.5">{{ PRODUCT.area }}</p>
          </div>
        </div>

        <div class="p-4 space-y-2.5 text-[12.5px]">
          <div class="flex items-center justify-between">
            <span class="text-zinc-400 flex items-center gap-1.5">
              <Calendar class="w-3.5 h-3.5 text-zinc-500" />
              행사 일정
            </span>
            <span class="text-white font-medium">
              {{ formatKoreanDate(schedule?.date) }} · {{ schedule?.time }}
            </span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-zinc-400 flex items-center gap-1.5">
              <Users class="w-3.5 h-3.5 text-zinc-500" />
              신청 인원 / 신청자
            </span>
            <span class="text-white font-medium">
              {{ reservation.guests }}명 ({{ reservation.userName }})
            </span>
          </div>
          <div class="flex items-center justify-between pt-2.5 border-t border-white/[0.06]">
            <span class="text-zinc-300 font-medium">최종 결제 금액</span>
            <span class="text-[19px] font-bold text-white">
              {{ formatCurrency(reservation.totalPrice) }}
            </span>
          </div>
        </div>
      </div>

      <!-- Payment Method Selector -->
      <div class="space-y-2.5">
        <p class="text-[11px] font-semibold tracking-[0.18em] text-zinc-400 uppercase px-1">
          Payment Method
        </p>

        <button
          v-for="method in paymentMethods"
          :key="method.id"
          @click="selectedMethod = method.id"
          class="w-full text-left p-4 rounded-2xl border flex items-center justify-between transition cursor-pointer"
          :class="
            selectedMethod === method.id
              ? 'bg-[#170C10] border-[#E11D38] shadow-[0_0_20px_rgba(225,29,56,0.16)]'
              : 'bg-[#101015] border-white/[0.08] hover:border-white/20'
          "
        >
          <div class="flex items-center gap-3">
            <div
              class="w-9 h-9 rounded-xl flex items-center justify-center"
              :class="
                selectedMethod === method.id
                  ? 'bg-[#D91E36]/20 text-[#FF4D67]'
                  : 'bg-white/[0.05] text-zinc-400'
              "
            >
              <component :is="method.icon" class="w-4 h-4" />
            </div>
            <div>
              <p class="text-[13.5px] font-semibold text-white">{{ method.label }}</p>
              <p class="text-[11px] text-zinc-500">{{ method.sub }}</p>
            </div>
          </div>

          <span
            class="w-4 h-4 rounded-full border flex items-center justify-center"
            :class="
              selectedMethod === method.id
                ? 'border-[#E11D38]'
                : 'border-zinc-600'
            "
          >
            <span
              v-if="selectedMethod === method.id"
              class="w-2 h-2 rounded-full bg-[#E11D38]"
            />
          </span>
        </button>
      </div>

      <!-- Prototype PG Notice -->
      <div class="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3.5 text-[11.5px] text-zinc-400 leading-relaxed">
        <strong class="text-zinc-200">TEST PG MODE 안내:</strong>
        추후 실제 PG(토스페이먼츠/포트원 등)가 연동될 예정입니다. 현재 프로토타입에서는
        실제 과금 없이 결제 버튼 클릭 즉시 승인 완료 처리됩니다.
      </div>

      <!-- Submit Test Payment CTA -->
      <button
        @click="handleTestPayment"
        :disabled="isProcessing"
        class="w-full h-13 rounded-2xl bg-gradient-to-r from-[#D91E36] to-[#B0162B] hover:from-[#E6223C] hover:to-[#C41930] disabled:opacity-70 text-white text-[14.5px] font-semibold tracking-wide flex items-center justify-center gap-2 shadow-[0_12px_32px_rgba(217,30,54,0.38)] transition cursor-pointer"
      >
        <Loader2 v-if="isProcessing" class="w-4 h-4 animate-spin" />
        <Lock v-else class="w-4 h-4" />
        <span v-if="isProcessing">PG 테스트 승인 처리 중...</span>
        <span v-else>{{ formatCurrency(reservation.totalPrice) }} 결제하기 (테스트)</span>
      </button>
    </div>
  </div>
</template>
