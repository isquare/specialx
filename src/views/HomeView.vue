<script setup>
import { computed } from 'vue'
import {
  ArrowDown,
  ArrowUpRight,
  Globe,
  Lock,
  Mail,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-vue-next'
import {
  BRAND_MEDIA,
  state,
  getScheduleRemaining,
} from '../store/specialXStore'

const openSchedules = computed(() =>
  state.schedules.filter((s) => s.status === 'open' && getScheduleRemaining(s.id) > 0)
)

const totalRemaining = computed(() =>
  openSchedules.value.reduce((acc, s) => acc + getScheduleRemaining(s.id), 0)
)

const lockedCities = [
  { name: '오사카', label: 'Chapter 02' },
  { name: '연길', label: 'Chapter 03' },
  { name: '가오슝', label: 'Chapter 04' },
]

function scrollToDestination() {
  const el = document.getElementById('first-destination')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="flex-1 flex flex-col pb-14">
    <!-- 1. Atmospheric Opening Hero (No cocktail image) -->
    <section class="relative min-h-[540px] overflow-hidden flex flex-col justify-end px-6 pb-10 pt-16">
      <img
        :src="BRAND_MEDIA.mainHero"
        alt="Special X Night Cityscape"
        class="absolute inset-0 w-full h-full object-cover object-center scale-[1.03] opacity-55"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-[#07070A] via-[#07070A]/65 to-[#07070A]/35"
      />
      <div
        class="absolute inset-0 bg-gradient-to-tr from-[#D91E36]/20 via-transparent to-transparent"
      />

      <div class="relative z-10 space-y-5">
        <div
          class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-[#FF2E4C] animate-pulse" />
          <span class="text-[10px] font-semibold tracking-[0.24em] text-zinc-200 uppercase">
            Private Cross-Border Club
          </span>
        </div>

        <h1 class="text-[36px] leading-[1.12] font-semibold tracking-[-0.03em] text-white">
          어디에도 없는 밤,<br />
          <span class="text-zinc-400 font-light">국경 너머의 초대.</span>
        </h1>

        <p class="text-[14px] leading-relaxed text-zinc-300/90 max-w-[330px]">
          다른 플랫폼에서는 만날 수 없는,<br />
          해외 로컬과 글로벌 게스트가 함께하는<br />
          프라이빗한 경험 플랫폼.
        </p>

        <div class="pt-2">
          <button
            @click="scrollToDestination"
            class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-zinc-400 hover:text-white uppercase transition cursor-pointer group"
          >
            <span>Discover Special X</span>
            <ArrowDown class="w-3.5 h-3.5 text-[#E11D38] transition-transform group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>

    <!-- 2. Service Manifesto — Extended Editorial Narrative -->
    <section class="px-6 pt-12 space-y-6">
      <div class="space-y-3">
        <span class="text-[10.5px] font-semibold tracking-[0.26em] text-[#FF3B56] uppercase block">
          About Special X
        </span>
        <h2 class="text-[24px] leading-[1.28] font-semibold tracking-[-0.02em] text-white">
          검색으로는 닿을 수 없는<br />
          도시의 가장 깊은 밤.
        </h2>
        <p class="text-[13.5px] leading-[1.75] text-zinc-400">
          흔한 관광 투어도, 누구나 예약하는 오픈 파티도 아닙니다.
          <strong class="text-zinc-200 font-medium">Special X</strong>는 해외 각 도시의 숨겨진 공간에서
          현지 로컬과 전 세계에서 온 소수의 게스트가 오직 한 번뿐인 밤을 공유할 수 있도록 설계된
          프라이빗 경험 큐레이션 서비스입니다.
        </p>
      </div>

      <!-- Moody Atmospheric Lounge Visual (Cocktail-free) -->
      <div class="relative rounded-3xl overflow-hidden border border-white/[0.08] h-[230px]">
        <img
          :src="BRAND_MEDIA.manifestoLounge"
          alt="Private Intimate Atmosphere"
          class="w-full h-full object-cover opacity-75"
        />
        <div
          class="absolute inset-0 bg-gradient-to-t from-[#07070A] via-[#07070A]/25 to-transparent"
        />
        <div class="absolute bottom-4 left-5 right-5 flex items-end justify-between">
          <div>
            <p class="text-[10px] tracking-[0.22em] text-[#FF4D67] font-semibold uppercase">
              Not Listed Anywhere Else
            </p>
            <p class="text-[13.5px] text-white font-medium mt-0.5">
              소수 정예 · 사전 신청 기반 프라이빗 게더링
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Why Special X — Three Curated Pillars -->
    <section class="px-6 pt-12 space-y-4">
      <div class="flex items-center justify-between">
        <span class="text-[10.5px] font-semibold tracking-[0.24em] text-zinc-500 uppercase">
          Why Special X
        </span>
        <span class="h-px flex-1 bg-white/[0.07] ml-4" />
      </div>

      <div class="space-y-3">
        <div class="rounded-2xl bg-[#0E0E13] border border-white/[0.07] p-5 flex gap-4">
          <div
            class="w-10 h-10 rounded-xl bg-[#D91E36]/12 border border-[#D91E36]/30 flex items-center justify-center shrink-0"
          >
            <Globe class="w-4 h-4 text-[#FF4D67]" />
          </div>
          <div class="space-y-1">
            <h3 class="text-[14.5px] font-semibold text-white">해외 로컬 · 글로벌 게스트와의 만남</h3>
            <p class="text-[12.5px] text-zinc-400 leading-relaxed">
              여행자끼리만 모이는 자리가 아닌, 현지 크리에이터·로컬 호스트와 자연스럽게 교류하는
              크로스보더 소셜 경험을 만듭니다.
            </p>
          </div>
        </div>

        <div class="rounded-2xl bg-[#0E0E13] border border-white/[0.07] p-5 flex gap-4">
          <div
            class="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.09] flex items-center justify-center shrink-0"
          >
            <Lock class="w-4 h-4 text-zinc-200" />
          </div>
          <div class="space-y-1">
            <h3 class="text-[14.5px] font-semibold text-white">확정된 소수에게만 열리는 시크릿 베뉴</h3>
            <p class="text-[12.5px] text-zinc-400 leading-relaxed">
              프라이버시와 공간의 밀도를 지키기 위해 정확한 장소와 입장 코드는
              최종 예약이 확정된 게스트에게만 개별 공개됩니다.
            </p>
          </div>
        </div>

        <div class="rounded-2xl bg-[#0E0E13] border border-white/[0.07] p-5 flex gap-4">
          <div
            class="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.09] flex items-center justify-center shrink-0"
          >
            <Users class="w-4 h-4 text-zinc-200" />
          </div>
          <div class="space-y-1">
            <h3 class="text-[14.5px] font-semibold text-white">단 하나의 큐레이션, 소수 정예 운영</h3>
            <p class="text-[12.5px] text-zinc-400 leading-relaxed">
              수백 개의 상품을 나열하지 않습니다. 오직 우리가 직접 검증하고
              기획한 특별한 밤만을 엄선해 소수 정예로 오픈합니다.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. How Access Works (Vertical Minimal Protocol) -->
    <section class="px-6 pt-12 space-y-5">
      <div class="flex items-center justify-between">
        <span class="text-[10.5px] font-semibold tracking-[0.24em] text-zinc-500 uppercase">
          Private Protocol
        </span>
        <span class="h-px flex-1 bg-white/[0.07] ml-4" />
      </div>

      <div class="rounded-3xl bg-[#0C0C11] border border-white/[0.07] p-6 space-y-6">
        <div class="flex gap-4">
          <div class="flex flex-col items-center">
            <span
              class="w-7 h-7 rounded-full bg-[#D91E36]/20 border border-[#D91E36]/45 text-[11px] font-bold text-[#FF4D67] flex items-center justify-center"
            >
              01
            </span>
            <span class="w-px flex-1 bg-gradient-to-b from-[#D91E36]/40 to-white/10 mt-2" />
          </div>
          <div class="pb-1">
            <p class="text-[14px] font-semibold text-white">원하는 날짜로 먼저 사전 신청</p>
            <p class="text-[12.5px] text-zinc-400 mt-1 leading-relaxed">
              지금 당장 결제하지 않아도 됩니다. 참가 가능한 일정을 선택해 우선 좌석을 신청하세요.
            </p>
          </div>
        </div>

        <div class="flex gap-4">
          <div class="flex flex-col items-center">
            <span
              class="w-7 h-7 rounded-full bg-white/[0.06] border border-white/15 text-[11px] font-bold text-zinc-200 flex items-center justify-center"
            >
              02
            </span>
            <span class="w-px flex-1 bg-white/10 mt-2" />
          </div>
          <div class="pb-1">
            <p class="text-[14px] font-semibold text-white flex items-center gap-1.5">
              <span>개최 전 전용 결제 메일 수신</span>
              <Mail class="w-3.5 h-3.5 text-[#E11D38]" />
            </p>
            <p class="text-[12.5px] text-zinc-400 mt-1 leading-relaxed">
              예약일이 가까워지면 등록하신 이메일로 프라이빗 결제 페이지 링크를 보내드립니다.
            </p>
          </div>
        </div>

        <div class="flex gap-4">
          <div class="flex flex-col items-center">
            <span
              class="w-7 h-7 rounded-full bg-white/[0.06] border border-white/15 text-[11px] font-bold text-zinc-200 flex items-center justify-center"
            >
              03
            </span>
          </div>
          <div>
            <p class="text-[14px] font-semibold text-white">결제 완료 & 시크릿 베뉴 잠금 해제</p>
            <p class="text-[12.5px] text-zinc-400 mt-1 leading-relaxed">
              결제를 완료하면 전용 디지털 패스와 함께 비밀 장소 주소 및 도어 코드가 열립니다.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. First Destination Reveal — [FUKUOKA] -->
    <section id="first-destination" class="px-6 pt-16 space-y-6">
      <div class="text-center space-y-2.5">
        <div
          class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D91E36]/12 border border-[#D91E36]/30 text-[10px] font-semibold tracking-[0.22em] text-[#FF4D67] uppercase"
        >
          <Sparkles class="w-3 h-3" />
          Chapter 01 · First City
        </div>
        <h2 class="text-[23px] font-semibold tracking-[-0.02em] text-white">
          첫번째 경험은 이곳에서 열립니다.
        </h2>
        <p class="text-[12.5px] text-zinc-500">
          도시를 선택해 현재 오픈된 프라이빗 경험을 확인하세요.
        </p>
      </div>

      <!-- [FUKUOKA] Interactive Destination Card -->
      <router-link
        to="/city/fukuoka"
        class="group block relative rounded-[28px] overflow-hidden border border-white/[0.12] hover:border-[#E11D38]/65 bg-[#0F0F14] shadow-[0_24px_70px_rgba(0,0,0,0.85)] transition-all duration-500"
      >
        <div class="relative h-[340px] overflow-hidden flex flex-col justify-between p-6">
          <img
            :src="BRAND_MEDIA.fukuokaCard"
            alt="Fukuoka Night Atmosphere"
            class="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-70"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-[#07070A] via-[#07070A]/45 to-black/40"
          />
          <div
            class="absolute inset-0 bg-gradient-to-br from-[#D91E36]/20 via-transparent to-transparent opacity-70 group-hover:opacity-100 transition-opacity"
          />

          <!-- Top Status Row -->
          <div class="relative z-10 flex items-center justify-between">
            <span
              class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-semibold tracking-[0.2em] text-zinc-200 uppercase"
            >
              <MapPin class="w-3 h-3 text-[#FF3B56]" />
              JAPAN · 33.59° N
            </span>

            <span
              class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D91E36]/90 text-[10px] font-semibold tracking-[0.12em] text-white uppercase"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              OPEN NOW
            </span>
          </div>

          <!-- Center/Bottom Big Editorial [FUKUOKA] -->
          <div class="relative z-10 space-y-4">
            <div class="space-y-1">
              <p class="text-[11px] font-medium tracking-[0.28em] text-[#FF5C74] uppercase">
                First Destination
              </p>
              <div class="flex items-end justify-between gap-2">
                <h3
                  class="text-[40px] leading-none font-bold tracking-[0.14em] text-white uppercase"
                >
                  FUKUOKA
                </h3>
                <span
                  class="w-10 h-10 rounded-full bg-white/10 group-hover:bg-[#E11D38] border border-white/15 group-hover:border-[#E11D38] flex items-center justify-center text-white transition-all shrink-0"
                >
                  <ArrowUpRight
                    class="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
              <p class="text-[13px] text-zinc-300 pt-1">
                후쿠오카 · 현재 <strong class="text-white">1개의 경험</strong> 오픈됨
                <span class="text-zinc-400">({{ openSchedules.length }}개 일정 · 잔여 {{ totalRemaining }}석)</span>
              </p>
            </div>

            <div class="pt-3 border-t border-white/15 flex items-center justify-between text-[12px]">
              <span class="text-zinc-300 font-medium">후쿠오카 경험 목록 보기</span>
              <span class="text-[#FF5C74] font-semibold tracking-wider uppercase text-[11px]">
                Enter City →
              </span>
            </div>
          </div>
        </div>
      </router-link>

      <!-- Subtle Locked Future Cities -->
      <div class="grid grid-cols-3 gap-2 pt-1">
        <div
          v-for="city in lockedCities"
          :key="city.name"
          class="rounded-2xl bg-[#0B0B10] border border-white/[0.05] px-3 py-3.5 text-center space-y-1 opacity-55"
        >
          <Lock class="w-3 h-3 text-zinc-600 mx-auto" />
          <p class="text-[11px] font-semibold tracking-[0.16em] text-zinc-400">
            {{ city.name }}
          </p>
          <p class="text-[9.5px] text-zinc-600 uppercase tracking-wider">Soon</p>
        </div>
      </div>
    </section>

    <!-- Minimal Footer -->
    <footer
      class="px-6 mt-14 pt-6 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-zinc-500"
    >
      <div class="flex items-center gap-1.5">
        <Sparkles class="w-3 h-3 text-[#E11D38]" />
        <span class="tracking-[0.18em] uppercase font-medium">Special X</span>
      </div>
      <div class="flex items-center gap-3.5">
        <router-link to="/my" class="hover:text-zinc-300 transition">내 초대장</router-link>
        <router-link to="/admin" class="hover:text-zinc-300 transition">관리자</router-link>
      </div>
    </footer>
  </div>
</template>
