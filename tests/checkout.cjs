// Run using npm test --prefix tests. No outbound requests.
const assert=require('node:assert/strict');
const {createHmac}=require('node:crypto');
const {test}=require('node:test');
const mock=require.resolve('../app/api/checkout.ts');
let session;
require.cache[mock]={loaded:true,exports:{checkout:async()=>session}};
const create=require('../app/api/create-order/route.ts').POST;
const verify=require('../app/api/verify-payment/route.ts').POST;
const request=body=>new Request('https://example.invalid',{method:'POST',body:JSON.stringify(body)});
test('server pricing, order ownership, signature and capture',async()=>{
  assert.equal((await create(request({}))).status,401);
  assert.equal((await verify(request({}))).status,401);
  const key_secret='fixture';
  const payment={order_id:'order_a',id:'pay_b',amount:2450,status:'captured',currency:'INR',amount_refunded:0};
  let saved,activated=0;
  const db={
    from(){return this},select(){return this},eq(){return this},
    single:async()=>({data:{id:'fixture'}}),
    insert:async row=>{saved=row;return {}},
    maybeSingle:async()=>({data:saved}),
    rpc:async()=>{activated++;return {data:'2028-01-01'}}
  };
  session={db,uid:'fixture',key_secret,gateway:{
    orders:{create:async()=>({id:'order_a'})},payments:{fetch:async()=>payment}
  }};
  assert.equal((await create(request({promoCode:'invalid'}))).status,400);
  await create(request({promoCode:'',isPromoApplied:true}));
  assert.equal(saved.amount,4900);
  await create(request({promoCode:'yodhaai'}));
  assert.equal(saved.amount,2450);
  assert.equal(saved.owner,'fixture');
  const callback={razorpay_order_id:'order_a',razorpay_payment_id:'pay_b',
    razorpay_signature:createHmac('sha256',key_secret).update('order_a|pay_b').digest('hex')};
  const order=saved;
  saved=null;
  assert.equal((await verify(request(callback))).status,400);
  saved=order;
  assert.equal((await verify(request({...callback,razorpay_signature:'0'.repeat(64)}))).status,400);
  for(const [key,value] of Object.entries({amount:4900,order_id:'order_c',currency:'USD',amount_refunded:1,status:'authorized'})){
    const old=payment[key];payment[key]=value;
    assert.equal((await verify(request(callback))).status,409);
    payment[key]=old;
  }
  assert.equal(activated,0);
  assert.equal((await verify(request(callback))).status,200);
  assert.equal(activated,1);
});
