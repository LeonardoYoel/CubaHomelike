-- Tabla de alojamientos
CREATE TABLE IF NOT EXISTS accommodations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'casa-colonial', 'apartamento', 'villa', etc.
  location VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  province VARCHAR(100) NOT NULL,
  price_per_night DECIMAL(10, 2) NOT NULL,
  max_guests INTEGER NOT NULL,
  bedrooms INTEGER NOT NULL,
  bathrooms INTEGER NOT NULL,
  amenities TEXT[], -- Array de comodidades
  images TEXT[], -- Array de URLs de imágenes
  host_name VARCHAR(255) NOT NULL,
  host_phone VARCHAR(50),
  host_email VARCHAR(255),
  rating DECIMAL(3, 2) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de experiencias
CREATE TABLE IF NOT EXISTS experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(50) NOT NULL, -- 'cultura', 'gastronomia', 'aventura', 'musica', etc.
  location VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  duration_hours INTEGER NOT NULL,
  price_per_person DECIMAL(10, 2) NOT NULL,
  max_participants INTEGER NOT NULL,
  included TEXT[], -- Qué incluye la experiencia
  images TEXT[],
  guide_name VARCHAR(255) NOT NULL,
  guide_phone VARCHAR(50),
  guide_email VARCHAR(255),
  rating DECIMAL(3, 2) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de transporte
CREATE TABLE IF NOT EXISTS transport (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  vehicle_type VARCHAR(50) NOT NULL, -- 'auto-clasico', 'van', 'bus', 'taxi-privado', etc.
  brand VARCHAR(100),
  model VARCHAR(100),
  year INTEGER,
  capacity INTEGER NOT NULL,
  price_per_day DECIMAL(10, 2),
  price_per_hour DECIMAL(10, 2),
  price_per_km DECIMAL(10, 2),
  available_cities TEXT[], -- Ciudades donde opera
  features TEXT[], -- Características del vehículo
  images TEXT[],
  driver_name VARCHAR(255) NOT NULL,
  driver_phone VARCHAR(50),
  driver_email VARCHAR(255),
  rating DECIMAL(3, 2) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de reservas
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_type VARCHAR(50) NOT NULL, -- 'accommodation', 'experience', 'transport'
  item_id UUID NOT NULL, -- ID del alojamiento, experiencia o transporte
  customer_name VARCHAR(255) NOT NULL,
  customer_email VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(50) NOT NULL,
  customer_country VARCHAR(100),
  check_in_date DATE,
  check_out_date DATE,
  experience_date DATE,
  transport_start_date DATE,
  transport_end_date DATE,
  number_of_guests INTEGER,
  number_of_participants INTEGER,
  pickup_location VARCHAR(255),
  dropoff_location VARCHAR(255),
  special_requests TEXT,
  total_price DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'confirmed', 'cancelled', 'completed'
  payment_method VARCHAR(50) DEFAULT 'contact', -- 'contact', 'cash', 'transfer'
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_accommodations_city ON accommodations(city);
CREATE INDEX IF NOT EXISTS idx_accommodations_type ON accommodations(type);
CREATE INDEX IF NOT EXISTS idx_accommodations_available ON accommodations(available);
CREATE INDEX IF NOT EXISTS idx_experiences_city ON experiences(city);
CREATE INDEX IF NOT EXISTS idx_experiences_category ON experiences(category);
CREATE INDEX IF NOT EXISTS idx_transport_vehicle_type ON transport(vehicle_type);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_type ON bookings(booking_type);
