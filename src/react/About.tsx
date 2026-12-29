export default function About({ out, onClose }: { out: boolean; onClose: () => void }) {
  return (
    <article className={out ? 'about out' : 'about'} aria-labelledby="about-title">
      <h2 tabIndex={-1} id="about-title">
        About <span>me</span>
      </h2>
      <p className="about-lead">
        I’m Otto, a frontend developer
        <br /> based in Oulu, Finland.
      </p>
      <p>
        I design and develop web and mobile apps. On the side, I'm building GoBirdie to help golfers pick the
        right club.
      </p>
      <button type="button" onClick={onClose}>
        Close
      </button>
    </article>
  )
}
