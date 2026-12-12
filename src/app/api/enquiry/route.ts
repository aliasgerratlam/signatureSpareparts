const MAX_ATTACHMENT_BYTES = 25 * 1024 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type Enquiry = {
  product: string;
  quantity: number;
  region: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  specs: string;
  message: string;
  attachment: File | null;
};

const text = (form: FormData, key: string, max: number) => String(form.get(key) ?? "").trim().slice(0, max);

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const file = form.get("attachment");
  const enquiry: Enquiry = {
    product: text(form, "product", 300),
    quantity: Math.max(1, Math.min(100000, Number.parseInt(text(form, "quantity", 10), 10) || 1)),
    region: text(form, "region", 120),
    name: text(form, "name", 120),
    company: text(form, "company", 160),
    email: text(form, "email", 200),
    phone: text(form, "phone", 40),
    specs: text(form, "specs", 3000),
    message: text(form, "message", 1000),
    attachment: file instanceof File && file.size > 0 ? file : null,
  };

  if (!enquiry.product) return Response.json({ error: "Please tell us which part you need." }, { status: 422 });
  if (!enquiry.name) return Response.json({ error: "Please enter your full name." }, { status: 422 });
  if (!EMAIL_RE.test(enquiry.email))
    return Response.json({ error: "Please enter a valid email address." }, { status: 422 });
  if (enquiry.phone.replace(/\D/g, "").length < 6)
    return Response.json({ error: "Please enter a valid phone number." }, { status: 422 });
  if (enquiry.attachment && enquiry.attachment.size > MAX_ATTACHMENT_BYTES)
    return Response.json({ error: "Attachment must be 25 MB or smaller." }, { status: 413 });

  try {
    await deliverEnquiry(enquiry);
  } catch (err) {
    console.error("[enquiry] delivery failed", err);
    return Response.json(
      { error: "We couldn't send your request right now. Please call or WhatsApp us." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}

/**
 * TODO: connect an email provider (e.g. Resend, SendGrid, SMTP) or a database here.
 * Until then, enquiries are only written to the server log.
 */
async function deliverEnquiry(enquiry: Enquiry) {
  const { attachment, ...fields } = enquiry;
  console.info("[enquiry] new request", {
    ...fields,
    attachment: attachment ? { name: attachment.name, type: attachment.type, size: attachment.size } : null,
  });
}
