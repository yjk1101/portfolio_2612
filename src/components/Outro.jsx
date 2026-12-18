import { profile } from '../data.js'

// 페이지 마지막 인사 섹션
export default function Outro() {
  return (
    <section className="outro" id="outro">
      <div className="container outro__inner">
        <p className="outro__label" data-reveal>
          Thanks for visiting
        </p>
        <h2 className="outro__title" data-reveal>
          Goodbye<span className="outro__dot">.</span>
        </h2>
        <p className="outro__text" data-reveal>
          끝까지 봐주셔서 고맙습니다.
          <br />
          다음 작업에서 또 만나요.
        </p>
        <div className="outro__cta" data-reveal>
          <a href={profile.links[0].href} className="btn btn--outline" target="_blank" rel="noreferrer">
            GitHub <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
      <footer className="container footer">
        <span>© 2026 {profile.name}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  )
}
