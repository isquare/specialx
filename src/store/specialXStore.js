import { reactive, computed, watch } from 'vue'

const STORAGE_KEY = 'special_x_mvp_state_v1'

export const BRAND_MEDIA = {
  mainHero:
    'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1200&q=85',
  manifestoLounge:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
  fukuokaCard:
    'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1200&q=85',
  fukuokaBanner:
    'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=85',
}

export const PRODUCT = {
  id: 'fukuoka-highball',
  code: 'DROP 001',
  city: 'FUKUOKA, JAPAN',
  area: 'Tenjin · Nakasu Secret District',
  title: '후쿠오카 하이볼 파티',
  englishTitle: 'Fukuoka Highball Night',
  tagline: '숨겨진 후쿠오카의 밤, 로컬과 글로벌 게스트가 한 잔으로 이어지는 프라이빗 나이트.',
  price: 89000,
  currency: 'KRW',
  duration: '180 min',
  language: 'KR · JP · EN',
  ageLimit: '만 20세 이상',
  heroImage:
    'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=85',
  landingHeroImage:
    'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=1200&q=85',
  gallery: [
    {
      url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=85',
      caption: 'Craft Japanese Whisky Highball',
      sub: '로컬 바텐더가 직접 카빙한 얼음과 엄선된 재패니즈 위스키',
    },
    {
      url: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=85',
      caption: 'Hidden Bar Counter',
      sub: '간판 없는 프라이빗 바, 오직 초대된 소수에게만 열리는 공간',
    },
    {
      url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=85',
      caption: 'Fukuoka After Dark',
      sub: '네온이 번지는 후쿠오카의 밤거리 너머, 특별한 만남',
    },
    {
      url: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1200&q=85',
      caption: 'Intimate Global Gathering',
      sub: '후쿠오카 로컬 크리에이터 & 세계 각국 여행자들의 프라이빗 소셜',
    },
  ],
  highlights: [
    {
      num: '01',
      title: 'Japanese Craft Highball 3종',
      desc: '하쿠슈·야마자키·로컬 크래프트 진/위스키 기반 시그니처 하이볼 3잔과 페어링 스몰 디쉬 제공.',
    },
    {
      num: '02',
      title: 'Curated Local & Global Mix',
      desc: '후쿠오카 현지 로컬 게스트 50% + 해외 여행자 50% 비율로 큐레이션되는 소수 정예 모임.',
    },
    {
      num: '03',
      title: 'Secret Venue Unlock',
      desc: '정확한 바 위치와 도어 패스코드는 행사 전 최종 결제를 완료한 게스트에게만 개별 공개.',
    },
  ],
  secretVenue: {
    name: 'BAR KURO (バー クロ) — Secret 4F',
    address: 'Fukuoka-shi, Chuo-ku, Daimyo 1-chome, Hidden Alley 4F',
    doorCode: '0419#',
    hostContact: 'Concierge Kenji · LINE @specialx_fuk',
  },
}

export const TEST_ACCOUNTS = {
  google: {
    id: 'usr_google_01',
    name: 'Alex Kim',
    email: 'alex.kim@gmail.com',
    provider: 'google',
    providerLabel: 'Google',
    avatarInitial: 'A',
    memberNo: 'SX-2027-0194',
  },
  facebook: {
    id: 'usr_fb_01',
    name: 'Minji Park',
    email: 'minji.park@facebook.test',
    provider: 'facebook',
    providerLabel: 'Facebook',
    avatarInitial: 'M',
    memberNo: 'SX-2027-0281',
  },
  line: {
    id: 'usr_line_01',
    name: 'Haruto Sato',
    email: 'haruto.sato@line.test',
    provider: 'line',
    providerLabel: 'LINE',
    avatarInitial: 'H',
    memberNo: 'SX-2027-0347',
  },
}

function getDefaultData() {
  return {
    schedules: [
      {
        id: 'sch_01',
        productId: 'fukuoka-highball',
        date: '2027-01-15',
        time: '20:00',
        capacity: 12,
        price: 89000,
        paymentOpenDate: '2027-01-08',
        edition: 'Friday Midnight Edition',
        status: 'open',
      },
      {
        id: 'sch_02',
        productId: 'fukuoka-highball',
        date: '2027-01-22',
        time: '20:00',
        capacity: 10,
        price: 89000,
        paymentOpenDate: '2027-01-15',
        edition: 'Hidden Counter Session',
        status: 'open',
      },
      {
        id: 'sch_03',
        productId: 'fukuoka-highball',
        date: '2027-01-29',
        time: '20:30',
        capacity: 14,
        price: 89000,
        paymentOpenDate: '2027-01-22',
        edition: 'Vinyl & Whisky Night',
        status: 'open',
      },
      {
        id: 'sch_04',
        productId: 'fukuoka-highball',
        date: '2027-02-05',
        time: '20:00',
        capacity: 12,
        price: 89000,
        paymentOpenDate: '2027-01-29',
        edition: 'Winter Speakeasy Vol.2',
        status: 'open',
      },
    ],
    reservations: [
      {
        id: 'RSV-8412',
        productId: 'fukuoka-highball',
        scheduleId: 'sch_01',
        userId: 'seed_u1',
        userName: 'Yuki Tanaka',
        userEmail: 'yuki.tanaka@example.jp',
        provider: 'line',
        guests: 2,
        totalPrice: 178000,
        status: 'paid', // pre_registered | payment_sent | paid
        note: '위스키 페어링 기대됩니다.',
        createdAt: '2026-12-08T14:20:00+09:00',
        paymentMailSentAt: '2026-12-10T10:00:00+09:00',
        paidAt: '2026-12-10T11:35:00+09:00',
        paymentMethod: 'Apple Pay (TEST)',
        passCode: 'SX-FUK-8412',
      },
      {
        id: 'RSV-8419',
        productId: 'fukuoka-highball',
        scheduleId: 'sch_01',
        userId: 'seed_u2',
        userName: 'Daniel Cho',
        userEmail: 'daniel.cho@example.com',
        provider: 'google',
        guests: 2,
        totalPrice: 178000,
        status: 'payment_sent',
        note: '혼자 여행 중인데 글로벌 게스트들과 교류하고 싶어요.',
        createdAt: '2026-12-09T18:10:00+09:00',
        paymentMailSentAt: '2026-12-11T09:30:00+09:00',
        paidAt: null,
        paymentMethod: null,
        passCode: null,
      },
      {
        id: 'RSV-8425',
        productId: 'fukuoka-highball',
        scheduleId: 'sch_01',
        userId: 'seed_u3',
        userName: 'Claire Laurent',
        userEmail: 'claire.l@example.fr',
        provider: 'facebook',
        guests: 5,
        totalPrice: 445000,
        status: 'pre_registered',
        note: 'Visiting Fukuoka with friends from Paris.',
        createdAt: '2026-12-10T21:05:00+09:00',
        paymentMailSentAt: null,
        paidAt: null,
        paymentMethod: null,
        passCode: null,
      },
      {
        id: 'RSV-8431',
        productId: 'fukuoka-highball',
        scheduleId: 'sch_02',
        userId: 'seed_u4',
        userName: 'Sora Watanabe',
        userEmail: 'sora.w@example.jp',
        provider: 'line',
        guests: 3,
        totalPrice: 267000,
        status: 'pre_registered',
        note: 'Local designer in Tenjin.',
        createdAt: '2026-12-11T11:15:00+09:00',
        paymentMailSentAt: null,
        paidAt: null,
        paymentMethod: null,
        passCode: null,
      },
    ],
    sentEmails: [
      {
        id: 'MAIL-1001',
        reservationId: 'RSV-8419',
        toEmail: 'daniel.cho@example.com',
        toName: 'Daniel Cho',
        subject: '[Special X] 후쿠오카 하이볼 파티 — 전용 결제 링크가 오픈되었습니다',
        scheduleDate: '2027-01-15',
        scheduleTime: '20:00',
        guests: 2,
        totalPrice: 178000,
        sentAt: '2026-12-11T09:30:00+09:00',
        read: false,
      },
    ],
    user: null,
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && Array.isArray(parsed.schedules) && Array.isArray(parsed.reservations)) {
        return {
          ...getDefaultData(),
          ...parsed,
        }
      }
    }
  } catch (e) {
    console.warn('Failed to load Special X state:', e)
  }
  return getDefaultData()
}

const persisted = loadState()

export const state = reactive({
  schedules: persisted.schedules,
  reservations: persisted.reservations,
  sentEmails: persisted.sentEmails || [],
  user: persisted.user || null,
  // UI ephemeral state
  loginModalOpen: false,
  postLoginAction: null,
  toast: null,
})

// Persist core state automatically
watch(
  () => ({
    schedules: state.schedules,
    reservations: state.reservations,
    sentEmails: state.sentEmails,
    user: state.user,
  }),
  (val) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
    } catch (e) {
      console.warn('Failed to persist state:', e)
    }
  },
  { deep: true }
)

let toastTimer = null
export function showToast(message, type = 'default') {
  state.toast = { message, type, id: Date.now() }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    state.toast = null
  }, 3400)
}

export function openLoginModal(onSuccess = null) {
  state.postLoginAction = onSuccess
  state.loginModalOpen = true
}

export function closeLoginModal() {
  state.loginModalOpen = false
  state.postLoginAction = null
}

export function loginWithProvider(provider) {
  const account = TEST_ACCOUNTS[provider] || TEST_ACCOUNTS.google
  state.user = { ...account }
  state.loginModalOpen = false
  showToast(`${account.providerLabel} 테스트 계정(${account.name})으로 로그인되었습니다.`, 'success')
  if (typeof state.postLoginAction === 'function') {
    const fn = state.postLoginAction
    state.postLoginAction = null
    fn(state.user)
  }
}

export function logout() {
  state.user = null
  showToast('로그아웃되었습니다.')
}

export function getScheduleBookedCount(scheduleId) {
  return state.reservations
    .filter((r) => r.scheduleId === scheduleId)
    .reduce((sum, r) => sum + Number(r.guests || 0), 0)
}

export function getScheduleRemaining(scheduleId) {
  const sch = state.schedules.find((s) => s.id === scheduleId)
  if (!sch) return 0
  return Math.max(0, Number(sch.capacity) - getScheduleBookedCount(scheduleId))
}

export function getScheduleById(scheduleId) {
  return state.schedules.find((s) => s.id === scheduleId) || null
}

export function addSchedule({ date, time, capacity, price, paymentOpenDate, edition }) {
  const id = `sch_${Date.now().toString(36)}`
  const newSchedule = {
    id,
    productId: PRODUCT.id,
    date,
    time: time || '20:00',
    capacity: Number(capacity) || 12,
    price: Number(price) || PRODUCT.price,
    paymentOpenDate: paymentOpenDate || computePaymentOpenDate(date),
    edition: edition?.trim() || 'Private Night Session',
    status: 'open',
  }
  state.schedules.push(newSchedule)
  state.schedules.sort((a, b) => a.date.localeCompare(b.date))
  showToast(`${formatKoreanDate(date)} 일정이 등록되었습니다.`, 'success')
  return newSchedule
}

export function updateSchedule(id, patch) {
  const idx = state.schedules.findIndex((s) => s.id === id)
  if (idx !== -1) {
    state.schedules[idx] = { ...state.schedules[idx], ...patch }
  }
}

export function deleteSchedule(id) {
  const idx = state.schedules.findIndex((s) => s.id === id)
  if (idx !== -1) {
    state.schedules.splice(idx, 1)
    showToast('일정이 삭제되었습니다.')
  }
}

export function createPreRegistration({ scheduleId, guests, email, note = '' }) {
  const sch = getScheduleById(scheduleId)
  if (!sch) throw new Error('유효하지 않은 일정입니다.')
  const remaining = getScheduleRemaining(scheduleId)
  if (guests > remaining) throw new Error('잔여 인원이 부족합니다.')

  const num = Math.floor(1000 + Math.random() * 9000)
  const reservation = {
    id: `RSV-${num}`,
    productId: PRODUCT.id,
    scheduleId,
    userId: state.user?.id || `guest_${num}`,
    userName: state.user?.name || 'Guest',
    userEmail: email?.trim() || state.user?.email || 'guest@specialx.io',
    provider: state.user?.provider || 'google',
    guests: Number(guests),
    totalPrice: Number(sch.price || PRODUCT.price) * Number(guests),
    status: 'pre_registered',
    note: note.trim(),
    createdAt: new Date().toISOString(),
    paymentMailSentAt: null,
    paidAt: null,
    paymentMethod: null,
    passCode: null,
  }
  state.reservations.unshift(reservation)
  return reservation
}

export function sendPaymentEmail(reservationId) {
  const rsv = state.reservations.find((r) => r.id === reservationId)
  if (!rsv) return null
  const sch = getScheduleById(rsv.scheduleId)
  const now = new Date().toISOString()

  if (rsv.status === 'pre_registered') {
    rsv.status = 'payment_sent'
  }
  rsv.paymentMailSentAt = now

  const mail = {
    id: `MAIL-${Math.floor(1000 + Math.random() * 9000)}`,
    reservationId: rsv.id,
    toEmail: rsv.userEmail,
    toName: rsv.userName,
    subject: `[Special X] ${PRODUCT.title} — 전용 결제 링크가 도착했습니다`,
    scheduleDate: sch?.date || '미정',
    scheduleTime: sch?.time || '20:00',
    guests: rsv.guests,
    totalPrice: rsv.totalPrice,
    sentAt: now,
    read: false,
  }
  state.sentEmails.unshift(mail)
  showToast(`${rsv.userName}(${rsv.userEmail})님께 결제 페이지 메일을 발송했습니다.`, 'success')
  return mail
}

export function sendPaymentEmailsForSchedule(scheduleId) {
  const targets = state.reservations.filter(
    (r) => r.scheduleId === scheduleId && r.status === 'pre_registered'
  )
  const sent = targets.map((t) => sendPaymentEmail(t.id)).filter(Boolean)
  if (sent.length === 0) {
    showToast('해당 일정에 결제 메일 발송 대기 중인 신청자가 없습니다.')
  } else {
    showToast(`총 ${sent.length}명에게 결제 페이지 메일을 일괄 발송했습니다.`, 'success')
  }
  return sent
}

export function completeTestPayment(reservationId, paymentMethod = '신용/체크카드 (TEST PG)') {
  const rsv = state.reservations.find((r) => r.id === reservationId)
  if (!rsv) return null
  rsv.status = 'paid'
  rsv.paidAt = new Date().toISOString()
  rsv.paymentMethod = paymentMethod
  rsv.passCode = `SX-FUK-${rsv.id.replace('RSV-', '')}`

  // Mark associated email as read
  state.sentEmails.forEach((m) => {
    if (m.reservationId === reservationId) m.read = true
  })

  showToast('테스트 결제가 완료되었습니다! 프라이빗 초대장이 활성화되었습니다.', 'success')
  return rsv
}

export function resetDemoData() {
  const fresh = getDefaultData()
  state.schedules.splice(0, state.schedules.length, ...fresh.schedules)
  state.reservations.splice(0, state.reservations.length, ...fresh.reservations)
  state.sentEmails.splice(0, state.sentEmails.length, ...fresh.sentEmails)
  showToast('데모 데이터가 초기 상태로 리셋되었습니다.')
}

export const myReservations = computed(() => {
  if (!state.user) return []
  return state.reservations.filter(
    (r) => r.userId === state.user.id || r.userEmail === state.user.email
  )
})

export const myEmails = computed(() => {
  if (!state.user) return state.sentEmails
  const mine = state.sentEmails.filter((m) => m.toEmail === state.user.email)
  return mine
})

export const unreadMyEmailCount = computed(() => {
  if (!state.user) return 0
  return state.sentEmails.filter((m) => m.toEmail === state.user.email && !m.read).length
})

export function computePaymentOpenDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(`${dateStr}T00:00:00`)
  if (Number.isNaN(d.getTime())) return ''
  d.setDate(d.getDate() - 7)
  return d.toISOString().slice(0, 10)
}

export function formatKoreanDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(`${dateStr}T00:00:00`)
  if (Number.isNaN(d.getTime())) return dateStr
  const days = ['일', '월', '화', '수', '목', '금', '토']
  const month = d.getMonth() + 1
  const day = d.getDate()
  const dow = days[d.getDay()]
  return `${month}월 ${day}일 (${dow})`
}

export function formatShortDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(`${dateStr}T00:00:00`)
  if (Number.isNaN(d.getTime())) return dateStr
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${m}.${day} ${days[d.getDay()]}`
}

export function formatCurrency(amount) {
  return `₩${Number(amount || 0).toLocaleString('ko-KR')}`
}
