import { app } from './app.ts';

const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
  console.info(`Server listening on http://localhost:${port}`);
});
