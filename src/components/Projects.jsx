import { useState } from 'react'
import { projects } from '../data.js'
import SectionHead from './SectionHead.jsx'
import ProjectCard from './ProjectCard.jsx'

// 필터 순서를 고정: 전체 → 회사 → 개인
const ALL = '전체'
const CATEGORIES = [ALL, '회사', '개인']

export default function Projects() {
  const [active, setActive] = useState(ALL)
  const list = active === ALL ? projects : projects.filter((p) => p.category === active)

  return (
    <section className="section section--tint" id="projects">
      <div className="container">
        <div className="projects__top">
          <SectionHead
            num="03"
            eyebrow="Projects"
            title="직접 만들고 다듬은 작업물"
            desc="문제를 어떻게 정의하고 화면으로 풀어냈는지 중심으로 소개해요."
          />
          <div className="filters" role="tablist">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={active === c}
                className={`chip ${active === c ? 'is-active' : ''}`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="grid">
          {list.map((p) => (
            <ProjectCard key={p.id} project={p} index={projects.indexOf(p)} />
          ))}
        </div>
      </div>
    </section>
  )
}
