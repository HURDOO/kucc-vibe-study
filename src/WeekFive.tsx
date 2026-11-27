import { Eyebrow, Icon, LessonSection, PromptCard } from "./components";
import { deckSlideHref } from "./slides";
import { weekFivePrompts, weekFiveSetup } from "./week-five";

const slide = (id: string) => deckSlideHref(5, id);
const prompt = (id: string) =>
  [...weekFiveSetup, ...weekFivePrompts].find((item) => item.id === id)!;

export default function WeekFive() {
  return (
    <div className="container page-container lesson-page">
      <div className="breadcrumb">
        <a href="#/curriculum">커리큘럼</a>
        <span aria-hidden="true">/</span>
        <span>5주차</span>
      </div>
      <div className="lesson-intro">
        <span className="page-mark" aria-hidden="true">
          05
        </span>
        <div>
          <Eyebrow>WEEK 05 · SERVERLESS, API KEY, DEPLOY</Eyebrow>
          <h1 className="gradient-title">
            세무냥이,
            <br />
            우리도 한번 만들어보자.
          </h1>
          <p className="page-description">
            폰으로 문제를 찍으면 서버가 AI로 풀어 주는 앱을 만들고,
            <br />
            로그인 없이 인터넷에 임시로 올려요.
          </p>
          <div className="lesson-meta">
            <span>따라 만들기</span>
            <span aria-hidden="true">→</span>
            <span>임시 배포</span>
            <span aria-hidden="true">→</span>
            <span>인증샷</span>
          </div>
        </div>
        <div className="lesson-intro-actions">
          <a className="button primary" href={slide("cover")}>
            <Icon name="play" size={16} />
            발표용 웹 슬라이드
          </a>
          <a className="text-link" href="#/prompts?category=week5">
            <Icon name="copy" size={16} />
            프롬프트 #1–#2 모아보기
          </a>
        </div>
      </div>
      <div className="lesson-main">
        <LessonSection
          id="attend"
          pill="못 온 사람"
          title="따라 만들고, 인증샷 한 장이면 출석"
          description="STEP 1–5를 따라 만든 뒤, 폰에서 AI가 답한 화면을 캡처해 스터디장에게 보내면 출석으로 인정해요."
        >
          <p className="small-note">
            수업에서는 Vercel 로그인이 막혀서 Cloudflare 임시 배포로 바꿨어요.
            DB와 PWA는 이번에 붙이지 않았어요. 이론 슬라이드는 빌드가 도는
            동안 읽어 보세요.
          </p>
        </LessonSection>
        <LessonSection
          id="prepare"
          number="01–02"
          title="학교 API 키와 디자인 스킬 준비"
          description="llm.korea.ac.kr 로그인 → 왼쪽 아래 API Gateway → API 키 탭 → 오른쪽 위 API 키 생성. 키는 바로 복사해 두세요."
        >
          <p className="small-note">
            새 프로젝트 폴더에 apikey.txt 파일을 만들고 복사한 키만 한 줄
            붙여넣어요. 변수 이름이나 주소 같은 나머지 설정은 Codex가 알아서
            해요. 키는 비밀번호라 채팅방, 화면 공유, 인증샷에 보이지 않게
            하세요. 화면 위치는{" "}
            <a href={slide("keywhere")}>키 발급 슬라이드</a>에서 볼 수 있어요.
          </p>
          <PromptCard prompt={prompt("5-skill")} />
        </LessonSection>
        <LessonSection
          id="build"
          number="03"
          title="빌드 맡기기"
          description="프롬프트 #1을 통째로 복사해, apikey.txt가 있는 폴더에서 Codex 새 채팅에 붙여넣어요."
        >
          <PromptCard prompt={prompt("5-1")} />
        </LessonSection>
        <LessonSection
          id="deploy"
          number="04–05"
          title="로그인 없이 배포하고 인증샷"
          description="같은 채팅에 프롬프트 #2를 넣으면 npx wrangler deploy --temporary로 임시 계정에 배포해요."
        >
          <PromptCard prompt={prompt("5-2")} />
          <p className="small-note">
            배포 주소(workers.dev)를 폰으로 열고 아무 문제나 찍어 AI 답이 뜨면,
            주소창과 답이 같이 보이게 캡처해 보내요. API 키나 apikey.txt
            화면은 절대 찍지 마세요. 임시 주소는 시간이 지나면 사라지니 바로
            찍어요.
          </p>
        </LessonSection>
      </div>
    </div>
  );
}
