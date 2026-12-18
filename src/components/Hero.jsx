import { profile } from '../data.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      {/* 제목 뒤에서 천천히 떠다니는 흐린 원 */}
      <div className="hero__orb" aria-hidden />
      <div className="container hero__inner">
        <p className="hero__who" data-reveal>
          {profile.role} <strong>{profile.name}</strong>
        </p>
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
        </div>
      </div>
    </section>
  )
}
