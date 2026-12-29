import PostageStamp from './PostageStamp'

const contactEmail = 'otto.mularii@gmail.com'

export default function Contact({ out, onClose }: { out: boolean; onClose: () => void }) {
  return (
    <section className={out ? 'letter out' : 'letter'} aria-labelledby="contact-title">
      <PostageStamp />
      <h2 tabIndex={-1} id="contact-title">
        Say hello
      </h2>
      <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
      <div className="letter-actions">
        <button type="button" onClick={onClose}>
          Close
        </button>
        <a href={`mailto:${contactEmail}`} title="Open in your email app">
          Send{' '}
          <svg width="0.76em" height="0.76em" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M1 15L15 1M5 1H15V11" stroke="#d97838" fill="none" />
          </svg>
        </a>
      </div>
    </section>
  )
}
