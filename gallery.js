'use strict';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// 명시적 width·height 지정용 이미지 실제 해상도 매핑
const IMG_DIMS = {
  'baseball-home': [1800, 1125],
  'baseball-patterns': [1800, 1125],
  'baseball-swing': [1800, 1125],
  'baseball-trial': [1800, 1125],
  'baseball-video': [1800, 1125],
  'ev-drive': [1800, 1125],
  'ev-why': [1800, 1125],
  'gochida-more': [1508, 1085],
  'gochida-steps': [1508, 1085],
  'plc-lesson': [1800, 1125],
  'plc-line': [1420, 1080],
  'plc-parts': [1800, 1125],
  'tomato-focus': [1800, 1125],
  'tomato-home': [1800, 1125],
  'tomato-log': [1800, 1125],
  'wye-ask': [1800, 1125],
  'wye-map': [1800, 1125],
  'wye-problem': [1800, 1125],
  'ev-calibration': [1800, 810],
  'ev-thesis': [1240, 1748],
  'jaeme-logo': [1240, 1245],
  'jaeme-mib': [1240, 2222],
  jodal1: [1240, 700],
  jodal2: [1240, 1746],
  'model-blender': [1240, 733],
  'player-preview': [1240, 943],
  profile: [1240, 1328],
  shutopia1: [1240, 709],
  shutopia2: [1240, 709],
  shutopia3: [1240, 1788],
  sunbaechat1: [1240, 1197],
  sunbaechat2: [1240, 560],
  sunbaechat3: [1240, 1799],
  ttatta1: [1240, 1866],
  ttatta2: [1240, 837],
  ttatta3: [1240, 874]
};

// 소개 1편과 프로젝트 11편 순서 정의 및 ID 기반 연결 목록
const WORKS = [
  {
    id: 'about',
    title: '정재훈',
    role: 'Product Builder',
    subtitle: '문제를 정의하고 아름답게 만드는 Product Builder',
    desc: '쓰는 사람을 떠올리며 기획하고, 디자인하고, 만듭니다.'
  },
  {
    id: 'baseball',
    title: 'Baseball Chain',
    role: '스포츠 데이터',
    desc: '투구와 스윙 동작을 3D로 재생하고 힘이 이어지는 순서를 비교하는 웹 분석 도구입니다.',
    file: 'baseball-home',
    narrow: 'baseball-sq'
  },
  {
    id: 'plc',
    title: 'PLC Guide',
    role: '설비 제어 학습',
    desc: '3D 설비와 래더 회로를 함께 조작하며 동작 원리를 익히는 웹 실습 도구입니다.',
    file: 'plc-line'
  },
  {
    id: 'gochida',
    title: '고치다',
    role: 'AI 제품 기획과 개발',
    desc: '고장 난 곳을 고르면 수리 기사에게 보낼 글과 먼저 할 일을 정리해 주는 앱입니다.',
    file: 'gochida-steps'
  },
  {
    id: 'wye',
    title: 'wye-map',
    role: '문제 정의 도구',
    desc: '회의록과 기획서에서 문제를 찾아 근거 문장과 함께 보여 주는 도구입니다.',
    file: 'wye-problem',
    narrow: 'wye-sq'
  },
  {
    id: 'ev',
    title: 'EV Fault Co-Pilot',
    role: '전기차 이상 진단',
    desc: '모터 이상을 알아채면 운전자가 지금 할 행동 하나를 먼저 알려 주는 시스템입니다.',
    file: 'ev-drive',
    narrow: 'ev-sq'
  },
  {
    id: 'sunbae',
    title: '선배챗',
    role: '대화형 AI',
    desc: '대학생의 전공과 고민을 먼저 듣고 3개월 진로 계획을 짜 주는 대화형 AI입니다.',
    file: 'sunbaechat3'
  },
  {
    id: 'ttatta',
    title: '따따',
    role: '안드로이드 앱',
    desc: '지도에 사진과 장소를 기록하고 챌린지로 캐릭터를 키우는 안드로이드 앱입니다.',
    file: 'ttatta2'
  },
  {
    id: 'jodal',
    title: '조달머신',
    role: '추천 데이터 분석',
    desc: '공공기관 구매 이력과 조달 정책 기준을 함께 반영한 물품 추천 분석 프로젝트입니다.',
    file: 'jodal1'
  },
  {
    id: 'shutopia',
    title: '슈토피아',
    role: '학습 서비스 기획',
    desc: '학생이 AI 캐릭터에게 개념을 가르치며 이해가 부족한 부분을 찾는 학습 서비스 기획안입니다.',
    file: 'shutopia2'
  },
  {
    id: 'tomato',
    title: 'Tomato Focus Ritual',
    role: '3D 집중 타이머',
    desc: '할 일을 한 줄로 적으면 바로 집중을 시작하는 웹 타이머입니다.',
    file: 'tomato-focus'
  },
  {
    id: 'jaeme',
    title: 'Jae Me',
    role: 'AI 영상 창작',
    desc: '한 줄 기획을 AI 이미지, 영상, 사운드로 엮어 짧은 릴스로 만드는 개인 창작 활동입니다.',
    file: 'jaeme-mib'
  }
];

// ID 기준 작품별 조명색·첫 화면 사진 정의. fit이 contain이면 사진 전체를 여백과 함께 표시
const WORK_THEMES = {
  about: {
    glow: '#e9eaf0',
    media: 'person',
    heroImg: { key: 'profile', alt: '정재훈 프로필 사진' }
  },
  baseball: {
    glow: '#a99bb8',
    media: 'wide',
    heroImg: { key: 'baseball-home', alt: '한 투수의 동작을 3D로 세워 둔 첫 화면' }
  },
  plc: {
    glow: '#8ea8bb',
    media: 'wide',
    heroImg: { key: 'plc-line', alt: '벨트가 도는 3D 컨베이어와 켜진 녹색등' }
  },
  gochida: {
    glow: '#9099b6',
    media: 'cutout',
    fit: 'contain',
    heroImg: { key: 'gochida-steps', alt: '고장 고르기, 상태 질문, 완성된 요청서 화면' }
  },
  wye: {
    glow: '#98a3c4',
    media: 'wide',
    heroImg: { key: 'wye-problem', alt: '문제 하나를 현상부터 목표까지 잇고 근거 문장을 밝힌 화면' }
  },
  ev: {
    glow: '#b98d85',
    media: 'wide',
    heroImg: { key: 'ev-drive', alt: '급하게 속도를 올리지 말라고 알리는 운전자 화면' }
  },
  sunbae: {
    glow: '#b9a684',
    media: 'tall',
    heroImg: { key: 'sunbaechat3', alt: '2024 GALA 우수상 상장' }
  },
  ttatta: {
    glow: '#bd9f92',
    media: 'wide',
    focusX: 0,
    heroImg: { key: 'ttatta2', alt: '지도와 사진으로 기록을 남기는 따따 메인 화면' }
  },
  jodal: {
    glow: '#8fae9f',
    media: 'wide',
    fit: 'contain',
    heroImg: { key: 'jodal1', alt: '추천 결과와 나라장터 적용 예시 화면' }
  },
  shutopia: {
    glow: '#9bafbd',
    media: 'wide',
    heroImg: { key: 'shutopia2', alt: '숭실대 캠퍼스 배경의 서비스 구상 화면' }
  },
  tomato: {
    glow: '#b5877c',
    media: 'wide',
    heroImg: { key: 'tomato-focus', alt: '남은 시간과 오각형만 보이는 집중 화면' }
  },
  jaeme: {
    glow: '#b8b2a5',
    media: 'tall',
    heroImg: { key: 'jaeme-mib', alt: '영화 속 주인공 분위기의 AI 영상 썸네일' }
  }
};

// ID 기준 전시장 캔버스 비율 유형 매핑
const WORK_LAYOUT_KIND = {
  jaeme: 'square-portrait',
  gochida: 'vertical-card',
  sunbae: 'vertical-card'
};

// 소개 지면 데이터 정의
const ABOUT_DATA = {
lead: '모든 작품과 프로젝트는 사용자를 생각하며 직접 디자인하고 개발했습니다. 잘 작동하는 것만큼 보기에도 아름다운 제품을 만들고 싶습니다.',
  links: [
    { label: '이메일', href: 'mailto:deephoony@gmail.com', external: false },
    { label: 'GitHub', href: 'https://github.com/deephoon', external: true },
    { label: '이력서', href: 'https://deephoon.github.io/portfolio/정재훈_통합_이력서_경험기술서.pdf', external: true }
  ],
  // 역할 이름, 채용 공고에서 쓰는 이름, 하는 일, 그 일을 보여 주는 작품 ID
  roles: [
    ['현장 문제 해결', 'FDE', '흩어진 자료에서 문제를 찾아 정의하고, 바로 써 볼 수 있는 도구를 만듭니다.', ['wye', 'plc']],
    ['서비스 기획', 'PM', '쓰는 사람의 상황에서 출발해 기능의 범위와 순서를 정합니다.', ['gochida', 'shutopia']],
    ['기술 조율', 'TPM', '개발 전에 API 규칙과 화면 상태 기준을 맞춰, 여러 파트가 같은 제품을 만들도록 합니다.', ['ttatta']],
    ['AI 제품 설계', 'AI PM', 'AI가 맡을 일과 사람이 판단할 일을 나누고, 결과를 믿을 수 있는 기준을 세웁니다.', ['ev', 'sunbae']],
    ['아트 디렉션', 'Art Direction', '색과 글자, 움직임까지 하나의 분위기로 맞춥니다.', ['tomato', 'baseball', 'jaeme']]
  ],
  philosophy: {
    title: '버튼 하나의 동작까지 탐구합니다',
    body: '버튼을 누르면 무엇이 움직이고 어떤 상태로 바뀌는지, 도중에 멈추거나 되돌리면 어디로 돌아오는지까지 파고듭니다. 원리를 이해한 만큼 쓰는 사람이 덜 헤맵니다.',
    cases: [
      ['plc', '손을 떼도 모터가 계속 도는 까닭을 회로에서 눈으로 확인합니다.'],
      ['ev', '「세웠습니다」를 누르면 경고가 물러나고 다음 할 일만 남습니다.'],
      ['gochida', '뒤로 가면 첫 화면이 아니라 바로 앞 질문으로 돌아갑니다.'],
      ['tomato', '탭을 닫았다 열어도 남은 시간이 그대로 이어집니다.']
    ]
  },
  ways: [
    {
      title: '누가 어떻게 쓸지 먼저 생각합니다',
      body: '어떤 사람이 어떤 상황에서 쓸지부터 그려 봅니다. 고치다에서는 수리 용어가 낯선 사용자를, EV Fault Co-Pilot에서는 주행 중 대응할 운전자를 기준으로 삼았습니다.'
    },
    {
      title: 'AI로 빠르게 분석하고 학습합니다',
      body: '낯선 분야를 맡으면 AI로 자료와 개념을 정리해 전체 흐름을 금방 잡습니다. 모르는 용어가 나와도 근거를 바로 찾으며 작업에 쓸 수 있는 수준까지 익힙니다.'
    },
    {
      title: '먼저 만들고 써 보며 고도화합니다',
      body: '작동하는 화면부터 만들고 직접 써 보며 부족한 부분을 채웁니다. Tomato는 다른 기기에서 적은 할 일이 지워지는 문제를 써 보다가 찾아 고쳤습니다.'
    },
    {
      title: '판단한 이유와 확인한 방법을 남깁니다',
      body: '작품마다 무엇을 왜 그렇게 정했는지, 어떻게 확인했는지 적었습니다. 아직 확인하지 못한 것도 함께 적습니다.'
    }
  ],
  awards: [
    ['2025', 'UMC 7기 데모데이 최우수상 (따따)'],
    ['2025', '숭실대 AI 아이디어톤 최우수상 (슈토피아)'],
    ['2024', '패스트캠퍼스 GALA 우수상 (선배챗)'],
    ['2022', '조달청 공공빅데이터 최우수상 (조달머신)']
  ],
  career: [
    ['2026.07 – 현재', '인터엑스 INTERX', 'AX Project 연구원'],
    ['2021.07 시작', 'JH Communication', '명품매장 가드 · 그리터']
  ],
  activities: [
    ['2025.03 – 2025.09', '구름톤 유니브 숭실대 4기', '전체 부대표 · Android 파트장'],
    ['2020 – 2021', '숭실대학교 중앙밴드동아리 SOMA', '회장 · 보컬']
  ]
};

// ID 기준 프로젝트 11편 상세 본문과 사진 구성 정의
const PROJECT_STORIES = {
  baseball: {
    statement: '지금도 야구를 좋아해서 야구 데이터를 직접 시각화해 보고자 만들었습니다. 투구와 스윙 기록을 3D 동작으로 옮겨 프레임 단위로 볼 수 있습니다.',
    stats: [
      ['411', '건', '투구 기록'],
      ['677', '건', '스윙 기록'],
      ['198', '명', '선수']
    ],
    cta: { label: 'Baseball Chain 실행', href: 'https://baseball-chain.vercel.app/', invite: '투구와 스윙을 프레임 단위로 직접 넘겨 보세요.' },
    facts: [
      ['구분', '개인 프로젝트'],
      ['맡은 일', '기획, 디자인, 데이터 분석, 3D 웹 개발'],
      ['기술', 'Next.js, Supabase, 3D 시각화'],
      ['데이터', 'OpenBiomechanics Project'],
      ['코드', 'https://github.com/deephoon/baseball-chain']
    ],
    headings: ['야구 동작 데이터 3D 시각화', '야구 데이터를 시각화한 이유', '3D 탐색과 지표 출처 구분', '웹 서비스 공개와 후속 개발'],
    what: '공개 야구 데이터셋 OpenBiomechanics Project를 웹에서 볼 수 있게 만들었습니다. 기록을 찾아 3D로 재생하고, 골반에서 손까지 힘이 이어지는 순서를 비교합니다.',
    problem: '야구 선수로 활동할 당시 숫자 표보다 특정 시점의 자세를 직접 볼 때 이해가 빨랐습니다. 하지만 공개 동작 데이터는 파일 구조가 복잡해 선수와 코치가 바로 열어 보기 어려웠습니다.',
    how: '투구와 스윙을 프레임 단위로 멈추고 시점을 돌려 볼 수 있게 만들었습니다. 지표는 직접 측정한 값, 동작에서 계산한 값, 추정한 값으로 나눠 출처를 표시했습니다.',
    decisions: [
      ['기준을 넘은 지표만 씁니다', '투구 지표 64개와 타격 지표 59개를 미리 정한 기준으로 걸렀습니다. 투구 15개, 타격 6개만 남았고 강점과 약점은 이 지표로만 설명합니다.'],
      ['맞지 않는 예측은 뺐습니다', '스윙 664,090개로 약점을 맞힐 수 있는지 시험했지만 기준에 못 미쳤습니다. 대신 직접 남긴 기록이 쌓이면 약점 지도를 그려 줍니다.']
    ],
    checks: [
      ['원본과 대조', '3D로 옮긴 동작 값이 원본 데이터와 맞는지 스크립트로 확인합니다.'],
      ['합치기 전 자동 검사', '코드를 바꿀 때마다 자료형 검사와 시험, 빌드를 모두 통과해야 합칩니다.']
    ],
    outcome: '별도 프로그램 없이 브라우저에서 동작 데이터를 보는 웹 서비스를 공개했습니다. 스마트폰 영상 분석은 시험 버전으로 이어서 개발하고 있습니다.',
    afterWhat: {
      shots: [
        { key: 'baseball-trial', caption: '투구 장면을 멈추고 부위별 회전 속도를 살피는 3D 동작 비교 화면' }
      ]
    },
    afterHow: {
      shots: [
        { key: 'baseball-patterns', caption: '힘이 순서대로 이어졌는지 단계별로 보는 힘 전달 패턴 화면' },
        { key: 'baseball-swing', caption: '스윙 한 번을 같은 방식으로 살피는 화면' }
      ]
    },
    afterOutcome: {
      shots: [
        { key: 'baseball-video', caption: '시험 버전으로 개발 중인 스마트폰 영상 분석 화면' },
        { key: 'model-blender', caption: 'Blender로 제작한 투수와 타자 3D 모델' },
        { key: 'player-preview', caption: '유니폼을 입힌 투구와 타격 3D 모델 미리보기' }
      ]
    }
  },

  plc: {
    statement: '인터엑스에서 제조업 관련 일을 하며 설비의 동작 원리를 더 확실히 알고 싶어 직접 만들었습니다. 3D 설비와 제어 회로를 한 화면에 연결했습니다.',
    stats: [
      ['21', '강', '브라우저 실습']
    ],
    cta: { label: 'PLC Guide 실행', href: 'https://plc-guide.vercel.app/', invite: '기동 버튼을 눌러 회로가 이어지는 과정을 직접 확인해 보세요.' },
    facts: [
      ['구분', '개인 프로젝트'],
      ['맡은 일', '기획, 3D 설비 시각화, 21강 콘텐츠와 자동 시험 구현'],
      ['기술', 'Three.js, JavaScript'],
      ['구성', '브라우저 실습 21강 (3D와 2D 보기 지원)'],
      ['코드', 'https://github.com/deephoon/PLC-Guide-Web']
    ],
    headings: ['단계별 PLC 웹 실습', '직접 실습 도구를 만든 이유', '예상하고, 눌러 보고, 비교하기', '설치 없는 웹 실습 배포'],
    what: '공장 설비를 자동으로 제어하는 장치인 PLC의 동작 원리를 단계별 실습으로 풀었습니다. 버튼과 램프 기초부터 타이머, 카운터, 순서 제어까지 차례로 다룹니다.',
    problem: '실제 장비나 전용 프로그램 없이는 입력에 따라 설비가 어떻게 움직이는지 보기 어려웠습니다. 전기 신호를 사다리 모양으로 그린 래더 회로 도면만으로는 작동 과정을 파악하기 힘들었습니다.',
    how: '컨베이어와 실습대를 3D로 만들어 회로 화면과 연결했습니다. 버튼을 누르면 신호가 지나는 길이 켜지고 설비가 함께 움직입니다.',
    decisions: [
      ['답보다 예상이 먼저입니다', '개념을 본 다음 어떤 일이 일어날지 먼저 고르게 합니다. 직접 눌러 본 결과와 비교하면서 왜 그런지 이해합니다.'],
      ['차이는 결과로 보여 줍니다', 'PLC가 신호를 읽는 주기가 0.1초면 상자가 하나도 떨어지지 않습니다. 1초로 늘리면 6개가 떨어집니다.']
    ],
    checks: [
      ['21강 자동 검사', '모든 수업을 처음부터 끝까지 자동으로 풀어 완료 판정이 맞는지 확인합니다.'],
      ['3D가 열리지 않을 때', '2D 보기로 바꿔 같은 수업을 이어 갈 수 있게 했습니다.']
    ],
    outcome: '프로그램 설치 없이 브라우저에서 전 과정을 실습할 수 있는 웹사이트를 배포했습니다. 아래 간이 실습에서 자기유지 회로(기동 버튼에서 손을 떼도 모터가 계속 도는 회로)를 확인할 수 있습니다.',
    afterWhat: {
      shots: [
        { key: 'plc-lesson', caption: '벨트가 도는 동안 신호가 지나는 길을 보여 주는 자기유지 수업 화면' }
      ]
    },
    demo: 'plc',
    afterOutcome: {
      shots: [
        { key: 'plc-parts', caption: '전원 장치와 입출력 모듈을 살피는 첫 수업 화면' }
      ]
    }
  },

  gochida: {
    statement: '수리 용어를 몰라도 고르기만 하면 됩니다. 네 가지 질문에 답하면 기사에게 보낼 글과 먼저 할 일을 정리해 줍니다.',
    facts: [
      ['팀', '숭실대 오픈소스 실전창업 수업 팀'],
      ['맡은 일', '아이템 제안, 대표, 개발 리드'],
      ['기술', 'React Native, Expo, TypeScript, Gemini'],
      ['단계', '1차 시제품을 만든 뒤 질문 방식으로 다시 설계'],
      ['코드', 'https://github.com/DO-DAA/gochida']
    ],
    headings: ['고르면 완성되는 수리 요청서', '수리 요청을 쓰다 멈추는 문제', '한 화면에 질문 하나', '시제품에서 쓸 수 있는 앱으로'],
    what: '수전, 배수구, 방충망, 조명처럼 집에서 자주 고장 나는 곳을 다룹니다. 답을 고르면 바로 맡길지 먼저 확인할지 알려 주고, 기사에게 보낼 글을 만듭니다.',
    problem: '수리 경험이 적으면 고장 난 곳을 보고도 기사에게 무엇을 물을지 알기 어렵습니다. 용어가 낯설어 여러 업체에 같은 내용을 반복하다 요청을 중간에 멈추는 문제가 있었습니다.',
    how: '무엇이, 어떤 상태로, 어디에서, 언제부터인지 한 화면에 하나씩 묻습니다. 사진은 있으면 더하고 없으면 건너뜁니다. 받은 견적을 적어 두면 같은 기준으로 비교하고, 부품값이나 보증 기간처럼 빠진 것을 알려 줍니다.',
    decisions: [
      ['위험하면 질문을 멈춥니다', '물이 새면 전기와 물부터 끊게 하고, 가스나 탄 냄새는 대피와 119 신고를 먼저 안내합니다.'],
      ['AI는 돕기만 합니다', '사진만으로 비용을 확정할 수는 없습니다. AI는 의심되는 곳을 글에 더하기만 하고, 보내기 전에 사용자가 고칩니다.'],
      ['가상 전문가를 뺐습니다', '1차 시제품에 있던 가상 전문가와 채팅을 지웠습니다. 대신 실제로 받은 견적을 적고 비교하게 했습니다.']
    ],
    checks: [
      ['처음부터 끝까지 눌러 보기', '고장을 고르고, 요청서를 만들고, 견적을 비교하고, 지우는 과정을 휴대폰과 컴퓨터 화면 크기에서 확인했습니다.'],
      ['아직 확인하지 못한 것', '실제 휴대폰에 설치한 앱과 AI 사진 분석 결과는 확인하지 못했습니다.']
    ],
    outcome: '수업에서 사진 접수부터 전문가 응답 비교까지 시연하는 1차 시제품을 완성했습니다. 그 뒤 실제로 쓸 수 있는 흐름만 남겨 다시 설계했습니다.',
    afterHow: {
      shots: [
        { key: 'gochida-more', caption: '사진 질문, 받은 견적 비교, 가스 냄새 안내 화면 (예시 견적)' }
      ]
    }
  },

  wye: {
    statement: '문제를 제대로 풀려면 근거부터 찾아야 합니다. 흩어진 문서에서 문제와 지표, 요구사항을 뽑아 원문과 연결합니다.',
    cta: { label: '예시 화면 열기', href: 'https://deephoon.github.io/wye-map/', invite: '지어낸 도서관 자료로 만든 예시입니다. 문제를 골라 근거 문장까지 따라가 보세요.' },
    facts: [
      ['기간', '2026.11 ~ 2026.12'],
      ['구분', '개인 프로젝트, 오픈소스 (MIT)'],
      ['맡은 일', '기획, 분석 구조 설계, 디자인, 개발'],
      ['기술', 'Python, Claude Code와 Codex 스킬'],
      ['코드', 'https://github.com/deephoon/wye-map']
    ],
    headings: ['근거가 보이는 문제 지도', '근거를 찾기 어려운 문서 더미', 'AI가 쓰고 규칙이 확인하는 구조', '오픈소스 공개'],
    what: '회의록, 사업계획서, 요구사항 문서가 담긴 폴더를 지정하면 문제마다 현상부터 목표까지 한 줄로 잇습니다. 항목을 고르면 원문에서 근거가 된 문장만 밝아집니다.',
    problem: '문서가 쌓일수록 요구사항이 어느 회의에서 나왔는지 찾기 어렵습니다. 문서마다 숫자나 범위가 다르게 적혀 있어도 그대로 지나치기 쉽습니다.',
    how: '지도는 AI가 그리고, 검사는 정해진 규칙이 맡습니다. 다음에 물을 것은 답할 사람별로 묶어 그대로 보낼 수 있게 했습니다.',
    decisions: [
      ['빈 자리를 채우지 않습니다', '자료에 없는 내용은 짐작해서 쓰지 않고 속이 빈 별로 남깁니다. 그 자리가 다음에 물을 질문이 됩니다.'],
      ['다른 값을 하나로 고르지 않습니다', '문서마다 숫자가 다르면 원문과 함께 나란히 놓습니다. 어느 값이 맞는지는 사람이 정합니다.']
    ],
    checks: [
      ['인용 검사', '인용한 문장이 원문과 글자까지 같은지 확인합니다. 한 글자라도 다르면 검사에 실패합니다.'],
      ['공개 예시도 같은 검사', '예시 화면은 지어낸 자료 4건을 실제 검사에 통과시켜 만들었습니다.']
    ],
    outcome: 'GitHub에 오픈소스로 공개했습니다. 서버 없이 개인 컴퓨터에서 실행되며, 문제 화면과 요약 문서, 사람별 질문지를 만듭니다.',
    afterWhat: {
      shots: [
        { key: 'wye-ask', caption: '답할 사람별로 묶은 다음 질문 (지어낸 자료로 만든 예시)' }
      ]
    },
    afterHow: {
      shots: [
        { key: 'wye-map', caption: '항목 하나와 이어진 것만 밝힌 전체 지도 (지어낸 자료로 만든 예시)' }
      ]
    }
  },

  ev: {
    statement: '이상이 있다는 말만으로는 운전자가 대응하기 어렵습니다. 지금 할 행동 하나를 먼저 보여 주고, 판단 근거는 그 아래에 두었습니다.',
    stats: [
      ['0.9765', '', '시험 데이터 분류 정확도'],
      ['99.0', '%', '고장 종류 정확도']
    ],
    cta: { label: '운전자 화면 실행', href: 'https://deephoon.github.io/EV-fault-GPT/', invite: '고장 기록을 골라 안내가 어떻게 바뀌는지 직접 보세요.' },
    facts: [
      ['기간', '2025, 운전자 화면 2026.12'],
      ['구분', '졸업 프로젝트, 단독 수행'],
      ['맡은 일', '센서 데이터 전처리, 분류 모델 학습, 운전자 화면 디자인과 구현'],
      ['기술', '1D-CNN, Temperature Scaling, Grad-CAM, JavaScript'],
      ['코드', 'https://github.com/deephoon/EV-fault-GPT']
    ],
    headings: ['모터 이상을 알리는 운전자 화면', '주행 중 판단 근거가 필요한 이유', '행동이 먼저, 근거는 그다음', '설치 없이 열리는 웹 화면'],
    what: '모터에 전기를 보내는 스위치 여섯 개의 이상을 전류, 전압, 온도로 찾아냅니다. 최근 10초를 보고 과열, 단선, 단락 가운데 무엇인지와 몇 번 스위치인지 구분합니다.',
    problem: '기존 이상 진단 모델은 분류 정확도를 높이는 데 집중했습니다. 실제 주행 중 경고가 떠도 운전자가 진단을 믿을지, 바로 정차할지 판단하기 어려웠습니다.',
    how: '경고가 뜨면 할 일 하나만 크게 보여 줍니다. 차를 세웠다고 누르면 그다음 할 일로 넘어갑니다. 어느 스위치가 정상일 때와 어떻게 다른지는 아래로 내려 확인합니다.',
    decisions: [
      ['할 일은 규칙이 정합니다', '모델은 고장 종류만 맞히고, 안내는 종류마다 미리 정해 둔 규칙이 고릅니다. 확률이 높다고 더 급하게 알리지 않습니다.'],
      ['데이터를 밖으로 보내지 않습니다', '학습한 모델을 브라우저에서 바로 실행합니다. 직접 잰 데이터를 넣어도 기기 밖으로 나가지 않습니다.']
    ],
    checks: [
      ['원본 신호와 대조', '고장 이름과 온도 방향을 원본 신호와 다시 맞춰 보고 안내를 고쳤습니다.'],
      ['알림까지 걸린 시간', '고장이 시작되고 3.5~6.5초 뒤에 안내가 바뀝니다. 정상 기록 86초 동안 잘못 알린 적은 없습니다.'],
      ['확인한 범위', '한 실험실에서 잰 기록으로만 시험했습니다. 실제 차에서는 결과가 다를 수 있습니다.']
    ],
    outcome: 'Temperature Scaling으로 신뢰도를 보정해 검증 데이터의 확률 오차(ECE)를 0.163에서 0.055로 줄였습니다. 혼자 만든 진단 시뮬레이터를 누구나 열어 볼 수 있는 웹 화면으로 다시 만들었습니다.',
    afterWhat: {
      shots: [
        { key: 'ev-why', caption: '문제가 된 스위치와 정상 대비 차이를 보여 주는 판단 근거 화면' }
      ]
    },
    afterHow: {
      shots: [
        { key: 'ev-calibration', caption: '신뢰도 보정 전후 비교(검증 데이터)' },
        { key: 'ev-thesis', caption: 'EV Fault Co-Pilot 학사학위 논문 표지' }
      ]
    }
  },

  sunbae: {
    statement: '답변을 다듬기 전에 무엇부터 물을지 다시 정했습니다. 사용자의 전공과 고민을 먼저 듣고 3개월 실행 계획을 제안합니다.',
    stats: [
      ['20', '개', '프롬프트 지침'],
      ['4', '개', '대화 시작 문구']
    ],
    facts: [
      ['기간', '2024.11 ~ 2025.01'],
      ['맡은 일', '서비스 기획, 프롬프트 설계'],
      ['결과', '2024 패스트캠퍼스 GALA ChatGPT 활용 사례 부문 우수상']
    ],
    headings: ['맞춤형 진로 상담 설계', '원론적 조언만 반복되는 문제', '질문 순서부터 짠 프롬프트', '서비스 완성과 GALA 수상'],
    what: '전공, 흥미, 성향, 고민을 차례로 묻습니다. 들은 내용에 맞춰 3개월 실행 계획을 제안합니다.',
    problem: '진로 정보는 많지만 대학생은 무엇부터 시작할지 정하기 어렵습니다. 기존 챗봇은 전공과 지금 상태를 묻지 않은 채 누구에게나 비슷한 원론적 조언을 내놓았습니다.',
    how: '역할 설정, 질문 순서, 출력 형식, 금지 사항, 추가 질문 규칙으로 나눠 지침 20개를 썼습니다.',
    decisions: [
      ['조언보다 질문이 먼저입니다', '전공과 지금 상태를 모르면 누구에게나 같은 조언이 나옵니다. 그래서 먼저 묻고, 들은 내용으로 계획을 제안합니다.'],
      ['첫마디를 준비해 둡니다', '무엇부터 말할지 막막하지 않도록 대화 시작 문구 4개를 두었습니다.']
    ],
    checks: [
      ['세 가지 상황으로 점검', '활용 사례 세 가지를 정해 질문에서 계획까지 자연스럽게 이어지는지 검증하도록 설계했습니다.']
    ],
    outcome: '상황을 듣고 3개월 계획을 짜 주는 서비스를 완성했습니다. 2024 패스트캠퍼스 GALA ChatGPT 활용 사례 부문 우수상을 받았습니다.',
    afterHow: {
      shots: [
        { key: 'sunbaechat1', caption: '선배챗 대화 시작 화면' },
        { key: 'sunbaechat2', caption: '2024 GALA 우수상 수상작 목록' }
      ]
    }
  },

  ttatta: {
    statement: '기록이 쌓일수록 캐릭터가 자라는 챌린지를 제안했습니다. 개발 전에 백엔드 팀과 API 규칙, 예외 처리 기준부터 맞췄습니다.',
    stats: [
      ['8', '명', '기획, 디자인, 개발 팀']
    ],
    facts: [
      ['기간', '2024.12 ~ 2025.02'],
      ['팀', '8명 (PM, 디자인, Android, 백엔드)'],
      ['맡은 일', 'Android 개발, 로그인과 인증 관리, 캐릭터 챌린지 제안'],
      ['기술', 'Android, ViewModel, StateFlow, 카카오 SDK'],
      ['결과', 'Google Play 출시, UMC 7기 전국 데모데이 최우수상']
    ],
    headings: ['위치 기록과 캐릭터 성장', '기록 앱의 이탈과 협업 기준', '인증 구현과 API 규칙 맞추기', '앱 출시와 데모데이 수상'],
    what: '사진과 위치 정보를 지도에 남기는 일상 기록 앱입니다. 챌린지를 달성해 얻은 포인트로 캐릭터를 꾸미며 기록을 이어 갈 수 있습니다.',
    problem: '사진과 메모만 있는 앱은 계속 쓸 이유가 부족해 그만두기 쉽습니다. 여러 파트가 함께 개발하면 서버와 앱이 API 응답과 화면 상태를 다르게 해석할 위험이 있었습니다.',
    how: 'Android에서 카카오 SDK 로그인, 토큰 재발급(인증 갱신), 로그인 유지를 맡았습니다. 화면 상태는 ViewModel과 StateFlow로 관리했습니다.',
    decisions: [
      ['기록이 캐릭터를 키웁니다', '사진과 메모만으로는 계속 쓸 이유가 부족합니다. 기록이 쌓일수록 캐릭터가 자라는 챌린지를 제안했습니다.'],
      ['화면보다 약속을 먼저 정합니다', '개발 전에 백엔드 팀과 API 규칙, 토큰 만료 처리, 네 가지 화면 상태(로딩, 빈 화면, 오류, 성공)의 기준을 맞췄습니다.']
    ],
    checks: [
      ['출시와 공개 심사', 'Google Play에 올려 실제로 내려받을 수 있는 앱으로 내놓고, UMC 7기 전국 데모데이에서 심사를 받았습니다.']
    ],
    outcome: 'Google Play에 앱을 출시했고 UMC 7기 전국 데모데이에서 최우수상을 받았습니다. 협업 과정에서 API 명세와 예외 처리 기준을 하나로 맞추고 출시까지 마쳤습니다.',
    afterWhat: {
      shots: [
        { key: 'ttatta3', caption: '포인트로 캐릭터를 꾸미는 챌린지 화면' },
        { key: 'ttatta1', caption: 'UMC 7기 데모데이 최우수상 상장' }
      ]
    }
  },

  jodal: {
    statement: '많이 팔린 물품이 곧 좋은 추천은 아닙니다. 공공조달 정책 가중치를 평점에 먼저 반영해 추천 기준을 다시 세웠습니다.',
    stats: [
      ['0.78', '', '아이템 기반 RMSE'],
      ['0.21', '', '잠재요인 RMSE']
    ],
    facts: [
      ['기간', '2022.03 ~ 2022.04'],
      ['팀', '4명'],
      ['맡은 일', '데이터 분석, 추천 모델 설계'],
      ['결과', '공공빅데이터 경진대회 최우수상']
    ],
    headings: ['공공조달 물품 추천 설계', '빈도순 추천이 편향을 키우는 문제', '정책 평점 설계와 모델 검증', '모델 비교 결과와 대회 수상'],
    what: '공공기관이 나라장터에서 물품을 고를 때 참고할 추천 시스템을 설계했습니다. 단순 구매 빈도가 아니라 공공조달 정책에 맞는 품목이 먼저 나오게 했습니다.',
    problem: '나라장터는 거래 데이터가 많았지만 추천 기능이 없어 구매가 상위 업체에 몰렸습니다. 일반 쇼핑몰처럼 빈도순으로 추천하면 기존 편향을 더 키울 수 있었습니다.',
    how: '나라장터 데이터를 합쳐 기관과 품목을 짝지은 표를 만들었습니다. 구매 패턴으로 추천하는 협업 필터링을 잠재요인과 아이템 기반 두 방식으로 만들었습니다.',
    decisions: [
      ['추천 기준부터 정했습니다', '알고리즘을 고르기 전에 의무구매 품목에 10점, 우선구매 품목에 5점을 더하는 정책 평점을 만들었습니다.']
    ],
    checks: [
      ['교차 검증', '10개 세부 품목에서 두 방식의 예측 오차를 비교해 최종 모델을 골랐습니다.']
    ],
    outcome: '예측 오차(RMSE)는 아이템 기반이 0.78, 잠재요인 방식이 0.21이었습니다. 오차가 작은 잠재요인 방식을 최종 모델로 골랐습니다. 조달청과 한국지능시스템학회 주관 공공빅데이터 경진대회 최우수상을 받았습니다.',
    afterHow: {
      shots: [
        { key: 'jodal1', caption: '추천 결과와 나라장터 적용 예시 화면' },
        { key: 'jodal2', caption: '공공조달 빅데이터 경진대회 최우수상 상장' }
      ]
    }
  },

  shutopia: {
    statement: 'AI가 답을 알려 주는 대신 학생이 AI 캐릭터를 가르칩니다. 직접 설명하는 과정에서 이해가 부족한 부분을 찾습니다.',
    facts: [
      ['기간', '2025.01 ~ 2025.02'],
      ['맡은 일', '서비스 기획, 기술 설계'],
      ['설계 기술', 'GPT-4, LangChain, Vector DB, PPO, Unity 2D'],
      ['진행 범위', '서비스 기획과 초기 설계 (실제 개발은 미진행)'],
      ['결과', '제1회 숭실 재학생 학습법 경진대회 AI 아이디어톤 최우수상']
    ],
    headings: ['학습법 경진대회 기획안', '답만 알려 주는 AI 학습 도구', '학생이 가르치는 학습 설계', '아이디어톤 최우수상 수상'],
    what: '숭실대 학습법 경진대회에서 제안한 서비스 기획안입니다. 학생이 정리한 개념 기록으로 부족한 부분을 점검합니다. 기획과 초기 설계까지만 했고 개발은 하지 않았습니다.',
    problem: '기존 AI 학습 도구는 대부분 학생에게 답을 일방적으로 알려 줍니다. 하지만 듣기만 할 때보다 직접 가르쳐 볼 때 이해가 부족한 부분이 분명히 드러납니다.',
    how: '학습 기록이 쌓일수록 캐릭터가 자라고 다음 질문의 난이도도 달라지게 설계했습니다.',
    decisions: [
      ['가르치는 쪽을 학생으로 바꿨습니다', '설명을 들을 때보다 직접 설명할 때 막히는 곳이 드러납니다. 그래서 학생이 AI 캐릭터를 가르치게 했습니다.'],
      ['만들 범위를 나눴습니다', '첫 3개월에서 6개월 동안 검증할 것과 그 뒤에 넓힐 것을 따로 적었습니다.']
    ],
    checks: [
      ['확인한 범위', '경진대회 심사까지 받았습니다. 개발하지 않아 학습 효과는 확인하지 못했습니다.']
    ],
    outcome: '제1회 숭실 재학생 학습법 경진대회 AI 아이디어톤에서 최우수상을 받았습니다. 서비스 구상과 초기 설계 단계에서 받은 상입니다.',
    afterWhat: {
      shots: [
        { key: 'shutopia1', caption: '학생이 AI 캐릭터에게 설명하는 학습 화면 구상' },
        { key: 'shutopia3', caption: '숭실대 AI 학습법 아이디어톤 최우수상 상장' }
      ]
    }
  },

  tomato: {
    statement: '생산성을 높이고 싶어 직접 만든 웹 타이머입니다. 집중하는 동안에는 시간과 도형만 남기고 모두 치웠습니다.',
    cta: { label: 'Tomato 실행', href: 'https://deephoon.github.io/Tomato/', invite: '오늘 한번 집중해볼까요?' },
    facts: [
      ['기간', '2025 ~ 2026'],
      ['구분', '개인 프로젝트'],
      ['맡은 일', '기획, 인터랙션 디자인, 프론트엔드 개발'],
      ['기술', 'Three.js, Vite, Supabase'],
      ['코드', 'https://github.com/deephoon/Tomato']
    ],
    headings: ['한 줄로 시작하는 집중 타이머', '생산성을 높이려고 만든 도구', '집중할 때는 덜어 낸 화면', '브라우저 웹 타이머 배포'],
    what: '「보고서 초안 45분」처럼 한 줄을 적고 Enter를 누르면 45분 집중이 시작됩니다. 끝나면 방금 한 일을 한 줄로 남기고, 기록에서 날짜별로 돌아봅니다.',
    problem: '제 생산성을 높이려고 만들었습니다. 브라우저만 열면 바로 집중을 시작할 수 있도록 웹으로 구현했습니다.',
    how: '집중을 시작하면 남은 시간과 오각형만 보입니다. 3초 동안 움직이지 않으면 단추도 사라지고, 움직이면 다시 나타납니다. 다른 창에서 일할 때는 작은 타이머를 띄워 둘 수 있습니다.',
    decisions: [
      ['로그인 없이 시작합니다', '처음 온 사람도 적고 바로 집중합니다. 다른 기기에서 이어 보고 싶을 때만 로그인합니다.'],
      ['연속 기록을 세지 않습니다', '하루 쉬면 0으로 돌아가는 숫자 대신 지금까지 집중한 날을 셉니다.']
    ],
    checks: [
      ['시간이 어긋나지 않는지', '초를 하나씩 세지 않고 실제 시각으로 계산합니다. 화면을 가리거나 새로고침한 뒤에도 남은 시간이 맞는지 시험합니다.'],
      ['기록이 지워지지 않는지', '다른 기기에서 적은 할 일이 남아 있는지 시험용 서버로 확인했습니다. 자동 시험 140개를 함께 돌립니다.']
    ],
    outcome: '브라우저에서 바로 쓸 수 있는 웹 서비스를 배포했습니다. 적고, 집중하고, 돌아보는 과정이 끊기지 않고 이어집니다.',
    afterWhat: {
      shots: [
        { key: 'tomato-home', caption: '할 일을 한 줄로 적는 첫 화면' }
      ]
    },
    afterHow: {
      shots: [
        { key: 'tomato-log', caption: '집중한 시간을 날짜별로 돌아보는 기록 화면 (예시 기록)' }
      ]
    }
  },

  jaeme: {
    statement: '대학 시절 뉴미디어광고 강의에서 AI를 활용해 광고를 만들었습니다. 누군가의 문제나 제가 가진 인사이트를 영상과 이미지로 설명하고, AI로 창작도 해 보고 싶어 시작했습니다.',
    cta: { label: '인스타그램에서 보기', href: 'https://www.instagram.com/jaae_mee/', invite: '완성한 영상은 인스타그램에서 이어서 볼 수 있습니다.' },
    facts: [
      ['구분', '개인 창작 활동'],
      ['맡은 일', '콘텐츠 기획, AI 이미지와 영상 제작, 릴스 편집'],
      ['채널', 'Instagram (@jaae_mee)']
    ],
    headings: ['AI 영상 릴스 창작', '단순 생성물만으로는 부족한 이유', '한 문장에 맞춘 연출과 편집', '짧은 장면으로 압축한 구성'],
    what: '인스타그램에서 AI 영상 릴스를 만듭니다. 영화 같은 광고, 패션 필름, 역사적 상상, 가상 브랜드 광고를 실험합니다.',
    problem: 'AI 도구는 누구나 쓸 수 있어 결과물을 그대로 올리면 기억에 남기 어렵습니다. 초반 몇 초 안에 시선을 잡고 끝까지 보게 하려면 장면, 문장, 사운드를 함께 짜야 했습니다.',
    how: 'AI로 만든 이미지와 영상을 제목, 캡션, 음악, 편집 호흡과 함께 한 편으로 엮습니다.',
    decisions: [
      ['장면보다 한 문장이 먼저입니다', '이미지를 만들기 전에 그 편이 남길 분위기와 감정을 한 문장으로 정합니다.'],
      ['시작과 끝을 먼저 잡습니다', '첫 장면의 구도와 마지막 문장을 정한 뒤 나머지를 맞춥니다.']
    ],
    outcome: '인스타그램에 릴스를 꾸준히 올리며 복잡한 아이디어를 짧은 장면으로 압축하고 있습니다. 기술 자체보다 시청자가 이해할 순서를 먼저 정리합니다. 이 기준은 AI 제품 화면 안내 문구를 적을 때도 그대로 씁니다.',
    afterWhat: {
      shots: [
        { key: 'jaeme-mib', caption: '영화 속 주인공 분위기의 AI 영상 썸네일' },
        { key: 'jaeme-logo', caption: 'Jae Me 크롬 글자 로고' }
      ]
    }
  }
};

// 첫 작품 기호 프리셋 및 전시실 색 조합
const BOOLEAN_PRESETS = [
  ['+', '−'],
  ['0', '1'],
  ['J', 'H'],
  ['/', '\\']
];

const BOOLEAN_PALETTES = [
  { id: 'ink', name: '먹과 종이', on: '#08080a', off: '#e9eaf0' },
  { id: 'forest', name: '전시실 녹색', on: '#03110c', off: '#7fe3bf' },
  { id: 'cobalt', name: '청사진', on: '#040b18', off: '#8ab8ff' },
  { id: 'clay', name: '테라코타', on: '#140705', off: '#ffab8f' }
];

const N = WORKS.length;
const mod = (x) => ((x % N) + N) % N;
const number = (i) => String(i + 1).padStart(2, '0');
const src = (file) => 'img/' + file + '.webp';
const findWorkIndex = (id) => WORKS.findIndex((w) => w.id === id);
const getTheme = (id) => WORK_THEMES[id] || WORK_THEMES.about;
const getPalette = (id) => BOOLEAN_PALETTES.find((p) => p.id === id) || BOOLEAN_PALETTES[0];

// 주요 DOM 참조
const stage = $('#stage');
const roomCanvas = $('#room');
const roomCtx = roomCanvas.getContext('2d');
const world = $('#world');
const rig = $('#rig');
const detail = $('#detail');
const zoom = $('#zoom');
const article = $('article');
const catalog = $('#catalog');
const exhibit = $('#exhibit');
const curtain = $('#curtain');
const curtainCtx = curtain.getContext('2d');
const peekCanvas = $('#peek-canvas');
const peekCtx = peekCanvas.getContext('2d');
const labPanel = $('#lab-panel');
const labToggle = $('#lab-toggle');
const glyphBar = $('#glyph-bar');
const labelTitle = $('#label-title');
const labelRole = $('#label-role');

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const isMotionOff = () => paused || reduceMotion.matches;

// 전역 공간 및 카메라 상태
let paused = reduceMotion.matches;
let pos = 0;
let goal = 0;
let current = 0;
let stageW = 1440;
let stageH = 680;
let midY = 300;
let W = 820;
let H = 500;
let P = 1420;
let R = 1520;
let isNarrow = false;
let isShort = false;
let isCoarse = matchMedia('(pointer: coarse)').matches;

let drag = null;
let ignoreClick = false;
let ignoreTimer = 0;
let clock = 0;
let lastFrame = 0;
let lastPosterPaint = -100;
let frameId = 0;
let roomDirty = true;

// 비스듬한 걷기 카메라·시차·호버 조명·상세 접근 상태
const camera = {
  baseYaw: 0.132,
  basePanX: 16,
  panX: 16,
  walkZ: 0,
  targetWalkZ: 0,
  walkYaw: 0,
  targetWalkYaw: 0,
  bobY: 0,
  pointerX: 0,
  pointerY: 0,
  yaw: 0.132,
  pitch: 0,
  approach: 0,
  targetApproach: 0,
  hoverLight: 0,
  targetHoverLight: 0,
  // 전시실 조명 밝기. 첫 화면과 상세를 닫은 직후 0에서 1로 켜짐
  light: 0
};

// 첫 작품 실시간 상태 및 렌즈 잔상·파동
const boolState = {
  preset: 0,
  glyphs: ['+', '−'],
  prevGlyphs: ['+', '−'],
  sweepStart: -9999,
  paletteId: 'ink',
  density: 36,
  entranceDone: false,
  entranceStart: 0,
  lens: { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, strength: 0, target: 0 },
  lensTrail: [],
  lastTrailTime: -200,
  waves: []
};

// 상세 전환, 첫 화면 스크롤, 목록 미리보기, 체험 루프 상태
let shownDetailId = 'about';
let openingTrigger = null;
let zoomTrigger = null;
let transitionSeq = 0;
let curtainRaf = 0;
let transitionTimer = 0;
let previewIdx = -1;
let peekRaf = 0;
let peekPrevCanvas = null;
let detailObserver = null;
let heroGridRaf = 0;
let heroGridClock = 0;
let heroGridLast = 0;
let heroScrollPending = false;
let aboutPgRaf = 0;
let aboutPgClock = 0;
let aboutPgLast = 0;
let aboutPgLens = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, strength: 0, target: 0 };
let aboutPgTrail = [];
let aboutPgWaves = [];
let plcReleaseTimer = 0;
let resizeTimer = 0;

// 색 계산 도우미. '#rrggbb'를 [r, g, b]로 바꿔 두 색을 섞음
const rgbCache = new Map();
function toRgb(hex) {
  if (!rgbCache.has(hex)) {
    rgbCache.set(hex, [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
  }
  return rgbCache.get(hex);
}

function mixColor(a, b, amount, alpha = 1) {
  const x = toRgb(a);
  const y = toRgb(b);
  const c = x.map((v, i) => Math.round(v + (y[i] - v) * amount));
  return `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha})`;
}

// 화면 전체의 조명색을 한 작품의 색으로 맞춤
function setTone(id) {
  document.documentElement.style.setProperty('--glow', getTheme(id).glow);
}

// 글자 폭을 재서 주어진 너비에 꽉 차는 크기 계산. 좁은 화면은 가장 긴 단어 기준
const measureCtx = document.createElement('canvas').getContext('2d');
function fitTitleSize(text, avail, max, byWord = false) {
  measureCtx.font = '400 100px "Gallery Sans", "Apple SD Gothic Neo", sans-serif';
  const parts = byWord ? text.split(' ') : [text];
  const widest = Math.max(...parts.map((t) => measureCtx.measureText(t).width - t.length * 3.5));
  return Math.min(max, (avail / widest) * 98);
}

function createEl(tag, cls, parent) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (parent) parent.append(node);
  return node;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function currentWork() {
  return WORKS[current];
}

function drawCoverImage(ctx, img, x, y, w, h, fit = false, focusX = 0.5) {
  const scale = (fit ? Math.min : Math.max)(w / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.drawImage(img, x + (w - dw) * focusX, y + (h - dh) / 2, dw, dh);
  ctx.restore();
}

// 첫 작품. 어두운 기호 격자를 포인터가 손전등처럼 비추고, 누르면 빛이 물결로 퍼짐
const GLYPH_SHADES = 14;
function paintBooleanCanvas(ctx, w, h, opts) {
  const {
    timeMs,
    lens,
    lensTrail = [],
    waves = [],
    compact = false,
    allowEntrance = true
  } = opts;

  const pal = getPalette(boolState.paletteId);
  const nx = compact
    ? Math.max(16, Math.round(boolState.density * 0.8))
    : isNarrow
      ? Math.max(16, Math.round(boolState.density * 0.68))
      : boolState.density;

  // 입장 시 격자와 이름이 어둠에서 서서히 드러남
  let lit = 1;
  if (allowEntrance && !boolState.entranceDone && !isMotionOff()) {
    const p = Math.min(1, Math.max(0, timeMs - boolState.entranceStart) / 1500);
    lit = 1 - Math.pow(1 - p, 3);
    if (p >= 1) boolState.entranceDone = true;
  }

  const dx = w / nx;
  const ny = Math.max(6, Math.round(h / dx));
  const dy = h / ny;
  const t = timeMs * 0.00052;
  const sweep = isMotionOff() ? 2 : (timeMs - boolState.sweepStart) / 520;
  const sweeping = sweep >= 0 && sweep < 1.12;
  const shades = Array.from({ length: GLYPH_SHADES }, (_, k) => mixColor(pal.on, pal.off, k / (GLYPH_SHADES - 1)));

  ctx.fillStyle = pal.on;
  ctx.fillRect(0, 0, w, h);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '500 ' + Math.max(9, dx * 0.6) + 'px "SFMono-Regular", Menlo, Consolas, monospace';

  const lensR = nx * 0.24;
  const lx = lens.x * nx;
  const ly = lens.y * ny;

  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const cx = i + 0.5;
      const cy = j + 0.5;
      const n =
        Math.sin(i * 0.34 + j * 0.17 + t * 1.15) +
        0.74 * Math.cos(j * 0.5 - i * 0.08 - t * 0.92) +
        0.58 * Math.sin((i - j) * 0.38 + t * 0.86);

      let level = 0.1 + 0.42 * Math.max(0, Math.min(1, (n + 1) / 2.8));

      if (lens.strength > 0.02) {
        const near = 1 - Math.hypot(cx - lx, cy - ly) / lensR;
        if (near > 0) level += near * near * 1.1 * lens.strength;
      }
      for (const tr of lensTrail) {
        const age = timeMs - tr.time;
        if (age < 0 || age > 380) continue;
        const near = 1 - Math.hypot(cx - tr.x * nx, cy - tr.y * ny) / (lensR * 0.7);
        if (near > 0) level += near * 0.16 * (1 - age / 380);
      }
      for (const wave of waves) {
        const front = (timeMs - wave.time) / 34;
        const gap = Math.abs(Math.hypot(cx - wave.x * nx, cy - wave.y * ny) - front);
        if (gap < 2.6) level += (1 - gap / 2.6) * Math.max(0, 1 - front / (nx * 1.2));
      }

      // 기호를 바꾸면 밝은 띠가 대각선으로 지나가며 새 기호로 교체
      let pair = boolState.glyphs;
      if (sweeping) {
        const diag = (i / nx + j / ny) * 0.5;
        if (diag > sweep) pair = boolState.prevGlyphs;
        level += Math.max(0, 1 - Math.abs(diag - sweep) / 0.07) * 0.8;
      }

      ctx.fillStyle = shades[Math.round(Math.min(1, level * lit) * (GLYPH_SHADES - 1))];
      ctx.fillText(n > 0.14 ? pair[0] : pair[1], cx * dx, cy * dy);
    }
  }

  // 이름 뒤쪽 격자를 눌러 글자 대비 확보
  const lines = w > h * 1.24 ? ['Jaehun Jung'] : ['Jaehun', 'Jung'];
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.scale(1, lines.length > 1 ? 0.72 : 0.36);
  const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.56);
  shade.addColorStop(0, mixColor(pal.on, pal.on, 0, 0.92));
  shade.addColorStop(0.62, mixColor(pal.on, pal.on, 0, 0.55));
  shade.addColorStop(1, mixColor(pal.on, pal.on, 0, 0));
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.arc(0, 0, w * 0.56, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 손전등 불빛. 이름 뒤에서도 포인터 위치가 보이게 함
  if (lens.strength > 0.02) {
    const gx = lens.x * w;
    const gy = lens.y * h;
    const beam = ctx.createRadialGradient(gx, gy, 0, gx, gy, w * 0.26);
    beam.addColorStop(0, mixColor(pal.off, pal.off, 0, 0.26 * lens.strength));
    beam.addColorStop(0.5, mixColor(pal.off, pal.off, 0, 0.08 * lens.strength));
    beam.addColorStop(1, mixColor(pal.off, pal.off, 0, 0));
    ctx.fillStyle = beam;
    ctx.fillRect(0, 0, w, h);
  }

  const size = w * (lines.length > 1 ? 0.27 : 0.148);
  ctx.font = '500 ' + size + 'px "Gallery Sans", "Helvetica Neue", Arial, sans-serif';
  ctx.letterSpacing = (-size * 0.04).toFixed(1) + 'px';
  ctx.textBaseline = 'middle';
  ctx.globalAlpha = lit;
  ctx.fillStyle = '#f5f5f7';
  lines.forEach((line, k) => {
    ctx.fillText(line, w / 2, h / 2 + (k - (lines.length - 1) / 2) * size * 1.02 + size * 0.03);
  });
  ctx.globalAlpha = 1;
  ctx.letterSpacing = '0px';
}

// ID별 전시장 그림. 여기에 없는 작품은 paintPanel이 사진을 그대로 배치
const WORK_PAINTERS = {
  about(panel, ctx, w, h) {
    paintBooleanCanvas(ctx, w, h, {
      timeMs: clock,
      lens: boolState.lens,
      lensTrail: boolState.lensTrail,
      waves: boolState.waves,
      compact: false,
      allowEntrance: true
    });
  },

  // 세로로 긴 사진은 얼굴이 있는 위쪽만 사용. 아래 자막이 걸리지 않는 높이
  jaeme({ img }, ctx, w, h) {
    const cropH = Math.min(img.height * 0.55, (img.width * h) / w);
    const cropW = (cropH * w) / h;
    ctx.drawImage(img, (img.width - cropW) / 2, img.height * 0.026, cropW, cropH, 0, 0, w, h);
  },

  // 상장의 GALA부터 선배챗까지만 사용. 사진 양옆의 흰 가장자리 제외
  sunbae({ img }, ctx, w, h) {
    const cropW = img.width * 0.92;
    const cropH = (cropW * h) / w;
    ctx.drawImage(img, img.width * 0.04, img.height * 0.05, cropW, cropH, 0, 0, w, h);
  }
};

// 바닥 반사용 2단계 소프트 블러 버퍼 생성
const refPassA = document.createElement('canvas');
refPassA.width = 128;
refPassA.height = 96;
const refPassACtx = refPassA.getContext('2d');

const refPassB = document.createElement('canvas');
refPassB.width = 56;
refPassB.height = 42;
const refPassBCtx = refPassB.getContext('2d');

function updateReflectionBuffer(panel) {
  const ref = panel.refCanvas;
  const rctx = ref.getContext('2d');
  const rw = ref.width;
  const rh = ref.height;

  // 작품 원거리 블러 확산 버퍼 합성
  const artY = Math.round(rh * 0.08);
  const artH = rh - artY;

  refPassACtx.clearRect(0, 0, refPassA.width, refPassA.height);
  refPassACtx.save();
  refPassACtx.translate(0, refPassA.height);
  refPassACtx.scale(1, -1);
  refPassACtx.drawImage(panel.canvas, 0, 0, refPassA.width, refPassA.height);
  refPassACtx.restore();

  refPassBCtx.clearRect(0, 0, refPassB.width, refPassB.height);
  refPassBCtx.drawImage(refPassA, 0, 0, refPassB.width, refPassB.height);

  rctx.clearRect(0, 0, rw, rh);
  rctx.imageSmoothingEnabled = true;
  rctx.imageSmoothingQuality = 'high';

  rctx.drawImage(refPassA, 0, 0, refPassA.width, refPassA.height * 0.36, 0, artY, rw, artH * 0.36);
  rctx.drawImage(refPassB, 0, refPassB.height * 0.33, refPassB.width, refPassB.height * 0.67, 0, artY + artH * 0.33, rw, artH * 0.67);

  // 수직 원근 감쇠 마스크
  rctx.save();
  rctx.globalCompositeOperation = 'destination-in';
  const fade = rctx.createLinearGradient(0, artY, 0, rh);
  fade.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  fade.addColorStop(0.28, 'rgba(0, 0, 0, 0.44)');
  fade.addColorStop(0.62, 'rgba(0, 0, 0, 0.16)');
  fade.addColorStop(0.88, 'rgba(0, 0, 0, 0.04)');
  fade.addColorStop(1, 'rgba(0, 0, 0, 0)');
  rctx.fillStyle = fade;
  rctx.fillRect(0, 0, rw, rh);
  rctx.restore();
}

function paintPanel(index) {
  const panel = panels[index];
  const work = WORKS[index];
  const theme = getTheme(work.id);
  const ctx = panel.canvas.getContext('2d');
  const w = panel.canvas.width;
  const h = panel.canvas.height;
  const ready = panel.img && panel.img.naturalWidth;

  // 작품 색이 은은하게 번지는 검은 바탕
  ctx.fillStyle = '#0a0a0c';
  ctx.fillRect(0, 0, w, h);
  const mat = ctx.createRadialGradient(w * 0.5, h * 0.42, 0, w * 0.5, h * 0.42, w * 0.7);
  mat.addColorStop(0, mixColor('#0a0a0c', theme.glow, 0.34));
  mat.addColorStop(1, mixColor('#0a0a0c', theme.glow, 0.03));
  ctx.fillStyle = mat;
  ctx.fillRect(0, 0, w, h);

  if (work.id === 'about' || (ready && WORK_PAINTERS[work.id])) {
    WORK_PAINTERS[work.id](panel, ctx, w, h);
  } else if (ready) {
    const inset = theme.media === 'cutout' ? 0 : theme.fit === 'contain' ? 0.06 : 0;
    drawCoverImage(ctx, panel.img, w * inset, h * inset, w * (1 - inset * 2), h * (1 - inset * 2), theme.fit === 'contain', theme.focusX);
  }

  updateReflectionBuffer(panel);
  roomDirty = true;
}

// 작품 슬롯·눈금·목록 행 DOM 생성
const panels = WORKS.map((work, i) => {
  const slot = createEl('div', 'slot', rig);
  slot.dataset.id = work.id;
  slot.hidden = true;

  const button = createEl('button', 'frame', slot);
  button.type = 'button';
  button.setAttribute('aria-label', work.title + ' 자세히 보기');

  const canvas = createEl('canvas', '', button);

  const handleSelectOrOpen = (ev) => {
    if (ignoreClick) return;
    if (current === i) {
      let clickUv = null;
      let clickOrigin = { x: 0.5, y: 0.5 };
      if (ev && ev.clientX) {
        clickOrigin = {
          x: Math.max(0, Math.min(1, ev.clientX / Math.max(1, window.innerWidth))),
          y: Math.max(0, Math.min(1, ev.clientY / Math.max(1, window.innerHeight)))
        };
        if (work.id === 'about') {
          const rect = canvas.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            clickUv = {
              x: Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width)),
              y: Math.max(0, Math.min(1, (ev.clientY - rect.top) / rect.height))
            };
          }
        }
      }
      openItem(i, { write: true, fromGallery: true, clickUv, clickOrigin });
    } else {
      select(i);
    }
  };

  button.onclick = handleSelectOrOpen;
  button.onpointerenter = () => {
    if (i === current && !isCoarse && !isMotionOff()) {
      camera.targetHoverLight = 1;
      startLoop();
    }
  };
  button.onpointerleave = () => {
    if (camera.targetHoverLight > 0) {
      camera.targetHoverLight = 0;
      startLoop();
    }
  };

  const tick = createEl('button', '', $('#ticks'));
  tick.type = 'button';
  tick.setAttribute('aria-label', work.title + ' 위치로 이동');
  tick.onclick = () => select(i);

  const row = createEl('button', 'listrow', $('#rows'));
  row.type = 'button';
  row.innerHTML =
    '<span class="listrow-title">' + escapeHtml(work.title) + '</span>' +
    '<small class="listrow-role">' + escapeHtml(work.role) + '</small>';

  row.onclick = (ev) => {
    const origin = ev && ev.clientX
      ? { x: ev.clientX / Math.max(1, window.innerWidth), y: ev.clientY / Math.max(1, window.innerHeight) }
      : { x: 0.5, y: 0.5 };
    openItem(i, { write: true, fromGallery: false, clickOrigin: origin });
  };
  row.onpointerenter = () => {
    setHotRow(i);
    setTone(work.id);
    peek(i);
  };
  row.onpointerleave = () => {
    row.classList.remove('is-hot');
  };
  row.onfocus = () => {
    setHotRow(i);
    setTone(work.id);
    peek(i);
  };
  row.onblur = () => {
    row.classList.remove('is-hot');
  };

  const refCanvas = document.createElement('canvas');
  refCanvas.width = 240;
  refCanvas.height = 176;

  let img = null;
  if (work.file) {
    img = new Image();
    img.onload = () => {
      if (canvas.width > 200) {
        paintPanel(i);
        if (previewIdx === i && !catalog.hidden) {
          drawPeekStatic(i);
        }
        drawRoom();
      }
    };
    // 휴대폰의 전시 틀은 거의 정사각형. 가로 화면을 자르면 글이 끊겨, 따로 찍은 사진을 씀
    img.src = src((window.innerWidth <= 760 && work.narrow) || work.file);
  }

  return {
    id: work.id,
    slot,
    button,
    canvas,
    refCanvas,
    img,
    tick,
    row,
    pw: 660,
    ph: 420
  };
});

// CSS #rig 변환과 동일한 3D 원통 공간 투영 함수
function project3D(wx, wy, wz) {
  const cy = Math.cos(camera.yaw);
  const sy = Math.sin(camera.yaw);
  const cp = Math.cos(camera.pitch);
  const sp = Math.sin(camera.pitch);

  const x1 = wx * cy + wz * sy;
  const y1 = wy;
  const z1 = -wx * sy + wz * cy;

  const x2 = x1;
  const y2 = y1 * cp - z1 * sp;
  const z2 = y1 * sp + z1 * cp;

  const x3 = x2 + camera.panX;
  const y3 = y2 + camera.bobY;
  const z3 = z2 - camera.walkZ + camera.approach * 175;
  const denom = Math.max(140, P - z3);
  const s = P / denom;

  return {
    x: stageW * 0.5 + x3 * s,
    y: midY + y3 * s,
    s,
    z: z3
  };
}

// 불 꺼진 곡면 전시실 렌더링. 작품 위 조명, 작품 색 벽 번짐, 바닥 반사만 밝음
function drawRoom() {
  if (!stageW || !stageH) return;
  const ctx = roomCtx;
  const dpr = Math.min(window.devicePixelRatio || 1, isNarrow ? 1.5 : 2);
  const targetW = Math.round(stageW * dpr);
  const targetH = Math.round(stageH * dpr);
  if (roomCanvas.width !== targetW || roomCanvas.height !== targetH) {
    roomCanvas.width = targetW;
    roomCanvas.height = targetH;
  }

  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, stageW, stageH);

  const halfH = H * 0.5;
  const segs = isNarrow ? 40 : 64;
  const maxArc = 1.26;
  const step = (2 * Math.PI) / N;
  const light = lampLevel();
  const atWall = (a, y) => project3D(R * Math.sin(a), y, R - R * Math.cos(a));
  const topPts = [];
  const botPts = [];
  for (let s = 0; s <= segs; s++) {
    const a = -maxArc + (s / segs) * maxArc * 2;
    topPts.push(atWall(a, -halfH));
    botPts.push(atWall(a, halfH));
  }
  const trace = (pts, move = true) => {
    pts.forEach((p, i) => (i || !move ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  };
  // 납작한 타원 모양 빛
  const pool = (x, y, rx, ry, color, alpha) => {
    if (alpha < 0.004 || rx <= 0) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, mixColor(color, color, 0, alpha));
    g.addColorStop(0.45, mixColor(color, color, 0, alpha * 0.42));
    g.addColorStop(0.75, mixColor(color, color, 0, alpha * 0.1));
    g.addColorStop(1, mixColor(color, color, 0, 0));
    ctx.fillStyle = g;
    ctx.fillRect(-rx, -rx, rx * 2, rx * 2);
    ctx.restore();
  };

  // 가운데에서 멀수록 조명이 어두워지는 작품 목록
  const lamps = [];
  for (let i = 0; i < N; i++) {
    const d = mod(i - pos + N / 2) - N / 2;
    if (Math.abs(d) > 2.05) continue;
    lamps.push({ d, panel: panels[i], glow: getTheme(WORKS[i].id).glow, power: light * Math.max(0.1, 1 - Math.abs(d) * 0.86) });
  }

  // 1. 벽. 작품 색이 뒤에서 번지고 천장 조명이 위에서 내려옴
  ctx.save();
  ctx.beginPath();
  trace(topPts);
  trace([...botPts].reverse(), false);
  ctx.clip();
  pool(stageW * 0.5, midY, stageW * 0.72, H * 0.9, '#3a3a42', 0.4 * light);
  ctx.globalCompositeOperation = 'lighter';
  lamps.forEach(({ d, panel, glow, power }) => {
    const mid = atWall(d * step, 0);
    const top = atWall(d * step, -halfH);
    const hover = 1 + (Math.abs(d) < 0.5 ? camera.hoverLight * 0.35 : 0);
    const sway = isMotionOff() ? 0 : camera.pointerX * -18 * mid.s;
    pool(mid.x + sway, mid.y, panel.pw * 1.05 * mid.s, panel.ph * 1.02 * mid.s, glow, 0.46 * power * hover);
    pool(top.x, top.y, panel.pw * 0.62 * top.s, H * 0.36 * top.s, '#fff6e8', 0.34 * power * hover);
  });
  ctx.restore();

  // 2. 광택 바닥. 작품이 뒤집혀 비치고 아래로 갈수록 검정에 묻힘
  const floorTop = Math.min(...botPts.map((p) => p.y));
  ctx.save();
  ctx.beginPath();
  trace(botPts);
  ctx.lineTo(stageW + 40, stageH + 40);
  ctx.lineTo(-40, stageH + 40);
  ctx.closePath();
  ctx.clip();

  const refStrips = isNarrow ? 5 : 8;
  lamps.forEach(({ d, panel, glow, power }) => {
    const a = d * step;
    const base = atWall(a, halfH);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    pool(base.x, base.y, panel.pw * 0.86 * base.s, H * 0.2 * base.s, glow, 0.34 * power);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.62 * power;
    const halfAng = (panel.pw * 0.5) / R;
    const rw = panel.refCanvas.width;
    const rh = panel.refCanvas.height;
    for (let k = 0; k < refStrips; k++) {
      const u0 = k / refStrips;
      const u1 = (k + 1) / refStrips;
      const a0 = a - halfAng + u0 * halfAng * 2;
      const a1 = a - halfAng + u1 * halfAng * 2;
      const top0 = atWall(a0, halfH + 1);
      const top1 = atWall(a1, halfH + 1);
      const x0 = Math.round(top0.x);
      const stripW = Math.round(top1.x) - x0;
      if (stripW <= 0) continue;
      const bot0 = atWall(a0, halfH + panel.ph * 0.9);
      const bot1 = atWall(a1, halfH + panel.ph * 0.9);
      ctx.save();
      ctx.transform(1, (top1.y - top0.y) / Math.max(1, top1.x - top0.x), 0, 1, x0, top0.y);
      ctx.drawImage(
        panel.refCanvas,
        u0 * rw, 0, (u1 - u0) * rw, rh,
        0, 0, stripW, Math.max(8, (bot0.y - top0.y + bot1.y - top1.y) * 0.5)
      );
      ctx.restore();
    }
    ctx.restore();
  });

  const sink = ctx.createLinearGradient(0, floorTop, 0, floorTop + (stageH - floorTop) * 0.4);
  sink.addColorStop(0, 'rgba(0, 0, 0, 0)');
  sink.addColorStop(1, 'rgba(0, 0, 0, 0.94)');
  ctx.fillStyle = sink;
  ctx.fillRect(0, floorTop, stageW, stageH - floorTop);
  ctx.restore();

  // 3. 벽과 바닥이 만나는 가는 빛 선. 양 끝은 어둠에 묻힘
  const seam = ctx.createLinearGradient(0, 0, stageW, 0);
  seam.addColorStop(0, 'rgba(255, 255, 255, 0)');
  seam.addColorStop(0.5, `rgba(255, 255, 255, ${(0.34 * light).toFixed(3)})`);
  seam.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.beginPath();
  trace(botPts);
  ctx.strokeStyle = seam;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.restore();
  roomDirty = false;
}

// 켜지는 중인 조명의 실제 밝기. 처음과 끝이 부드러운 곡선
function lampLevel() {
  return isMotionOff() ? 1 : camera.light * camera.light * (3 - 2 * camera.light);
}

// 3D 작품 슬롯 배치 갱신
function renderWorld() {
  const yawDeg = (camera.yaw * 180) / Math.PI;
  const pitchDeg = (camera.pitch * 180) / Math.PI;
  const shiftZ = -camera.walkZ + camera.approach * 175;

  rig.style.transform =
    `translate3d(${camera.panX.toFixed(2)}px, ${camera.bobY.toFixed(2)}px, ${shiftZ.toFixed(2)}px) ` +
    `rotateX(${pitchDeg.toFixed(3)}deg) rotateY(${yawDeg.toFixed(3)}deg)`;

  panels.forEach((panel, i) => {
    const d = mod(i - pos + N / 2) - N / 2;
    const visible = Math.abs(d) <= 1.95;
    panel.slot.hidden = !visible;
    if (!visible) return;

    const a = (d * 2 * Math.PI) / N;
    const tx = R * Math.sin(a);
    const tz = R * (1 - Math.cos(a));
    panel.slot.style.transform =
      `translate3d(${tx.toFixed(2)}px, 0px, ${tz.toFixed(2)}px) rotateY(${(-a).toFixed(5)}rad)`;
    panel.slot.style.zIndex = String(100 - Math.round(Math.abs(d) * 20));
    panel.slot.dataset.active = String(i === current);
    // 가운데에서 벗어난 만큼 작품을 어둡게 덮음
    panel.button.style.setProperty('--dim', (1 - lampLevel() * (1 - Math.min(0.78, Math.abs(d) * 0.78))).toFixed(3));
  });

  drawRoom();
}

// 화면 크기 변화에 따른 공간·대형 작품 비례 및 비스듬한 카메라 각도 계산
function layout() {
  stageW = stage.clientWidth;
  stageH = stage.clientHeight;
  if (!stageW || !stageH) return;

  isNarrow = stageW <= 760 && stageW < stageH * 1.35;
  isShort = stageH <= 400;
  // 작품 아래로 제목과 단추가 바닥 반사 위에 겹쳐 놓임
  // 좁고 낮은 휴대폰에서는 작품이 제목에 닿지 않게 위로 올림
  const midRatio = isNarrow ? (stageH <= 600 ? 0.29 : 0.34) : isShort ? 0.4 : 0.345;
  midY = stageH * midRatio;
  stage.style.setProperty('--mid', (midRatio * 100).toFixed(1) + '%');

  // 정지 상태 7.5도 비스듬한 걷기 시점 및 좌우 원근 균형 설정
  camera.baseYaw = isNarrow ? 0.036 : isShort ? 0.1 : 0.132;
  camera.basePanX = isNarrow ? 0 : Math.min(20, stageW * 0.012);
  if (isMotionOff() || !frameId) {
    camera.yaw = camera.baseYaw;
    camera.panX = camera.basePanX;
  }

  W = isNarrow
    ? stageW * 0.88
    : Math.max(Math.min(stageW * 0.59, stageH * 1.32), stageW * 0.54);
  H = stageH * (isShort ? 0.74 : isNarrow ? 0.58 : 0.63);
  P = W * (isNarrow ? 1.56 : 1.72);
  R = W / (2 * Math.tan(Math.PI / N));

  world.style.perspective = P + 'px';
  world.style.setProperty('--w', W + 'px');
  world.style.setProperty('--h', H + 'px');

  const maxCanvasW = isNarrow ? 780 : 1240;

  panels.forEach((panel, i) => {
    const kind = WORK_LAYOUT_KIND[panel.id];
    let pw = W * (isNarrow ? 0.94 : 0.88);
    let ph = Math.min(H * 0.84, pw * (isNarrow ? 0.98 : 0.625));
    pw = Math.min(pw, ph * 1.6);

    if (kind) {
      ph = Math.min(H * 0.84, W * 0.78);
      pw = Math.min(W * (isNarrow ? 0.9 : 0.66), ph * (kind === 'square-portrait' ? 0.98 : 0.96));
    }

    panel.pw = pw;
    panel.ph = ph;
    panel.slot.style.setProperty('--pw', pw.toFixed(1) + 'px');
    panel.slot.style.setProperty('--ph', ph.toFixed(1) + 'px');

    const nextW = panel.id === 'about' ? Math.min(maxCanvasW, 1080) : maxCanvasW;
    const nextH = Math.max(260, Math.round((nextW * ph) / pw));
    if (panel.canvas.width !== nextW || panel.canvas.height !== nextH) {
      panel.canvas.width = nextW;
      panel.canvas.height = nextH;
    }
    paintPanel(i);
  });

  renderWorld();
  if (!catalog.hidden) {
    drawPeekStatic(previewIdx >= 0 ? previewIdx : current);
  }
}

function startLoop() {
  if (frameId || document.hidden || detail.open || exhibit.hidden) return;
  lastFrame = performance.now();
  frameId = requestAnimationFrame(loop);
}

function stopLoop() {
  if (frameId) {
    cancelAnimationFrame(frameId);
    frameId = 0;
  }
}

function loop(now) {
  frameId = 0;
  if (document.hidden || detail.open || exhibit.hidden) return;

  const dt = Math.min(48, Math.max(4, now - lastFrame));
  lastFrame = now;
  const motionOff = isMotionOff();
  const smooth = motionOff ? 1 : 1 - Math.exp(-dt / 105);

  let needsMore = false;

  if (camera.light < 1) {
    camera.light = motionOff ? 1 : Math.min(1, camera.light + dt / 1500);
    needsMore = true;
    roomDirty = true;
  }

  // 원형 위치 보간 및 이동 중 걷기 거리·각도 변화
  if (!drag && pos !== goal) {
    const prevPos = pos;
    pos += (goal - pos) * (motionOff ? 1 : 1 - Math.exp(-dt / 120));
    if (Math.abs(pos - goal) < 0.0005) {
      pos = goal;
    } else {
      needsMore = true;
    }
    const speed = (pos - prevPos) / Math.max(1, dt);
    const mag = Math.min(1, Math.abs(speed) * 280);
    camera.targetWalkZ = motionOff ? 0 : mag * (isNarrow ? 36 : 96);
    camera.targetWalkYaw = motionOff ? 0 : Math.max(-0.088, Math.min(0.088, speed * 16));
    roomDirty = true;
  } else if (!drag) {
    camera.targetWalkZ = 0;
    camera.targetWalkYaw = 0;
  }

  const targetYaw = motionOff || isCoarse
    ? camera.baseYaw
    : camera.baseYaw + camera.pointerX * 0.032 + camera.targetWalkYaw;
  const targetPitch = motionOff || isCoarse ? 0 : -camera.pointerY * 0.016;
  const targetBob =
    motionOff || Math.abs(goal - pos) < 0.015
      ? 0
      : Math.sin(pos * Math.PI * 2) * (isNarrow ? 3 : 6);

  const prevWalkZ = camera.walkZ;
  const prevApproach = camera.approach;
  const prevYaw = camera.yaw;
  const prevPitch = camera.pitch;
  const prevBob = camera.bobY;
  const prevHoverLight = camera.hoverLight;

  camera.walkZ += (camera.targetWalkZ - camera.walkZ) * smooth;
  camera.approach += (camera.targetApproach - camera.approach) * (motionOff ? 1 : 1 - Math.exp(-dt / 85));
  camera.yaw += (targetYaw - camera.yaw) * smooth;
  camera.pitch += (targetPitch - camera.pitch) * smooth;
  camera.bobY += (targetBob - camera.bobY) * smooth;
  camera.panX += (camera.basePanX - camera.panX) * smooth;
  camera.hoverLight += ((motionOff ? 0 : camera.targetHoverLight) - camera.hoverLight) * smooth;

  if (
    Math.abs(camera.walkZ - camera.targetWalkZ) > 0.18 ||
    Math.abs(camera.approach - camera.targetApproach) > 0.005 ||
    Math.abs(camera.yaw - targetYaw) > 0.0004 ||
    Math.abs(camera.pitch - targetPitch) > 0.0004 ||
    Math.abs(camera.bobY - targetBob) > 0.08 ||
    Math.abs(camera.hoverLight - (motionOff ? 0 : camera.targetHoverLight)) > 0.01
  ) {
    needsMore = true;
    roomDirty = true;
  } else if (
    Math.abs(camera.walkZ - prevWalkZ) > 0.001 ||
    Math.abs(camera.approach - prevApproach) > 0.0005 ||
    Math.abs(camera.yaw - prevYaw) > 0.00005 ||
    Math.abs(camera.pitch - prevPitch) > 0.00005 ||
    Math.abs(camera.bobY - prevBob) > 0.001 ||
    Math.abs(camera.hoverLight - prevHoverLight) > 0.001
  ) {
    roomDirty = true;
  }

  // 첫 작품이 보이는 동안 격자를 계속 움직임
  const aboutIdx = findWorkIndex('about');
  if (!motionOff && aboutIdx >= 0 && !panels[aboutIdx].slot.hidden) {
    clock += dt;
    boolState.lens.x += (boolState.lens.tx - boolState.lens.x) * (1 - Math.exp(-dt / 60));
    boolState.lens.y += (boolState.lens.ty - boolState.lens.y) * (1 - Math.exp(-dt / 60));
    boolState.lens.strength += (boolState.lens.target - boolState.lens.strength) * (1 - Math.exp(-dt / 90));
    boolState.lensTrail = boolState.lensTrail.filter((tr) => clock - tr.time < 380);
    boolState.waves = boolState.waves.filter((w) => clock - w.time < 1800);

    if (clock - lastPosterPaint >= (isNarrow ? 46 : 32)) {
      paintPanel(aboutIdx);
      lastPosterPaint = clock;
    }
    needsMore = true;
  }

  if (roomDirty) {
    renderWorld();
  }

  if (needsMore) {
    startLoop();
  }
}

// 작품을 넘긴 방향에서 제목과 역할이 초점을 맞추며 들어옴
function swapTitle(dir) {
  [labelTitle, labelRole].forEach((el, i) => {
    el.getAnimations().forEach((a) => a.cancel());
    el.animate(
      [
        { opacity: 0, transform: `translateX(${dir * 36}px)`, filter: 'blur(10px)' },
        { opacity: 1, transform: 'none', filter: 'blur(0)' }
      ],
      { duration: 620, delay: i * 70, fill: 'backwards', easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
    );
  });
}

// 하단 제목 크기. 짧은 이름은 크게, 긴 이름은 폭에 맞춤
function fitLabelTitle() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const max = isNarrow ? Math.min(46, vh * 0.062) : Math.min(vh * 0.088, vw * 0.058);
  let width = vw * 0.86;
  // 낮은 화면은 제목과 단추가 한 줄이라 단추 앞까지만 사용
  if (vh <= 500) width = $('#open').getBoundingClientRect().left - labelTitle.getBoundingClientRect().left - 16;
  if (width <= 0) return;
  labelTitle.style.fontSize = fitTitleSize(currentWork().title, width, max).toFixed(1) + 'px';
}

// 하단 라벨, 작품별 포인트 색, 도구 표시 갱신
function updateUI(dir = 1, animateTitle = true) {
  const work = currentWork();

  setTone(work.id);
  fitLabelTitle();

  labelTitle.textContent = work.title;
  labelRole.textContent = work.subtitle || work.role;
  if (animateTitle && !isMotionOff()) swapTitle(dir);

  $('#open').textContent = work.id === 'about' ? '소개 보기' : '자세히 보기';
  $('#counter').textContent = number(current) + ' / ' + N;
  $('#hint').textContent = '스크롤하거나 드래그해 이동';

  const isAbout = work.id === 'about';
  if (!isAbout && document.activeElement === labToggle) $('#motion').focus({ preventScroll: true });
  labToggle.hidden = !isAbout;
  if (!isAbout) closeLabPanel();

  panels.forEach((panel, i) => {
    const active = i === current;
    panel.tick.setAttribute('aria-current', String(active));
    panel.button.tabIndex = active ? 0 : -1;
  });

  roomDirty = true;
}

function move(targetGoal) {
  const prev = current;
  const dir = targetGoal >= goal ? 1 : -1;
  goal = targetGoal;
  current = mod(Math.round(goal));
  updateUI(dir, prev !== current);

  startLoop();
}

function select(index) {
  const delta = mod(index - current + N / 2) - N / 2;
  move(goal + delta);
}

$('#prev').onclick = () => move(goal - 1);
$('#next').onclick = () => move(goal + 1);

// 가리킨 목록 행만 밝게 두고 나머지는 어둡게 표시
function setHotRow(index) {
  panels.forEach((p, idx) => {
    p.row.classList.toggle('is-hot', idx === index);
  });
}

// 목록 대형 미리보기. 다른 작품을 가리키면 겹치며 바뀜
function drawPeekStatic(index) {
  const panel = panels[index];
  const work = WORKS[index];
  if (!panel) return;
  previewIdx = index;

  const w = 720;
  const h = Math.round((w * panel.canvas.height) / Math.max(1, panel.canvas.width));
  if (peekCanvas.width !== w || peekCanvas.height !== h) {
    peekCanvas.width = w;
    peekCanvas.height = h;
  }
  peekCtx.clearRect(0, 0, w, h);
  peekCtx.drawImage(panel.canvas, 0, 0, w, h);

  $('#peek-title').textContent = work.title;
  $('#peek-role').textContent = work.role;
}

function peek(index) {
  if (index === previewIdx && peekCanvas.width > 0) return;

  const panel = panels[index];
  const work = WORKS[index];
  $('#peek-title').textContent = work.title;
  $('#peek-role').textContent = work.role;

  if (peekRaf) {
    cancelAnimationFrame(peekRaf);
    peekRaf = 0;
  }

  if (isMotionOff() || isNarrow || previewIdx < 0 || peekCanvas.width === 0) {
    drawPeekStatic(index);
    return;
  }

  const w = 720;
  const h = Math.round((w * panel.canvas.height) / Math.max(1, panel.canvas.width));
  if (!peekPrevCanvas) peekPrevCanvas = document.createElement('canvas');
  peekPrevCanvas.width = w;
  peekPrevCanvas.height = h;
  peekPrevCanvas.getContext('2d').drawImage(peekCanvas, 0, 0, w, h);

  peekCanvas.width = w;
  peekCanvas.height = h;
  previewIdx = index;

  const start = performance.now();
  const tick = (now) => {
    const p = Math.min(1, (now - start) / 380);
    peekCtx.globalAlpha = 1;
    peekCtx.drawImage(peekPrevCanvas, 0, 0, w, h);
    peekCtx.globalAlpha = 1 - Math.pow(1 - p, 3);
    peekCtx.drawImage(panel.canvas, 0, 0, w, h);
    peekCtx.globalAlpha = 1;
    peekRaf = p < 1 ? requestAnimationFrame(tick) : 0;
  };

  peekRaf = requestAnimationFrame(tick);
}

function showIndex(yes) {
  closeLabPanel();
  catalog.hidden = !yes;
  exhibit.hidden = yes;
  $('#index').setAttribute('aria-pressed', String(yes));
  $('#gallery').setAttribute('aria-pressed', String(!yes));

  if (yes) {
    stopLoop();
    setHotRow(-1);
    setTone(currentWork().id);
    drawPeekStatic(current);
  } else {
    setHotRow(-1);
    setTone(currentWork().id);
    pos = goal;
    layout();
    fitLabelTitle();
    startLoop();
  }
}

$('#index').onclick = () => showIndex(true);
$('#gallery').onclick = () => showIndex(false);
$('#home').onclick = () => {
  const aboutIdx = findWorkIndex('about');
  select(aboutIdx >= 0 ? aboutIdx : 0);
  showIndex(false);
};
$('#about').onclick = () => {
  const aboutIdx = findWorkIndex('about');
  openItem(aboutIdx >= 0 ? aboutIdx : 0, { write: true, fromGallery: false });
};
$('#open').onclick = (ev) => {
  const origin = ev && ev.clientX
    ? { x: ev.clientX / Math.max(1, window.innerWidth), y: ev.clientY / Math.max(1, window.innerHeight) }
    : { x: 0.5, y: 0.5 };
  openItem(current, { write: true, fromGallery: true, clickOrigin: origin });
};

// 전역 모션 정지 및 동작 줄이기 동기화
function syncMotionUI() {
  const off = isMotionOff();
  document.documentElement.classList.toggle('motion-paused', off);
  const btn = $('#motion');
  btn.classList.toggle('paused', paused);
  // 기기에서 동작 줄이기를 켜면 단추로 움직임을 켤 수 없음
  const locked = reduceMotion.matches;
  btn.setAttribute('aria-disabled', String(locked));
  const label = locked ? '기기 설정에 따라 움직임 꺼짐' : paused ? '화면 움직임 재생' : '화면 움직임 정지';
  btn.title = label;
  btn.setAttribute('aria-label', label);

  if (off) {
    boolState.entranceDone = true;
    $$('[data-count]', article).forEach((el) => {
      el.textContent = el.dataset.count;
    });
    boolState.lens.target = 0;
    boolState.lens.strength = 0;
    boolState.lensTrail = [];
    boolState.waves = [];
    camera.walkZ = 0;
    camera.targetWalkZ = 0;
    camera.yaw = camera.baseYaw;
    camera.pitch = 0;
    camera.bobY = 0;
    camera.approach = 0;
    camera.targetApproach = 0;
    stopLoop();
    stopHeroGridLoop();
    stopAboutPlaygroundLoop();
  }

  const aboutIdx = findWorkIndex('about');
  if (aboutIdx >= 0) paintPanel(aboutIdx);
  renderWorld();
  drawHeroGridCanvas();
  if (detail.open) updateScrollScenes();

  if (!off) {
    startLoop();
    if (detail.open) {
      startHeroGridLoop();
      if (currentWork().id === 'about') startAboutPlaygroundLoop();
    }
  }
}

$('#motion').onclick = () => {
  if (reduceMotion.matches) return;
  paused = !paused;
  syncMotionUI();
};

// 첫 작품 기호·색·밀도 변경 및 대각선 확산
function applyBooleanGlyphs(pair, presetIndex = -1) {
  const g0 = (pair[0] || '+').trim().slice(0, 2) || '+';
  const g1 = (pair[1] || '−').trim().slice(0, 2) || '−';
  if (boolState.glyphs[0] === g0 && boolState.glyphs[1] === g1 && presetIndex === boolState.preset) {
    return;
  }

  boolState.prevGlyphs = [...boolState.glyphs];
  boolState.glyphs = [g0, g1];
  boolState.preset = presetIndex;
  boolState.sweepStart = clock;

  syncLabControls();
  const aboutIdx = findWorkIndex('about');
  if (aboutIdx >= 0) {
    paintPanel(aboutIdx);
    renderWorld();
  }
  startLoop();
  drawAboutPlaygroundFrame();
  drawHeroGridCanvas();
}

// 고른 색 조합을 소개 작품의 조명색에도 적용
function syncAboutTone() {
  WORK_THEMES.about.glow = getPalette(boolState.paletteId).off;
  if (currentWork().id === 'about') setTone('about');
}

function applyBooleanPalette(paletteId) {
  boolState.paletteId = paletteId;
  syncAboutTone();
  syncLabControls();
  const aboutIdx = findWorkIndex('about');
  if (aboutIdx >= 0) {
    paintPanel(aboutIdx);
    renderWorld();
  }
  drawAboutPlaygroundFrame();
}

function applyBooleanDensity(val) {
  const clamped = Math.max(18, Math.min(48, Number(val) || 36));
  boolState.density = clamped;
  boolState.entranceDone = true;
  syncLabControls();
  const aboutIdx = findWorkIndex('about');
  if (aboutIdx >= 0) {
    paintPanel(aboutIdx);
    renderWorld();
  }
  drawAboutPlaygroundFrame();
}

function fireBooleanWave(u = 0.5, v = 0.5) {
  if (isMotionOff()) return;
  boolState.waves.push({ x: u, y: v, time: clock });
  boolState.waves = boolState.waves.slice(-6);
  const aboutIdx = findWorkIndex('about');
  if (aboutIdx >= 0) {
    paintPanel(aboutIdx);
    renderWorld();
  }
  startLoop();
}

function resetBooleanConfig() {
  boolState.density = 36;
  applyBooleanGlyphs(BOOLEAN_PRESETS[0], 0);
  applyBooleanPalette('ink');
}

// 부유형 설정 패널 및 소개 내부 체험 상태 동기화
function buildSwatches(container, onPick) {
  container.replaceChildren();
  BOOLEAN_PALETTES.forEach((pal) => {
    const btn = createEl('button', 'swatch-btn', container);
    btn.type = 'button';
    btn.dataset.palette = pal.id;
    btn.setAttribute('aria-label', pal.name);
    btn.setAttribute('aria-pressed', String(boolState.paletteId === pal.id));
    btn.title = pal.name;
    btn.innerHTML = `<span class="swatch-chip" style="background:linear-gradient(135deg,${pal.on} 50%,${pal.off} 50%)"></span>`;
    btn.onclick = () => onPick(pal.id);
  });
}

function syncLabControls() {
  $$('.glyph-btn', glyphBar).forEach((btn) => {
    const idx = Number(btn.dataset.preset);
    btn.setAttribute('aria-pressed', String(idx === boolState.preset));
  });

  const g0Input = $('#lab-g0');
  const g1Input = $('#lab-g1');
  if (g0Input && g0Input.value !== boolState.glyphs[0]) g0Input.value = boolState.glyphs[0];
  if (g1Input && g1Input.value !== boolState.glyphs[1]) g1Input.value = boolState.glyphs[1];

  const densityInput = $('#lab-density');
  const densityVal = $('#lab-density-val');
  if (densityInput) densityInput.value = String(boolState.density);
  if (densityVal) densityVal.textContent = String(boolState.density);

  $$('.swatch-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.palette === boolState.paletteId));
  });

  const pgG0 = $('#pg-g0');
  const pgG1 = $('#pg-g1');
  const pgDensity = $('#pg-density');
  const pgDensityVal = $('#pg-density-val');
  if (pgG0 && pgG0.value !== boolState.glyphs[0]) pgG0.value = boolState.glyphs[0];
  if (pgG1 && pgG1.value !== boolState.glyphs[1]) pgG1.value = boolState.glyphs[1];
  if (pgDensity) pgDensity.value = String(boolState.density);
  if (pgDensityVal) pgDensityVal.textContent = String(boolState.density);

  $$('.pg-preset-btn', article).forEach((btn) => {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.preset) === boolState.preset));
  });
}

function openLabPanel() {
  labPanel.hidden = false;
  labToggle.setAttribute('aria-expanded', 'true');
  syncLabControls();
}

function closeLabPanel() {
  if (labPanel.hidden) return;
  labPanel.hidden = true;
  labToggle.setAttribute('aria-expanded', 'false');
}

$$('.glyph-btn', glyphBar).forEach((btn) => {
  btn.onclick = () => {
    const idx = Number(btn.dataset.preset);
    const targetIdx = idx === boolState.preset ? (idx + 1) % BOOLEAN_PRESETS.length : idx;
    applyBooleanGlyphs(BOOLEAN_PRESETS[targetIdx], targetIdx);
  };
});

labToggle.onclick = () => {
  if (labPanel.hidden) openLabPanel();
  else closeLabPanel();
};
$('#lab-close').onclick = () => {
  closeLabPanel();
  labToggle.focus({ preventScroll: true });
};

buildSwatches($('#lab-swatches'), applyBooleanPalette);
$('#lab-g0').oninput = (e) => e.target.value.trim() && applyBooleanGlyphs([e.target.value, boolState.glyphs[1]], -1);
$('#lab-g1').oninput = (e) => e.target.value.trim() && applyBooleanGlyphs([boolState.glyphs[0], e.target.value], -1);
// 비운 채 벗어나면 쓰던 기호 복원
$('#lab-g0').onchange = syncLabControls;
$('#lab-g1').onchange = syncLabControls;
$('#lab-density').oninput = (e) => applyBooleanDensity(e.target.value);
$('#lab-pulse').onclick = () => fireBooleanWave(0.5, 0.5);
$('#lab-reset').onclick = resetBooleanConfig;

// 트랙패드 관성 억제 휠 및 드래그 입력 처리
let wheelSum = 0;
let wheelLastTime = 0;
let wheelLockedUntil = 0;
let wheelPrevMag = 0;

exhibit.addEventListener(
  'wheel',
  (e) => {
    if (e.ctrlKey || detail.open || drag) return;
    if (!labPanel.hidden && e.target.closest('#lab-panel')) return;

    e.preventDefault();
    const now = performance.now();
    const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const scaled = raw * (e.deltaMode ? 24 : 1);
    const mag = Math.abs(scaled);

    if (now - wheelLastTime > 130) {
      wheelSum = 0;
    }
    wheelLastTime = now;

    if (now < wheelLockedUntil) {
      wheelPrevMag = mag;
      return;
    }
    if (mag > 0 && mag < wheelPrevMag * 0.72 && wheelSum === 0 && mag < 18) {
      wheelPrevMag = mag;
      return;
    }

    wheelPrevMag = mag;
    wheelSum += scaled;

    if (Math.abs(wheelSum) > 34) {
      move(goal + Math.sign(wheelSum));
      wheelLockedUntil = now + 440;
      wheelSum = 0;
    }
  },
  { passive: false }
);

stage.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  if (e.target.closest('#tools') || e.target.closest('#lab-panel')) return;

  if (!labPanel.hidden) closeLabPanel();
  clearTimeout(ignoreTimer);
  ignoreClick = false;
  drag = {
    x: e.clientX,
    y: e.clientY,
    from: pos,
    id: e.pointerId,
    moved: false,
    startedAt: performance.now()
  };
};

stage.onpointermove = (e) => {
  if (!isCoarse && !isMotionOff() && !detail.open) {
    const rect = stage.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      camera.pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      camera.pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      startLoop();
    }
  }

  // 드래그가 아닐 때 첫 작품 포인터 렌즈 반전 및 잔상 기록
  if (!drag) {
    const aboutIdx = findWorkIndex('about');
    if (aboutIdx >= 0 && current === aboutIdx && !isMotionOff()) {
      const aboutCanvas = panels[aboutIdx].canvas;
      const r = aboutCanvas.getBoundingClientRect();
      const inside =
        r.width > 0 &&
        e.clientX >= r.left &&
        e.clientX <= r.right &&
        e.clientY >= r.top &&
        e.clientY <= r.bottom;

      if (inside) {
        const u = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
        const v = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
        boolState.lens.tx = u;
        boolState.lens.ty = v;
        boolState.lens.target = 1;
        if (clock - boolState.lastTrailTime > 38) {
          boolState.lensTrail.push({ x: u, y: v, time: clock });
          boolState.lensTrail = boolState.lensTrail.slice(-7);
          boolState.lastTrailTime = clock;
        }
        startLoop();
      } else if (boolState.lens.target > 0) {
        boolState.lens.target = 0;
        startLoop();
      }
    }
    return;
  }

  if (e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x;
  const dy = e.clientY - drag.y;
  const dist = Math.abs(dx) > Math.abs(dy) ? -dx : -dy;

  if (!drag.moved && Math.abs(dist) < 8) return;
  if (!drag.moved) {
    try {
      stage.setPointerCapture(e.pointerId);
    } catch {}
    stage.classList.add('drag');
    drag.moved = true;
    ignoreClick = true;
  }

  pos = drag.from + dist / (W * 0.86);
  camera.targetWalkZ = isMotionOff() ? 0 : isNarrow ? 30 : 72;
  roomDirty = true;
  renderWorld();
  startLoop();
};

stage.onpointerleave = () => {
  camera.pointerX = 0;
  camera.pointerY = 0;
  boolState.lens.target = 0;
  startLoop();
};

function releaseDrag(e) {
  if (!drag || drag.id !== e.pointerId) return;
  const delta = pos - drag.from;
  const moved = drag.moved;
  const elapsed = Math.max(1, performance.now() - drag.startedAt);
  const velocity = Math.abs(delta) / elapsed;
  drag = null;
  stage.classList.remove('drag');

  if (moved) {
    const snap =
      Math.abs(delta) > 0.09 || velocity > 0.00055
        ? Math.round(pos - delta) + Math.sign(delta)
        : Math.round(pos);
    move(snap);
    clearTimeout(ignoreTimer);
    ignoreTimer = setTimeout(() => {
      ignoreClick = false;
    }, 90);
  } else {
    startLoop();
  }
}

window.addEventListener('pointerup', releaseDrag);
window.addEventListener('pointercancel', releaseDrag);
stage.onlostpointercapture = releaseDrag;

// 상세 본문 이미지 및 단락 조립 헬퍼
const chevron = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const CHEVRON_LEFT = chevron('M14.5 5.5L8 12l6.5 6.5');
const CHEVRON_RIGHT = chevron('M9.5 5.5L16 12l-6.5 6.5');

function renderShotFigure(key, caption, eager = false) {
  const [w, h] = IMG_DIMS[key] || [1240, 800];
  const loadAttr = eager ? '' : ' loading="lazy"';
  return (
    `<figure class="shot-item" style="--ratio:${(w / h).toFixed(4)}">` +
      `<button type="button" data-zoom-key="${escapeHtml(key)}" aria-label="${escapeHtml(caption)} 크게 보기">` +
        `<img src="${src(key)}" alt="${escapeHtml(caption)}" width="${w}" height="${h}" decoding="async"${loadAttr}>` +
      '</button>' +
      `<figcaption class="shot-caption">${escapeHtml(caption)}</figcaption>` +
    '</figure>'
  );
}

function renderGalleryBlock(group) {
  if (!group || !group.shots || !group.shots.length) return '';
  const shots = group.shots.map((s) => renderShotFigure(s.key, s.caption)).join('');
  if (group.shots.length === 1) return `<div class="d-single" data-grow>${shots}</div>`;
  return (
    '<div class="reel" role="group" aria-label="화면 사진">' +
      `<div class="reel-track">${shots}</div>` +
      '<div class="reel-nav">' +
        `<button type="button" class="round-btn" data-reel="-1" aria-label="이전 사진">${CHEVRON_LEFT}</button>` +
        `<button type="button" class="round-btn" data-reel="1" aria-label="다음 사진">${CHEVRON_RIGHT}</button>` +
      '</div>' +
    '</div>'
  );
}

// 스크롤한 만큼 한 단어씩 밝아지는 큰 문장
function renderStatement(text) {
  const lines = text.split(/(?<=\.) /).map((line) =>
    `<span class="statement-line">${line.split(' ').map((w) => `<span class="lit">${escapeHtml(w)}</span>`).join(' ')}</span>`
  );
  return `<p class="statement" data-lit>${lines.join(' ')}</p>`;
}

// 화면에 들어오면 0부터 올라가는 숫자. 화면 낭독기는 최종값만 읽음
function renderStats(stats) {
  if (!stats) return '';
  return (
    '<ul class="stats">' +
      stats.map(([value, unit, label]) =>
        '<li>' +
          `<strong><span class="sr-only">${escapeHtml(value + unit)}</span>` +
          `<span aria-hidden="true"><span data-count="${escapeHtml(value)}">${escapeHtml(value)}</span><small>${escapeHtml(unit)}</small></span></strong>` +
          `<span>${escapeHtml(label)}</span>` +
        '</li>'
      ).join('') +
    '</ul>'
  );
}

// 긴 본문은 두 문장씩 문단으로 나눠 숨 쉴 자리 확보
function renderStoryRow(heading, text) {
  const sentences = text.split(/(?<=\.) /);
  const paragraphs = [];
  for (let i = 0; i < sentences.length; i += 2) {
    paragraphs.push(`<p>${escapeHtml(sentences.slice(i, i + 2).join(' '))}</p>`);
  }
  return (
    '<section class="story-row reveal-block">' +
      `<h2>${escapeHtml(heading)}</h2>` +
      `<div class="story-copy">${paragraphs.join('')}</div>` +
    '</section>'
  );
}

// 「내린 판단」과 「확인한 방법」. 짧은 제목과 까닭을 짝지어 줄로 놓음
function renderPoints(heading, rows) {
  if (!rows) return '';
  return (
    '<section class="story-row reveal-block">' +
      `<h2>${escapeHtml(heading)}</h2>` +
      `<dl class="points">${rows.map(([t, d]) => `<div><dt>${escapeHtml(t)}</dt><dd>${escapeHtml(d)}</dd></div>`).join('')}</dl>` +
    '</section>'
  );
}

function renderPlcDemoHtml() {
  return (
    '<div class="demo reveal-block" data-demo="plc">' +
      '<p class="demo-kicker">자기유지 회로를 직접 눌러 볼 수 있습니다. X0 기동 버튼을 눌렀다가 손을 떼어 보세요.</p>' +
      '<div class="plc-steps" aria-hidden="true">' +
        '<span class="plc-step" data-step="idle">정지</span>' +
        '<span class="plc-step" data-step="pressing">1. X0 누름</span>' +
        '<span class="plc-step" data-step="released">2. 손 뗌</span>' +
        '<span class="plc-step" data-step="latched">3. Y0 유지</span>' +
      '</div>' +
      '<div class="plc-signals">' +
        '<div class="plc-node" id="plc-input"><span>기동 버튼 (X0)</span><strong>꺼짐</strong></div>' +
        '<div class="plc-node" id="plc-latch"><span>자기유지 접점 (Y0)</span><strong>꺼짐</strong></div>' +
        '<div class="plc-node" id="plc-motor"><span>컨베이어 모터 (Y0)</span><strong>정지</strong></div>' +
      '</div>' +
      '<div class="trace" id="plc-trace"></div>' +
      '<div class="demo-actions">' +
        '<button type="button" id="plc-start" aria-pressed="false">X0 기동 누르기</button>' +
        '<button type="button" id="plc-stop" aria-pressed="true">X1 정지</button>' +
      '</div>' +
      '<div class="demo-status-row">' +
        '<span id="plc-pill" class="status-pill" data-state="pending">정지</span>' +
        '<output id="plc-out">지금은 멈춰 있습니다. X0 기동 버튼을 눌렀다가 놓아 보세요.</output>' +
      '</div>' +
    '</div>'
  );
}

const DEMO_HTML = { plc: renderPlcDemoHtml };

// 소개 페이지 본문 HTML 생성
function buildAboutBodyHtml() {
  const linksHtml = ABOUT_DATA.links
    .map((item) => {
      const attrs = item.external ? ' target="_blank" rel="noopener"' : '';
      return `<a href="${item.href}"${attrs}>${escapeHtml(item.label)}</a>`;
    })
    .join('');

  // 작품 이름이 줄 끝에서 둘로 나뉘지 않게 묶음
  const keepNames = (html) => html.replace(/EV Fault Co-Pilot|PLC Guide|Baseball Chain/g, '<span class="keep">$&</span>');
  const waysHtml = ABOUT_DATA.ways
    .map((w) => `<div class="way-item"><h3>${escapeHtml(w.title)}</h3><p>${keepNames(escapeHtml(w.body))}</p></div>`)
    .join('');

  const workButton = (id) => `<button type="button" class="role-work" data-work="${id}">${escapeHtml(WORKS[findWorkIndex(id)].title)}</button>`;
  const casesHtml = ABOUT_DATA.philosophy.cases
    .map(([id, line]) => `<li>${workButton(id)}<p>${escapeHtml(line)}</p></li>`)
    .join('');

  const rolesHtml = ABOUT_DATA.roles
    .map(([name, en, body, ids]) => {
      const works = ids.map(workButton).join('');
      return (
        '<li class="role-row">' +
          `<h3>${escapeHtml(name)}<span>${escapeHtml(en)}</span></h3>` +
          `<div><p>${escapeHtml(body)}</p><div class="role-works">${works}</div></div>` +
        '</li>'
      );
    })
    .join('');

  const presetButtons = BOOLEAN_PRESETS.map(
    (pair, idx) =>
      `<button type="button" class="pg-preset-btn" data-preset="${idx}" aria-pressed="${idx === boolState.preset}">${pair[0]} ${pair[1]}</button>`
  ).join('');

  const awardsRows = ABOUT_DATA.awards
    .map(([yr, title]) => `<tr><td>${escapeHtml(yr)}</td><td>${escapeHtml(title)}</td></tr>`)
    .join('');

  const careerRows = (rows) => rows
    .map(
      ([period, place, role]) =>
        '<li class="career-row">' +
          `<span class="career-period">${escapeHtml(period)}</span>` +
          `<strong>${escapeHtml(place)}</strong>` +
          `<span class="career-role">${escapeHtml(role)}</span>` +
        '</li>'
    )
    .join('');

  return (
    '<section class="act act--dark"><div class="act-inner">' +
    renderStatement(ABOUT_DATA.lead) +
    `<div class="links reveal-block">${linksHtml}</div>` +
    '<section class="about-section reveal-block">' +
      '<h2>경력</h2>' +
      `<ul class="career">${careerRows(ABOUT_DATA.career)}</ul>` +
    '</section>' +
    '</div></section>' +
    '<section class="act act--light"><div class="act-inner">' +
    '<section class="about-section reveal-block">' +
      '<h2>이런 역할로 일할 수 있습니다</h2>' +
      `<ul class="roles">${rolesHtml}</ul>` +
    '</section>' +
    '<section class="about-section reveal-block">' +
      '<h2>개발 철학</h2>' +
      '<div class="philosophy">' +
        `<p class="philosophy-line">${escapeHtml(ABOUT_DATA.philosophy.title)}</p>` +
        `<p>${escapeHtml(ABOUT_DATA.philosophy.body)}</p>` +
        `<ul class="philosophy-cases">${casesHtml}</ul>` +
      '</div>' +
    '</section>' +
    '<section class="about-section reveal-block">' +
      '<h2>일하는 방식</h2>' +
      `<div class="way-grid">${waysHtml}</div>` +
    '</section>' +
    '<section class="about-section awards-grid reveal-block">' +
      `<div><h2>활동</h2><ul class="career career--small">${careerRows(ABOUT_DATA.activities)}</ul></div>` +
      `<div><h2>수상</h2><table class="aw-table">${awardsRows}</table></div>` +
    '</section>' +
    '<section class="playground reveal-block" aria-label="첫 화면 패턴 설정">' +
      '<div class="playground-head">' +
        '<h2>첫 화면 패턴 설정</h2>' +
        '<p>기호와 색, 격자 수를 바꾸면 전시 첫 화면에 바로 반영됩니다. 아래 화면을 누르면 물결이 퍼집니다.</p>' +
      '</div>' +
      '<div class="playground-grid">' +
        '<div class="pg-canvas-wrap"><canvas id="pg-canvas" aria-label="첫 화면 패턴 미리보기"></canvas></div>' +
        '<div class="pg-controls">' +
          '<div class="pg-group">' +
            '<span class="pg-group-label">기호 모양</span>' +
            `<div class="pg-presets">${presetButtons}</div>` +
          '</div>' +
          '<div class="pg-group">' +
            '<span class="pg-group-label">배경 기호 직접 입력</span>' +
            '<div class="pg-inputs">' +
              '<label class="sr-only" for="pg-g0">어두운 칸 기호</label>' +
              `<input id="pg-g0" type="text" maxlength="2" value="${escapeHtml(boolState.glyphs[0])}" autocomplete="off" spellcheck="false">` +
              '<span class="lab-sep" aria-hidden="true">/</span>' +
              '<label class="sr-only" for="pg-g1">밝은 칸 기호</label>' +
              `<input id="pg-g1" type="text" maxlength="2" value="${escapeHtml(boolState.glyphs[1])}" autocomplete="off" spellcheck="false">` +
            '</div>' +
          '</div>' +
          '<div class="pg-group">' +
            '<span class="pg-group-label">색 조합</span>' +
            '<div id="pg-swatches" class="pg-swatches" role="group" aria-label="색 조합 선택"></div>' +
          '</div>' +
          '<div class="pg-group">' +
            `<label class="pg-group-label" for="pg-density">격자 수 <output id="pg-density-val" class="num">${boolState.density}</output></label>` +
            `<input id="pg-density" class="pg-range" type="range" min="18" max="48" step="2" value="${boolState.density}">` +
          '</div>' +
          '<div class="pg-actions">' +
            '<button id="pg-pulse" type="button">물결 효과</button>' +
            '<button id="pg-reset" type="button">초기화</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +
    '</div></section>'
  );
}

// 프로젝트 11편 공통 상세 본문. 어두운 장에 핵심 문장과 숫자, 밝은 장에 자세한 이야기 배치
function buildProjectBodyHtml(work) {
  const story = PROJECT_STORIES[work.id];
  if (!story) return '';

  const factRows = story.facts
    .map(([k, v]) => `<div class="fact-row"><dt>${escapeHtml(k)}</dt><dd>${v.startsWith('https://') ? `<a href="${v}" target="_blank" rel="noopener">GitHub에서 보기</a>` : escapeHtml(v)}</dd></div>`)
    .join('');

  return (
    '<section class="act act--dark"><div class="act-inner">' +
    renderStatement(story.statement) +
    renderStats(story.stats) +
    '</div></section>' +
    '<section class="act act--light"><div class="act-inner">' +
    `<dl class="fact-table reveal-block">${factRows}</dl>` +
    renderStoryRow(story.headings[0], story.what) +
    renderGalleryBlock(story.afterWhat) +
    renderStoryRow(story.headings[1], story.problem) +
    renderStoryRow(story.headings[2], story.how) +
    renderPoints('내린 판단', story.decisions) +
    renderGalleryBlock(story.afterHow) +
    renderPoints('확인한 방법', story.checks) +
    renderStoryRow(story.headings[3], story.outcome) +
    (story.demo ? DEMO_HTML[story.demo]() : '') +
    renderGalleryBlock(story.afterOutcome) +
    '</div></section>'
  );
}

// 상세 첫 화면. 포인터가 지나간 자리만 손전등처럼 기호 격자를 비추고, 누르면 빛이 퍼짐
const heroFx = { trail: [], waves: [], drawn: false };
const HERO_CELL = 30;

function bindHeroFx() {
  heroFx.trail = [];
  heroFx.waves = [];
  const hero = $('.detail-hero', article);
  if (!hero) return;
  const at = (e) => {
    const r = hero.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, time: heroGridClock };
  };
  hero.onpointermove = (e) => {
    if (isMotionOff() || e.pointerType === 'touch') return;
    heroFx.trail = [...heroFx.trail.slice(-15), at(e)];
    // 사진이 포인터 쪽으로 살짝 기울어짐
    hero.style.setProperty('--tx', ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
    hero.style.setProperty('--ty', ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
  };
  hero.onpointerleave = () => {
    hero.style.setProperty('--tx', '0');
    hero.style.setProperty('--ty', '0');
  };
  hero.onclick = (e) => {
    if (isMotionOff() || e.target.closest('a, button')) return;
    heroFx.waves = [...heroFx.waves.slice(-3), at(e)];
  };
}

function drawHeroGridCanvas() {
  const hc = $('.hero-grid-canvas', article);
  if (!hc || !detail.open) return;

  const off = isMotionOff();
  heroFx.trail = off ? [] : heroFx.trail.filter((p) => heroGridClock - p.time < 900);
  heroFx.waves = off ? [] : heroFx.waves.filter((w) => heroGridClock - w.time < 1500);
  const live = heroFx.trail.length + heroFx.waves.length > 0;
  // 비출 것이 없으면 마지막 한 번만 지우고 쉼
  if (!live && !heroFx.drawn) return;
  heroFx.drawn = live;

  const cw = hc.clientWidth;
  const ch = hc.clientHeight;
  if (!cw || !ch) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = Math.round(cw * dpr);
  const h = Math.round(ch * dpr);
  if (hc.width !== w || hc.height !== h) {
    hc.width = w;
    hc.height = h;
  }
  const ctx = hc.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  if (!live) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '500 13px "SFMono-Regular", Menlo, monospace';
  ctx.fillStyle = getTheme(shownDetailId).glow;

  for (let y = HERO_CELL / 2; y < ch; y += HERO_CELL) {
    for (let x = HERO_CELL / 2; x < cw; x += HERO_CELL) {
      let level = 0;
      for (const p of heroFx.trail) {
        const near = 1 - Math.hypot(x - p.x, y - p.y) / 190;
        if (near > 0) level = Math.max(level, near * (1 - (heroGridClock - p.time) / 900));
      }
      for (const f of heroFx.waves) {
        const age = heroGridClock - f.time;
        const gap = Math.abs(Math.hypot(x - f.x, y - f.y) - age * 0.9);
        if (gap < 90) level = Math.max(level, (1 - gap / 90) * (1 - age / 1500));
      }
      if (level < 0.03) continue;
      ctx.globalAlpha = Math.min(1, level * 1.15);
      ctx.fillText(boolState.glyphs[((x + y) / HERO_CELL) % 2 < 1 ? 0 : 1], x, y);
    }
  }
  ctx.globalAlpha = 1;
}

function startHeroGridLoop() {
  if (heroGridRaf || isMotionOff() || !detail.open || document.hidden) return;
  const hero = $('.detail-hero', article);
  if (!hero) return;
  heroGridLast = performance.now();

  const tick = (now) => {
    heroGridRaf = 0;
    if (isMotionOff() || !detail.open || document.hidden) return;
    const hRect = hero.getBoundingClientRect();
    if (hRect.bottom < -40) return;

    const dt = Math.min(48, Math.max(4, now - heroGridLast));
    heroGridLast = now;
    heroGridClock += dt;
    drawHeroGridCanvas();
    heroGridRaf = requestAnimationFrame(tick);
  };
  heroGridRaf = requestAnimationFrame(tick);
}

function stopHeroGridLoop() {
  if (heroGridRaf) {
    cancelAnimationFrame(heroGridRaf);
    heroGridRaf = 0;
  }
}

// 읽은 만큼 상단 막대를 채움
function updateReadProgress() {
  const range = detail.scrollHeight - detail.clientHeight;
  const ratio = range > 0 ? detail.scrollTop / range : 0;
  detail.style.setProperty('--read', Math.min(1, ratio).toFixed(4));
}

// 다음 작품 장면이 진행된 정도. 0이면 막 화면에 닿음, 1이면 페이지 끝
function nextProgress() {
  const stageEl = $('.next-stage', article);
  if (!stageEl) return 0;
  const travel = stageEl.offsetHeight - detail.clientHeight;
  if (travel <= 0) return 0;
  return Math.max(0, Math.min(1, -stageEl.getBoundingClientRect().top / travel));
}

let toneId = '';
let nextRaf = 0;
let nextEase = 0;
let nextStamp = 0;
// 이만큼 내리면 나머지는 저절로 이어짐
const NEXT_COMMIT = 0.6;

function stopNextStage() {
  cancelAnimationFrame(nextRaf);
  nextRaf = 0;
}

// 장면 값 반영. 0이면 다음 제목만 희미하게, 1이면 다음 작품의 첫 화면과 같음
function paintNextStage(value) {
  const stageEl = $('.next-stage', article);
  if (!stageEl) return;
  stageEl.style.setProperty('--in', (value * value * (3 - 2 * value)).toFixed(4));
  detail.classList.toggle('is-arriving', !isMotionOff() && value > 0.3);

  // 화면 조명색도 다음 작품 색으로 미리 넘어감
  const wanted = !isMotionOff() && value > 0.5 ? WORKS[mod(current + 1)].id : shownDetailId;
  if (wanted !== toneId && curtain.hidden) {
    toneId = wanted;
    setTone(wanted);
  }
}

// 스크롤 값을 그대로 쓰지 않고 천천히 따라가 휠의 끊김을 없앰. 다 따라가면 다음 작품으로 이어짐
function updateNextStage() {
  if (isMotionOff()) {
    stopNextStage();
    nextEase = 0;
    paintNextStage(1);
    return;
  }
  if (nextRaf || (nextProgress() === 0 && nextEase === 0)) return;
  nextStamp = performance.now();
  const step = (now) => {
    nextRaf = 0;
    if (!detail.open || isMotionOff()) return;
    const p = nextProgress();
    const target = p >= NEXT_COMMIT ? 1 : p / NEXT_COMMIT;
    const dt = Math.min(64, Math.max(0, now - nextStamp));
    nextStamp = now;
    nextEase += (target - nextEase) * (1 - Math.exp(-dt / 190));
    if (Math.abs(target - nextEase) < 0.006) nextEase = target;
    paintNextStage(nextEase);

    const busy = zoom.open || !curtain.hidden || transitionTimer;
    if (nextEase === 1 && !busy) {
      enterNext();
      return;
    }
    // 값이 목표에 닿으면 쉬고, 스크롤하면 다시 시작
    if (nextEase !== target || busy) nextRaf = requestAnimationFrame(step);
  };
  nextRaf = requestAnimationFrame(step);
}

// 다음 작품 열기. 같은 화면이 이미 보이므로 막 없이 바꿈. 동작을 끈 상태에서도 바로 바꿈
let swapGuardUntil = 0;
function enterNext() {
  holdScroll();
  $('#cursor-tag').classList.remove('is-shown');
  openItem(mod(current + 1), { write: true });
  swapGuardUntil = performance.now() + 450;
}

// 바뀐 직후의 두 번째 누르기가 새 화면의 링크나 닫기 단추에 닿지 않게 막음. 마우스로 누른 상단 막대는 허용
detail.addEventListener('click', (e) => {
  const byMouse = e.detail > 0;
  if (performance.now() > swapGuardUntil || (byMouse && e.target.closest('.bar'))) return;
  e.preventDefault();
  e.stopPropagation();
}, true);

// 화면에 닿은 손가락 여부. 누른 요소가 교체되면 이벤트가 위로 전달되지 않아 요소에 직접 연결
let touching = false;
detail.addEventListener('touchstart', (e) => {
  touching = true;
  const done = (ev) => {
    touching = ev.touches.length > 0;
  };
  e.target.addEventListener('touchend', done, { once: true });
  e.target.addEventListener('touchcancel', done, { once: true });
}, { passive: true });

// 남은 휠 관성이나 끌던 손가락이 새 작품을 밀어 내리지 않도록 잠깐 고정.
// 기본 최대 0.7초, 휠 세기가 줄어드는 관성은 최대 2.5초, 손가락은 뗄 때까지
function holdScroll() {
  const start = performance.now();
  let last = start;
  let first = 0;
  let mag = 0;
  const onWheel = (e) => {
    last = performance.now();
    mag = Math.abs(e.deltaY);
    if (!first) first = mag;
  };
  detail.classList.add('is-held');
  window.addEventListener('wheel', onWheel, { passive: true });
  const timer = setInterval(() => {
    const now = performance.now();
    const limit = mag < first * 0.8 ? 2500 : 700;
    if (detail.open && (touching || (now - start < limit && now - last < 140))) return;
    clearInterval(timer);
    window.removeEventListener('wheel', onWheel);
    detail.classList.remove('is-held');
  }, 40);
}

// 눌러서 내려가는 중에 위로 휠을 굴리면 그 자리에서 멈춤
let gliding = false;
detail.addEventListener('wheel', (e) => {
  if (!gliding || e.deltaY >= 0) return;
  gliding = false;
  const stageEl = $('.next-stage', article);
  detail.scrollTo({ top: Math.min(detail.scrollTop, stageEl ? stageEl.offsetTop : detail.scrollTop), behavior: 'instant' });
}, { passive: true });

// 동작을 끈 상태의 스크롤 전환. 끝에 닿은 뒤 더 내리면 움직임 없이 바로 바꿈
const atDetailEnd = () => detail.scrollTop >= detail.scrollHeight - detail.clientHeight - 2;
let endPull = 0;
let pullY = 0;
function pullNext(amount) {
  if (!isMotionOff() || amount < 0 || !atDetailEnd() || zoom.open || !curtain.hidden || detail.classList.contains('is-held')) {
    endPull = 0;
    return;
  }
  endPull += amount;
  if (endPull < 240) return;
  endPull = 0;
  enterNext();
}
detail.addEventListener('wheel', (e) => pullNext(e.deltaY), { passive: true });
detail.addEventListener('touchstart', (e) => {
  endPull = 0;
  pullY = e.touches[0].clientY;
}, { passive: true });
detail.addEventListener('touchmove', (e) => {
  const y = e.touches[0].clientY;
  // 손가락은 이동 거리가 짧아 두 배로 계산
  pullNext((pullY - y) * 2);
  pullY = y;
}, { passive: true });

// 스크롤 위치를 장면 값으로 바꿈. 첫 화면 퇴장, 사진 확대, 문장 점등, 상단 막대 전환
function updateScrollScenes() {
  updateNextStage();
  const vh = detail.clientHeight || window.innerHeight;
  const off = isMotionOff();
  const hero = $('.detail-hero', article);
  if (hero) {
    const heroRect = hero.getBoundingClientRect();
    const past = heroRect.bottom < 90;
    // 숨겨질 실행 단추에 초점이 있으면 닫기 단추로 옮김
    if (!past && document.activeElement === $('#run')) $('#close').focus({ preventScroll: true });
    detail.classList.toggle('is-past-hero', past);
    // 밝은 사진이 막대 밑을 지나가도 글자가 읽히도록 바탕 표시
    detail.classList.toggle('is-scrolled', detail.scrollTop > 40);
    // 어둠이 번지는 구간(CSS --fade와 같은 길이)을 지나 충분히 밝아진 곳에서만 밝은 막대 사용
    const fade = Math.max(150, Math.min(320, window.innerHeight * 0.3)) * 0.65;
    const onLight = $$('.act--light', article).some((el) => {
      const r = el.getBoundingClientRect();
      return r.top + fade < 30 && r.bottom - fade > 30;
    });
    detail.classList.toggle('is-on-light', onLight);
    const out = off ? 0 : Math.max(0, Math.min(1, detail.scrollTop / (vh * 0.7)));
    hero.style.setProperty('--out', out.toFixed(3));
  }
  $$('[data-grow]', article).forEach((el) => {
    const top = el.getBoundingClientRect().top;
    const k = off ? 1 : Math.max(0, Math.min(1, (vh - top) / (vh * 0.75)));
    el.style.setProperty('--grow', k.toFixed(3));
  });
  $$('[data-lit]', article).forEach((el) => {
    const r = el.getBoundingClientRect();
    const k = off ? 1 : (vh * 0.88 - r.top) / (r.height + vh * 0.3);
    const words = el.querySelectorAll('.lit');
    const count = Math.ceil(Math.max(0, Math.min(1, k)) * words.length);
    for (let i = 0; i < words.length; i++) words[i].classList.toggle('is-lit', i < count);
  });
}

// 옆으로 넘기는 사진 띠의 단추 연결. 양 끝에서는 단추를 흐리게 하되 초점은 유지
function bindReels() {
  $$('.reel', article).forEach((reel) => {
    const track = $('.reel-track', reel);
    const buttons = $$('[data-reel]', reel);
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth;
      reel.classList.toggle('is-fit', max < 4);
      buttons[0].setAttribute('aria-disabled', String(track.scrollLeft < 4));
      buttons[1].setAttribute('aria-disabled', String(track.scrollLeft > max - 4));
    };
    buttons.forEach((btn) => {
      btn.onclick = () => {
        // 지금 왼쪽 끝에 있는 사진을 기준으로 앞뒤 사진의 위치로 이동
        const left = track.getBoundingClientRect().left + parseFloat(getComputedStyle(track).paddingLeft);
        const spots = Array.from(track.children, (c) => c.getBoundingClientRect().left - left);
        const dir = Number(btn.dataset.reel);
        const step = dir > 0 ? spots.find((x) => x > 8) : spots.filter((x) => x < -8).pop();
        if (step === undefined) return;
        track.scrollBy({ left: step, behavior: isMotionOff() ? 'auto' : 'smooth' });
      };
    });
    // 키보드로 옮겨 간 사진이 화면 밖에 있으면 끌어옴
    track.addEventListener('focusin', (e) => {
      if (!document.documentElement.classList.contains('kbd-nav')) return;
      e.target.closest('.shot-item').scrollIntoView({ inline: 'start', block: 'nearest', behavior: isMotionOff() ? 'auto' : 'smooth' });
    });
    track.addEventListener('scroll', sync, { passive: true });
    reelSync.push(sync);
    sync();
  });
}
let reelSync = [];

// 숫자를 0부터 최종값까지 올림. 소수 자릿수는 최종값과 같게 유지
const zeroCount = (text) => (0).toFixed((text.split('.')[1] || '').length);
function runCount(el) {
  const text = el.dataset.count;
  const end = Number(text);
  const digits = (text.split('.')[1] || '').length;
  const start = performance.now();
  const tick = (now) => {
    const k = Math.min(1, (now - start) / 1100);
    if (k >= 1 || isMotionOff() || !el.isConnected) {
      el.textContent = text;
      return;
    }
    el.textContent = (end * (1 - Math.pow(1 - k, 4))).toFixed(digits);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

detail.addEventListener('scroll', () => {
  if (!detail.open) return;
  if (isMotionOff()) {
    updateReadProgress();
    updateScrollScenes();
    return;
  }
  if (!heroScrollPending) {
    heroScrollPending = true;
    requestAnimationFrame(() => {
      heroScrollPending = false;
      drawHeroGridCanvas();
      updateReadProgress();
      updateScrollScenes();
      const hero = $('.detail-hero', article);
      if (hero && hero.getBoundingClientRect().bottom > 0) {
        startHeroGridLoop();
      }
    });
  }
}, { passive: true });

// 소개 내부 이름 작품 체험 라이브 루프
function drawAboutPlaygroundFrame() {
  const pgCanvas = $('#pg-canvas', article);
  if (!pgCanvas || !detail.open || currentWork().id !== 'about') return;

  const rect = pgCanvas.parentElement.getBoundingClientRect();
  const w = Math.max(320, Math.round(rect.width * Math.min(window.devicePixelRatio || 1, 2)));
  const h = Math.max(200, Math.round(w * 0.625));
  if (pgCanvas.width !== w || pgCanvas.height !== h) {
    pgCanvas.width = w;
    pgCanvas.height = h;
  }

  paintBooleanCanvas(pgCanvas.getContext('2d'), w, h, {
    timeMs: aboutPgClock,
    lens: aboutPgLens,
    lensTrail: aboutPgTrail,
    waves: aboutPgWaves,
    compact: true,
    allowEntrance: false
  });
}

function startAboutPlaygroundLoop() {
  if (aboutPgRaf || isMotionOff() || !detail.open || currentWork().id !== 'about') return;
  aboutPgLast = performance.now();
  const step = (now) => {
    aboutPgRaf = 0;
    if (isMotionOff() || !detail.open || currentWork().id !== 'about') return;
    const dt = Math.min(48, Math.max(4, now - aboutPgLast));
    aboutPgLast = now;
    aboutPgClock += dt;

    aboutPgLens.x += (aboutPgLens.tx - aboutPgLens.x) * (1 - Math.exp(-dt / 40));
    aboutPgLens.y += (aboutPgLens.ty - aboutPgLens.y) * (1 - Math.exp(-dt / 40));
    aboutPgLens.strength += (aboutPgLens.target - aboutPgLens.strength) * (1 - Math.exp(-dt / 36));
    aboutPgTrail = aboutPgTrail.filter((tr) => aboutPgClock - tr.time < 380);
    aboutPgWaves = aboutPgWaves.filter((w) => aboutPgClock - w.time < 1600);

    drawAboutPlaygroundFrame();
    aboutPgRaf = requestAnimationFrame(step);
  };
  aboutPgRaf = requestAnimationFrame(step);
}

function stopAboutPlaygroundLoop() {
  if (aboutPgRaf) {
    cancelAnimationFrame(aboutPgRaf);
    aboutPgRaf = 0;
  }
}

// ID별 상세 인터랙션 바인딩
const WORK_DEMOS = {
  about() {
    // 역할 옆 작품 이름을 누르면 그 작품으로 이동
    $$('.role-work', article).forEach((btn) => {
      btn.onclick = (ev) => {
        const origin = { x: ev.clientX || window.innerWidth / 2, y: ev.clientY || window.innerHeight / 2 };
        openItem(findWorkIndex(btn.dataset.work), { write: true, withCurtain: true, clickOrigin: origin });
      };
    });

    const pgSwatches = $('#pg-swatches', article);
    if (!pgSwatches) return;
    buildSwatches(pgSwatches, applyBooleanPalette);

    $$('.pg-preset-btn', article).forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.preset);
        applyBooleanGlyphs(BOOLEAN_PRESETS[idx], idx);
      };
    });

    $('#pg-g0', article).oninput = (e) => e.target.value.trim() && applyBooleanGlyphs([e.target.value, boolState.glyphs[1]], -1);
    $('#pg-g1', article).oninput = (e) => e.target.value.trim() && applyBooleanGlyphs([boolState.glyphs[0], e.target.value], -1);
    $('#pg-g0', article).onchange = syncLabControls;
    $('#pg-g1', article).onchange = syncLabControls;
    $('#pg-density', article).oninput = (e) => applyBooleanDensity(e.target.value);

    const pgCanvas = $('#pg-canvas', article);
    let lastPgTrail = -200;
    const triggerPgWave = (u, v) => {
      if (isMotionOff()) return;
      aboutPgWaves.push({ x: u, y: v, time: aboutPgClock });
      aboutPgWaves = aboutPgWaves.slice(-6);
      fireBooleanWave(u, v);
      startAboutPlaygroundLoop();
    };

    pgCanvas.onpointermove = (e) => {
      if (isMotionOff()) return;
      const r = pgCanvas.getBoundingClientRect();
      const u = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const v = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      aboutPgLens.tx = u;
      aboutPgLens.ty = v;
      aboutPgLens.target = 1;
      if (aboutPgClock - lastPgTrail > 38) {
        aboutPgTrail.push({ x: u, y: v, time: aboutPgClock });
        aboutPgTrail = aboutPgTrail.slice(-7);
        lastPgTrail = aboutPgClock;
      }
      startAboutPlaygroundLoop();
    };
    pgCanvas.onpointerleave = () => {
      aboutPgLens.target = 0;
    };
    pgCanvas.onclick = (e) => {
      const r = pgCanvas.getBoundingClientRect();
      triggerPgWave(
        Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)),
        Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))
      );
    };

    $('#pg-pulse', article).onclick = () => triggerPgWave(0.5, 0.5);
    $('#pg-reset', article).onclick = () => {
      resetBooleanConfig();
      syncLabControls();
    };

    aboutPgClock = clock;
    drawAboutPlaygroundFrame();
    startAboutPlaygroundLoop();
  },


  plc() {
    const startBtn = $('#plc-start', article);
    const stopBtn = $('#plc-stop', article);
    const inputNode = $('#plc-input', article);
    const latchNode = $('#plc-latch', article);
    const motorNode = $('#plc-motor', article);
    const traceEl = $('#plc-trace', article);
    const pillEl = $('#plc-pill', article);
    const outEl = $('#plc-out', article);
    const steps = $$('.plc-step', article);

    let motorOn = false;
    let holdingPointer = false;

    const setStep = (activeSteps) => {
      steps.forEach((el) => {
        el.classList.toggle('is-active', activeSteps.includes(el.dataset.step));
      });
    };

    const renderPlcState = (phase) => {
      inputNode.classList.remove('is-on', 'is-released');
      latchNode.classList.remove('is-on');
      motorNode.classList.remove('is-on');

      if (phase === 'idle') {
        motorOn = false;
        $('strong', inputNode).textContent = '꺼짐';
        $('strong', latchNode).textContent = '꺼짐';
        $('strong', motorNode).textContent = '정지';
        traceEl.classList.remove('on');
        pillEl.dataset.state = 'pending';
        pillEl.textContent = '정지';
        outEl.textContent = 'X1 정지 버튼을 눌러 자기유지를 풀었고, 모터가 멈췄습니다.';
        startBtn.setAttribute('aria-pressed', 'false');
        stopBtn.setAttribute('aria-pressed', 'true');
        setStep(['idle']);
      } else if (phase === 'pressing') {
        motorOn = true;
        inputNode.classList.add('is-on');
        latchNode.classList.add('is-on');
        motorNode.classList.add('is-on');
        $('strong', inputNode).textContent = '켜짐 (누르는 중)';
        $('strong', latchNode).textContent = '켜짐 (Y0 접점 닫힘)';
        $('strong', motorNode).textContent = '가동 중';
        traceEl.classList.add('on');
        pillEl.dataset.state = 'match';
        pillEl.textContent = 'X0 켜짐';
        outEl.textContent = 'X0 신호가 들어가 모터 Y0와 자기유지 접점이 함께 켜졌습니다.';
        startBtn.setAttribute('aria-pressed', 'true');
        stopBtn.setAttribute('aria-pressed', 'false');
        setStep(['pressing']);
      } else if (phase === 'released') {
        motorOn = true;
        inputNode.classList.add('is-released');
        latchNode.classList.add('is-on');
        motorNode.classList.add('is-on');
        $('strong', inputNode).textContent = '꺼짐 (손을 뗀 순간)';
        $('strong', latchNode).textContent = '켜짐 (Y0 접점 유지)';
        $('strong', motorNode).textContent = '가동 유지';
        traceEl.classList.add('on');
        pillEl.dataset.state = 'match';
        pillEl.textContent = 'Y0 유지';
        outEl.textContent = '손을 떼어 X0 신호는 꺼졌지만, Y0 접점이 남아 모터가 계속 돕니다.';
        startBtn.setAttribute('aria-pressed', 'true');
        stopBtn.setAttribute('aria-pressed', 'false');
        setStep(['released', 'latched']);
      }
    };

    setStep(['idle']);

    startBtn.onpointerdown = () => {
      clearTimeout(plcReleaseTimer);
      holdingPointer = true;
      renderPlcState('pressing');
    };

    const finishPress = () => {
      if (!holdingPointer) return;
      holdingPointer = false;
      if (motorOn) renderPlcState('released');
    };
    startBtn.onpointerup = finishPress;
    startBtn.onpointercancel = finishPress;
    startBtn.onpointerleave = finishPress;

    startBtn.onclick = (e) => {
      if (e.detail !== 0) return;
      clearTimeout(plcReleaseTimer);
      if (isMotionOff()) {
        renderPlcState('released');
      } else {
        renderPlcState('pressing');
        plcReleaseTimer = setTimeout(() => {
          if (motorOn) renderPlcState('released');
        }, 420);
      }
    };

    stopBtn.onclick = () => {
      clearTimeout(plcReleaseTimer);
      holdingPointer = false;
      renderPlcState('idle');
    };
  }
};

// 상세 본문 블록과 숫자의 스크롤 등장 관찰기
function bindDetailReveals() {
  if (detailObserver) {
    detailObserver.disconnect();
    detailObserver = null;
  }

  const targets = $$('.reveal-block, .stats', article);
  if (isMotionOff() || typeof IntersectionObserver === 'undefined') {
    targets.forEach((b) => b.classList.add('is-visible'));
    return;
  }

  detailObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          $$('[data-count]', entry.target).forEach(runCount);
          detailObserver.unobserve(entry.target);
        }
      });
    },
    {
      root: detail,
      threshold: 0.01,
      rootMargin: '0px 0px 4% 0px'
    }
  );

  $$('[data-count]', article).forEach((el) => {
    el.textContent = zeroCount(el.dataset.count);
  });
  targets.forEach((b) => detailObserver.observe(b));
}

// 작품별 첫 화면. 제목을 가운데 두고 사진이 아래에서 누운 채 올라옴. 소개만 인물 사진이 배경
function buildHeroHtml(work, theme) {
  const cta = PROJECT_STORIES[work.id] && PROJECT_STORIES[work.id].cta;
  const ctaHtml = cta
    ? `<a class="cta-link" href="${cta.href}" target="_blank" rel="noopener">${escapeHtml(cta.label)}</a>`
    : '';
  const hi = theme.heroImg;
  const [w, h] = IMG_DIMS[hi.key] || [1240, 1246];
  const img = `<img src="${src(hi.key)}" alt="${escapeHtml(hi.alt)}" width="${w}" height="${h}" decoding="sync">`;

  return (
    `<section class="detail-hero detail-hero--${theme.media}">` +
      '<canvas class="hero-grid-canvas" aria-hidden="true"></canvas>' +
      '<div class="hero-head">' +
        `<p class="hero-role">${escapeHtml(work.role)}</p>` +
        `<h1 class="hero-title">${escapeHtml(work.title)}</h1>` +
        `<p class="hero-lead">${escapeHtml(work.desc)}</p>` +
        ctaHtml +
      '</div>' +
      '<div class="hero-media">' +
        `<button type="button" class="hero-shot-btn" data-zoom-key="${escapeHtml(hi.key)}" aria-label="${escapeHtml(hi.alt)} 크게 보기">` +
          img +
        '</button>' +
      '</div>' +
    '</section>'
  );
}

// 이미지 크게 보는 창 열기
function openZoom(imgSrc, imgAlt, triggerBtn) {
  zoomTrigger = triggerBtn;
  const big = $('#zoom img');
  big.src = imgSrc;
  big.alt = imgAlt;
  zoom.showModal();
  $('#dismiss').focus({ preventScroll: true });
}

// 설명을 다 읽은 자리에서 실제 서비스로 이어 주는 마무리 장면
function buildInviteHtml(work) {
  const cta = PROJECT_STORIES[work.id] && PROJECT_STORIES[work.id].cta;
  if (!cta) return '';
  return (
    '<section class="act act--dark invite"><div class="act-inner reveal-block">' +
      `<p class="invite-line">${escapeHtml(cta.invite)}</p>` +
      `<a class="cta-link" href="${cta.href}" target="_blank" rel="noopener">${escapeHtml(cta.label)}</a>` +
      '<p class="invite-note">새 탭에서 열립니다</p>' +
    '</div></section>'
  );
}

// 페이지 끝에 미리 놓는 다음 작품의 첫 화면. 스크롤을 다 내리면 실제 첫 화면과 같은 모습이 됨
function buildNextStageHtml(work, theme) {
  return (
    `<section class="next-stage" aria-label="다음 작품" style="--glow:${theme.glow}">` +
      '<div class="next-view">' +
        `<p class="next-note" aria-hidden="true">${work.id === 'about' ? '계속 내리면 처음으로' : '계속 내리면 다음 작품'}</p>` +
        `<div class="next-hero" inert aria-hidden="true">${buildHeroHtml(work, theme)}</div>` +
        `<button type="button" class="next-hit" id="next-work-cta"><span class="sr-only">다음 작품 ${escapeHtml(work.title)} 열기</span></button>` +
      '</div>' +
    '</section>'
  );
}

// ID 기준 상세 화면 전체 조립
function fillDetail(index) {
  stopHeroGridLoop();
  stopAboutPlaygroundLoop();
  clearTimeout(plcReleaseTimer);

  const work = WORKS[index];
  const theme = getTheme(work.id);
  const nextIndex = mod(index + 1);
  const nextWork = WORKS[nextIndex];
  const nextTheme = getTheme(nextWork.id);

  shownDetailId = work.id;
  setTone(work.id);

  const bodyHtml = work.id === 'about'
    ? buildAboutBodyHtml()
    : buildProjectBodyHtml(work);

  article.innerHTML =
    buildHeroHtml(work, theme) +
    `<div class="detail-body">${bodyHtml}${buildInviteHtml(work)}</div>` +
    buildNextStageHtml(nextWork, nextTheme);

  // 모든 확대 가능 이미지 버튼 연결
  $$('[data-zoom-key]', article).forEach((btn) => {
    const img = $('img', btn);
    if (!img) return;
    btn.onclick = () => {
      openZoom(img.src, img.alt, btn);
    };
  });

  // 누르면 끝까지 부드럽게 내려가 스크롤과 같은 방식으로 이어짐
  $('#next-work-cta', article).onclick = () => {
    if (isMotionOff()) enterNext();
    else {
      gliding = true;
      detail.scrollTo({ top: detail.scrollHeight, behavior: 'smooth' });
    }
  };

  if (WORK_DEMOS[work.id]) {
    WORK_DEMOS[work.id]();
  }

  $('#part').innerHTML =
    `<span class="part-num">${number(index)} / ${N}</span><span class="part-title">${escapeHtml(work.title)}</span>`;
  const run = $('#run');
  const runCta = PROJECT_STORIES[work.id] && PROJECT_STORIES[work.id].cta;
  run.hidden = !runCta;
  if (runCta) {
    run.href = runCta.href;
    run.setAttribute('aria-label', runCta.label);
    run.textContent = /instagram|github\.com/.test(runCta.href) ? '보기' : '실행';
  }
  $('#more').textContent = nextWork.id === 'about' ? '소개 보기' : '다음 작품';
  document.title = work.title + ' | 정재훈';

  fitHeroTitle();
  toneId = work.id;
  stopNextStage();
  nextEase = 0;
  gliding = false;
  bindHeroFx();
  updateReadProgress();
  updateScrollScenes();
  reelSync = [];
  bindReels();
  drawHeroGridCanvas();
  startHeroGridLoop();
  bindDetailReveals();
}

// 상세 제목이 한 줄에 들어가는 크기 계산. 끝에 놓인 다음 작품 제목도 같은 기준. 소개 이름만 더 크게
function fitHeroTitle() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  $$('.hero-title', article).forEach((title) => {
    const about = title.textContent === WORKS[0].title;
    const max = vw <= 760 ? (about ? 84 : 60) : Math.min(vw * (about ? 0.15 : 0.085), Math.max(56, vh * (about ? 0.26 : 0.145)));
    title.style.fontSize = fitTitleSize(title.textContent, title.parentElement.clientWidth, max).toFixed(1) + 'px';
  });
}

// 중단 및 뒤로 가기 대응 전환 커튼 정리
function cancelTransition() {
  transitionSeq++;
  clearTimeout(transitionTimer);
  transitionTimer = 0;
  if (curtainRaf) {
    cancelAnimationFrame(curtainRaf);
    curtainRaf = 0;
  }
  hideCurtain();
  camera.targetApproach = 0;
  camera.approach = 0;
}

// 열린 대화상자보다 위에 전환 막 표시. 대화상자가 새로 열린 뒤에도 다시 불러 맨 위로 올림
function raiseCurtain() {
  curtain.hidden = false;
  if (!curtain.showPopover) return;
  if (curtain.matches(':popover-open')) curtain.hidePopover();
  curtain.showPopover();
}

function hideCurtain() {
  if (curtain.hidePopover && curtain.matches(':popover-open')) curtain.hidePopover();
  curtain.hidden = true;
}

// 누른 자리에서 어둠이 번져 화면을 덮고, 새 화면 위에서 서서히 걷힘. 번지는 가장자리는 작품 조명색
function runCurtain(glow, origin, onMidpoint, seq) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  curtain.width = vw;
  curtain.height = vh;
  raiseCurtain();

  const ox = origin.x * vw;
  const oy = origin.y * vh;
  const far = Math.hypot(Math.max(ox, vw - ox), Math.max(oy, vh - oy));
  const soft = far * 0.5;
  const closeDur = 420;
  const openDur = 560;
  const start = performance.now();
  let covered = false;

  const step = (now) => {
    if (seq !== transitionSeq) return;
    // 프레임 시각이 start보다 이른 경우가 있어 음수 방지
    const elapsed = Math.max(0, now - start);
    curtainCtx.clearRect(0, 0, vw, vh);

    if (elapsed < closeDur) {
      const p = elapsed / closeDur;
      const r = (1 - Math.pow(1 - p, 2)) * far;
      const g = curtainCtx.createRadialGradient(ox, oy, 0, ox, oy, r + soft);
      const edge = r / (r + soft);
      g.addColorStop(0, '#000');
      g.addColorStop(edge * 0.92, '#000');
      g.addColorStop(edge + (1 - edge) * 0.3, mixColor('#000000', glow, 0.4, 0.62));
      g.addColorStop(1, mixColor(glow, glow, 0, 0));
      curtainCtx.fillStyle = g;
      curtainCtx.fillRect(0, 0, vw, vh);
      curtainRaf = requestAnimationFrame(step);
      return;
    }

    if (!covered) {
      covered = true;
      onMidpoint();
      raiseCurtain();
    }
    const p = Math.min(1, (elapsed - closeDur) / openDur);
    curtainCtx.fillStyle = `rgba(0, 0, 0, ${(1 - p * p * (3 - 2 * p)).toFixed(3)})`;
    curtainCtx.fillRect(0, 0, vw, vh);
    if (p < 1) {
      curtainRaf = requestAnimationFrame(step);
    } else {
      hideCurtain();
      curtainRaf = 0;
    }
  };
  curtainRaf = requestAnimationFrame(step);
}

// 카메라 접근과 클릭 지점 어둠 전환을 포함한 상세 열기
function openItem(index, opts = {}) {
  const {
    write = true,
    fromGallery = false,
    withCurtain = false,
    clickUv = null,
    clickOrigin = { x: 0.5, y: 0.5 }
  } = opts;

  const work = WORKS[index];
  if (!work) return;
  // 막이 덮이는 동안 다시 눌러 두 편을 건너뛰는 일 방지
  if (withCurtain && !curtain.hidden && shownDetailId !== currentWork().id) return;

  closeLabPanel();
  cancelTransition();
  const seq = transitionSeq;

  const alreadyOpen = detail.open;
  if (!alreadyOpen) {
    openingTrigger = document.activeElement;
  }

  const covered = withCurtain && alreadyOpen && !isMotionOff();
  select(index);
  // 전환 막이 화면을 덮기 전에는 보던 작품의 색 유지
  if (covered) setTone(shownDetailId);
  pos = goal;
  renderWorld();

  if (write) {
    try {
      const url = '#' + work.id;
      if (alreadyOpen) history.replaceState(history.state, '', url);
      else history.pushState({ view: true, id: work.id }, '', url);
    } catch {
      location.hash = work.id;
    }
  }

  const mountDetail = () => {
    if (seq !== transitionSeq) return;
    // 여는 동안 휠이나 방향키로 바뀐 현재 작품을 여는 작품으로 되돌림
    if (current !== index) {
      select(index);
      pos = goal;
    }
    stopLoop();
    camera.targetApproach = 0;
    camera.approach = 0;
    if (!detail.open) detail.showModal();
    fillDetail(index);
    detail.scrollTop = 0;
    updateScrollScenes();
    drawHeroGridCanvas();
    $('#close').focus({ preventScroll: true });
  };

  const theme = getTheme(work.id);

  if (fromGallery && !alreadyOpen && !isMotionOff() && catalog.hidden) {
    if (work.id === 'about') {
      fireBooleanWave(clickUv ? clickUv.x : 0.5, clickUv ? clickUv.y : 0.5);
    }
    camera.targetApproach = 1;
    startLoop();

    const approachDelay = work.id === 'about' ? 230 : 180;
    transitionTimer = setTimeout(() => {
      // 예약이 실행되면 바로 비움. 남겨 두면 전환 중으로 보아 다음 작품으로 넘어가지 않음
      transitionTimer = 0;
      if (seq !== transitionSeq) return;
      runCurtain(theme.glow, clickOrigin, mountDetail, seq);
    }, approachDelay);
  } else if (withCurtain && !isMotionOff()) {
    runCurtain(theme.glow, clickOrigin, mountDetail, seq);
  } else {
    mountDetail();
  }
}

function closePanel() {
  stopNextStage();
  cancelTransition();
  stopHeroGridLoop();
  stopAboutPlaygroundLoop();
  clearTimeout(plcReleaseTimer);
  if (detailObserver) {
    detailObserver.disconnect();
    detailObserver = null;
  }

  if (zoom.open) zoom.close();
  // Esc를 두 번 누르면 Chrome이 대화상자를 먼저 닫으므로 본문이 남았는지로 판단
  const wasShown = detail.open || article.childElementCount > 0;
  if (detail.open) detail.close();
  if (wasShown) {
    detail.classList.remove('is-past-hero', 'is-scrolled', 'is-on-light', 'is-arriving');
    article.replaceChildren();
  }

  document.title = '정재훈 | Product Builder';
  updateUI(1, false);

  if (!catalog.hidden) {
    drawPeekStatic(current);
    panels[current].row.focus({ preventScroll: true });
  } else {
    let targetFocus = openingTrigger;
    if (!targetFocus || targetFocus === document.body || !document.contains(targetFocus) || targetFocus.classList.contains('frame')) {
      targetFocus = panels[current].button;
    }
    // 첫 진입에서는 초점을 옮기지 않아 Tab이 상단 메뉴부터 시작
    if (wasShown) targetFocus.focus({ preventScroll: true });
    // 전시실로 돌아오면 조명이 다시 켜짐
    camera.light = 0.25;
    renderWorld();
    startLoop();
  }
}

function back() {
  if (history.state && history.state.view) {
    history.back();
  } else {
    try {
      history.replaceState(null, '', location.href.split('#')[0]);
    } catch {
      location.hash = '';
    }
    closePanel();
  }
}

$('#close').onclick = back;
detail.addEventListener('cancel', (e) => {
  e.preventDefault();
  back();
});
$('#more').onclick = (ev) => {
  const origin = ev && ev.clientX
    ? { x: ev.clientX / Math.max(1, window.innerWidth), y: ev.clientY / Math.max(1, window.innerHeight) }
    : { x: 0.9, y: 0.05 };
  openItem(mod(current + 1), { write: true, withCurtain: true, clickOrigin: origin });
};

function closeZoomOnly() {
  if (!zoom.open) return;
  zoom.close();
  if (zoomTrigger && document.contains(zoomTrigger)) {
    zoomTrigger.focus({ preventScroll: true });
  }
}

zoom.addEventListener('cancel', (e) => {
  e.preventDefault();
  e.stopPropagation();
  closeZoomOnly();
});
$('#dismiss').onclick = (e) => {
  e.stopPropagation();
  closeZoomOnly();
};
zoom.onclick = (e) => {
  if (e.target === zoom) closeZoomOnly();
};

function route() {
  const raw = location.hash.slice(1).replace(/^detail-/, '');
  const idx = findWorkIndex(raw);
  if (idx < 0) {
    closePanel();
    if (raw) {
      showIndex(false);
      move(0);
    }
  } else {
    openItem(idx, { write: false, fromGallery: false });
  }
}

window.addEventListener('popstate', route);
window.addEventListener('hashchange', route);

// 키보드 포커스 전용 표시 모드 전환
window.addEventListener('pointerdown', () => {
  document.documentElement.classList.remove('kbd-nav');
}, true);

window.addEventListener('keydown', (e) => {
  if (['Tab', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' '].includes(e.key)) {
    document.documentElement.classList.add('kbd-nav');
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  if (zoom.open) {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeZoomOnly();
    }
    return;
  }

  const inInput = e.target && e.target.matches && e.target.matches('input, textarea, select');
  if (inInput) {
    if (e.key === 'Escape' && !labPanel.hidden) {
      e.preventDefault();
      closeLabPanel();
      labToggle.focus({ preventScroll: true });
    }
    return;
  }

  if (e.key === 'Escape' && (!curtain.hidden || transitionTimer)) {
    e.preventDefault();
    back();
    return;
  }

  if (!detail.open && !labPanel.hidden && e.key === 'Escape') {
    e.preventDefault();
    closeLabPanel();
    labToggle.focus({ preventScroll: true });
    return;
  }

  if (!detail.open && !catalog.hidden) {
    if (e.key === 'Escape') {
      e.preventDefault();
      showIndex(false);
      $('#index').focus({ preventScroll: true });
    }
    return;
  }

  // End는 본문 끝까지만 이동. 거기서 한 번 더 누르면 다음 작품으로 이어짐
  if (e.key === 'End' && detail.open) {
    const stageEl = $('.next-stage', article);
    const bodyEnd = stageEl ? stageEl.offsetTop - detail.clientHeight : 0;
    if (detail.scrollTop < bodyEnd - 4) {
      e.preventDefault();
      detail.scrollTo({ top: bodyEnd, behavior: isMotionOff() ? 'auto' : 'smooth' });
      return;
    }
  }

  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    const step = e.key === 'ArrowLeft' ? -1 : 1;
    // 사진 띠 안에서는 작품이 아니라 사진을 넘김
    const reel = e.target.closest && e.target.closest('.reel');
    if (reel) {
      $(`[data-reel="${step}"]`, reel).click();
      return;
    }
    if (detail.open) {
      openItem(mod(current + step), { write: true, fromGallery: false });
    } else {
      move(goal + step);
      if (e.target && e.target.classList && e.target.classList.contains('frame')) {
        panels[current].button.focus({ preventScroll: true });
      }
    }
    return;
  }

  if (!detail.open && e.key === 'Enter' && e.target === document.body) {
    openItem(current, { write: true, fromGallery: true });
  }
});

window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (catalog.hidden) layout();
    fitLabelTitle();
    if (detail.open) {
      fitHeroTitle();
      updateScrollScenes();
      reelSync.forEach((fn) => fn());
      drawHeroGridCanvas();
      if (currentWork().id === 'about') drawAboutPlaygroundFrame();
    }
  }, 60);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopLoop();
    stopHeroGridLoop();
    stopAboutPlaygroundLoop();
  } else {
    startLoop();
    if (detail.open) {
      startHeroGridLoop();
      if (currentWork().id === 'about') startAboutPlaygroundLoop();
    }
  }
});

// 알림 전용 객체. 그리기 루프가 매 프레임 matches를 읽는 reduceMotion에는 Chrome이 change를 보내지 않음
const reduceMotionWatch = matchMedia('(prefers-reduced-motion: reduce)');
reduceMotionWatch.addEventListener('change', () => {
  paused = reduceMotion.matches;
  syncMotionUI();
});

// 글꼴 로드 완료 후 캔버스 재렌더링
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    panels.forEach((_, idx) => paintPanel(idx));
    renderWorld();
    fitLabelTitle();
    fitHeroTitle();
    if (!catalog.hidden) drawPeekStatic(previewIdx >= 0 ? previewIdx : current);
    if (detail.open && currentWork().id === 'about') drawAboutPlaygroundFrame();
  });
}

// 마우스 옆에서 누르면 일어날 일을 알려 주는 이름표. 터치 화면에서는 쓰지 않음
const cursorTag = createEl('div', '', document.body);
cursorTag.id = 'cursor-tag';
cursorTag.setAttribute('aria-hidden', 'true');
function cursorText(target) {
  if (!target || !target.closest || target.closest('#tools, #lab-panel')) return '';
  const frame = target.closest('.frame');
  if (frame) return frame.parentElement.dataset.active === 'true' ? '열기' : '이 작품으로';
  if (target.closest('[data-zoom-key]')) return '크게 보기';
  if (target.closest('.next-hit')) return '다음으로';
  if (target.closest('#pg-canvas')) return '눌러 보기';
  if (target.closest('#stage')) return '끌어서 넘기기';
  return '';
}

window.addEventListener('pointermove', (e) => {
  const text = e.pointerType === 'mouse' ? cursorText(e.target) : '';
  cursorTag.classList.toggle('is-shown', Boolean(text));
  if (!text) return;
  // 열린 대화상자가 가장 위 층이라 이름표도 그 안으로 옮김
  const host = zoom.open ? zoom : detail.open ? detail : document.body;
  if (cursorTag.parentElement !== host) host.append(cursorTag);
  if (cursorTag.textContent !== text) cursorTag.textContent = text;
  const flip = e.clientX > window.innerWidth - 130;
  cursorTag.style.transform = `translate(${e.clientX + (flip ? -18 : 18)}px, ${e.clientY + 20}px) translateX(${flip ? '-100%' : '0'})`;
}, { passive: true });
document.documentElement.addEventListener('pointerleave', () => cursorTag.classList.remove('is-shown'));

// 목록 미리보기가 포인터를 따라 조금씩 움직임
catalog.addEventListener('pointermove', (e) => {
  if (isMotionOff() || isCoarse) return;
  const peekBox = $('#peek');
  peekBox.style.setProperty('--px', ((e.clientX / window.innerWidth - 0.5) * 28).toFixed(1) + 'px');
  peekBox.style.setProperty('--py', ((e.clientY / window.innerHeight - 0.5) * 44).toFixed(1) + 'px');
});

// 초기 구동
boolState.entranceStart = 0;
boolState.entranceDone = isMotionOff();
layout();
updateUI(1, false);
syncMotionUI();
route();
startLoop();
