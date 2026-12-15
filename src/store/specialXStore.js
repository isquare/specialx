import { reactive, computed, watch } from 'vue'

const STORAGE_KEY = 'special_x_mvp_state_v2'

export const AGE_POLICY = {
  referenceYear: 2026,
  M: { label: '남성', shortLabel: '남', minAge: 30, maxAge: 49 },
  F: { label: '여성', shortLabel: '여', minAge: 25, maxAge: 45 },
}

export function validateBirthYear(gender, birthYear) {
  const policy = AGE_POLICY[gender]
  if (!policy) {
    return { valid: false, age: null, message: '성별을 선택해주세요.' }
  }
  const year = Number(birthYear)
  if (!Number.isInteger(year) || String(birthYear).trim().length !== 4) {
    return { valid: false, age: null, message: '태어난 해 4자리를 입력해주세요. (예: 1994)' }
  }
  const age = AGE_POLICY.referenceYear - year
  const minYear = AGE_POLICY.referenceYear - policy.maxAge
  const maxYear = AGE_POLICY.referenceYear - policy.minAge
  if (age < policy.minAge || age > policy.maxAge) {
    return {
      valid: false,
      age,
      minYear,
      maxYear,
      message: `${policy.label}은 ${policy.minAge}~${policy.maxAge}세(${minYear}~${maxYear}년생)만 신청 가능합니다. (입력: ${age}세)`,
    }
  }
  return { valid: true, age, minYear, maxYear, message: `${age}세 · 신청 가능` }
}

export const ID_CHECK_POLICY = {
  title: '입장 시 신분증 확인 절차 안내',
  summary:
    '프라이빗 게더링의 연령 기준 준수 및 본인 확인을 위해 입장 시 실물 또는 모바일 신분증 확인이 필수입니다.',
  steps: [
    '입장 전 데스크에서 실물 신분증(여권, 주민등록증, 운전면허증) 또는 정부24/PASS 모바일 신분증을 제시해 주세요.',
    '사전 신청 시 입력하신 성별 및 태어난 해(출생연도)와 신분증 정보가 일치해야 입장이 승인됩니다.',
    '신청 가능 연령대(남성 30~49세 / 여성 25~45세) 외 게스트이거나 신분증 미지참·정보 불일치 시 현장에서 입장이 제한되며 환불이 불가합니다.',
  ],
}

export const CANCELLATION_POLICY = {
  basis:
    '사전 신청 단계에서는 결제(₩0)가 진행되지 않으며, 결제 메일 수령 후 결제를 완료한 시점부터 「소비자분쟁해결기준」(공정거래위원회 고시)에 준하는 아래 취소·환불 규정이 적용됩니다.',
  guestRules: [
    { period: '행사 개시(예약일) ~30일 전까지 취소 통보 시', fee: '참가비의 20% 배상 (80% 환불)' },
    { period: '행사 개시(예약일) 29~10일 전까지 취소 통보 시', fee: '참가비의 30% 배상 (70% 환불)' },
    { period: '행사 개시(예약일) 9~3일 전까지 취소 통보 시', fee: '참가비의 50% 배상 (50% 환불)' },
    { period: '행사 개시(예약일) 2일 전 ~ 당일 취소 통보 시', fee: '참가비의 100% 배상 (환불 불가)' },
  ],
  hostRules: [
    { period: '행사 개시 ~30일 전까지 통보 시', fee: '계약금(참가비) 전액 환급' },
    { period: '행사 개시(예약일) 29~20일 전까지 통보 시', fee: '참가비의 10% 배상' },
    { period: '행사 개시(예약일) 19~10일 전까지 통보 시', fee: '참가비의 15% 배상' },
    { period: '행사 개시(예약일) 9~8일 전까지 통보 시', fee: '참가비의 20% 배상' },
    { period: '행사 개시(예약일) 7~1일 전까지 통보 시', fee: '참가비의 30% 배상' },
    { period: '행사(예약일) 당일 취소 통보 시', fee: '참가비의 50% 배상' },
  ],
  notices: [
    '천재지변, 전란, 정부의 명령, 운송·공간 등의 파업·휴업 등으로 행사의 목적을 달성할 수 없는 사유로 취소하는 경우 전액 환급됩니다.',
    '행사 당일 자연재해(태풍, 강풍, 호우 등)로 인한 진행 불가 시 결제하신 상품의 전액(100%) 환불이 가능합니다.',
    '모든 예약 변경은 기존 예약 취소 후 재신청하셔야 하며, 시점에 따라 위 취소수수료가 발생합니다.',
    '취소 환불금은 취소수수료를 제외한 금액이 취소 익월 20일에 지급됩니다.',
  ],
}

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
        nickname: '유키',
        gender: 'F',
        birthYear: 1995,
        userEmail: 'yuki.tanaka@example.jp',
        provider: 'line',
        guests: 1,
        totalPrice: 89000,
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
        nickname: '다니엘',
        gender: 'M',
        birthYear: 1991,
        userEmail: 'daniel.cho@example.com',
        provider: 'google',
        guests: 1,
        totalPrice: 89000,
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
        nickname: '클레어',
        gender: 'F',
        birthYear: 1993,
        userEmail: 'claire.l@example.fr',
        provider: 'facebook',
        guests: 2,
        totalPrice: 178000,
        status: 'pre_registered',
        note: 'Visiting Fukuoka with a friend from Paris.',
        createdAt: '2026-12-10T21:05:00+09:00',
        paymentMailSentAt: null,
        paidAt: null,
        paymentMethod: null,
        passCode: null,
      },
      {
        id: 'RSV-8428',
        productId: 'fukuoka-highball',
        scheduleId: 'sch_01',
        userId: 'seed_u5',
        userName: 'Kenji Takahashi',
        nickname: '켄지',
        gender: 'M',
        birthYear: 1988,
        userEmail: 'kenji.t@example.jp',
        provider: 'line',
        guests: 1,
        totalPrice: 89000,
        status: 'paid',
        note: 'Looking forward to meeting everyone.',
        createdAt: '2026-12-11T08:40:00+09:00',
        paymentMailSentAt: '2026-12-11T09:00:00+09:00',
        paidAt: '2026-12-11T09:15:00+09:00',
        paymentMethod: '신용/체크카드 (TEST PG)',
        passCode: 'SX-FUK-8428',
      },
      {
        id: 'RSV-8431',
        productId: 'fukuoka-highball',
        scheduleId: 'sch_02',
        userId: 'seed_u4',
        userName: 'Sora Watanabe',
        nickname: '소라',
        gender: 'F',
        birthYear: 1996,
        userEmail: 'sora.w@example.jp',
        provider: 'line',
        guests: 1,
        totalPrice: 89000,
        status: 'pre_registered',
        note: 'Local designer in Tenjin.',
        createdAt: '2026-12-11T11:15:00+09:00',
        paymentMailSentAt: null,
        paidAt: null,
        paymentMethod: null,
        passCode: null,
      },
      {
        id: 'RSV-8435',
        productId: 'fukuoka-highball',
        scheduleId: 'sch_02',
        userId: 'seed_u6',
        userName: 'Joonho Lee',
        nickname: '준호',
        gender: 'M',
        birthYear: 1990,
        userEmail: 'joonho.lee@example.com',
        provider: 'google',
        guests: 1,
        totalPrice: 89000,
        status: 'pre_registered',
        note: '재패니즈 위스키 좋아합니다.',
        createdAt: '2026-12-12T15:00:00+09:00',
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

export function getScheduleGenderStats(scheduleId) {
  const list = state.reservations.filter((r) => r.scheduleId === scheduleId)
  let male = 0
  let female = 0
  for (const r of list) {
    const count = Number(r.guests || 1)
    if (r.gender === 'M') male += count
    else if (r.gender === 'F') female += count
  }
  return { male, female, total: male + female }
}

export function getScheduleRoster(scheduleId) {
  return state.reservations
    .filter((r) => r.scheduleId === scheduleId)
    .slice()
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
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

export function createPreRegistration({
  scheduleId,
  guests,
  email,
  nickname,
  gender,
  birthYear,
  note = '',
}) {
  const sch = getScheduleById(scheduleId)
  if (!sch) throw new Error('유효하지 않은 일정입니다.')
  const remaining = getScheduleRemaining(scheduleId)
  if (guests > remaining) throw new Error('잔여 인원이 부족합니다.')

  const ageCheck = validateBirthYear(gender, birthYear)
  if (!ageCheck.valid) throw new Error(ageCheck.message)

  const cleanNick = nickname?.trim()
  if (!cleanNick) throw new Error('표시될 닉네임을 입력해주세요.')

  const num = Math.floor(1000 + Math.random() * 9000)
  const reservation = {
    id: `RSV-${num}`,
    productId: PRODUCT.id,
    scheduleId,
    userId: state.user?.id || `guest_${num}`,
    userName: state.user?.name || cleanNick,
    nickname: cleanNick,
    gender,
    birthYear: Number(birthYear),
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
