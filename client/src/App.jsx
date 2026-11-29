import { useEffect, useState } from 'react';

function App() {
  const [serverStatus, setServerStatus] = useState('בודק חיבור לשרת...');

  useEffect(() => {
    fetch('/api/health')
      .then(response => response.json())
      .then(body => setServerStatus(`השרת עונה: ${body.status}`))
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
