export default function Designs({ out, onClose }: { out: boolean; onClose: () => void }) {
  return (
    <section aria-labelledby="designs-title" className={out ? 'works out' : 'works'}>
      <h2 tabIndex={-1} id="designs-title">
        Designs
      </h2>
      <button type="button" className="works-close" onClick={onClose}>
        Close
      </button>

      <ol>
        <li>
          <a href="https://gobirdieapp.com" target="_blank" rel="noreferrer">
            <span>01</span>
            <strong>GoBirdie</strong>
            <em>Golf app landing page.</em>
          </a>
        </li>
        <li>
          <a href="https://ottom1.github.io/Cellar-50_Brasserie/" target="_blank" rel="noreferrer">
            <span>02</span>
            <strong>Cellar50</strong>
            <em>Blind wine tastings.</em>
          </a>
        </li>
        <li>
          <a href="https://kontsaklubi.fi/" target="_blank" rel="noreferrer">
            <span>03</span>
            <strong>Kontsaklubi</strong>
            <em>Video studio website.</em>
          </a>
        </li>
      </ol>
    </section>
  )
}
