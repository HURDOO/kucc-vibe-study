import type { Prompt } from "./content";

// 4주차(덱 제목 "3주차") agentsmd 슬라이드의 AGENTS.md 문구
export const weekFourAgentsMd = `# 작업 지침
- 시작 전 docs 폴더를 읽는다. 없으면 TASKS.md · DECISIONS.md · SPEC.md를 만든다.
- SPEC.md에는 화면 · API · DB 표 설계를 적고, 바뀌면 바로 고친다.
- 사용자가 정한 결정은 반드시 DECISIONS.md에 기록한다.
- 계획을 요청받으면 docs만 쓰고 멈춘다. 정할 것은 질문으로 모은다.
- 실행을 요청받으면 TASKS를 끝까지 멈추지 않고 한 번에 끝낸다.
- 애매한 건 직접 정하고 DECISIONS에 "(AI 판단)"으로 남긴다.

# 기술 스택
- 배포는 Vercel. 서버는 상태를 저장하지 않으니 파일 저장 금지.
- 데이터는 모두 Supabase DB에. 구조는 supabase/schema.sql에도 저장.
- 브라우저 → 서버 API → DB 순서로만. 키는 환경변수(.env.local)로.
- Vercel과 Supabase가 연결되지 않았으면 아직 준비되지 않은 것이니, 일단 로컬 개발을 완료하고 사용자에게 알리기.

# 사용자 수준
- 사용자는 바이브코딩을 갓 시작한 대학생이다.
- 사용자 흐름만 묻고 기술적인 결정은 알아서 한다. 끝나면 직접 실행해 확인한다.`;

// 발표 슬라이드의 "프롬프트 #번호" 문구 그대로
export const weekFourPrompts: Prompt[] = [
  {
    id: "4-1",
    number: "#1",
    title: "AGENTS.md 내용",
    category: "week4",
    when: "STEP 1 · 새 폴더 kucc-vibe-study-week3/AGENTS.md 파일에 붙여넣기",
    text: weekFourAgentsMd,
    destination: "AGENTS.md에 붙여넣기",
    check:
      "바탕화면에 새 폴더 kucc-vibe-study-week3를 만들고 Codex에 프로젝트로 추가한 뒤, AGENTS.md 파일에 붙여넣어요.",
  },
  {
    id: "4-2",
    number: "#2",
    title: "계획만 세우기",
    category: "week4",
    when: "STEP 2 · 새 채팅에서 (모델 sol · 추론 medium)",
    text: "AGENTS.md를 읽고 ‘개인 메모 공유 앱’ 계획을 세워줘.\n메모 쓰기·고치기·지우기 / 폴더로 정리 / 폰과 노트북에서 같은 메모 보기\ndocs의 TASKS · SPEC · DECISIONS를 만들고, 내가 정할 것만 질문으로 모아줘.\n코드는 아직 쓰지 마.",
    check: "코드는 아직 쓰지 말라고 해야 계획만 세우고 멈춰요.",
  },
  {
    id: "4-3",
    number: "#3",
    title: "확인하고 끝까지 맡기기",
    category: "week4",
    when: "STEP 3 · 같은 채팅에서",
    text: "계획 확인했어. 질문 답은 이거야:\n[여기에 내 답]\nDECISIONS에 반영하고, TASKS를\n끝까지 멈추지 말고 진행해줘.",
    check: "TASKS 순서, SPEC의 화면과 DB 표를 확인하고 질문에 짧게 답해요.",
  },
  {
    id: "4-4",
    number: "#4",
    title: "배포까지 맡기기",
    category: "week4",
    when: "STEP 5 · Vercel·Supabase 가입·연결 후 같은 채팅에서",
    text: "Supabase랑 Vercel 연결했어.\nDB 테이블 만들고, 환경변수 넣어서 Vercel에 배포해줘.\n끝나면 접속 주소 알려줘.",
    check:
      "폰으로 vercel.app 주소를 열어 메모를 쓰고, 노트북에서 새로고침해 보여요. 안 되면 십중팔구 환경변수예요.",
  },
  {
    id: "4-5",
    number: "#5",
    title: "DESIGN.md로 디자인 바꾸기",
    category: "week4",
    when: "STEP 6 · oh-my-design.kr에서 DESIGN.md를 복사해 붙여넣은 뒤",
    text: "이 DESIGN.md대로 디자인 바꿔줘",
    check: "끝나면 폰에서 다시 열어 보고, 옆 사람과 비교해 봐요.",
  },
  {
    id: "4-6",
    number: "#6",
    title: "다시 배포",
    category: "week4",
    when: "STEP 7 · 같은 채팅에서",
    text: "바뀐 디자인으로 다시 배포해줘.",
    check: "주소는 그대로, 메모도 그대로 남아 있으면 성공이에요.",
  },
];
