export function fetchData(url, callback, method = 'GET', body, token) {
    const headers = { 'Accept': 'application/json' };
    const BASE_URL = import.meta.env.VITE_API_URL

    if (body) headers['Content-Type'] = 'application/json';
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const options = { method, headers };
    if (body) options.body = JSON.stringify(body);

    return fetch(BASE_URL+url, options)
        .then(res => {
            if (!res.ok) {
                // Turn HTTP errors into a rejected promise with status + body
                return res.json()
                    .catch(() => ({}))
                    .then(errBody => Promise.reject({ status: res.status, error: errBody.error }));
            }
            if (res.status === 204) return null;   // no content
            return res.json();
        })
        .then(data => callback(data))
        .catch(err => {
            if (err.status) {
                console.log(`Error ${err.status}: ${err.error ?? 'Unknown error'}`);
            } else {
                console.log('Network error');
            }
            throw err;
        });
}