import { stats, values } from '../data.js'
import SectionHead from './SectionHead.jsx'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHead
          num="01"
          eyebrow="About me"
          title={
            <>
              보기 좋은 화면보다 <span className="text-violet">쓰기 좋은 화면</span>을 만듭니다.
            </>
          }
        />
        <div className="about">
          <div className="about__left">
            <p className="about__lead" data-reveal>
              디자이너와 같은 언어로 대화하고, 팀이 오래 유지할 수 있는 구조를 고민합니다. 작은 인터랙션 하나에도
              <em> 이유가 있는 화면</em>을 만들고 싶어요.
            </p>
            <div className="stats">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className="stats__item"
                  data-reveal
                  style={{ '--c': `var(--${s.color})`, transitionDelay: `${i * 80}ms` }}
                >
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="values">
            {values.map((v, i) => (
              <div
                className="values__item"
                key={v.title}
                data-reveal
                style={{ '--c': `var(--${v.color})`, transitionDelay: `${i * 80}ms` }}
              >
                <span className="values__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
