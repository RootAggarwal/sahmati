create table if not exists contracts (
  id serial primary key,
  user_id varchar(128) not null,
  filename varchar(255) not null,
  original_text text,
  analysis jsonb,
  created_at timestamptz default now()
);

