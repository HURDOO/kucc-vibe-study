import { weekOnePrompts } from "./week-one";
import { weekTwoPrompts } from "./week-two";
import { weekFourPrompts } from "./week-four";
import { weekFivePrompts } from "./week-five";

// 홈과 메뉴가 먼저 보여줄 이번 주차
export const currentWeek = 5;

export type Week = {
  number: number;
  title: string;
  subtitle: string;
  topic: string;
  description: string;
  outcome: string;
  goals: string[];
};

export const weeks: Week[] = [
  {
    number: 1,
    title: "AI가 코딩할 자리 만들기",
    subtitle: "바이브코딩 환경 준비",
    topic: "Node.js · Git · ChatGPT 앱 · Codex",
    description:
      "노션 안내를 보고 Node.js, Git, ChatGPT 앱을 설치합니다. Codex에게 설치가 잘 됐는지 물어보고, 그 화면을 찍어 보내면 과제 완료입니다.",
    outcome: "Codex가 node와 git을 찾는 내 노트북",
    goals: [
      "운영체제에 맞는 Node.js와 Git을 설치합니다.",
      "ChatGPT 앱에서 Codex로 전환합니다.",
      "Codex에게 설치 상태를 확인받고 인증 사진을 보냅니다.",
    ],
  },
  {
    number: 2,
    title: "내가 쓸 도구, 내가 만들기",
    subtitle: "PDF 편집기 만들기",
    topic: "PROJECT_BRIEF · IMPROVEMENTS_BRIEF",
    description:
      "강의자료에 필기하고 페이지를 편집하는 PDF 도구를 만듭니다. 사용해본 경험을 브리프에 적고 한 번 더 개선합니다.",
    outcome: "페이지 편집과 필기를 반영한 PDF 파일",
    goals: [
      "준비된 레포를 가져오고 PROJECT_BRIEF를 함께 읽습니다.",
      "GPT-6.1 Sol로 첫 버전을 구현하고 기본 기능을 확인합니다.",
      "IMPROVEMENTS_BRIEF를 작성하고 두 번째 구현을 진행합니다.",
    ],
  },
  {
    number: 3,
    title: "내 커뮤니티, 인터넷에 열기",
    subtitle: "간단한 커뮤니티 만들기",
    topic: "서버와 클라이언트 · AGENTS.md · Skills",
    description:
      "BRIEF 스킬로 기획서를 직접 쓰고, 글이 CSV 파일에 쌓이는 커뮤니티를 만듭니다. 내 노트북을 터널로 인터넷에 열어 서로의 커뮤니티에 놀러갑니다.",
    outcome: "친구 폰에서도 들어오는 내 커뮤니티 주소",
    goals: [
      "BRIEF 스킬로 기획서를 처음부터 쓰고 구현을 맡깁니다.",
      "서버와 클라이언트, localhost와 포트를 이해합니다.",
      "AGENTS.md와 Skills로 에이전트에게 기억과 노하우를 남깁니다.",
    ],
  },
  {
    number: 4,
    title: "노트북 없이 돌아가게",
    subtitle: "내 메모 앱 배포하기",
    topic: "DB · 배포 · 하네스 · 디자인",
    description:
      "폰과 노트북에서 같은 메모를 보는 앱을 만들고, Supabase DB와 Vercel로 처음 인터넷에 배포합니다. DESIGN.md로 디자인도 바꿔 봅니다.",
    outcome: "노트북을 꺼도 열리는 내 메모 앱 주소",
    goals: [
      "AGENTS.md로 계획은 멈추고, 실행은 끝까지 한 번에 맡깁니다.",
      "DB가 왜 필요한지, 서버와 DB가 어떻게 나눠 일하는지 이해합니다.",
      "Vercel과 Supabase로 배포하고 DESIGN.md로 디자인을 바꿉니다.",
    ],
  },
  {
    number: 5,
    title: "세무냥이, 우리도 한번",
    subtitle: "AI 안경 검증 앱 임시 배포",
    topic: "서버리스 · API 키 · 임시 배포",
    description:
      "폰으로 문제를 찍으면 서버가 학교 AI로 풀어 주는 앱을 만들고, 로그인 없이 Cloudflare에 임시로 배포합니다. API 키를 왜 서버에만 두는지도 알아봅니다.",
    outcome: "폰에서 문제를 찍으면 답이 뜨는 workers.dev 주소",
    goals: [
      "학교 API 키를 발급받아 apikey.txt에 넣고, 설정은 Codex에게 맡깁니다.",
      "서버리스에서 화면과 함수가 어떻게 나눠 일하는지 이해합니다.",
      "wrangler 임시 배포로 로그인 없이 올리고 인증샷을 남깁니다.",
    ],
  },
  {
    number: 6,
    title: "다른 사람이 써볼 시간",
    subtitle: "MVP 완성과 배포",
    topic: "개발자도구 · 로그 · 디버깅",
    description:
      "실제로 써볼 수 있는 첫 버전을 공개합니다. 사용 중 생기는 문제를 AI와 함께 찾아 고칩니다.",
    outcome: "다른 사람이 사용해본 첫 버전",
    goals: [
      "핵심 기능이 이어지는 최소 제품을 완성합니다.",
      "실패한 동작과 에러를 함께 전달합니다.",
      "수정한 버전을 배포하고 다시 확인합니다.",
    ],
  },
  {
    number: 7,
    title: "만들었으니까, 더 좋게",
    subtitle: "기능 확장과 결과물 공유",
    topic: "변경 범위 · 기존 기능 확인",
    description:
      "써보니 필요한 기능 하나를 더합니다. 이전에 잘 되던 기능도 확인하고, 서로의 결과물을 구경합니다.",
    outcome: "새 기능을 더한 내 프로젝트와 제작 기록",
    goals: [
      "변경하기 전 잘 되는 상태를 저장합니다.",
      "기능 하나를 추가하고 기존 동작을 다시 확인합니다.",
      "무엇을 만들고 어떻게 고쳤는지 공유합니다.",
    ],
  },
];

export type Prompt = {
  id: string;
  // 슬라이드의 "프롬프트 #번호". 없으면 id를 표시한다.
  number?: string;
  title: string;
  category: "week2" | "week3" | "week4" | "week5" | "common";
  when: string;
  text: string;
  check: string;
  // 코드 창 머리에 표시할 입력 위치. 없으면 "CODEX에 입력"
  destination?: string;
  clone?: boolean;
};
export const prompts: Prompt[] = [
  ...weekFivePrompts,
  ...weekFourPrompts,
  ...weekTwoPrompts,
  ...weekOnePrompts,
  {
    id: "C-1",
    title: "막힌 상황 전달하기",
    category: "common",
    when: "버튼이 안 되거나 에러가 나타날 때",
    text: "다음 문제가 생겼어. 원인을 먼저 확인하고 수정해줘.\n\n내가 한 행동: [어떤 순서로 무엇을 했는지]\n기대한 결과: [어떻게 되어야 하는지]\n실제 결과: [지금 무슨 일이 일어났는지]\n에러 메시지: [원문을 붙여넣거나 화면을 첨부]\n\n수정한 뒤 같은 순서로 다시 확인해줘.",
    check:
      "비밀번호나 비밀키는 제외하고, 에러 원문과 재현 순서를 전달해주세요.",
  },
  {
    id: "C-2",
    title: "잘 되는 상태 남겨두기",
    category: "common",
    when: "기능이 잘 될 때 · 새 기능을 추가하기 전",
    text: "지금까지 변경한 내용을 확인하고, 현재 상태를\n로컬 Git 커밋으로 저장해줘.\n\n비밀키나 개인정보가 들어간 파일은 포함하지 말고,\n무엇을 저장했는지 짧게 알려줘. 원격 저장소에는 푸시하지 마.",
    check: "현재 버전을 저장한 뒤 다음 변경을 시작합니다.",
  },
  {
    id: "C-3",
    title: "새 대화에서 이어서 작업하기",
    category: "common",
    when: "대화가 길어졌거나 다음에 이어서 작업할 때",
    text: "다음 대화에서 이 작업을 이어갈 수 있도록\ndocs/HANDOFF.md에 현재 상태를 정리해줘.\n\n완성된 기능, 아직 해결하지 못한 문제, 실행 방법,\n다음에 할 일, 바꾸면 안 되는 결정을 포함해줘.\n확인한 사실과 아직 확인하지 않은 내용을 구분해줘.",
    check: "새 대화에서 이 파일을 읽고 작업을 이어달라고 요청하세요.",
  },
];

