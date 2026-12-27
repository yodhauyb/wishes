import {checkout} from '../checkout';

export async function POST(req: Request) {
  try {
    const session = await checkout(req);
    if (!session) return Response.json({error:'Sign in again'},{status:401});
    const {db,uid,gateway,key_id} = session;
    const body = await req.json().catch(()=>null);
    if (typeof body?.promoCode !== 'string') return Response.json({error:'Refresh checkout'},{status:400});
    const code = body.promoCode.trim().toUpperCase();
    if (code && code !== 'YODHAAI') return Response.json({error:'Invalid code'},{status:400});
    const amount = code ? 2450 : 4900;
    const {data:profile,error} = await db.from('user_profiles').select('id,premium_until').eq('id',uid).single();
    if (error || !profile) return Response.json({error:'Profile unavailable'},{status:503});
    const order = await gateway.orders.create({amount,currency:'INR',receipt:crypto.randomUUID()});
    const saved = await db.from('wm_orders').insert({order_id:order.id,owner:uid,amount});
    if (saved.error) throw Error('Could not save order');
    return Response.json({orderId:order.id,amount,currency:'INR',key:key_id});
  } catch {
    return Response.json({error:'Checkout unavailable'},{status:503});
  }
}
