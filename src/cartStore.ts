import type { Product } from './data';

/**
 * Carrito en memoria (proceso actual).
 * Suficiente para la prueba técnica.
 */
class CartStore {
	private items: Product[] = [];

	getAll() {
		return this.items;
	}

	add(product: Product) {
		this.items.push(product);
	}

	clear() {
		this.items = [];
	}
}

export const cartStore = new CartStore();
