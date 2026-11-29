CREATE TYPE user_role AS ENUM ('customer', 'admin');
CREATE TYPE order_status AS ENUM ('pending', 'processing', 'shipped', 'delivered', 'cancelled');
CREATE TYPE product_gender AS ENUM ('women', 'men', 'unisex');
CREATE TYPE promotion_type AS ENUM ('percentage', 'buy_one_get_one');

CREATE TABLE users (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  full_name varchar(100) NOT NULL,
  email varchar(255) NOT NULL UNIQUE,
  password_hash varchar(255) NOT NULL,
  role user_role NOT NULL DEFAULT 'customer',
  phone varchar(20),
  address varchar(255),
  show_in_purchase_feed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE categories (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name varchar(100) NOT NULL UNIQUE,
  description text
);

CREATE TABLE products (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  category_id integer NOT NULL REFERENCES categories (id),
  name varchar(150) NOT NULL,
  description text,
  price numeric(10, 2) NOT NULL CHECK (price >= 0),
  gender product_gender NOT NULL,
  image_url varchar(500),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE variants (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  product_id integer NOT NULL REFERENCES products (id),
  size varchar(20) NOT NULL,
  color varchar(50) NOT NULL,
  stock_quantity integer NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  UNIQUE (product_id, size, color)
);

CREATE TABLE carts (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id integer NOT NULL UNIQUE REFERENCES users (id),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE cart_items (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  cart_id integer NOT NULL REFERENCES carts (id) ON DELETE CASCADE,
  variant_id integer NOT NULL REFERENCES variants (id),
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
  UNIQUE (cart_id, variant_id)
);

CREATE TABLE coupons (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code varchar(50) NOT NULL UNIQUE,
  discount_percent numeric(5, 2) NOT NULL,
  minimum_amount numeric(10, 2) NOT NULL DEFAULT 0,
  is_stackable boolean NOT NULL DEFAULT false,
  start_date timestamptz,
  end_date timestamptz,
  is_active boolean NOT NULL DEFAULT true
);

CREATE TABLE promotions (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name varchar(100) NOT NULL,
  category_id integer REFERENCES categories (id),
  type promotion_type NOT NULL,
  discount_percent numeric(5, 2),
  minimum_amount numeric(10, 2) NOT NULL DEFAULT 0,
  priority integer NOT NULL,
  start_date timestamptz,
  end_date timestamptz,
  is_active boolean NOT NULL DEFAULT true
);

CREATE TABLE orders (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users (id),
  coupon_id integer REFERENCES coupons (id),
  status order_status NOT NULL DEFAULT 'pending',
  subtotal numeric(10, 2) NOT NULL,
  discount_amount numeric(10, 2) NOT NULL DEFAULT 0,
  total_amount numeric(10, 2) NOT NULL,
  shipping_address varchar(255) NOT NULL,
  shipping_city varchar(100),
  postal_code varchar(15),
  phone varchar(20),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE order_items (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id integer NOT NULL REFERENCES orders (id),
  variant_id integer NOT NULL REFERENCES variants (id),
  product_name varchar(150) NOT NULL,
  size varchar(20) NOT NULL,
  color varchar(50) NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  unit_price numeric(10, 2) NOT NULL
);

CREATE TABLE order_discounts (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id integer NOT NULL REFERENCES orders (id),
  promotion_id integer REFERENCES promotions (id),
  coupon_id integer REFERENCES coupons (id),
  description varchar(255) NOT NULL,
  amount numeric(10, 2) NOT NULL
);
