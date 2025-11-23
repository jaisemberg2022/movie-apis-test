import 'dotenv/config';
import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import routes from './routes/index.js';
import errorHandler from './middlewares/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/home', (_req, res) => {
	res.json({ ok: true, service: 'movies-api', env: process.env.NODE_ENV });
});

app.use('/api', routes);

//control de errores

app.use(errorHandler);

export default app;
