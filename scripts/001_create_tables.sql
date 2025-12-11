-- Create profiles table for user management
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles_select_own" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_delete_own" ON profiles FOR DELETE USING (auth.uid() = id);

-- Create trips table for storing travel plans
CREATE TABLE IF NOT EXISTS trips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  destination TEXT NOT NULL,
  num_days INTEGER NOT NULL,
  start_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE trips ENABLE ROW LEVEL SECURITY;

CREATE POLICY "trips_select_own" ON trips FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "trips_insert_own" ON trips FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "trips_update_own" ON trips FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "trips_delete_own" ON trips FOR DELETE USING (auth.uid() = user_id);

-- Create places table for storing attractions
CREATE TABLE IF NOT EXISTS places (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT, -- temple, beach, hill_station, waterfall, cultural, adventure
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  image_url TEXT,
  entry_fee DECIMAL(10, 2),
  best_time TEXT,
  visit_duration INTEGER, -- in minutes
  rating DECIMAL(2, 1),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE places ENABLE ROW LEVEL SECURITY;

CREATE POLICY "places_select_via_trip" ON places FOR SELECT 
  USING (EXISTS (SELECT 1 FROM trips WHERE trips.id = places.trip_id AND trips.user_id = auth.uid()));
CREATE POLICY "places_insert_via_trip" ON places FOR INSERT 
  WITH CHECK (EXISTS (SELECT 1 FROM trips WHERE trips.id = places.trip_id AND trips.user_id = auth.uid()));
CREATE POLICY "places_update_via_trip" ON places FOR UPDATE 
  USING (EXISTS (SELECT 1 FROM trips WHERE trips.id = places.trip_id AND trips.user_id = auth.uid()));
CREATE POLICY "places_delete_via_trip" ON places FOR DELETE 
  USING (EXISTS (SELECT 1 FROM trips WHERE trips.id = places.trip_id AND trips.user_id = auth.uid()));

-- Create itineraries table for day-wise plans
CREATE TABLE IF NOT EXISTS itineraries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  date DATE,
  summary TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE itineraries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "itineraries_select_via_trip" ON itineraries FOR SELECT 
  USING (EXISTS (SELECT 1 FROM trips WHERE trips.id = itineraries.trip_id AND trips.user_id = auth.uid()));
CREATE POLICY "itineraries_insert_via_trip" ON itineraries FOR INSERT 
  WITH CHECK (EXISTS (SELECT 1 FROM trips WHERE trips.id = itineraries.trip_id AND trips.user_id = auth.uid()));
CREATE POLICY "itineraries_update_via_trip" ON itineraries FOR UPDATE 
  USING (EXISTS (SELECT 1 FROM trips WHERE trips.id = itineraries.trip_id AND trips.user_id = auth.uid()));
CREATE POLICY "itineraries_delete_via_trip" ON itineraries FOR DELETE 
  USING (EXISTS (SELECT 1 FROM trips WHERE trips.id = itineraries.trip_id AND trips.user_id = auth.uid()));

-- Create itinerary_items table for individual activities
CREATE TABLE IF NOT EXISTS itinerary_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  itinerary_id UUID NOT NULL REFERENCES itineraries(id) ON DELETE CASCADE,
  place_id UUID REFERENCES places(id) ON DELETE SET NULL,
  start_time TIME,
  end_time TIME,
  activity_type TEXT, -- visit, travel, meal, rest
  title TEXT NOT NULL,
  description TEXT,
  travel_duration INTEGER, -- travel time to this place in minutes
  travel_distance DECIMAL(10, 2), -- in km
  notes TEXT,
  order_index INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE itinerary_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "items_select_via_itinerary" ON itinerary_items FOR SELECT 
  USING (EXISTS (
    SELECT 1 FROM itineraries 
    JOIN trips ON trips.id = itineraries.trip_id 
    WHERE itineraries.id = itinerary_items.itinerary_id AND trips.user_id = auth.uid()
  ));
CREATE POLICY "items_insert_via_itinerary" ON itinerary_items FOR INSERT 
  WITH CHECK (EXISTS (
    SELECT 1 FROM itineraries 
    JOIN trips ON trips.id = itineraries.trip_id 
    WHERE itineraries.id = itinerary_items.itinerary_id AND trips.user_id = auth.uid()
  ));
CREATE POLICY "items_update_via_itinerary" ON itinerary_items FOR UPDATE 
  USING (EXISTS (
    SELECT 1 FROM itineraries 
    JOIN trips ON trips.id = itineraries.trip_id 
    WHERE itineraries.id = itinerary_items.itinerary_id AND trips.user_id = auth.uid()
  ));
CREATE POLICY "items_delete_via_itinerary" ON itinerary_items FOR DELETE 
  USING (EXISTS (
    SELECT 1 FROM itineraries 
    JOIN trips ON trips.id = itineraries.trip_id 
    WHERE itineraries.id = itinerary_items.itinerary_id AND trips.user_id = auth.uid()
  ));

-- Create trigger for auto-creating profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', NULL)
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
