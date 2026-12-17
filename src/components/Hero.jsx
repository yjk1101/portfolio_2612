import { profile } from '../data.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        {/* 왼쪽: 잎사귀 모양 이름 카드 */}
        <div className="hero__visual" data-reveal aria-hidden>
          <div className="tile tile--name">
            <span className="tile__label">PORTFOLIO 2026</span>
            <strong>
              {profile.nameEn[0]}
              <br />
              {profile.nameEn[1]}
            </strong>
            <span className="tile__role">{profile.role}</span>
          </div>
        </div>

        {/* 오른쪽: 소개 문구 */}
        <div className="hero__text">
          <h1 className="hero__title" data-reveal>
            {profile.headline[0]}
            <br />
            <span className="hl">{profile.headline[1]}</span>
          </h1>
          <p className="hero__intro" data-reveal>
            {profile.intro}
          </p>
          <div className="hero__cta" data-reveal>
            <a href="#projects" className="btn btn--primary">
              작업물 보기 <span aria-hidden>↓</span>
            </a>
            <a href={profile.links[0].href} className="btn btn--ghost" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
