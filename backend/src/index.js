import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors({
  origin: process.env.SITE_URL ?? 'http://localhost:5173',
  credentials: true
}));

app.get('/', (req, res) => {
  res.json({
    ok: true,
    uptime: process.uptime()
  });
});

const port = process.env.BACKEND_PORT ?? 5174;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
});