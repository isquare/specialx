<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { CheckCircle2, Info } from 'lucide-vue-next'
import TopNav from './components/TopNav.vue'
import LoginModal from './components/LoginModal.vue'
import { state } from './store/specialXStore'

const route = useRoute()
const isAdminRoute = computed(() => route.name === 'admin')
</script>

<template>
  <div class="min-h-[100dvh] bg-[#040406] text-[#F5F5F7] relative">
    <!-- Subtle desktop ambient red glow behind mobile shell -->
    <div
      class="pointer-events-none fixed inset-0 crimson-aura opacity-75"
      aria-hidden="true"
    />

    <!-- Admin layout: wider responsive container -->
    <div v-if="isAdminRoute" class="relative z-10 min-h-[100dvh] bg-[#070709]">
      <router-view />
    </div>

    <!-- User-facing mobile-optimized app shell -->
    <div
      v-else
      class="relative z-10 mx-auto w-full max-w-[460px] min-h-[100dvh] bg-[#07070A] sm:border-x sm:border-white/[0.06] sm:shadow-[0_0_90px_rgba(0,0,0,0.95)] flex flex-col"
    >
      <TopNav />
      <main class="flex-1 flex flex-col">
        <router-view />
      </main>
    </div>

    <!-- Prototype Social Login Modal -->
    <LoginModal />

    <!-- Global Toast Notification -->
    <Transition name="sheet">
      <div
        v-if="state.toast"
        class="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-32px)] max-w-[420px]"
      >
        <div
          class="px-4 py-3 rounded-2xl bg-[#16161D]/95 backdrop-blur-xl border border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.75)] flex items-center gap-2.5 text-[13px] text-zinc-100"
        >
          <CheckCircle2
            v-if="state.toast.type === 'success'"
            class="w-4 h-4 text-[#FF3B56] shrink-0"
          />
          <Info v-else class="w-4 h-4 text-zinc-400 shrink-0" />
          <span class="leading-snug">{{ state.toast.message }}</span>
        </div>
      </div>
    </Transition>
  </div>
</template>
