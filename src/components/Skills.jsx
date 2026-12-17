import { skills } from '../data.js'
import SectionHead from './SectionHead.jsx'

export default function Skills() {
  return (
    <section className="section section--dark" id="skills">
      <div className="container">
        <SectionHead
          num="02"
          eyebrow="Skills"
          title="화면을 만드는 데 필요한 도구들"
          desc="직접 써 본 기술과, 그 기술로 무엇을 해결했는지를 중심으로 정리했어요."
          dark
        />
        <div className="skills">
          {skills.map((s, i) => (
            <div
              className="skills__group"
              key={s.group}
              data-reveal
              style={{ '--c': `var(--${s.color})`, transitionDelay: `${i * 80}ms` }}
            >
              <span className="skills__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.group}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
