// eyebrow: 작은 영문 라벨, title: 큰 제목(문자열 또는 JSX), dark: 어두운 배경 위에서 사용할 때
export default function SectionHead({ num, eyebrow, title, desc, dark = false }) {
  return (
    <div className={`section__head ${dark ? 'section__head--dark' : ''}`} data-reveal>
      <p className="section__eyebrow">
        <span className="section__num">{num}</span>
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {desc && <p className="section__desc">{desc}</p>}
    </div>
  )
}
