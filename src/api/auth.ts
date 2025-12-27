export async function login(principal: string, password: string) {
	const res = await fetch("https://job-api.addispages.com/api/v1/auth/login", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ principal, password }),
	});

	if (!res.ok) throw new Error("Login failed");

	const data = await res.json();
	localStorage.setItem("authToken", data.access_token);
	return data;
}
