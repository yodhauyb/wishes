import {checkout} from '../checkout';
import {validatePaymentVerification} from 'razorpay/dist/utils/razorpay-utils';

export async function POST(req: Request) {
  const fail = (status:number) => Response.json({success:false},{status});
  try {
    const session = await checkout(req);
    if (!session) return fail(401);
    const {db,uid,gateway,key_secret} = session;
    const {razorpay_order_id:orderId,razorpay_payment_id:paymentId,razorpay_signature:signature}
      = await req.json().catch(()=>null) ?? {};
    if (typeof orderId !== 'string' || !/^order_[a-zA-Z0-9]+$/.test(orderId) ||
        typeof paymentId !== 'string' || !/^pay_[a-zA-Z0-9]+$/.test(paymentId) ||
        typeof signature !== 'string' || !/^[a-f0-9]{64}$/.test(signature)) return fail(400);
    const {data:order,error} = await db.from('wm_orders').select('order_id,amount')
      .eq('owner',uid).eq('order_id',orderId).maybeSingle();
    if (error) return fail(503);
    if (!order || !validatePaymentVerification({order_id:order.order_id,payment_id:paymentId},signature,key_secret))
      return fail(400);
    const payment = await gateway.payments.fetch(paymentId);
    if (payment.id !== paymentId || payment.order_id !== order.order_id ||
        payment.status !== 'captured' || payment.currency !== 'INR' ||
        Number(payment.amount) !== order.amount || Number(payment.amount_refunded) !== 0) return fail(409);
    const activated = await db.rpc('wm_activate_order',{p_order:order.order_id,p_owner:uid,p_payment:paymentId});
    if (activated.error || !activated.data) return fail(503);
    return Response.json({success:true,until:activated.data});
  } catch {
    return fail(503);
  }
}
