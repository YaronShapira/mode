TRUNCATE categories, products, variants, promotions, coupons RESTART IDENTITY CASCADE;

INSERT INTO categories (name, description) VALUES
  ('Shirts', 'Short and long sleeve shirts'),
  ('Pants', 'Jeans and trousers'),
  ('Hoodies', 'Hoodies and sweatshirts');

INSERT INTO products (category_id, name, description, price, gender) VALUES
  (1, 'Cotton T-shirt', 'Basic cotton T-shirt', 79, 'unisex'),
  (1, 'Button-down shirt', 'Shirt for an evening out', 129, 'men'),
  (2, 'Straight jeans', 'Straight fit jeans', 189, 'women'),
  (2, 'Linen pants', 'Light pants for summer', 149, 'unisex'),
  (3, 'Hoodie', 'Warm hoodie with a front pocket', 149, 'unisex');

INSERT INTO variants (product_id, size, color, stock_quantity) VALUES
  (1, 'S', 'white', 10),
  (1, 'M', 'white', 8),
  (1, 'M', 'black', 5),
  (2, 'L', 'light blue', 4),
  (3, '30', 'blue', 3),
  (3, '32', 'blue', 1),
  (4, 'M', 'beige', 6),
  (5, 'L', 'gray', 0);

INSERT INTO promotions (name, category_id, type, discount_percent, minimum_amount, priority) VALUES
  ('Buy one shirt, get one free', 1, 'buy_one_get_one', NULL, 0, 1),
  ('10% off orders over 200', NULL, 'percentage', 10, 200, 2);

INSERT INTO coupons (code, discount_percent, minimum_amount, is_stackable) VALUES
  ('STUDENT', 15, 0, false),
  ('WELCOME10', 10, 0, true);
