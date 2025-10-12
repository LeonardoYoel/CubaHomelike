"use client"

import { Button } from "@/components/ui/button"
import { Menu, User, Globe, Heart, Home, Plane, Car, MapPin, Mail, LogIn, UserPlus, Building2 } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useLanguage } from "@/lib/language-context"

export function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary transition-transform group-hover:scale-105">
                <span className="text-xl font-bold text-primary-foreground">CH</span>
              </div>
              <span className="text-xl font-bold text-foreground hidden sm:block">CubaHomelike</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link
                href="/search/accommodations"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {t("accommodations")}
              </Link>
              <Link
                href="/search/experiences"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {t("experiences")}
              </Link>
              <Link
                href="/search/transport"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {t("transport")}
              </Link>
              <a href="/#destinos" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                {t("destinations")}
              </a>
              <Link
                href="/contact"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {t("contact")}
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="hidden md:flex text-foreground hover:text-primary">
              {t("offerSpace")}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hidden sm:flex">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage("es")} className={language === "es" ? "bg-accent" : ""}>
                  🇪🇸 Español
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("en")} className={language === "en" ? "bg-accent" : ""}>
                  🇺🇸 English
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {isLoggedIn ? (
              <>
                <Button variant="ghost" size="icon" className="hidden sm:flex">
                  <Heart className="h-5 w-5" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2 bg-transparent hidden lg:flex">
                      <Menu className="h-4 w-4" />
                      <User className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem asChild>
                      <Link href="/profile">{t("myProfile")}</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/bookings">{t("myBookings")}</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/wishlist">{t("wishlist")}</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setIsLoggedIn(false)}>{t("logout")}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="hidden lg:flex items-center gap-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/login">{t("login")}</Link>
                </Button>
                <Button size="sm" asChild className="bg-primary hover:bg-primary/90">
                  <Link href="/register">{t("register")}</Link>
                </Button>
              </div>
            )}

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden bg-transparent">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="text-left flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                      <span className="text-sm font-bold text-primary-foreground">CH</span>
                    </div>
                    CubaHomelike
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-2 mt-8">
                  <Link
                    href="/search/accommodations"
                    className="flex items-center gap-3 text-base font-medium text-foreground hover:text-primary hover:bg-accent transition-colors py-3 px-4 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Home className="h-5 w-5" />
                    {t("accommodations")}
                  </Link>
                  <Link
                    href="/search/experiences"
                    className="flex items-center gap-3 text-base font-medium text-foreground hover:text-primary hover:bg-accent transition-colors py-3 px-4 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Plane className="h-5 w-5" />
                    {t("experiences")}
                  </Link>
                  <Link
                    href="/search/transport"
                    className="flex items-center gap-3 text-base font-medium text-foreground hover:text-primary hover:bg-accent transition-colors py-3 px-4 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Car className="h-5 w-5" />
                    {t("transport")}
                  </Link>
                  <a
                    href="/#destinos"
                    className="flex items-center gap-3 text-base font-medium text-foreground hover:text-primary hover:bg-accent transition-colors py-3 px-4 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <MapPin className="h-5 w-5" />
                    {t("destinations")}
                  </a>
                  <Link
                    href="/contact"
                    className="flex items-center gap-3 text-base font-medium text-foreground hover:text-primary hover:bg-accent transition-colors py-3 px-4 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Mail className="h-5 w-5" />
                    {t("contact")}
                  </Link>

                  <div className="border-t border-border my-4" />

                  <Button
                    variant="ghost"
                    className="justify-start gap-3 text-foreground hover:text-primary hover:bg-accent"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Building2 className="h-5 w-5" />
                    {t("offerSpace")}
                  </Button>

                  <div className="border-t border-border my-4" />

                  <div className="flex items-center gap-3 py-2 px-4">
                    <Globe className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm font-medium">{t("language")}</span>
                  </div>
                  <div className="flex gap-2 px-4">
                    <Button
                      variant={language === "es" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setLanguage("es")}
                      className="flex-1"
                    >
                      🇪🇸 Español
                    </Button>
                    <Button
                      variant={language === "en" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setLanguage("en")}
                      className="flex-1"
                    >
                      🇺🇸 English
                    </Button>
                  </div>

                  <div className="border-t border-border my-4" />

                  {isLoggedIn ? (
                    <>
                      <Link
                        href="/profile"
                        className="flex items-center gap-3 text-base font-medium text-foreground hover:text-primary hover:bg-accent transition-colors py-3 px-4 rounded-lg"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <User className="h-5 w-5" />
                        {t("myProfile")}
                      </Link>
                      <Link
                        href="/bookings"
                        className="flex items-center gap-3 text-base font-medium text-foreground hover:text-primary hover:bg-accent transition-colors py-3 px-4 rounded-lg"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Home className="h-5 w-5" />
                        {t("myBookings")}
                      </Link>
                      <Link
                        href="/wishlist"
                        className="flex items-center gap-3 text-base font-medium text-foreground hover:text-primary hover:bg-accent transition-colors py-3 px-4 rounded-lg"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Heart className="h-5 w-5" />
                        {t("wishlist")}
                      </Link>
                      <Button
                        variant="outline"
                        className="justify-start gap-3 mt-2 bg-transparent"
                        onClick={() => {
                          setIsLoggedIn(false)
                          setMobileMenuOpen(false)
                        }}
                      >
                        {t("logout")}
                      </Button>
                    </>
                  ) : (
                    <div className="flex flex-col gap-3 px-4">
                      <Button
                        variant="outline"
                        className="justify-start gap-3 w-full bg-transparent"
                        asChild
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Link href="/login">
                          <LogIn className="h-5 w-5" />
                          {t("login")}
                        </Link>
                      </Button>
                      <Button
                        className="justify-start gap-3 w-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
                        asChild
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Link href="/register">
                          <UserPlus className="h-5 w-5" />
                          {t("register")}
                        </Link>
                      </Button>
                    </div>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
