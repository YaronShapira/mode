CREATE TYPE stylist_message_role AS ENUM ('user', 'assistant');

CREATE TABLE honeypot_hits (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  ip inet NOT NULL,
  path varchar(500) NOT NULL,
  user_agent text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE blocked_ips (
  ip inet PRIMARY KEY,
  reason varchar(255) NOT NULL,
  blocked_until timestamptz NOT NULL
);

CREATE TABLE stylist_conversations (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users (id),
  title varchar(150),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE stylist_messages (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  conversation_id integer NOT NULL REFERENCES stylist_conversations (id) ON DELETE CASCADE,
  role stylist_message_role NOT NULL,
  content jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
