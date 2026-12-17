import 'dotenv/config';
import express from 'express';

const app = express()

app.get('/', (req, res) => {
  res.json({
    uptime: process.uptime()
  });
});

const port = process.env.BACKEND_PORT ?? 5174;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
});