const form = document.getElementById("imageForm");
const input = document.getElementById("image_url");
const statusEl = document.getElementById("status");
const submitBtn = form?.querySelector("button[type='submit']");
const apiMeta = document.querySelector('meta[name="imgsend-api"]');
const endpoint = apiMeta?.content || "/api/save-image";

function setStatus(message, type) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = type ? `status ${type}` : "status";
}

form?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const value = input.value.trim();
    if (!value) {
        setStatus("Please paste an image URL first.", "error");
        return;
    }
    if (value.length > 2048) {
        setStatus("That link is too long.", "error");
        return;
    }

    let parsed;
    try {
        parsed = new URL(value);
    } catch {
        setStatus("That doesn't look like a valid link.", "error");
        return;
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        setStatus("Please use an http:// or https:// link.", "error");
        return;
    }

    if (submitBtn) submitBtn.disabled = true;
    setStatus("Checking...", "info");

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: parsed.toString() })
        });
        const data = await response.json().catch(() => ({}));

        if (response.ok && data.ok) {
            const name = data.filename ? ` Saved as ${data.filename}.` : "";
            setStatus(`Sent!${name}`, "success");
            form.reset();
        } else {
            setStatus(data.error || "Could not save that link.", "error");
        }
    } catch {
        setStatus("Could not reach the server. Try again later.", "error");
    } finally {
        if (submitBtn) submitBtn.disabled = false;
    }
});
