import { useEffect } from 'react'

// [data-reveal] 요소가 화면에 들어오면 .is-visible 클래스를 붙여 등장 애니메이션을 실행합니다.
// 필터 변경처럼 나중에 새로 렌더링되는 요소도 MutationObserver로 감지해 관찰 대상에 추가합니다.
export default function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.15 },
    )

    const observeAll = () =>
      document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => io.observe(el))

    observeAll()
    const mo = new MutationObserver(observeAll)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}
