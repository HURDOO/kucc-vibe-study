import { Eyebrow, Icon, LessonSection, PromptCard } from "./components";
import { deckSlideHref } from "./slides";
import { weekFourPrompts } from "./week-four";

const slide = (id: string) => deckSlideHref(4, id);
const prompt = (id: string) => weekFourPrompts.find((item) => item.id === id)!;

export default function WeekFour() {
  return (
    <div className="container page-container lesson-page">
      <div className="breadcrumb">
        <a href="#/curriculum">커리큘럼</a>
        <span aria-hidden="true">/</span>
        <span>4주차</span>
      </div>
      <div className="lesson-intro">
        <span className="page-mark" aria-hidden="true">
          04
        </span>
        <div>
          <Eyebrow>WEEK 04 · DB, DEPLOY, DESIGN</Eyebrow>
          <h1 className="gradient-title">
            바이브코딩으로
            <br />
            내 메모 앱 배포하기.
          </h1>
          <p className="page-description">
            DB를 붙이고, 인터넷에 올리고,
            <br />
            에이전트에게 일할 판과 디자인 감각을 깔아 줘요.
          </p>
          <div className="lesson-meta">
            <span>계획 세우기</span>
            <span aria-hidden="true">→</span>
            <span>한 번에 맡기기</span>
            <span aria-hidden="true">→</span>
            <span>배포 · 디자인</span>
          </div>
        </div>
        <div className="lesson-intro-actions">
          <a className="button primary" href={slide("cover")}>
            <Icon name="play" size={16} />
            발표용 웹 슬라이드
          </a>
          <a className="text-link" href="#/prompts?category=week4">
            <Icon name="copy" size={16} />
            프롬프트 #1–#6 모아보기
          </a>
        </div>
      </div>
      <div className="lesson-main">
        <LessonSection
          id="start"
          number="01–03"
          title="계획 세우고, 한 번에 맡기기"
          description="계획은 멈춰서 확인하고, 실행은 끝까지 한 번에 맡겨요."
        >
          <PromptCard prompt={prompt("4-1")} />
          <PromptCard prompt={prompt("4-2")} />
          <PromptCard prompt={prompt("4-3")} />
        </LessonSection>
        <LessonSection
          id="deploy"
          number="04–05"
          title="배포, 노트북 없이 돌아가게"
          description="vercel.com과 supabase.com에 GitHub로 가입하고, Codex에 Supabase를 연결한 뒤 배포까지 맡겨요."
        >
          <PromptCard prompt={prompt("4-4")} />
          <p className="small-note">
            플랜 B: 커넥터 연결이 막히면 에이전트가 만든 supabase/schema.sql을
            Supabase SQL Editor에 붙여 넣고, 프로젝트 URL과 키를 .env.local에
            넣게 해요.
          </p>
        </LessonSection>
        <LessonSection
          id="design"
          number="06–07"
          title="디자인 바꾸고 다시 배포"
          description="oh-my-design.kr에서 마음에 드는 회사의 DESIGN.md를 복사해 같은 채팅에 붙여넣어요."
        >
          <PromptCard prompt={prompt("4-5")} />
          <PromptCard prompt={prompt("4-6")} />
        </LessonSection>
      </div>
    </div>
  );
}
