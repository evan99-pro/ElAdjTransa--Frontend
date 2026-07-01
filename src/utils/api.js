

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

const refreshAccessToken = async () => {
  const refresh = localStorage.getItem('refresh');

  if (!refresh) {
    localStorage.clear();
    window.location.href = '/login';
    return null;
  }

  try {
    const response = await fetch(`https://eladjtransa-backend.onrender.com/api/token/refresh/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh }),
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem('access', data.access);
      return data.access;
    } else {
      localStorage.clear();
      window.location.href = '/login';
      return null;
    }
  } catch (error) {
    console.error('Erreur refresh token:', error);
    return null;
  }
};

//   FONCTION  À UTILISER PARTOUT
const apiFetch = async (url, options = {}) => {
  let token = localStorage.getItem('access');

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    let response = await fetch(`https://eladjtransa-backend.onrender.com${url}`, {
      ...options,
      headers,
    });

    // Si 401 => token expiré
    if (response.status === 401 && token) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(newToken => {
          headers['Authorization'] = `Bearer ${newToken}`;
          return fetch(`https://eladjtransa-backend.onrender.com${url}`, { ...options, headers });
        });
      }

      isRefreshing = true;
      const newToken = await refreshAccessToken();
      isRefreshing = false;

      if (!newToken) {
        processQueue('Session expirée', null);
        return Promise.reject('Session expirée');
      }

      processQueue(null, newToken);

      headers['Authorization'] = `Bearer ${newToken}`;
      response = await fetch(`https://eladjtransa-backend.onrender.com${url}`, { ...options, headers });
    }

    return response;
  } catch (error) {
    console.error('API Fetch Error:', error);
    throw error;
  }
};

export default apiFetch;