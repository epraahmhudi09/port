-- Contact form messages. Visitors can only insert; nobody can read them
-- through the public API. Read them in the Supabase dashboard.
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  message text not null check (char_length(message) between 1 and 5000),
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

create policy "Visitors can send messages"
  on public.messages
  for insert
  to anon, authenticated
  with check (true);
