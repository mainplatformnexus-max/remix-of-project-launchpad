import { databaseClient } from './database.server';
import { cardOrderId } from './card-order-record';
import { requireCardOrder } from './whop-card.rules';
import type { JsonValue } from './database-rules';

export type CardOrder = Record<string, JsonValue>;
async function buyer(idToken: string) {
  const { verifyUploader } = await import('./r2-upload.server');
  const who = await verifyUploader(new Request('https://local/', { headers: { authorization: `Bearer ${idToken}` } }));
  if (!who) throw new Error('Please sign in again.');
  return who.uid;
}
export async function readStoredCardOrder(uid: string, txId: string): Promise<CardOrder | null> {
  const { data, error } = await databaseClient(true).from('firebase_subscriptions').select('user_id,data').eq('id', cardOrderId(txId)).maybeSingle();
  if (error) throw new Error('Could not read your card payment. Please try again.');
  if (!data) return null;
  if (data.user_id !== uid) throw new Error('Payment not found for this account.');
  return { ...(data.data as CardOrder), id: txId, database_card_order: true };
}
export async function readBuyerCardOrder(idToken: string, txId: string) {
  return readStoredCardOrder(await buyer(idToken), txId);
}
/** Insert-only: retries cannot replace the saved price, owner or entitlement. */
export async function saveBuyerCardOrder(idToken: string, input: CardOrder) {
  const uid = await buyer(idToken);
  const txId = String(input['id']);
  const existing = await readStoredCardOrder(uid, txId);
  if (existing) return existing;
  requireCardOrder(input, uid);
  const order = { ...input, status: 'pending', method: 'card', database_card_order: true };
  const { error } = await databaseClient(true).from('firebase_subscriptions').upsert({ id: cardOrderId(txId), user_id: uid, data: order }, { onConflict: 'id', ignoreDuplicates: true });
  if (error) throw new Error('Could not save your card payment. Please try again.');
  const saved = await readStoredCardOrder(uid, txId);
  if (!saved) throw new Error('Card payment was not saved.');
  return saved;
}
export async function completeBuyerCardOrder(idToken: string, txId: string) {
  const uid = await buyer(idToken);
  const order = await readStoredCardOrder(uid, txId);
  if (!order) return false;
  const { whopPaymentState } = await import('./whop.server');
  const state = await whopPaymentState(txId);
  if (state.state !== 'paid') throw new Error('Card payment has not been confirmed yet.');
  const { error } = await databaseClient(true).from('firebase_subscriptions').update({ data: { ...order, status: 'completed', completed_at: new Date().toISOString(), note: `Card payment ${state.paymentId}` } }).eq('id', cardOrderId(txId)).eq('user_id', uid);
  if (error) throw new Error('Could not save the confirmed payment.');
  return true;
}