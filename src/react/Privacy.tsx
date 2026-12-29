export default function Privacy({ out, onClose }: { out: boolean; onClose: () => void }) {
  return (
    <article id="privacy" className={out ? 'about out' : 'about'} aria-labelledby="privacy-title">
      <h2 tabIndex={-1} id="privacy-title">
        <span>Privacy</span>
      </h2>
      <p className="about-lead">No ads, tracking cookies or analytics scripts.</p>
      <p>
        Hostinger and CDNFonts may log your IP address. If you email me, I receive your address and message.
      </p>
      <button type="button" onClick={onClose}>
        Close
      </button>
    </article>
  )
}
