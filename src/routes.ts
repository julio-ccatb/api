import { Router } from 'express';
import { z } from 'zod';
import { PRODUCTS } from './data';
import { cartStore } from './cartStore';

export const api = Router();

/** GET /products -> lista estática */
api.get('/products', (_req, res) => {
	res.json(PRODUCTS);
});

/** Zod schema para POST /cart */
const AddToCartSchema = z.object({
	id: z.number().int().positive(),
});

/** POST /cart -> agrega por id */
api.post('/cart', (req, res, next) => {
	const parse = AddToCartSchema.safeParse(req.body);
	if (!parse.success) {
		return res.status(400).json({
			error: 'Invalid body',
			details: parse.error.flatten(),
		});
	}

	const { id } = parse.data;
	const product = PRODUCTS.find((p) => p.id === id);
	if (!product) {
		return res.status(404).json({ error: 'Product not found' });
	}

	cartStore.add(product);
	res.json({ ok: true, items: cartStore.getAll() });
});

/** GET /cart -> carrito actual */
api.get('/cart', (_req, res) => {
	res.json({ items: cartStore.getAll() });
});
