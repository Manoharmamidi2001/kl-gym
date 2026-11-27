import { contact, enquiryEndpoint } from "@/data/gymData";

// Single integration point for enquiries.
// 1. If NEXT_PUBLIC_ENQUIRY_ENDPOINT is set, POST JSON to it.
// 2. Otherwise, if a WhatsApp number is configured, open a prefilled chat.
// 3. Otherwise, throw: nothing is sent and the UI shows an error.
export async function submitEnquiry(values) {
  if (enquiryEndpoint) {
    const res = await fetch(enquiryEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) throw new Error("The server could not accept your enquiry.");
    return { mode: "sent" };
  }

  if (contact.whatsappNumber) {
    const text = [
      "New KL FITNESS enquiry",
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      values.email ? `Email: ${values.email}` : null,
      `Membership: ${values.plan || "Not sure yet"}`,
      values.message ? `Message: ${values.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    return { mode: "whatsapp" };
  }

  throw new Error(
    "Enquiries are not set up yet. Please contact the gym directly.",
  );
}
