import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import Database from './Database.js';
import routes from './routes/index.js';

const db = await Database.init();
const app = express();

app.use(cors({
  origin: process.env.SITE_URL ?? 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

(await routes()).forEach(route => route({ app, db }));

app.get('/', (req, res) => {
  res.json({
    ok: true,
    uptime: process.uptime()
  });
});

const port = process.env.BACKEND_PORT ?? 5174;
const server = app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
});

async function close() {
  console.log(`Closing...`);
  server.close(async (err) => {
    try {
      await db.close();
      if (err) {
        console.error(err);
        process.exit(1);
      }
      process.exit(0);
    } catch (err2) {
      console.error(err2);
      process.exit(1);
    }
  });
}

process.on('SIGINT', close);
process.on('SIGTERM', close);