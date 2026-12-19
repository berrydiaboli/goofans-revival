/**
 * @param {string} path 
 * @param {Object} options
 * @returns {*}
 */
export async function request(path, options = {}) {
    const headers = options.headers ?? {};

    if (options.body && !(options.body instanceof FormData)) {
        options.body = JSON.stringify(options.body);
        headers['Content-Type'] = 'application/json';
    }

    const res = await fetch(path, {
        credentials: 'include',
        ...options,
        headers,
    });

    let data = await res.text();
    if (data !== "") data = JSON.parse(data);
    if (!res.ok) {
        throw new Error(data?.error ?? `Request failed (${res.status})`);
    }

    return data;
}