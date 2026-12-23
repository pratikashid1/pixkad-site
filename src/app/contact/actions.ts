"use server";

export type ContactState = {
  ok: boolean;
  message?: string;
  fields: {
    name: string;
    email: string;
    storeUrl: string;
    budget: string;
    message: string;
  };
  errors: {
    name?: string;
    email?: string;
    storeUrl?: string;
    budget?: string;
    message?: string;
  };
};

export async function submitContact(
  _previousState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const fields = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    storeUrl: String(formData.get("storeUrl") || "").trim(),
    budget: String(formData.get("budget") || "").trim(),
    message: String(formData.get("message") || "").trim(),
  };

  if (String(formData.get("website") || "").trim()) {
    return {
      ok: false,
      message: "Your message was not sent.",
      fields: { name: "", email: "", storeUrl: "", budget: "", message: "" },
      errors: {},
    };
  }

  const errors: ContactState["errors"] = {};
  if (!fields.name) errors.name = "Please enter your name.";
  if (!fields.email) {
    errors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (fields.storeUrl) {
    try {
      const url = new URL(fields.storeUrl);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch {
      errors.storeUrl = "Please enter a complete http or https store URL.";
    }
  }
  if (!fields.budget) errors.budget = "Please select a budget.";
  if (!fields.message) errors.message = "Please tell us about your project.";

  if (Object.keys(errors).length) {
    return {
      ok: false,
      message: "Please check the highlighted fields.",
      fields,
      errors,
    };
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    return {
      ok: false,
      message: "Your message was not sent.",
      fields,
      errors: {},
    };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(fields),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        ok: false,
        message: "Your message was not sent.",
        fields,
        errors: {},
      };
    }

    return {
      ok: true,
      message: "Thanks. Your message has been sent.",
      fields: { name: "", email: "", storeUrl: "", budget: "", message: "" },
      errors: {},
    };
  } catch {
    return {
      ok: false,
      message: "Your message was not sent.",
      fields,
      errors: {},
    };
  }
}
