import { quote, site } from "@/content/site";

// The kit's booking-form recipe (taste-skill system.md, Forms), run by system.js: labels you can see,
// errors under their fields on submit, one status line. No form service yet: the form opens
// a mail to the client's address, so no success line shows until data-endpoint is set.
type Field = {
  id: string;
  name: string;
  label: string;
  type?: string;
  auto: string;
  mode?: "email" | "numeric" | "tel";
  required?: boolean;
  error: string;
  wide?: boolean;
  area?: boolean;
};

const fields: Field[] = [
  { id: "q-name", name: "name", label: "Name", auto: "name", required: true, error: "Write the name we should reply to." },
  { id: "q-email", name: "email", label: "Email", type: "email", auto: "email", mode: "email", required: true, error: "Write an email address with an @, like name@company.com." },
  { id: "q-phone", name: "phone", label: "Phone or WhatsApp", type: "tel", auto: "tel", mode: "tel", error: "Write a number we can call or message." },
  { id: "q-qty", name: "quantity", label: "Quantity", auto: "off", mode: "numeric", error: "Write how many you need, as a number." },
  { id: "q-machine", name: "machine", label: "Machine brand and model", auto: "off", required: true, wide: true, error: "Write the machine's brand and model, like Toyota 8FD25." },
  { id: "q-parts", name: "parts", label: "Part numbers or description", auto: "off", required: true, wide: true, area: true, error: "Write at least one part number or describe the part." },
];

export default function QuoteForm() {
  return (
    <section className="section" id="quote" aria-labelledby="quote-h" style={{ "--hm": 2 } as React.CSSProperties}>
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 stack-6 quote__intro">
            <div className="section-head">
              <h2 id="quote-h">{quote.h2}</h2>
              <p>{quote.lead}</p>
            </div>
            <div className="frame frame--photo quote__photo">
              <img
                className="frame__img"
                src={quote.photo.src}
                srcSet={quote.photo.srcSet}
                sizes="(max-width: 1023px) 100vw, 520px"
                width={quote.photo.width}
                height={quote.photo.height}
                alt={quote.photo.alt}
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="spare parts in stock"
              />
            </div>
            <p className="t-small muted">
              Based in <span data-assumed>{site.town}</span>
            </p>
          </div>

          <form
            className="form card quote__form span-6 start-7"
            action={site.formAction}
            method="post"
            encType="text/plain"
            data-endpoint=""
            data-sent={quote.sent}
            noValidate
          >
            <div className="quote__fields">
              {fields.map((f) => (
                <div className={`field${f.wide ? " field--wide" : ""}`} key={f.id}>
                  <label htmlFor={f.id}>{f.label}</label>
                  {f.area ? (
                    <textarea id={f.id} name={f.name} rows={3} autoComplete={f.auto} required={f.required} aria-describedby={`${f.id}-err`} />
                  ) : (
                    <input
                      id={f.id}
                      name={f.name}
                      type={f.type ?? "text"}
                      autoComplete={f.auto}
                      inputMode={f.mode}
                      required={f.required}
                      aria-describedby={`${f.id}-err`}
                    />
                  )}
                  <p className="field__error" id={`${f.id}-err`} hidden>
                    {f.error}
                  </p>
                </div>
              ))}
            </div>
            <div className="btn-row">
              <button className="btn btn--primary" type="submit">
                {site.mainAction}
              </button>
            </div>
            <p className="form__status" role="status" data-form-status />
            <p className="t-small muted">{quote.after}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
