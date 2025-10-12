"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "es" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  es: {
    // Header
    accommodations: "Alojamientos",
    experiences: "Experiencias",
    transport: "Transporte",
    destinations: "Destinos",
    offerSpace: "Ofrece tu espacio",
    login: "Iniciar sesión",
    register: "Registrarse",
    myProfile: "Mi perfil",
    myBookings: "Mis reservas",
    wishlist: "Lista de deseos",
    logout: "Cerrar sesión",
    language: "Idioma",
    contact: "Contacto",

    // Hero
    heroTitle: "Descubre la auténtica Cuba",
    heroSubtitle: "Alojamientos únicos, experiencias inolvidables y transporte confiable",
    searchPlaceholder: "¿A dónde quieres ir?",
    checkIn: "Entrada",
    checkOut: "Salida",
    guests: "Huéspedes",
    searchButton: "Buscar",

    // Sections
    featuredAccommodations: "Alojamientos Destacados",
    uniqueExperiences: "Experiencias Únicas",
    reliableTransport: "Transporte Confiable",
    popularDestinations: "Destinos Populares",

    // Footer
    aboutUs: "Sobre Nosotros",
    termsConditions: "Términos y Condiciones",
    privacyPolicy: "Política de Privacidad",
    followUs: "Síguenos",
    allRightsReserved: "Todos los derechos reservados",

    // Common
    night: "noche",
    person: "persona",
    day: "día",
    viewDetails: "Ver detalles",
    bookNow: "Reservar ahora",
    from: "Desde",
  },
  en: {
    // Header
    accommodations: "Accommodations",
    experiences: "Experiences",
    transport: "Transport",
    destinations: "Destinations",
    offerSpace: "Offer your space",
    login: "Log in",
    register: "Sign up",
    myProfile: "My profile",
    myBookings: "My bookings",
    wishlist: "Wishlist",
    logout: "Log out",
    language: "Language",
    contact: "Contact",

    // Hero
    heroTitle: "Discover authentic Cuba",
    heroSubtitle: "Unique accommodations, unforgettable experiences and reliable transport",
    searchPlaceholder: "Where do you want to go?",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Guests",
    searchButton: "Search",

    // Sections
    featuredAccommodations: "Featured Accommodations",
    uniqueExperiences: "Unique Experiences",
    reliableTransport: "Reliable Transport",
    popularDestinations: "Popular Destinations",

    // Footer
    aboutUs: "About Us",
    termsConditions: "Terms & Conditions",
    privacyPolicy: "Privacy Policy",
    followUs: "Follow Us",
    allRightsReserved: "All rights reserved",

    // Common
    night: "night",
    person: "person",
    day: "day",
    viewDetails: "View details",
    bookNow: "Book now",
    from: "From",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && (savedLanguage === "es" || savedLanguage === "en")) {
      setLanguageState(savedLanguage)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.es] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
