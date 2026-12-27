import {createClient} from '@supabase/supabase-js';
import Razorpay from 'razorpay';

export async function checkout(request: Request) {
  const bearer = request.headers.get('authorization')?.match(/^Bearer (\S+)$/i);
  if (!bearer) return null;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;
  if (!url || !secret || !key_id || !key_secret) throw Error('Missing checkout configuration');
  const db = createClient(url, secret, {auth:{persistSession:false, autoRefreshToken:false}});
  const {data:{user},error} = await db.auth.getUser(bearer[1]);
  if (error || !user) return null;
  return {db, uid:user.id, gateway:new Razorpay({key_id,key_secret}), key_id, key_secret};
}
