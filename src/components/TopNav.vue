<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Mail, ShieldCheck, User, ChevronLeft } from 'lucide-vue-next'
import { state, openLoginModal, unreadMyEmailCount } from '../store/specialXStore'

const route = useRoute()
const router = useRouter()

const isSubPage = computed(() => route.name !== 'home')
</script>

<template>
  <header class="sticky top-0 z-40 glass-nav px-4 h-14 flex items-center justify-between">
    <!-- Left: Back or Brand -->
    <div class="flex items-center gap-2">
      <button
        v-if="isSubPage"
        @click="router.back()"
        class="w-8 h-8 -ml-1 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/5 transition"
        aria-label="뒤로가기"
      >
        <ChevronLeft class="w-5 h-5" />
      </button>

      <router-link to="/" class="flex items-center gap-1.5 group">
        <span class="text-[15px] font-semibold tracking-[0.22em] text-white uppercase">
          SPECIAL <span class="text-[#E11D38] font-bold">X</span>
        </span>
      </router-link>
    </div>

    <!-- Right: Actions -->
    <div class="flex items-center gap-1.5">
      <router-link
        to="/admin"
        class="px-2.5 py-1.5 rounded-full text-[11px] font-medium tracking-wider uppercase text-zinc-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.07] transition flex items-center gap-1"
        title="관리자 콘솔"
      >
        <ShieldCheck class="w-3.5 h-3.5 text-[#E11D38]" />
        <span>Admin</span>
      </router-link>

      <router-link
        to="/my"
        class="relative w-8 h-8 rounded-full flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/[0.07] transition"
        title="내 초대장 & 메일함"
      >
        <Mail class="w-4 h-4" />
        <span
          v-if="unreadMyEmailCount > 0"
          class="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#E11D38] ring-2 ring-[#060608]"
        />
      </router-link>

      <button
        v-if="!state.user"
        @click="openLoginModal()"
        class="px-3 py-1.5 rounded-full text-[11px] font-medium tracking-wide text-white bg-white/[0.08] hover:bg-white/[0.14] border border-white/10 transition"
      >
        Sign In
      </button>

      <router-link
        v-else
        to="/my"
        class="flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 transition"
      >
        <span
          class="w-6 h-6 rounded-full bg-gradient-to-br from-[#E11D38] to-[#7F1D1D] text-[11px] font-bold text-white flex items-center justify-center"
        >
          {{ state.user.avatarInitial }}
        </span>
        <span class="text-[11px] font-medium text-zinc-200 max-w-[68px] truncate">
          {{ state.user.name.split(' ')[0] }}
        </span>
      </router-link>
    </div>
  </header>
</template>
