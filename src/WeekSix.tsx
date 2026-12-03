import { Icon, PageIntro } from "./components";
import { weeks } from "./content";
import { deckSlideHref } from "./slides";

// 마지막 회차. 덱("KUCC 바이브코딩 스터디 5주차")의 챕터를 그대로 따른다.
const chapters = [
  { id: "pwalab", title: "실습 먼저 걸어 두기", text: "지난번 AI 안경 앱을 PWA로 바꿔 폰에 설치해요." },
  { id: "div01", title: "API와 비밀 키", text: "API 다시 보기, 키를 파일에 둔 이유, .env.local과 .env.example." },
  { id: "div02", title: "코딩에 도움되는 잡기술", text: "쿠키와 스토리지, IP와 도메인, HTTPS, CLI와 MCP, PWA와 알림." },
  { id: "div03", title: "실제 바이브코딩은 이렇게", text: "아이디어 → BRIEF → 첫 버전 → 기능 수정 → UI 대격변 → Tasks." },
  { id: "div04", title: "바이브코딩 근황", text: "이번 주에 눈에 띈 소식 일곱 개." },
  { id: "div05", title: "정보를 구하는 법", text: "커뮤니티, 용도별 AI, 고려대 LLM API Gateway." },
  { id: "div06", title: "스터디 마무리", text: "6주 돌아보기." },
];

export default function WeekSix() {
  const week = weeks[5];
  return (
    <div className="container page-container upcoming-page">
      <div className="breadcrumb">
        <a href="#/curriculum">커리큘럼</a>
        <span aria-hidden="true">/</span>
        <span>6주차</span>
      </div>
      <PageIntro
        eyebrow="WEEK 06 · FINAL"
        title={week.title}
        description={week.description}
        mark="06"
      />
      <div className="upcoming-grid">
        <div>
          <span className="small-label">오늘의 흐름</span>
          <h2>{week.subtitle}</h2>
          <p className="upcoming-outcome">{week.outcome}</p>
          <div className="learning-goals">
            {chapters.map((chapter, i) => (
              <div key={chapter.id}>
                <span style={{ whiteSpace: "nowrap", flexShrink: 0 }}>
                  {String(i).padStart(2, "0")}
                </span>
                <p>
                  <a href={deckSlideHref(6, chapter.id)}>
                    <strong>{chapter.title}</strong>
                  </a>
                  <br />
                  {chapter.text}
                </p>
              </div>
            ))}
          </div>
        </div>
        <aside className="upcoming-note">
          <Icon name="book" size={26} />
          <h3>마지막 회차예요.</h3>
          <p>
            실습은 처음에 걸어 두고, AI가 만드는 동안 지금까지 넘어갔던 개념과
            혼자 바이브코딩하는 흐름을 정리해요.
          </p>
          <span>{week.topic}</span>
          <a href="#/slides/6/1" className="text-link">
            발표 슬라이드 보기 <Icon name="arrow" size={16} />
          </a>
        </aside>
      </div>
      <div className="week-pagination">
        <a href="#/week/5">
          <span>← 이전 주차</span>
          <strong>{weeks[4].title}</strong>
        </a>
      </div>
    </div>
  );
}
