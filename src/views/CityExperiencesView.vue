<script setup>
import { computed } from 'vue'
import {
  MapPin,
  Calendar,
  ArrowUpRight,
  Lock,
  Sparkles,
  Clock,
  Globe,
} from 'lucide-vue-next'
import {
  BRAND_MEDIA,
  PRODUCT,
  state,
  getScheduleRemaining,
  formatShortDate,
  formatCurrency,
} from '../store/specialXStore'

const openSchedules = computed(() =>
  state.schedules.filter((s) => s.status === 'open' && getScheduleRemaining(s.id) > 0)
)

const totalRemaining = computed(() =>
  openSchedules.value.reduce((acc, s) => acc + getScheduleRemaining(s.id), 0)
)

const nextSchedule = computed(() => openSchedules.value[0] || state.schedules[0])
</script>

<template>
  <div class="flex-1 flex flex-col pb-14">
    <!-- Fukuoka City Header Banner -->
    <section class="relative h-[220px] overflow-hidden flex flex-col justify-end px-5 pb-6">
      <img
        :src="BRAND_MEDIA.fukuokaBanner"
        alt="Fukuoka Japan"
        class="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-[#07070A] via-[#07070A]/60 to-[#07070A]/25"
      />
      <div
        class="absolute inset-0 bg-gradient-to-r from-[#D91E36]/18 via-transparent to-transparent"
      />

      <div class="relative z-10 space-y-1.5">
        <div class="flex items-center gap-2">
          <span
            class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-semibold tracking-[0.2em] text-[#FF4D67] uppercase"
          >
            <MapPin class="w-3 h-3" />
            Chapter 01 · Japan
          </span>
        </div>
        <h1 class="text-[30px] font-bold tracking-[0.12em] text-white uppercase leading-none pt-1">
          FUKUOKA
        </h1>
        <p class="text-[12.5px] text-zinc-300">
          후쿠오카에서 열리는 프라이빗 경험 목록
        </p>
      </div>
    </section>

    <!-- Experience List -->
    <section class="px-5 pt-4 space-y-5">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="text-[10.5px] font-semibold tracking-[0.22em] text-zinc-400 uppercase">
            Available Experiences
          </span>
          <span
            class="px-2 py-0.5 rounded-full bg-[#D91E36]/15 border border-[#D91E36]/30 text-[10px] font-bold text-[#FF5C74]"
          >
            1
          </span>
        </div>
        <span class="text-[11px] text-zinc-500">
          {{ openSchedules.length }}개 일정 사전 신청 중
        </span>
      </div>

      <!-- Active MVP Experience Card: 후쿠오카 하이볼 파티 -->
      <router-link
        to="/experience/fukuoka-highball"
        class="group block rounded-[24px] overflow-hidden border border-white/[0.1] hover:border-[#E11D38]/55 bg-[#101015] shadow-[0_20px_50px_rgba(0,0,0,0.75)] transition-all duration-300"
      >
        <div class="relative h-[260px] overflow-hidden">
          <img
            :src="PRODUCT.heroImage"
            :alt="PRODUCT.title"
            class="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-85"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-[#0E0E14] via-[#0E0E14]/35 to-black/25"
          />

          <div class="absolute top-4 left-4 right-4 flex items-center justify-between">
            <span
              class="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10 text-[10px] font-semibold tracking-[0.18em] text-white uppercase"
            >
              {{ PRODUCT.code }} · PRIVATE SOCIAL
            </span>
            <span
              class="px-2.5 py-1 rounded-full bg-[#D91E36]/90 text-[10px] font-semibold tracking-[0.08em] text-white"
            >
              사전 신청 중
            </span>
          </div>

          <div class="absolute bottom-4 left-5 right-5">
            <p class="text-[10.5px] font-medium tracking-[0.2em] text-zinc-300/85 uppercase mb-1">
              {{ PRODUCT.englishTitle }}
            </p>
            <h2 class="text-[23px] font-semibold tracking-[-0.02em] text-white">
              {{ PRODUCT.title }}
            </h2>
          </div>
        </div>

        <div class="p-5 pt-4 space-y-4">
          <p class="text-[12.5px] text-zinc-400 leading-relaxed">
            {{ PRODUCT.tagline }}
          </p>

          <!-- Meta Specs -->
          <div class="flex flex-wrap gap-2 text-[11px] text-zinc-300">
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07]">
              <Clock class="w-3 h-3 text-zinc-400" />
              {{ PRODUCT.duration }}
            </span>
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07]">
              <Globe class="w-3 h-3 text-zinc-400" />
              {{ PRODUCT.language }}
            </span>
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#D91E36]/10 border border-[#D91E36]/25 text-[#FF5C74] font-medium">
              선신청 · 후결제
            </span>
          </div>

          <!-- Schedule & Price Row -->
          <div class="pt-3 border-t border-white/[0.07] flex items-center justify-between text-[12px]">
            <div class="space-y-0.5">
              <div class="flex items-center gap-1.5 text-zinc-300">
                <Calendar class="w-3.5 h-3.5 text-[#E11D38]" />
                <span v-if="nextSchedule">
                  Next · <strong>{{ formatShortDate(nextSchedule.date) }}</strong>
                </span>
                <span v-else>일정 준비 중</span>
              </div>
              <p class="text-[11px] text-zinc-500">
                잔여 {{ totalRemaining }}석 · {{ openSchedules.length }}개 날짜 선택 가능
              </p>
            </div>

            <div class="text-right">
              <p class="text-[16px] font-bold text-white">{{ formatCurrency(PRODUCT.price) }}</p>
              <p class="text-[10.5px] text-zinc-500">사전 신청 시 ₩0</p>
            </div>
          </div>

          <div
            class="w-full h-11 rounded-xl bg-gradient-to-r from-[#D91E36] to-[#B0162B] group-hover:from-[#E6223C] group-hover:to-[#C41930] text-white text-[13px] font-semibold tracking-wide flex items-center justify-center gap-1.5 shadow-[0_8px_24px_rgba(217,30,54,0.3)] transition"
          >
            <span>상세 확인 및 사전 신청</span>
            <ArrowUpRight class="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </router-link>

      <!-- Subtle Locked Teaser Card for Upcoming Fukuoka Drop -->
      <div
        class="rounded-2xl bg-[#0C0C11] border border-dashed border-white/[0.09] p-5 flex items-center justify-between gap-4 opacity-70"
      >
        <div class="flex items-center gap-3.5">
          <div
            class="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center shrink-0"
          >
            <Lock class="w-4 h-4 text-zinc-500" />
          </div>
          <div>
            <p class="text-[10px] font-semibold tracking-[0.2em] text-zinc-500 uppercase">
              DROP 002 · FUKUOKA
            </p>
            <p class="text-[13.5px] font-medium text-zinc-300 mt-0.5">
              두 번째 프라이빗 경험 준비 중
            </p>
          </div>
        </div>
        <Sparkles class="w-4 h-4 text-zinc-600 shrink-0" />
      </div>
    </section>
  </div>
</template>
