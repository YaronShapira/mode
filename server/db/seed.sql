TRUNCATE
  stylist_messages,
  stylist_conversations,
  blocked_ips,
  honeypot_hits,
  order_discounts,
  order_items,
  orders,
  cart_items,
  carts,
  coupons,
  promotions,
  variants,
  products,
  categories,
  users
RESTART IDENTITY CASCADE;

-- Every seeded user logs in with the password Password123!
INSERT INTO users (full_name, email, password_hash, role, phone, address, show_in_purchase_feed) VALUES
  ('Admin User', 'admin@mode.test', '$2b$10$FwlWRCWObUNCVSqA9TVYbehZ7KcL9GTT8sAEITSgM/na6qZ5P5nLm', 'admin', NULL, NULL, false),
  ('Dana Levi', 'dana@mode.test', '$2b$10$FwlWRCWObUNCVSqA9TVYbehZ7KcL9GTT8sAEITSgM/na6qZ5P5nLm', 'customer', '050-1234567', 'Herzl 12, Tel Aviv', true),
  ('Noam Cohen', 'noam@mode.test', '$2b$10$FwlWRCWObUNCVSqA9TVYbehZ7KcL9GTT8sAEITSgM/na6qZ5P5nLm', 'customer', '052-7654321', 'Weizmann 3, Haifa', true),
  ('Maya Ben David', 'maya@mode.test', '$2b$10$FwlWRCWObUNCVSqA9TVYbehZ7KcL9GTT8sAEITSgM/na6qZ5P5nLm', 'customer', '054-1112233', 'Jaffa 40, Jerusalem', false),
  ('Itay Shapiro', 'itay@mode.test', '$2b$10$FwlWRCWObUNCVSqA9TVYbehZ7KcL9GTT8sAEITSgM/na6qZ5P5nLm', 'customer', '053-9998877', 'Rothschild 8, Rishon LeZion', true);

INSERT INTO categories (name, description) VALUES
  ('Shirts', 'T-shirts, button-downs and tees'),
  ('Pants', 'Jeans, trousers and cargo pants'),
  ('Hoodies', 'Hoodies and sweatshirts'),
  ('Jackets', 'Denim, puffer and tailored jackets'),
  ('Dresses', 'Summer, midi and knit dresses'),
  ('Shoes', 'Sneakers and boots'),
  ('Accessories', 'Belts, scarves and caps');

INSERT INTO products (category_id, name, description, price, gender, image_url, is_active, created_at) VALUES
  (1, 'Cotton T-shirt', 'Soft everyday cotton T-shirt', 79, 'unisex', 'https://picsum.photos/seed/mode-1/600/800', true, now() - interval '60 days'),
  (1, 'Button-down shirt', 'Crisp shirt for the office or an evening out', 129, 'men', 'https://picsum.photos/seed/mode-2/600/800', true, now() - interval '55 days'),
  (1, 'Linen shirt', 'Breathable linen for hot days', 149, 'men', 'https://picsum.photos/seed/mode-3/600/800', true, now() - interval '20 days'),
  (1, 'Striped tee', 'Classic navy stripes', 89, 'women', 'https://picsum.photos/seed/mode-4/600/800', true, now() - interval '40 days'),
  (1, 'Oversized tee', 'Relaxed fit heavyweight tee', 99, 'unisex', 'https://picsum.photos/seed/mode-5/600/800', true, now() - interval '5 days'),
  (2, 'Straight jeans', 'Straight fit mid-rise jeans', 189, 'women', 'https://picsum.photos/seed/mode-6/600/800', true, now() - interval '58 days'),
  (2, 'Slim jeans', 'Slim fit stretch denim', 199, 'men', 'https://picsum.photos/seed/mode-7/600/800', true, now() - interval '45 days'),
  (2, 'Linen pants', 'Light pants for summer', 149, 'unisex', 'https://picsum.photos/seed/mode-8/600/800', true, now() - interval '18 days'),
  (2, 'Tailored trousers', 'Sharp trousers with a pressed crease', 199, 'men', 'https://picsum.photos/seed/mode-9/600/800', true, now() - interval '30 days'),
  (2, 'Cargo pants', 'Utility pants with side pockets', 169, 'unisex', 'https://picsum.photos/seed/mode-10/600/800', true, now() - interval '9 days'),
  (3, 'Classic hoodie', 'Warm hoodie with a front pocket', 149, 'unisex', 'https://picsum.photos/seed/mode-11/600/800', true, now() - interval '50 days'),
  (3, 'Zip hoodie', 'Full zip hoodie', 169, 'unisex', 'https://picsum.photos/seed/mode-12/600/800', true, now() - interval '25 days'),
  (3, 'Crewneck sweatshirt', 'Cozy cotton crewneck', 139, 'women', 'https://picsum.photos/seed/mode-13/600/800', true, now() - interval '12 days'),
  (4, 'Denim jacket', 'Washed denim jacket', 249, 'unisex', 'https://picsum.photos/seed/mode-14/600/800', true, now() - interval '35 days'),
  (4, 'Puffer jacket', 'Insulated puffer for winter', 399, 'unisex', 'https://picsum.photos/seed/mode-15/600/800', true, now() - interval '70 days'),
  (4, 'Tailored blazer', 'Single-breasted blazer', 299, 'men', 'https://picsum.photos/seed/mode-16/600/800', true, now() - interval '22 days'),
  (5, 'Summer dress', 'Floral dress for warm evenings', 179, 'women', 'https://picsum.photos/seed/mode-17/600/800', true, now() - interval '15 days'),
  (5, 'Midi dress', 'Elegant midi dress', 229, 'women', 'https://picsum.photos/seed/mode-18/600/800', true, now() - interval '28 days'),
  (5, 'Knit dress', 'Fitted knit dress', 199, 'women', 'https://picsum.photos/seed/mode-19/600/800', true, now() - interval '3 days'),
  (6, 'White sneakers', 'Clean leather sneakers', 279, 'unisex', 'https://picsum.photos/seed/mode-20/600/800', true, now() - interval '42 days'),
  (6, 'Leather boots', 'Ankle boots in brown leather', 449, 'women', 'https://picsum.photos/seed/mode-21/600/800', true, now() - interval '65 days'),
  (6, 'Canvas sneakers', 'Low-top canvas sneakers', 189, 'men', 'https://picsum.photos/seed/mode-22/600/800', true, now() - interval '8 days'),
  (7, 'Leather belt', 'Full grain leather belt', 99, 'unisex', 'https://picsum.photos/seed/mode-23/600/800', true, now() - interval '33 days'),
  (7, 'Wool scarf', 'Soft wool scarf', 79, 'unisex', 'https://picsum.photos/seed/mode-24/600/800', true, now() - interval '48 days'),
  (7, 'Baseball cap', 'Cotton cap with a curved brim', 59, 'unisex', 'https://picsum.photos/seed/mode-25/600/800', true, now() - interval '2 days'),
  (1, 'Old logo tee', 'Retired design, hidden from the catalog', 49, 'unisex', 'https://picsum.photos/seed/mode-26/600/800', false, now() - interval '120 days');

INSERT INTO variants (product_id, size, color, stock_quantity) VALUES
  (1, 'S', 'white', 10),
  (1, 'M', 'white', 8),
  (1, 'L', 'white', 6),
  (1, 'M', 'black', 5),
  (1, 'L', 'black', 2),
  (2, 'M', 'light blue', 4),
  (2, 'L', 'light blue', 3),
  (2, 'L', 'white', 0),
  (3, 'M', 'beige', 6),
  (3, 'L', 'beige', 1),
  (4, 'S', 'navy', 7),
  (4, 'M', 'navy', 5),
  (5, 'M', 'gray', 9),
  (5, 'L', 'gray', 4),
  (5, 'XL', 'gray', 0),
  (6, '28', 'blue', 5),
  (6, '30', 'blue', 3),
  (6, '32', 'blue', 1),
  (7, '30', 'black', 6),
  (7, '32', 'black', 4),
  (7, '34', 'black', 2),
  (8, 'M', 'beige', 6),
  (8, 'L', 'beige', 3),
  (9, '32', 'gray', 4),
  (9, '34', 'gray', 2),
  (10, 'M', 'olive', 7),
  (10, 'L', 'olive', 0),
  (11, 'M', 'gray', 8),
  (11, 'L', 'gray', 5),
  (11, 'L', 'black', 0),
  (12, 'M', 'black', 6),
  (12, 'L', 'black', 4),
  (13, 'S', 'cream', 5),
  (13, 'M', 'cream', 3),
  (14, 'M', 'blue', 4),
  (14, 'L', 'blue', 2),
  (15, 'M', 'black', 3),
  (15, 'L', 'black', 1),
  (16, 'M', 'navy', 2),
  (16, 'L', 'navy', 2),
  (17, 'S', 'floral', 6),
  (17, 'M', 'floral', 4),
  (18, 'S', 'green', 3),
  (18, 'M', 'green', 0),
  (19, 'M', 'burgundy', 5),
  (20, '40', 'white', 6),
  (20, '42', 'white', 5),
  (20, '44', 'white', 2),
  (21, '37', 'brown', 3),
  (21, '38', 'brown', 1),
  (22, '42', 'navy', 4),
  (22, '43', 'navy', 0),
  (23, 'One size', 'brown', 12),
  (24, 'One size', 'gray', 15),
  (25, 'One size', 'black', 20),
  (26, 'M', 'white', 3);

INSERT INTO promotions (name, category_id, type, discount_percent, minimum_amount, priority, start_date, end_date, is_active) VALUES
  ('Buy one shirt, get one free', 1, 'buy_one_get_one', NULL, 0, 1, NULL, NULL, true),
  ('10% off orders over 200', NULL, 'percentage', 10, 200, 2, NULL, NULL, true),
  ('Winter sale: 20% off jackets', 4, 'percentage', 20, 0, 3, now() - interval '90 days', now() - interval '30 days', true),
  ('Black Friday: 30% off everything', NULL, 'percentage', 30, 0, 4, NULL, NULL, false);

INSERT INTO coupons (code, discount_percent, minimum_amount, is_stackable, start_date, end_date, is_active) VALUES
  ('STUDENT', 15, 0, false, NULL, NULL, true),
  ('WELCOME10', 10, 0, true, NULL, NULL, true),
  ('VIP25', 25, 500, false, NULL, NULL, true),
  ('SUMMER20', 20, 0, false, now() - interval '120 days', now() - interval '60 days', true),
  ('OLDCODE', 10, 0, true, NULL, NULL, false);

INSERT INTO carts (user_id) VALUES (2), (3);

INSERT INTO cart_items (cart_id, variant_id, quantity) VALUES
  (1, 4, 2),
  (1, 16, 1),
  (2, 46, 1);

INSERT INTO orders (user_id, coupon_id, status, subtotal, discount_amount, total_amount, shipping_address, shipping_city, postal_code, phone, created_at) VALUES
  (2, NULL, 'delivered', 347, 105.80, 241.20, 'Herzl 12', 'Tel Aviv', '6578901', '050-1234567', now() - interval '20 days'),
  (3, NULL, 'shipped', 348, 34.80, 313.20, 'Weizmann 3', 'Haifa', '3303211', '052-7654321', now() - interval '7 days'),
  (4, 2, 'processing', 179, 17.90, 161.10, 'Jaffa 40', 'Jerusalem', '9422101', '054-1112233', now() - interval '3 days'),
  (5, NULL, 'pending', 118, 0, 118, 'Rothschild 8', 'Rishon LeZion', '7525201', '053-9998877', now() - interval '1 day'),
  (2, NULL, 'cancelled', 399, 39.90, 359.10, 'Herzl 12', 'Tel Aviv', '6578901', '050-1234567', now() - interval '12 days'),
  (3, NULL, 'delivered', 358, 35.80, 322.20, 'Weizmann 3', 'Haifa', '3303211', '052-7654321', now() - interval '30 days'),
  (4, NULL, 'pending', 548, 54.80, 493.20, 'Jaffa 40', 'Jerusalem', '9422101', '054-1112233', now() - interval '2 hours');

INSERT INTO order_items (order_id, variant_id, product_name, size, color, quantity, unit_price) VALUES
  (1, 2, 'Cotton T-shirt', 'M', 'white', 2, 79),
  (1, 17, 'Straight jeans', '30', 'blue', 1, 189),
  (2, 20, 'Slim jeans', '32', 'black', 1, 199),
  (2, 28, 'Classic hoodie', 'M', 'gray', 1, 149),
  (3, 41, 'Summer dress', 'S', 'floral', 1, 179),
  (4, 55, 'Baseball cap', 'One size', 'black', 2, 59),
  (5, 37, 'Puffer jacket', 'M', 'black', 1, 399),
  (6, 47, 'White sneakers', '42', 'white', 1, 279),
  (6, 54, 'Wool scarf', 'One size', 'gray', 1, 79),
  (7, 49, 'Leather boots', '37', 'brown', 1, 449),
  (7, 53, 'Leather belt', 'One size', 'brown', 1, 99);

INSERT INTO order_discounts (order_id, promotion_id, coupon_id, description, amount) VALUES
  (1, 1, NULL, 'Buy one shirt, get one free', 79),
  (1, 2, NULL, '10% off orders over 200', 26.80),
  (2, 2, NULL, '10% off orders over 200', 34.80),
  (3, NULL, 2, 'Coupon WELCOME10', 17.90),
  (5, 2, NULL, '10% off orders over 200', 39.90),
  (6, 2, NULL, '10% off orders over 200', 35.80),
  (7, 2, NULL, '10% off orders over 200', 54.80);

INSERT INTO honeypot_hits (ip, path, user_agent, created_at) VALUES
  ('203.0.113.10', '/.env', 'curl/8.4.0', now() - interval '2 days'),
  ('203.0.113.10', '/admin.php', 'curl/8.4.0', now() - interval '2 days' + interval '1 minute'),
  ('198.51.100.24', '/wp-login.php', 'Mozilla/5.0 (compatible; vulnerability scanner)', now() - interval '5 hours'),
  ('198.51.100.77', '/api/auth/register', 'python-requests/2.31', now() - interval '30 minutes');

INSERT INTO blocked_ips (ip, reason, blocked_until) VALUES
  ('203.0.113.10', 'Trap route /.env', now() - interval '1 day'),
  ('198.51.100.24', 'Trap route /wp-login.php', now() + interval '19 hours'),
  ('198.51.100.77', 'Hidden form field filled', now() + interval '23 hours');

INSERT INTO stylist_conversations (user_id, title, created_at) VALUES
  (2, 'Summer wedding look', now() - interval '1 day'),
  (2, 'Beach outfit', now() - interval '3 days'),
  (3, 'Office casual', now() - interval '2 days');

INSERT INTO stylist_messages (conversation_id, role, content, created_at) VALUES
  (1, 'user', '{"text": "I need a look for a summer wedding, under 400, size M."}', now() - interval '1 day'),
  (1, 'assistant', '{"text": "A light linen shirt with tailored trousers keeps you cool and sharp.", "outfit": {"items": [{"variant_id": 9, "reason": "Breathable linen for a hot evening"}, {"variant_id": 24, "reason": "Tailored trousers dress the look up"}], "total": 348}}', now() - interval '1 day' + interval '10 seconds'),
  (1, 'user', '{"text": "Can you change the shirt to something darker?"}', now() - interval '1 day' + interval '2 minutes'),
  (1, 'assistant', '{"text": "Swapped in a black cotton tee for a darker, simpler look.", "outfit": {"items": [{"variant_id": 4, "reason": "Black tee, darker and easy to pair"}, {"variant_id": 24, "reason": "Kept the tailored trousers"}], "total": 278}}', now() - interval '1 day' + interval '2 minutes 10 seconds'),
  (2, 'user', '{"text": "Something light for the beach, size M, up to 250."}', now() - interval '3 days'),
  (2, 'assistant', '{"text": "An oversized tee with linen pants is relaxed and light.", "outfit": {"items": [{"variant_id": 13, "reason": "Relaxed fit for the beach"}, {"variant_id": 22, "reason": "Linen pants stay cool in the sun"}], "total": 248}}', now() - interval '3 days' + interval '10 seconds'),
  (3, 'user', '{"text": "Smart casual for the office, size L, under 500."}', now() - interval '2 days'),
  (3, 'assistant', '{"text": "A light blue button-down with slim black jeans works for most offices.", "outfit": {"items": [{"variant_id": 7, "reason": "A crisp shirt that looks put together"}, {"variant_id": 20, "reason": "Slim black jeans keep it casual"}], "total": 328}}', now() - interval '2 days' + interval '10 seconds');
