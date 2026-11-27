import { Icon, PageIntro } from "./components";
import { weeks } from "./content";

// 1주차는 수업 대신 노션 안내를 보고 각자 환경을 준비했다.
export const setupGuideUrl =
  "https://app.notion.com/p/1-3e405a969488808a8e6ce3f8240787b1";

const steps = [
  {
    title: "Node.js 설치",
    text: "AI가 코딩할 때 주로 쓰는 JavaScript 실행 프로그램. 운영체제에 맞는 설치 파일을 받아요.",
  },
  {
    title: "Git 설치",
    text: "코드에 버전을 매겨 되돌리기 쉽게 해 줘요. Mac은 터미널에서 xcode-select --install.",
  },
  {
    title: "ChatGPT 앱 설치",
    text: "Codex는 노트북에 설치한 ChatGPT 앱에서 돌아가요. 웹브라우저가 아니라 앱으로 로그인해요.",
  },
  {
    title: "Codex로 확인하고 인증",
    text: "왼쪽 위에서 Codex로 바꾸고 \"여기 node랑 git 잘 깔려있어?\"라고 물어본 뒤, 정상이라는 화면을 찍어 보내요.",
  },
];

export default function WeekSetup() {
  const week = weeks[0];
  return (
    <div className="container page-container upcoming-page">
      <div className="breadcrumb">
        <a href="#/curriculum">커리큘럼</a>
        <span aria-hidden="true">/</span>
        <span>1주차</span>
      </div>
      <PageIntro
        eyebrow="WEEK 01 · SETUP"
        title={week.title}
        description={week.description}
        mark="01"
      />
      <div className="upcoming-grid">
        <div>
          <span className="small-label">노션 안내 순서</span>
          <h2>{week.subtitle}</h2>
          <p className="upcoming-outcome">{week.outcome}</p>
          <div className="learning-goals">
            {steps.map((step, i) => (
              <div key={step.title}>
                <span style={{ whiteSpace: "nowrap", flexShrink: 0 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p>
                  <strong>{step.title}</strong>
                  <br />
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
        <aside className="upcoming-note">
          <Icon name="book" size={26} />
          <h3>1주차는 노션 안내로 진행했어요.</h3>
          <p>
            설치 링크와 Windows Git 설치 화면, Codex가 안 보일 때 확인할 것이
            모두 노션에 있어요. 마지막 확인 화면을 찍어 보내면 과제 완료예요.
          </p>
          <span>{week.topic}</span>
          <a
            href={setupGuideUrl}
            className="text-link"
            target="_blank"
            rel="noreferrer"
          >
            노션 안내 열기 <Icon name="arrow" size={16} />
          </a>
        </aside>
      </div>
      <div className="week-pagination">
        <span />
        <a href="#/week/2">
          <span>다음 주차 →</span>
          <strong>{weeks[1].title}</strong>
        </a>
      </div>
    </div>
  );
}
