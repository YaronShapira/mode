import { useEffect, useState } from 'react';

interface HealthResponse {
  status: string;
  database: 'up' | 'down';
}

function App() {
  const [serverStatus, setServerStatus] = useState('Checking the server...');

  useEffect(() => {
    fetch('/api/health')
      .then(async response => response.json() as Promise<HealthResponse>)
      .then(health => setServerStatus(`Server: ${health.status} · Database: ${health.database}`))
      .catch(() => setServerStatus('No connection to the server'));
  }, []);

  return (
    <main>
      <h1>Mode</h1>
      <p>{serverStatus}</p>
    </main>
  );
}

export default App;
