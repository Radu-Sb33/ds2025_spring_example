
export async function fetchFunction(url, token, options = {}) {
    if (!token) throw new Error("Token is required on server.");

    const fetchOptions = {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...options.headers,
        },
        ...options,
    };

    if (options.body && typeof options.body !== 'string') {
        fetchOptions.body = JSON.stringify(options.body);
    }

    const response = await fetch(url, fetchOptions);

    const rawText = await response.text();
    if (!rawText.trim()) return null;

    try {
        const json = JSON.parse(rawText);
        console.log("RESPONSE.json:", json);
        return json;
    } catch (error) {
        console.error("JSON invalid:", error);
        return null;
    }

}

