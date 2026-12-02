const base = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export async function api(path, method = 'GET', body) {
    const r = await fetch(base + path, {
        method,
        headers: {
            'Content-Type': 'application/json'
        },
        ...(body ? { body: JSON.stringify(body) } : {})
    });

    const data = await r.json();

    if (!r.ok) {
        throw new Error(data.error || data.message || 'Sikertelen művelet');
    }

    return data;
}