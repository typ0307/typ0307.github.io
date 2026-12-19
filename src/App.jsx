import { useMemo, useState } from "react";

const projects = [
  {
    name: "sns-downloader",
    label: "SNS Downloader",
    index: "01",
    description: "소셜 콘텐츠를 간편하게 저장하는 도구",
    appUrl: "https://sns-downloader.vercel.app/",
    repoUrl: "https://github.com/typ0307/sns-downloader",
    accent: "violet",
  },
  {
    name: "youtube-downloader",
    label: "YouTube Downloader",
    index: "02",
    description: "유튜브 영상과 오디오를 간편하게 다운로드하는 도구",
    appUrl: "https://youtube-downloader-aespa.vercel.app/",
    repoUrl: "https://github.com/typ0307/youtube-downloader",
    accent: "red",
  },
  {
    name: "weverse-viewer",
    label: "Weverse Viewer",
    index: "03",
    description: "Weverse 콘텐츠를 한눈에 확인하는 뷰어",
    appUrl: "https://weverse-viewer.vercel.app/",
    repoUrl: "https://github.com/typ0307/weverse-viewer",
    accent: "pink",
  },
  {
    name: "golden-pig-saju",
    label: "황금돼지 사주",
    index: "04",
    description: "황금돼지 해에 태어난 당신을 위한 맞춤 사주 풀이",
    appUrl: "https://goldenpigsaju.vercel.app/",
    repoUrl: "https://github.com/typ0307/golden-pig-saju",
    accent: "gold",
  },
  {
    name: "poca-master",
    label: "Poca Master",
    index: "05",
    description: "포토카드 컬렉션을 정리하고 관리하는 공간",
    appUrl: "https://pocamaster.vercel.app/",
    repoUrl: "https://github.com/typ0307/poca-master",
    accent: "lime",
  },
  {
    name: "book-of-answers",
    label: "Book of Answers",
    index: "06",
    description: "당신의 질문에 답을 찾아주는 마법의 책",
    appUrl: "https://bookofaespa.vercel.app/",
    repoUrl: "https://github.com/typ0307/book-of-answers",
    accent: "amber",
  },
  {
    name: "loves-book-of-answers",
    label: "Loves Book of Answers",
    index: "07",
    description: "사랑에 관한 답을 찾아주는 마법의 책",
    appUrl: "https://lovebookofaespa.vercel.app/",
    repoUrl: "https://github.com/typ0307/loves-book-of-answers",
    accent: "wine",
  },
  {
    name: "jutaek-bokgwon",
    label: "Jutaek Bokgwon",
    index: "08",
    description: "1980년대 한국의 '주택복권' 추첨 방송 감성을 담은 레트로 로또 번호 생성기",
    appUrl: "https://jutaekbokgwon.vercel.app/",
    repoUrl: "https://github.com/typ0307/jutaek-bokgwon",
    accent: "orange",
  },
  {
    name: "breakeip",
    label: "정뽀 BREAKEIP",
    index: "09",
    description: "정보처리기사 실기 개인 학습 사이트",
    appUrl: "https://breakeip.vercel.app/",
    repoUrl: "https://github.com/typ0307/breakeip",
    accent: "violet",
  },
  {
    name: "breakmal",
    label: "말뽀 BREAKMAL",
    index: "10",
    description: "한글 맞춤법·어휘 학습 사이트",
    appUrl: "https://breakmal.vercel.app/",
    repoUrl: "https://github.com/typ0307/breakmal",
    accent: "violet",
  },
];

function Sparkles({ count = 5, className = "kv-sparkles" }) {
  return (
    <div className={className} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} />
      ))}
    </div>
  );
}

function Starfield() {
  // 로드할 때마다 별의 위치·크기·밝기·반짝임 주기를 무작위로 생성
  const stars = useMemo(
    () =>
      Array.from({ length: 55 }, (_, index) => ({
        id: index,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: 8 + Math.random() * 22,
        delay: Math.random() * 3,
        duration: 1.4 + Math.random() * 2.2,
        opacity: 0.2 + Math.random() * 0.7,
      })),
    [],
  );

  return (
    <div className="starbg" aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
            opacity: star.opacity,
          }}
        />
      ))}
    </div>
  );
}

function ProjectRow({ project }) {
  return (
    <li className={`news-item accent-${project.accent}`}>
      <div className="news-inner">
        <div className="news-meta">
          <span className="news-date">
            {project.index} <span>/ 2026</span>
          </span>
        </div>
        <div className="news-title-row">
          <a
            className="news-title"
            href={project.appUrl}
            target="_blank"
            rel="noreferrer"
          >
            {project.label}
          </a>
          <a
            className="news-slug"
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.label} GitHub 저장소 열기`}
          >
            /{project.name}
          </a>
        </div>
        <p className="news-desc">{project.description}</p>
      </div>
    </li>
  );
}

export default function App() {
  const [query, setQuery] = useState("");

  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      return (
        !normalizedQuery ||
        `${project.name} ${project.label} ${project.description}`
          .toLowerCase()
          .includes(normalizedQuery)
      );
    });
  }, [query]);

  return (
    <div className="site-shell">
      <Starfield />

      <div className="wrapper">
        <main>
          {/* 메인 비주얼 */}
          <section className="main-kv" aria-labelledby="kv-title">
            <Sparkles count={5} />
            <p className="kv-eyebrow">DIGITAL PROJECT ARCHIVE / 2026</p>
            <h2 className="kv-title" id="kv-title">
              KWANGYA <span>PORTAL</span>
            </h2>
            <p className="kv-description">
              에스파 세계관에서 영감을 받은 작은 도구들을 한 곳에
              모았습니다.
              <br />
              원하는 프로젝트를 골라 바로 이동해 보세요.
            </p>
          </section>

          {/* 바로가기 버튼 영역 */}
          <section className="top-login-area" aria-label="주요 바로가기">
            <div className="login-form">
              <a className="big-btn big-btn-primary" href="#projects">
                OPEN PROJECTS ▷
              </a>
              <span className="big-btn-note">
                {projects.length}개의 프로젝트 둘러보기
              </span>
            </div>
            <div className="login-form">
              <a
                className="big-btn big-btn-secondary"
                href="https://github.com/typ0307"
                target="_blank"
                rel="noreferrer"
              >
                VISIT GITHUB ▷
              </a>
              <span className="big-btn-note">코드 저장소 구경하기</span>
            </div>
          </section>

          {/* INFORMATION */}
          <section
            className="main-info"
            id="projects"
            aria-labelledby="info-title"
          >
            <div className="main-info-frame">
              <div className="info-head">
                <h3 id="info-title">
                  <span>INFORMATION</span>
                </h3>
                <p className="info-count">
                  ACCESS POINTS /{" "}
                  {String(visibleProjects.length).padStart(2, "0")} OF{" "}
                  {String(projects.length).padStart(2, "0")}
                </p>
              </div>

              <div className="info-toolbar">
                <label className="search-box">
                  <span aria-hidden="true">⌕</span>
                  <span className="sr-only">프로젝트 검색</span>
                  <input
                    type="search"
                    placeholder="SEARCH PROJECT"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </label>
              </div>

              {visibleProjects.length > 0 ? (
                <ul className="news-list">
                  {visibleProjects.map((project) => (
                    <ProjectRow key={project.name} project={project} />
                  ))}
                </ul>
              ) : (
                <div className="empty-state">
                  <span>NO MATCH</span>
                  <p>
                    일치하는 프로젝트가 없습니다. 검색어를 바꿔 보세요.
                  </p>
                </div>
              )}
            </div>
          </section>

        </main>

        {/* 푸터 */}
        <footer className="site-footer" id="footer">
          <p className="footer-about">
            에스파 세계관에서 영감을 받은 개인 프로젝트 모음 — KWANGYA PORTAL
          </p>
          <p className="footer-copy">© 2026 KWANGYA PORTAL</p>
        </footer>
      </div>
    </div>
  );
}
