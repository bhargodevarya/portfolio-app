import { bodyParagraphs, quote, principles } from "../../data/philosophyData";

const Philosophy = () => (
  <section className="philosophy" id="philosophy">
    <div className="page-container">
      <p className="eyebrow">How I Lead</p>
      <h2>
        Engineering leadership isn&apos;t a promotion &mdash; it&apos;s a
        different job
      </h2>
      <div className="philosophy-grid" style={{ marginTop: "3rem" }}>
        <div>
          {bodyParagraphs.map((p, i) => (
            <p key={i} className="philosophy-body">{p}</p>
          ))}
          <div className="philosophy-quote">
            <blockquote>&ldquo;{quote.text}&rdquo;</blockquote>
            <footer>&mdash; {quote.attribution}</footer>
          </div>
        </div>
        <div className="principles-list">
          {principles.map((p, i) => (
            <div key={i} className="principle">
              <span className="principle-number">{p.number}</span>
              <div>
                <h4>{p.title}</h4>
                <p>{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Philosophy;
