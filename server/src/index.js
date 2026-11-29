import express from 'express';

const app = express();
const port = process.env.PORT ?? 3000;

app.use(express.json());

app.get('/api/health', (request, response) => {
  response.json({ status: 'ok' });
});

app.listen(port, () => {
  console.info(`Server listening on http://localhost:${port}`);
});
