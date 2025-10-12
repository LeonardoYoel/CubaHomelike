export interface Accommodation {
  id: string
  title: string
  description: string
  type: string
  location: string
  city: string
  province: string
  price_per_night: number
  max_guests: number
  bedrooms: number
  bathrooms: number
  amenities: string[]
  images: string[]
  host_name: string
  host_phone: string
  host_email: string
  rating: number
  total_reviews: number
  available: boolean
  created_at: string
  updated_at: string
}

export interface Experience {
  id: string
  title: string
  description: string
  category: string
  location: string
  city: string
  duration_hours: number
  price_per_person: number
  max_participants: number
  included: string[]
  images: string[]
  guide_name: string
  guide_phone: string
  guide_email: string
  rating: number
  total_reviews: number
  available: boolean
  created_at: string
  updated_at: string
}

export interface Transport {
  id: string
  title: string
  description: string
  vehicle_type: string
  brand: string
  model: string
  year: number
  capacity: number
  price_per_day: number
  price_per_hour: number
  price_per_km: number
  available_cities: string[]
  features: string[]
  images: string[]
  driver_name: string
  driver_phone: string
  driver_email: string
  rating: number
  total_reviews: number
  available: boolean
  created_at: string
  updated_at: string
}

export interface Booking {
  id: string
  booking_type: "accommodation" | "experience" | "transport"
  item_id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  customer_country?: string
  check_in_date?: string
  check_out_date?: string
  experience_date?: string
  transport_start_date?: string
  transport_end_date?: string
  number_of_guests?: number
  number_of_participants?: number
  pickup_location?: string
  dropoff_location?: string
  special_requests?: string
  total_price: number
  status: "pending" | "confirmed" | "cancelled" | "completed"
  payment_method: string
  notes?: string
  created_at: string
  updated_at: string
}
