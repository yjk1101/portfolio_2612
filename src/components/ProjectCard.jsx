export default function ProjectCard({ project, index }) {
  const { title, category, period, team, headline, summary, roles, stack, tone, links, image } = project

  return (
    <article className="card" data-reveal style={{ '--tone': tone }}>
      {/* 왼쪽: 번호, 제목과 설명, 나의 역할, 기술과 링크 */}
      <div className="card__body">
        <div className="card__side">
          <span className="card__index">{String(index + 1).padStart(2, '0')}</span>
          <p className="card__meta">
            <span>{period}</span>
            <span>{team}</span>
          </p>
        </div>

        <div className="card__main">
          <div className="card__title-row">
            <h3 className="card__name">{title}</h3>
            <span className="card__badge">{category}</span>
          </div>
          <h4 className="card__headline">{headline}</h4>
          <p className="card__summary">{summary}</p>
        </div>

        {roles?.length > 0 && (
          <div className="card__role">
            <h5>나의 역할</h5>
            <ul>
              {roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          </div>
        )}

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

      {/* 오른쪽: 프로젝트 화면. 이미지가 없으면 안내 문구가 대신 보인다 */}
      <div className="card__media">
        {image ? (
          <img src={image} alt={`${title} 화면`} width="1280" height="800" loading="lazy" />
        ) : (
          <span>이미지 준비 중</span>
        )}
      </div>
    </article>
  )
}
