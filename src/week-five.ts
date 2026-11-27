import type { Prompt } from "./content";

// 5주차(덱 제목 "4주차 · 혼자 따라하기")의 빌드 프롬프트.
// 수업 때 프롬프트에서 Supabase·Vercel·PWA를 빼고 Cloudflare 임시 배포에 맞춘 버전이다.
export const weekFiveBuildPrompt = `이 폴더에 아래 두 파일을 그대로 만들고, AGENTS.md의 "빌드" 단계를 시작해 줘. 먼저 계획을 짧게 보여 주고, 내가 확인하면 끝까지 진행해.

=== PROJECT_BRIEF.md ===
# AI 안경 검증 앱
## 우리가 하는 것
- 시험장 AI 부정행위(AI 안경, 세무사 시험 초소형 카메라 사건)의 구조를 직접 만들어 보고, 속도와 정답률로 검증한다. 학습·검증 목적만.
## 만들 앱
- 폰으로 문제를 찍으면 서버가 AI로 풀고, 폰이 화면과 소리(speechSynthesis)로 알려 줌
- 구조: 프레임워크 없는 정적 HTML/CSS/JS + Cloudflare Worker 하나. AI 호출은 Worker의 /api/solve에서만 (사진은 저장 안 함)
- 기능: 버튼 촬영(자동 촬영 금지), 업로드 전 긴 변 1280px JPEG로 축소, 모델 선택, 응답 시간 표시
- 디자인: 설치된 taste-skill, 컨셉은 스마트 글래스 HUD (전체 화면 뷰파인더 + 하단 셔터)
- AI: 고려대학교 API Gateway(OpenAI 호환). 문서 https://docs.factchat.kr/docs/korea-seoul/api-gateway/getting-started/overview 를 읽고 그대로 따를 것. 환경변수 AI_BASE_URL, AI_API_KEY, AI_DEFAULT_MODEL. 기본 모델은 /models에서 찾은 Claude Haiku 5.5, 드롭다운엔 Claude·GPT·Gemini 하나씩
- DB 없음
- 배포: wrangler 임시 배포(로그인 없이)

=== AGENTS.md ===
# 작업 규칙
- 시작하면 저장소 구성: .gitignore(.env*, .dev.vars, node_modules, .wrangler), docs/SPEC.md·TASKS.md·DECISIONS.md를 PROJECT_BRIEF.md 기준으로 작성
- 계획을 짧게 보여 주고, 확인받으면 멈추지 말고 끝까지. 사람만 할 수 있는 일(키 발급)만 요청하고 멈출 것
## 빌드
- 로컬에서만(wrangler dev). 로컬 실행에 필요하면 .env.local 값을 wrangler가 읽게 설정
- AI는 .env.local의 키로 실제 1회만 테스트(테스트용 문제 이미지는 직접 생성)
- git commit까지, push 금지
## 배포
- npx wrangler deploy --temporary로 로그인 없이 임시 계정에 배포. AI 변수는 --secrets-file .env.local로 같이 올리기 → 배포 주소로 실제 호출 1회 검증 → 배포 주소와 임시 계정 만료 시간 안내
## 보안
- 키를 화면 코드에 넣지 말 것, 비밀값 출력 금지, .env* 커밋 금지, 키 바꾸면 재배포`;

// 발표 슬라이드의 "프롬프트 #번호" 문구 그대로
export const weekFivePrompts: Prompt[] = [
  {
    id: "5-1",
    number: "#1",
    title: "빌드 맡기기",
    category: "week5",
    when: "STEP 3 · .env.local이 있는 새 폴더에서 Codex 새 채팅",
    text: weekFiveBuildPrompt,
    check:
      "계획 순서가 말이 되는지, .gitignore를 맨 처음에 만드는지 확인하고 질문에 짧게 답해요.",
  },
  {
    id: "5-2",
    number: "#2",
    title: "로그인 없이 임시 배포",
    category: "week5",
    when: "STEP 4 · 빌드가 끝난 뒤 같은 채팅에서",
    text: "AGENTS.md의 \"배포\" 단계를 진행해 줘.",
    check:
      "안에서 npx wrangler deploy --temporary가 돌아요. Cloudflare 약관 동의를 물으면 yes. 임시 주소는 시간이 지나면 사라지니 바로 인증샷을 찍어요.",
  },
];

// 프롬프트 목록에는 넣지 않고 5주차 페이지에서만 보여 주는 준비 단계
export const weekFiveSetup: Prompt[] = [
  {
    id: "5-env",
    number: "키",
    title: ".env.local 두 줄",
    category: "week5",
    when: "STEP 1 · llm.korea.ac.kr에서 API 키를 만든 뒤 새 프로젝트 폴더에",
    text: "AI_BASE_URL=https://api.baze.co/v1/gateway\nAI_API_KEY=여기에 내 키",
    destination: ".env.local에 붙여넣기",
    check:
      "키는 비밀번호예요. 채팅방이나 화면 공유, 인증샷에 보이지 않게 하세요.",
  },
  {
    id: "5-skill",
    number: "스킬",
    title: "taste-skill 설치",
    category: "week5",
    when: "STEP 2 · 프롬프트 #1을 넣기 전에 프로젝트 폴더 터미널에서",
    text: "npx skills add Leonxlnx/taste-skill --skill taste-skill",
    destination: "터미널에 입력",
    check: "에이전트는 시작할 때 스킬을 읽어요. 그래서 프롬프트 #1보다 먼저 설치해요.",
  },
];
