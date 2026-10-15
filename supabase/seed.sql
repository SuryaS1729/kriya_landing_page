insert into public.contributors
  (name, twitter_handle, payment_id, order_id, display_consent)
values
  ('Rohan', null, 'seed_rohan_001', 'seed_order_rohan_001', true),
  ('Vineet', null, 'seed_vineet_002', 'seed_order_vineet_002', true),
  ('Surya', null, 'seed_surya_003', 'seed_order_surya_003', true)
on conflict (payment_id) do nothing;
