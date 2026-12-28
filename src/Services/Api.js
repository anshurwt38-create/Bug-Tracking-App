// async function request(url, method = 'GET', body) {
//   const res = await fetch(url, {
//     method,
//     headers: body ? { 'Content-Type': 'application/json' } : undefined,
//     body: body ? JSON.stringify(body) : undefined,
//   });
//     if (!res.ok) {
//     const data = await res.json().catch(() => ({}));
//     throw new Error(data.error || `Request failed (${res.status})`);
//   }

// export const getBugs = () => request('/api/bugs');
// export const getBug = (id) => request(`/api/bugs/${id}`);
// export const createBug = (bug) => request('/api/bugs', 'POST', bug);
// export const updateStatus = (id, status) => request(`/api/bugs/${id}`, 'PATCH', { status });
// export const removeBug = (id) => request(`/api/bugs/${id}`, 'DELETE');
async function request(url, method = 'GET', body) {
  const res = await fetch(url, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `Request failed (${res.status})`);
  }

  return res.status === 204 ? null : res.json();
}

export const getBugs = () => request('/api/bugs');
export const getBug = (id) => request(`/api/bugs/${id}`);
export const createBug = (bug) => request('/api/bugs', 'POST', bug);
export const updateStatus = (id, status) => request(`/api/bugs/${id}`, 'PATCH', { status });
export const removeBug = (id) => request(`/api/bugs/${id}`, 'DELETE');