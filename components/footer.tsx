"use client"

import { Facebook, Instagram, Twitter, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-xl font-bold text-primary-foreground">CH</span>
              </div>
              <span className="text-xl font-bold">CubaHomelike</span>
            </div>
            <p className="text-sm text-background/80 mb-4">Tu puerta de entrada a experiencias auténticas en Cuba</p>
            <div className="flex gap-3">
              <Button
                size="icon"
                variant="ghost"
                className="hover:bg-background/10 text-background hover:text-background"
              >
                <Facebook className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="hover:bg-background/10 text-background hover:text-background"
              >
                <Instagram className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="hover:bg-background/10 text-background hover:text-background"
              >
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Explorar */}
          <div>
            <h3 className="font-semibold mb-4">Explorar</h3>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <Link href="/search/accommodations" className="hover:text-background transition-colors">
                  {t("accommodations")}
                </Link>
              </li>
              <li>
                <Link href="/search/experiences" className="hover:text-background transition-colors">
                  {t("experiences")}
                </Link>
              </li>
              <li>
                <Link href="/search/transport" className="hover:text-background transition-colors">
                  {t("transport")}
                </Link>
              </li>
              <li>
                <a href="#destinos" className="hover:text-background transition-colors">
                  {t("destinations")}
                </a>
              </li>
            </ul>
          </div>

          {/* Anfitriones */}
          <div>
            <h3 className="font-semibold mb-4">Anfitriones</h3>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  {t("offerSpace")}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Crea una experiencia
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Centro de recursos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Comunidad
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-4">Mantente informado</h3>
            <p className="text-sm text-background/80 mb-4">Recibe ofertas exclusivas y consejos de viaje</p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Tu email"
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50"
              />
              <Button size="icon" className="bg-primary hover:bg-primary/90 flex-shrink-0">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/70">
            <p>© 2025 CubaHomelike. {t("allRightsReserved")}</p>
            <div className="flex gap-6">
              <Link href="/terms" className="hover:text-background transition-colors">
                {t("termsConditions")}
              </Link>
              <Link href="/privacy" className="hover:text-background transition-colors">
                {t("privacyPolicy")}
              </Link>
              <Link href="/contact" className="hover:text-background transition-colors">
                {t("contact")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
