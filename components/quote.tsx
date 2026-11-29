"use client";

import { Calculator, CheckCircle2, ChevronDown, Minus, Plus } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { business, content } from "@/lib/content";
import type { FieldErrors } from "@/lib/lead";
import { calculate, defaultEstimate, extras, limits, prices, rubles, services, type Estimate, type Service } from "@/lib/prices";

const { common, calculator, form } = content;

function bound(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function Counter({ label, value, min, max, change }: { label: string; value: number; min: number; max: number; change: (value: number) => void }) {
  return (
    <div className="counter" role="group" aria-label={label}>
      <button type="button" disabled={value <= min} onClick={() => change(value - 1)} aria-label={`${calculator.minus}: ${label}`}><Minus aria-hidden="true" size={15} /></button>
      <output aria-live="polite">{value}</output>
      <button type="button" disabled={value >= max} onClick={() => change(value + 1)} aria-label={`${calculator.plus}: ${label}`}><Plus aria-hidden="true" size={15} /></button>
    </div>
  );
}

function ServiceSelect({ id, value, change, invalid }: { id: string; value: Service; change: (service: Service) => void; invalid?: boolean }) {
  return (
    <span className="select-wrap">
      <select id={id} name="service" value={value} onChange={(event) => change(event.target.value as Service)}
        aria-invalid={invalid || undefined} aria-describedby={invalid ? "error-service" : undefined}>
        {services.map((key) => <option key={key} value={key}>{content.services.items[key].title}</option>)}
      </select>
      <ChevronDown size={16} aria-hidden="true" />
    </span>
  );
}

export function CalculatorAndLead({ between }: { between: React.ReactNode }) {
  const [estimate, setEstimate] = useState(defaultEstimate);
  const [areaText, setAreaText] = useState(String(defaultEstimate.area));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [sending, setSending] = useState(false);
  const quote = calculate(estimate);

  useEffect(() => {
    function selectService(event: MouseEvent) {
      const link = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-select-service]");
      const service = services.find((key) => key === link?.dataset.selectService);
      if (service && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        setEstimate((current) => ({ ...current, service }));
      }
    }
    document.addEventListener("click", selectService);
    return () => document.removeEventListener("click", selectService);
  }, []);

  function changeService(service: Service) {
    setEstimate((current) => ({ ...current, service }));
  }

  function changeArea(value: string) {
    setAreaText(value);
    if (value && Number.isFinite(Number(value))) {
      setEstimate((current) => ({ ...current, area: bound(Math.round(Number(value)), limits.area.min, limits.area.max) }));
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const element = event.currentTarget;
    const values = new FormData(element);
    setErrors({});
    setMessage("");
    setSuccess(false);

    const payload = {
      name: String(values.get("name") ?? ""),
      phone: String(values.get("phone") ?? ""),
      service: estimate.service,
      comment: String(values.get("comment") ?? ""),
      consent: values.has("consent"),
      website: String(values.get("website") ?? ""),
      estimate,
    };
    function showErrors(fields: FieldErrors) {
      setErrors(fields);
      const first = Object.entries(fields).find(([, value]) => value)?.[0];
      if (first) requestAnimationFrame(() => document.getElementById(`lead-${first}`)?.focus());
    }
    setSending(true);
    try {
      const reply = await fetch("/api/lead", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
      const data = await reply.json();
      if (!reply.ok || !data.ok) {
        if (data.fields) showErrors(data.fields);
        setMessage(data.message ?? form.failed);
        return;
      }
      setSuccess(true);
      setMessage(data.preview ? form.previewSuccess : form.success);
      if (!data.preview) element.reset();
    } catch {
      setMessage(form.failed);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <section className="calculator-section section" id="calculator" aria-labelledby="calculator-heading">
        <div className="container">
          <div className="section-heading" data-motion-enter data-depth="heading">
            <p className="eyebrow">{calculator.label}</p>
            <h2 id="calculator-heading">{calculator.title}</h2>
            <p>{calculator.description}</p>
          </div>
          <div className="calculator-grid">
            <div className="calculator-fields" data-motion-enter data-depth="panel">
              <div className="calc-top">
                <label className="field" htmlFor="calculate-service">
                  <span>{calculator.type}</span>
                  <ServiceSelect id="calculate-service" value={estimate.service} change={changeService} />
                </label>
                <label className="field" htmlFor="area">
                  <span>{calculator.area}</span>
                  <span className="area-field">
                    <input id="area" type="number" inputMode="numeric" min={limits.area.min} max={limits.area.max} value={areaText}
                      onChange={(event) => changeArea(event.target.value)}
                      onBlur={() => setAreaText(String(estimate.area))} />
                    <span aria-hidden="true">{common.areaUnit}</span>
                  </span>
                </label>
                <div className="field bathroom-field">
                  <span>{calculator.bathrooms}</span>
                  <Counter label={calculator.bathrooms} value={estimate.bathrooms} {...limits.bathrooms}
                    change={(bathrooms) => setEstimate((current) => ({ ...current, bathrooms }))} />
                </div>
              </div>
              <p className="field-note">{calculator.included} {prices.includedBathrooms}.</p>
              <fieldset className="option-fields">
                <legend>{calculator.extras}</legend>
                <div className="extra-grid">
                  {extras.map((key) => (
                    <div className="extra-row" key={key} data-motion-enter data-depth="badge">
                      <div><span>{content.extras[key].title}</span><small>{rubles(prices.extras[key])} / {content.extras[key].unit}</small></div>
                      <Counter label={content.extras[key].title} value={estimate.extras[key]} {...limits.extras}
                        change={(value) => setEstimate((current) => ({ ...current, extras: { ...current.extras, [key]: value } }))} />
                    </div>
                  ))}
                </div>
              </fieldset>
            </div>
            <aside className="quote-summary" data-motion-enter data-depth="float">
              <span className="quote-icon"><Calculator size={21} aria-hidden="true" /></span>
              <p>{calculator.estimate}</p>
              <output className="quote-total" aria-live="polite" aria-atomic="true">{rubles(quote.total)}</output>
              <dl>
                <div><dt>{calculator.base}</dt><dd>{rubles(quote.base)}</dd></div>
                {quote.bathrooms > 0 && <div><dt>{calculator.bathroomExtra}</dt><dd>{rubles(quote.bathrooms)}</dd></div>}
                {quote.options > 0 && <div><dt>{calculator.options}</dt><dd>{rubles(quote.options)}</dd></div>}
              </dl>
              <Button asChild variant="light"><a href="#request">{calculator.action}</a></Button>
              <small>{calculator.note}</small>
            </aside>
          </div>
        </div>
      </section>
      {between}
      <section className="section lead-section" id="request" aria-labelledby="lead-heading">
        <div className="container lead-panel">
          <div className="lead-copy" data-motion-enter data-depth="heading">
            <p className="eyebrow">{form.label}</p>
            <h2 id="lead-heading">{form.title}</h2>
            <p>{form.description}</p>
            {business.phoneHref && <Button asChild variant="light"><a href={business.phoneHref}>{business.phoneDisplay}</a></Button>}
            {business.demo && <p className="lead-preview">{form.preview}</p>}
          </div>
          <form className="lead-form" data-motion-enter data-depth="panel" noValidate onSubmit={submit} aria-busy={sending}>
            <div className="lead-grid">
              <label className="field" htmlFor="lead-name">
                <span>{form.name}</span>
                <input id="lead-name" name="name" placeholder={form.namePlaceholder} autoComplete="name" maxLength={80} required aria-invalid={!!errors.name} aria-describedby={errors.name ? "error-name" : undefined} />
                {errors.name && <small className="error" id="error-name">{errors.name}</small>}
              </label>
              <label className="field" htmlFor="lead-phone">
                <span>{form.phone}</span>
                <input id="lead-phone" name="phone" placeholder={form.phonePlaceholder} type="tel" inputMode="tel" autoComplete="tel" maxLength={32} required aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "error-phone" : undefined} />
                {errors.phone && <small className="error" id="error-phone">{errors.phone}</small>}
              </label>
            </div>
            <label className="field" htmlFor="lead-service">
              <span>{form.service}</span>
              <ServiceSelect id="lead-service" value={estimate.service} change={changeService} invalid={!!errors.service} />
              {errors.service && <small className="error" id="error-service">{errors.service}</small>}
            </label>
            <div className="form-quote" id="lead-estimate" tabIndex={-1}>
              <span><CheckCircle2 size={17} aria-hidden="true" />{calculator.sync} · {estimate.area} {common.areaUnit}</span>
              <strong>{rubles(quote.total)}</strong>
            </div>
            {errors.estimate && <small className="error">{errors.estimate}</small>}
            <label className="field" htmlFor="lead-comment">
              <span>{form.comment}</span>
              <textarea id="lead-comment" name="comment" placeholder={form.commentPlaceholder} rows={3} maxLength={1000} aria-invalid={!!errors.comment} aria-describedby={errors.comment ? "error-comment" : undefined} />
              {errors.comment && <small className="error" id="error-comment">{errors.comment}</small>}
            </label>
            <div className="honeypot" aria-hidden="true" inert>
              <label htmlFor="website">{form.website}</label><input id="website" name="website" autoComplete="off" tabIndex={-1} />
            </div>
            <div className="consent-row">
              <input id="lead-consent" type="checkbox" name="consent" required aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "error-consent" : undefined} />
              <label htmlFor="lead-consent">{form.consentPrefix} <a href="/consent">{form.consentLink}</a></label>
            </div>
            {errors.consent && <small className="error" id="error-consent">{errors.consent}</small>}
            <Button type="submit" disabled={sending}>{sending ? form.sending : form.submit}</Button>
            <p className={success ? "status success" : "status error"} role="status">{message}</p>
          </form>
        </div>
      </section>
    </>
  );
}
