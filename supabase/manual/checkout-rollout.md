# Verified checkout rollout

Use a separate Supabase test project and Razorpay test credentials for staging. Keep this branch out of production until setup is complete.

1. Confirm that the deployed gift reader supports wm_gift_by_slug before applying secure_gift_links.sql. Verify an existing test link and signed-in gift creation.
2. Confirm user_profiles.id is a UUID primary key, existing profile RLS limits reads and inserts to the signed-in owner, and no separate column grants allow changes to billing fields. Reconcile existing premium accounts against billing records. The migration preserves existing premium accounts without a known end date. Set their premium_until from verified records.
3. Replace the former public email override with trusted Supabase app_metadata.wishmaker_admin set to boolean true only on the verified owner. Refresh the owner's session.
4. Configure SUPABASE_SECRET_KEY only on the server, alongside RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET and the existing public Supabase settings. Never expose the secret key in browser variables or source code.
5. Pause checkout and reconcile open orders before switching. Old callbacks have no stored order. Apply verified_checkout.sql and deploy this branch together. The old browser checkout cannot activate premium after permissions change.
6. Test full price and promo checkout, expired trials, renewal, owner access, duplicate confirmation and signed-in publishing. Confirm Razorpay capture settings. Enable production only after staging passes.

The callback checks captured status at verification time. Missed callbacks, late capture and later refunds require manual reconciliation until webhook support is added. Avoid charging a customer again while confirmation is pending.

Run local checks from the repository root after installing app dependencies with `npm ci`. Run `npm ci --prefix tests` and `npm test --prefix tests`. The tests use mock payments and an in-memory PostgreSQL database.
