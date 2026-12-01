const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

function kvHeaders() {
    return { Authorization: `Bearer ${KV_TOKEN}` };
}

function getFilename(url) {
    const lastPart = url.pathname.split("/").filter(Boolean).pop() || "";
    try {
        return decodeURIComponent(lastPart) || url.hostname;
    } catch {
        return lastPart || url.hostname;
    }
}

export default async function handler(req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.status(204).end();
    }
    if (req.method !== "POST") {
        return res.status(405).json({ ok: false, error: "Method not allowed." });
    }

    if (!KV_URL || !KV_TOKEN) {
        return res.status(500).json({ ok: false, error: "Vercel KV is not connected yet." });
    }

    let rawUrl;
    try {
        rawUrl = typeof req.body === "string" ? JSON.parse(req.body).url : req.body?.url;
    } catch {
        return res.status(400).json({ ok: false, error: "Invalid request." });
    }

    if (typeof rawUrl !== "string") {
        return res.status(400).json({ ok: false, error: "Please provide an image URL." });
    }

    const value = rawUrl.trim();
    if (!value || value.length > 2048) {
        return res.status(400).json({ ok: false, error: "That link is empty or too long." });
    }

    let url;
    try {
        url = new URL(value);
    } catch {
        return res.status(400).json({ ok: false, error: "That doesn't look like a valid link." });
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") {
        return res.status(400).json({ ok: false, error: "Please use an http:// or https:// link." });
    }

    const filename = getFilename(url);
    const key = `imgsend:${filename}`;
    const base = KV_URL.replace(/\/$/, "");

    try {
        const check = await fetch(`${base}/get/${encodeURIComponent(key)}`, {
            headers: kvHeaders()
        });
        if (!check.ok) {
            return res.status(500).json({ ok: false, error: "Could not check the database right now." });
        }
        const existing = await check.json();
        if (existing.result !== null && existing.result !== undefined) {
            return res.status(409).json({ ok: false, error: `"${filename}" has already been sent.` });
        }

        const save = await fetch(
            `${base}/set/${encodeURIComponent(key)}/${encodeURIComponent(url.toString())}`,
            { method: "POST", headers: kvHeaders() }
        );
        if (!save.ok) {
            return res.status(500).json({ ok: false, error: "Could not save that link right now." });
        }

        return res.status(200).json({ ok: true, filename });
    } catch {
        return res.status(500).json({ ok: false, error: "Could not reach the database right now." });
    }
}
