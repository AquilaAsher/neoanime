-- Insert sample anime data
INSERT INTO public.anime (title, description, genre, release_year, rating, poster_url, banner_url, total_episodes, status) VALUES
('Attack on Titan', 'Humanity fights for survival against giant humanoid Titans in a post-apocalyptic world.', ARRAY['Action', 'Drama', 'Fantasy'], 2013, 9.0, '/placeholder.svg?height=400&width=300', '/placeholder.svg?height=200&width=800', 25, 'completed'),
('Demon Slayer', 'A young boy becomes a demon slayer to save his sister who was turned into a demon.', ARRAY['Action', 'Supernatural', 'Historical'], 2019, 8.7, '/placeholder.svg?height=400&width=300', '/placeholder.svg?height=200&width=800', 26, 'completed'),
('My Hero Academia', 'In a world where superpowers are common, a powerless boy dreams of becoming a hero.', ARRAY['Action', 'School', 'Superhero'], 2016, 8.5, '/placeholder.svg?height=400&width=300', '/placeholder.svg?height=200&width=800', 138, 'ongoing'),
('One Piece', 'A young pirate searches for the ultimate treasure known as One Piece.', ARRAY['Action', 'Adventure', 'Comedy'], 1999, 9.2, '/placeholder.svg?height=400&width=300', '/placeholder.svg?height=200&width=800', 1000, 'ongoing'),
('Spirited Away', 'A young girl enters a world ruled by gods and witches where humans are changed into beasts.', ARRAY['Adventure', 'Family', 'Fantasy'], 2001, 9.3, '/placeholder.svg?height=400&width=300', '/placeholder.svg?height=200&width=800', 1, 'completed');

-- Insert sample episodes for Attack on Titan
INSERT INTO public.episodes (anime_id, episode_number, title, description, duration_minutes, video_url, thumbnail_url)
SELECT 
  a.id,
  generate_series(1, 5) as episode_number,
  'Episode ' || generate_series(1, 5) as title,
  'Episode ' || generate_series(1, 5) || ' of Attack on Titan' as description,
  24 as duration_minutes,
  '/placeholder.mp4?query=Attack on Titan episode ' || generate_series(1, 5) as video_url,
  '/placeholder.svg?height=180&width=320' || generate_series(1, 5) || ' thumbnail' as thumbnail_url
FROM public.anime a 
WHERE a.title = 'Attack on Titan';

-- Insert sample episodes for Demon Slayer
INSERT INTO public.episodes (anime_id, episode_number, title, description, duration_minutes, video_url, thumbnail_url)
SELECT 
  a.id,
  generate_series(1, 3) as episode_number,
  'Episode ' || generate_series(1, 3) as title,
  'Episode ' || generate_series(1, 3) || ' of Demon Slayer' as description,
  24 as duration_minutes,
  '/placeholder.mp4?query=Demon Slayer episode ' || generate_series(1, 3) as video_url,
  '/placeholder.svg?height=180&width=320' || generate_series(1, 3) || ' thumbnail' as thumbnail_url
FROM public.anime a 
WHERE a.title = 'Demon Slayer';
