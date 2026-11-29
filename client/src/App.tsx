import { useEffect, useState } from 'react';

interface HealthResponse {
  status: string;
  database: 'up' | 'down';
}

function App() {
  const [serverStatus, setServerStatus] = useState('בודק חיבור לשרת...');

  useEffect(() => {
    fetch('/api/health')
      .then(response => response.json() as Promise<HealthResponse>)
      .then(health => setServerStatus(`השרת עונה: ${health.status} · בסיס נתונים: ${health.database}`))
      .catch(() => setServerStatus('אין חיבור לשרת'));
  }, []);

  return (
    <main>
      <h1>Mode</h1>
      <p>{serverStatus}</p>
    </main>
  );
}

export default App;
