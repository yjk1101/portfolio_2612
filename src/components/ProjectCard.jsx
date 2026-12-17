export default function ProjectCard({ project, index }) {
  const { title, category, period, team, headline, summary, stack, tone, links } = project

  return (
    <article className="card" data-reveal style={{ '--tone': tone }}>
      {/* 왼쪽: 번호와 기간 */}
      <div className="card__side">
        <span className="card__index">{String(index + 1).padStart(2, '0')}</span>
        <p className="card__meta">
          <span>{period}</span>
          <span>{team}</span>
        </p>
      </div>

      {/* 가운데: 제목과 설명 */}
      <div className="card__main">
        <div className="card__title-row">
          <h3 className="card__name">{title}</h3>
          <span className="card__badge">{category}</span>
        </div>
        <h4 className="card__headline">{headline}</h4>
        <p className="card__summary">{summary}</p>
      </div>

      {/* 오른쪽: 기술과 링크 */}
      <div className="card__aside">
        <ul className="card__stack">
          {stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="card__links">
          <a href={links.github}>GitHub ↗</a>
          <a href={links.demo}>Live Demo ↗</a>
        </div>
      </div>
    </article>
  )
}
