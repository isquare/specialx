<script setup>
import { useRouter } from 'vue-router'
import { X, Mail, ArrowRight, Calendar, Users, Sparkles } from 'lucide-vue-next'
import { PRODUCT, formatKoreanDate, formatCurrency } from '../store/specialXStore'

const props = defineProps({
  mail: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close'])
const router = useRouter()

function openPaymentPage() {
  if (!props.mail) return
  const targetId = props.mail.reservationId
  emit('close')
  router.push(`/pay/${targetId}`)
}
</script>

<template>
  <Transition name="fade">
    <div
      v-if="mail"
      class="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/85 backdrop-blur-md p-0 sm:p-4"
      @click.self="emit('close')"
    >
      <div
        class="w-full max-w-[460px] max-h-[92dvh] overflow-y-auto bg-[#0D0D11] border-t sm:border border-white/10 rounded-t-3xl sm:rounded-3xl shadow-2xl"
      >
        <!-- Email Client Header -->
        <div class="sticky top-0 z-10 bg-[#121218]/95 backdrop-blur-md px-5 py-3.5 border-b border-white/[0.07] flex items-center justify-between">
          <div class="flex items-center gap-2">
            <Mail class="w-4 h-4 text-[#E11D38]" />
            <span class="text-[12px] font-medium text-zinc-300">발송된 결제 안내 메일 미리보기</span>
          </div>
          <button
            @click="emit('close')"
            class="w-7 h-7 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <!-- Email Envelope Metadata -->
        <div class="px-5 py-3.5 bg-[#09090C] border-b border-white/[0.06] text-[12px] space-y-1">
          <div class="flex gap-2">
            <span class="text-zinc-500 w-12 shrink-0">From</span>
            <span class="text-zinc-300">Special X Concierge &lt;concierge@specialx.club&gt;</span>
          </div>
          <div class="flex gap-2">
            <span class="text-zinc-500 w-12 shrink-0">To</span>
            <span class="text-zinc-200 font-medium">{{ mail.toName }} &lt;{{ mail.toEmail }}&gt;</span>
          </div>
          <div class="flex gap-2">
            <span class="text-zinc-500 w-12 shrink-0">Subject</span>
            <span class="text-white font-medium">{{ mail.subject }}</span>
          </div>
        </div>

        <!-- Styled Email Body -->
        <div class="p-6">
          <div class="rounded-2xl overflow-hidden border border-white/10 bg-[#070709]">
            <!-- Email Banner -->
            <div class="relative h-36 overflow-hidden">
              <img
                :src="PRODUCT.heroImage"
                alt="Fukuoka Highball Night"
                class="w-full h-full object-cover opacity-65"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/40 to-transparent" />
              <div class="absolute top-3.5 left-4">
                <span class="text-[11px] font-semibold tracking-[0.22em] text-white uppercase">
                  SPECIAL <span class="text-[#E11D38]">X</span>
                </span>
              </div>
              <div class="absolute bottom-3 left-4 right-4">
                <p class="text-[10px] tracking-[0.18em] text-[#FF4D67] uppercase font-semibold mb-0.5">
                  Payment Window Open
                </p>
                <h3 class="text-[18px] font-semibold text-white">{{ PRODUCT.title }}</h3>
              </div>
            </div>

            <!-- Email Content -->
            <div class="p-5 space-y-4">
              <p class="text-[13px] text-zinc-300 leading-relaxed">
                안녕하세요, <span class="text-white font-medium">{{ mail.toName }}</span>님.<br />
                사전 신청하신 <strong class="text-white">{{ PRODUCT.title }}</strong> 행사일이 다가와
                전용 결제 링크를 보내드립니다. 기간 내 결제를 완료하시면 최종 좌석 확정과 함께
                <span class="text-[#FF4D67]">시크릿 베뉴 주소 및 입장 코드</span>가 공개됩니다.
              </p>

              <!-- Booking Box -->
              <div class="rounded-xl bg-white/[0.03] border border-white/[0.08] p-3.5 space-y-2 text-[12px]">
                <div class="flex items-center justify-between">
                  <span class="text-zinc-400 flex items-center gap-1.5">
                    <Calendar class="w-3.5 h-3.5 text-zinc-500" />
                    예약 일정
                  </span>
                  <span class="text-white font-medium">
                    {{ formatKoreanDate(mail.scheduleDate) }} · {{ mail.scheduleTime }}
                  </span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-zinc-400 flex items-center gap-1.5">
                    <Users class="w-3.5 h-3.5 text-zinc-500" />
                    신청 인원
                  </span>
                  <span class="text-white font-medium">{{ mail.guests }}명</span>
                </div>
                <div class="pt-2 border-t border-white/[0.06] flex items-center justify-between">
                  <span class="text-zinc-400">결제 금액</span>
                  <span class="text-[15px] font-semibold text-white">
                    {{ formatCurrency(mail.totalPrice) }}
                  </span>
                </div>
              </div>

              <!-- Email CTA -->
              <button
                @click="openPaymentPage"
                class="w-full h-12 rounded-xl bg-gradient-to-r from-[#D91E36] to-[#B91C1C] hover:from-[#E11D38] hover:to-[#C81E32] text-white font-semibold text-[14px] flex items-center justify-center gap-2 shadow-[0_8px_28px_rgba(217,30,54,0.38)] transition cursor-pointer"
              >
                <Sparkles class="w-4 h-4" />
                <span>전용 결제 페이지로 이동하기</span>
                <ArrowRight class="w-4 h-4" />
              </button>

              <p class="text-[11px] text-zinc-500 text-center">
                예약번호 {{ mail.reservationId }} · 기한 내 미결제 시 대기 게스트에게 좌석이 이관됩니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>
