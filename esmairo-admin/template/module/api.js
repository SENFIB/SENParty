// ESMAIRO_SAMPLE_ONLY — replace this file with the actual project implementation.
// Example only. Replace these paths, checks and output fields with YOUR API contract.
import { requireThat } from '../../worker/security.js';

export async function verify(api) {
  const profile = await api.get('/api/admin/me');
  return profile?.admin === true;
}

export async function handle(action, input, api) {
  if (action === 'products') {
    const { products } = await api.get('/api/admin/products');
    requireThat(Array.isArray(products), 'incompatible', 502);
    return products.map(({ id, name, published }) => {
      requireThat(Number.isSafeInteger(id) && typeof name === 'string' && typeof published === 'boolean', 'incompatible', 502);
      return { id, name, published };
    });
  }
  requireThat(action === 'publish' && Number.isSafeInteger(input.id) && typeof input.published === 'boolean');
  const result = await api.post('/api/admin/publish', { id: input.id, published: input.published });
  requireThat(result.ok === true, 'rejected', 422);
  return { ok: true };
}
