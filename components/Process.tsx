import { process } from "@/content/site";

// Dealt rhythm: brand-band. The one section on the brand colour (the client's lime), with navy step markers.
// Numbered because the steps are a real sequence. The picture is the one still diagram a product page
// may carry (taste-skill diagrams.md): four ranges into one parts list, out as one quote.
export default function Process() {
  return (
    <section className="section ground-brand" id="process" aria-labelledby="process-h" style={{ "--hm": 2 } as React.CSSProperties}>
      <div className="wrap">
        <div className="section-head">
          <h2 id="process-h">
            {process.h2} <span className="muted">{process.h2Muted}</span>
          </h2>
          <p>{process.lead}</p>
        </div>
        <div className="grid grid--top">
          <ol className="steps span-6">
            {process.steps.map((s, i) => (
              <li key={s.title} className="steps__item">
                <span className="step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.line}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="panel process__panel ground-base span-6 start-7">
            <div className="dg" data-diagram data-dg-still>
              <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(process.diagram) }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
