import express from 'express';
import cors from 'cors';
import { api } from './routes.js';

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;

app.use(cors());
app.use(express.json());

app.use('/api', api);

// Manejo de rutas inexistentes
app.use((_req, res) => {
	res.status(404).json({ error: 'Not found' });
});

// Manejo de errores
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use(
	(
		err: unknown,
		_req: express.Request,
		res: express.Response,
		_next: express.NextFunction
	) => {
		console.error(err);
		res.status(500).json({ error: 'Internal Server Error' });
	}
);

app.listen(PORT, () => {
	console.log(`API running on http://localhost:${PORT}`);
});
