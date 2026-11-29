import { business, content } from "@/lib/content";
import { leadSchema, readErrors } from "@/lib/lead";
import { calculate, extras, rubles } from "@/lib/prices";

const { form, calculator, services } = content;
const maxBodyBytes = 12_000;

function response(data: object, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

async function readJson(request: Request): Promise<unknown> {
  const stream = request.body?.getReader();
  if (!stream) throw new SyntaxError();
  let length = 0;
  const decoder = new TextDecoder();
  let body = "";

  try {
    while (true) {
      const { done, value } = await stream.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBodyBytes) {
        await stream.cancel();
        throw new RangeError();
      }
      body += decoder.decode(value, { stream: true });
    }
    return JSON.parse(body + decoder.decode());
  } finally {
    stream.releaseLock();
  }
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.split(";")[0].trim();
  if (contentType !== "application/json") return response({ message: form.invalid }, 415);

  let body: unknown;
  try {
    body = await readJson(request);
  } catch (error) {
    return response({ message: form.invalid }, error instanceof RangeError ? 413 : 400);
  }

  if (body && typeof body === "object" && "website" in body && typeof body.website === "string" && body.website.trim()) {
    return response({ ok: true, preview: business.demo });
  }

  const input = leadSchema.safeParse(body);
  if (!input.success) return response({ message: form.invalid, fields: readErrors(input.error) }, 422);
  if (business.demo) return response({ ok: true, preview: true });

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return response({ message: form.offline }, 503);

  const { name, phone, service, comment, estimate } = input.data;
  const lines = [
    form.label, `${form.name}: ${name}`, `${form.phone}: ${phone}`,
    `${form.service}: ${services.items[service].title}`,
  ];
  if (estimate) {
    const selected = extras.filter((key) => estimate.extras[key] > 0)
      .map((key) => `${content.extras[key].title} × ${estimate.extras[key]}`);
    lines.push(
      `${calculator.area}: ${estimate.area} ${content.common.areaUnit}`,
      `${calculator.bathrooms}: ${estimate.bathrooms}`,
      ...selected,
      `${calculator.estimate}: ${rubles(calculate(estimate).total)}`,
    );
  }
  if (comment) lines.push(`${form.comment}: ${comment}`);

  try {
    const result = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: lines.join("\n"), link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(8_000),
      cache: "no-store",
    });
    if (!result.ok || (await result.json()).ok !== true) return response({ message: form.failed }, 502);
    return response({ ok: true });
  } catch {
    return response({ message: form.failed }, 502);
  }
}
