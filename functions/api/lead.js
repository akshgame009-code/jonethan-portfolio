
export async function onRequestPost(context) {
  try {
    const data = await context.request.json();

    const name = String(data.name || "").trim();
    const phone = String(data.phone || "").trim();
    const service = String(data.service || "").trim();
    const details = String(data.details || "").trim();

    if (!name || !phone || !service || !details) {
      return Response.json(
        { success: false, message: "Please complete all fields." },
        { status: 400 }
      );
    }

    const response = await fetch(context.env.APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({
        name,
        phone,
        service,
        details,
        token: context.env.LEAD_SECRET
      })
    });

    const result = await response.json();

    if (!result.success) {
      return Response.json(
        { success: false, message: "Unable to save your enquiry." },
        { status: 502 }
      );
    }

    return Response.json({ success: true });

  } catch (error) {
    console.error("Lead submission error:", error);
    return Response.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
