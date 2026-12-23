const SIGNATURE = "Wi-Fi Pros Network Consulting";

// Netlify adds ip, user_agent and referrer to every submission; we don't need them.
const SKIP_FIELDS = new Set([
  "form-name",
  "bot-field",
  "ip",
  "user_agent",
  "referrer",
]);

// Labels for fields whose name doesn't read well on its own
const FIELD_LABELS = {
  building_size_sqft: "Building size (sq ft)",
  floorplan: "Floor plan",
  photos: "Floor plan",
  fee_acknowledged: "$150 + GST fee acknowledged",
};

// Option values -> the labels shown on the forms
const VALUE_LABELS = {
  service_type: { residential: "Residential", business: "Business" },
  property_type: { residential: "Residential", business: "Business" },
  services: {
    network_wifi: "Network / Wi-Fi",
    camera_surveillance: "Camera Surveillance",
    door_access: "Door Access",
    integrated_audio: "Integrated Audio",
    nas: "Network Attached Storage (NAS)",
  },
  existing_wiring: { yes: "Yes", no: "No", not_sure: "Not sure" },
  outbuildings: {
    none: "None",
    one: "One outbuilding",
    multiple: "Multiple outbuildings",
  },
  timeline: {
    asap: "ASAP",
    within_a_month: "Within a month",
    just_exploring: "Just exploring",
  },
  preferred_time: {
    morning: "Morning (8am–12pm)",
    afternoon: "Afternoon (12pm–4pm)",
    evening: "Evening (4pm–6pm)",
  },
  fee_acknowledged: { acknowledged: "Yes" },
};

const FORMS = {
  "quote-request": {
    notifySubject: (name) =>
      name ? `New quote request from ${name}` : "New quote request submitted",
    confirmationSubject: "We've received your quote request",
    confirmationText:
      "Thanks for reaching out to Wi-Fi Pros — we've received your quote request and will follow up shortly with next steps.",
  },
  "site-assessment": {
    notifySubject: (name) =>
      name
        ? `New site assessment request from ${name}`
        : "New site assessment request submitted",
    confirmationSubject: "We've received your site assessment request",
    confirmationText:
      "Thanks for booking a site assessment with Wi-Fi Pros — we've received your request and will be in touch shortly to confirm a date and time.",
  },
  contact: {
    notifySubject: (name) =>
      name ? `New contact message from ${name}` : "New contact message",
    confirmationSubject: "We've received your message",
    confirmationText:
      "Thanks for contacting Wi-Fi Pros — we've received your message and will get back to you shortly.",
  },
};

function formatLabel(fieldName) {
  if (FIELD_LABELS[fieldName]) return FIELD_LABELS[fieldName];
  const words = fieldName.split("_").join(" ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function formatValue(fieldName, value) {
  if (Array.isArray(value)) {
    return (
      value
        .map((v) => formatValue(fieldName, v))
        .filter((v) => v !== "(none)")
        .join(", ") || "(none)"
    );
  }
  if (value === undefined || value === null || value === "") return "(none)";
  // File uploads arrive as { filename, url, ... }
  if (typeof value === "object") {
    if (value.url) {
      return value.filename ? `${value.filename} (${value.url})` : value.url;
    }
    return Object.keys(value).length ? JSON.stringify(value) : "(none)";
  }
  return VALUE_LABELS[fieldName]?.[value] ?? String(value);
}

function buildEmailBody(data) {
  return Object.entries(data)
    .filter(([key]) => !SKIP_FIELDS.has(key))
    .map(([key, value]) => `${formatLabel(key)}: ${formatValue(key, value)}`)
    .join("\n");
}

async function sendEmail(postmarkToken, message) {
  const response = await fetch("https://api.postmarkapp.com/email", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Postmark-Server-Token": postmarkToken,
    },
    body: JSON.stringify({ MessageStream: "outbound", ...message }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(
      `Postmark request failed for ${message.To}:`,
      response.status,
      errorText,
    );
    return false;
  }
  return true;
}

export const handler = async (event) => {
  const { payload } = JSON.parse(event.body);
  const form = FORMS[payload.form_name];

  if (!form) {
    return { statusCode: 200, body: "Skipped: not a watched form" };
  }

  const data = payload.data;
  // The quote form has first/last name fields; the others have a single name field
  const name = (
    data.name || [data.first_name, data.last_name].filter(Boolean).join(" ")
  ).trim();
  const firstName = data.first_name || name.split(/\s+/)[0] || "there";

  const postmarkToken = process.env.POSTMARK_SERVER_TOKEN;
  const fromEmail = process.env.POSTMARK_FROM_EMAIL;
  const notifyEmail = process.env.NOTIFY_TO_EMAIL;

  if (!postmarkToken || !fromEmail || !notifyEmail) {
    console.error(
      "Missing POSTMARK_SERVER_TOKEN, POSTMARK_FROM_EMAIL or NOTIFY_TO_EMAIL env vars",
    );
    return { statusCode: 500, body: "Email not configured" };
  }

  const notifyOk = await sendEmail(postmarkToken, {
    From: fromEmail,
    To: notifyEmail,
    Subject: form.notifySubject(name),
    TextBody: buildEmailBody(data),
    // Reply goes straight to the customer
    ...(data.email && { ReplyTo: data.email }),
  });

  let confirmationOk = true;
  if (data.email) {
    confirmationOk = await sendEmail(postmarkToken, {
      From: fromEmail,
      To: data.email,
      Subject: form.confirmationSubject,
      TextBody: `Hi ${firstName},\n\n${form.confirmationText}\n\n${SIGNATURE}`,
    });
  }

  if (!notifyOk || !confirmationOk) {
    return { statusCode: 502, body: "Failed to send one or more emails" };
  }

  return { statusCode: 200, body: "Notifications sent" };
};
