// src/api/email.ts

export interface SendEmailPayload {
	recipients: string[];
	subject: string;
	message: string;
	templateName?: string;
	requestedBy?: string;
}

const BASE_URL = "https://job-api.addispages.com/api/email";

// ----------------------
// AUTH HEADERS
// ----------------------
function authHeaders() {
	const token = localStorage.getItem("authToken");

	if (!token) return { "Content-Type": "application/json" };

	return {
		"Content-Type": "application/json",
		Authorization: `Bearer ${token}`,
		"x-access-token": token,
		"X-Authorization": `Bearer ${token}`,
		"X-Auth-Token": token,
	};
}

// ----------------------
// SEND EMAIL (SYNC)
// ----------------------
export async function sendEmail(payload: SendEmailPayload) {
	const res = await fetch(`${BASE_URL}/send`, {
		method: "POST",
		headers: authHeaders(),
		body: JSON.stringify(payload),
	});

	if (!res.ok) {
		const text = await res.text().catch(() => "");
		throw new Error(`Failed to send email: ${res.status} → ${text}`);
	}

	return res.json();
}

// ----------------------
// SEND EMAIL (ASYNC)
// ----------------------
export async function sendEmailAsync(payload: SendEmailPayload) {
	const res = await fetch(`${BASE_URL}/send-async`, {
		method: "POST",
		headers: authHeaders(),
		body: JSON.stringify(payload),
	});

	if (!res.ok) {
		const text = await res.text().catch(() => "");
		throw new Error(`Failed to send async email: ${res.status} → ${text}`);
	}

	return res.json();
}

// ----------------------
// GET STATISTICS
// ----------------------
export async function getEmailStats() {
	const res = await fetch(`${BASE_URL}/statistics`, {
		headers: authHeaders(),
	});

	const text = await res.text(); // ← read raw
	console.log("STATS RAW RESPONSE:", res.status, text);

	if (!res.ok) throw new Error("Failed to load stats " + res.status);

	return JSON.parse(text);
}

// ----------------------
// HEALTH CHECK
// ----------------------
export async function getEmailHealth() {
	const res = await fetch(`${BASE_URL}/health`, {
		headers: authHeaders(),
	});

	const text = await res.text(); // 🔥 capture raw response
	console.log("HEALTH RAW RESPONSE:", res.status, text);

	if (!res.ok) {
		throw new Error(`Failed to load health (${res.status})`);
	}

	return text;
}
