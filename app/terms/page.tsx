import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-4xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">Términos y Condiciones</h1>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Aceptación de los Términos</h2>
              <p className="text-muted-foreground leading-relaxed">
                Al acceder y utilizar CubaHomelike, usted acepta estar sujeto a estos términos y condiciones de uso. Si
                no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestros servicios.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. Descripción del Servicio</h2>
              <p className="text-muted-foreground leading-relaxed">
                CubaHomelike es una plataforma que conecta a viajeros con anfitriones locales en Cuba, ofreciendo
                alojamientos privados, experiencias turísticas auténticas y servicios de transporte confiable. Actuamos
                como intermediarios entre los usuarios y los proveedores de servicios.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. Registro de Usuario</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Para utilizar ciertos servicios de CubaHomelike, debe crear una cuenta proporcionando información
                precisa y completa. Usted es responsable de:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Mantener la confidencialidad de su contraseña</li>
                <li>Todas las actividades que ocurran bajo su cuenta</li>
                <li>Notificarnos inmediatamente sobre cualquier uso no autorizado</li>
                <li>Proporcionar información veraz y actualizada</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. Reservas y Pagos</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Las reservas realizadas a través de CubaHomelike están sujetas a las siguientes condiciones:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Los pagos se coordinan directamente con los proveedores de servicios</li>
                <li>CubaHomelike no procesa pagos en línea</li>
                <li>Las políticas de cancelación varían según el proveedor</li>
                <li>Es responsabilidad del usuario confirmar todos los detalles de la reserva</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Responsabilidades del Usuario</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Los usuarios de CubaHomelike se comprometen a:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Respetar las propiedades y servicios contratados</li>
                <li>Cumplir con las leyes locales de Cuba</li>
                <li>Proporcionar información precisa en las reservas</li>
                <li>Comunicarse de manera respetuosa con anfitriones y proveedores</li>
                <li>No utilizar la plataforma para actividades ilegales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">6. Responsabilidades de los Anfitriones</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Los anfitriones y proveedores de servicios deben:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Proporcionar descripciones precisas de sus servicios</li>
                <li>Mantener estándares de calidad y limpieza</li>
                <li>Cumplir con todas las regulaciones locales</li>
                <li>Responder a las consultas de manera oportuna</li>
                <li>Honrar las reservas confirmadas</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">7. Limitación de Responsabilidad</h2>
              <p className="text-muted-foreground leading-relaxed">
                CubaHomelike actúa como plataforma de conexión y no es responsable de la calidad, seguridad o legalidad
                de los alojamientos, experiencias o servicios de transporte ofrecidos. No nos hacemos responsables de
                daños, pérdidas o lesiones que puedan ocurrir durante el uso de los servicios contratados a través de
                nuestra plataforma.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">8. Propiedad Intelectual</h2>
              <p className="text-muted-foreground leading-relaxed">
                Todo el contenido de CubaHomelike, incluyendo textos, gráficos, logos, imágenes y software, está
                protegido por derechos de autor y otras leyes de propiedad intelectual. No está permitido reproducir,
                distribuir o modificar ningún contenido sin autorización expresa.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">9. Modificaciones de los Términos</h2>
              <p className="text-muted-foreground leading-relaxed">
                CubaHomelike se reserva el derecho de modificar estos términos y condiciones en cualquier momento. Los
                cambios entrarán en vigor inmediatamente después de su publicación en el sitio web. Es responsabilidad
                del usuario revisar periódicamente estos términos.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">10. Ley Aplicable</h2>
              <p className="text-muted-foreground leading-relaxed">
                Estos términos y condiciones se rigen por las leyes de Cuba. Cualquier disputa relacionada con estos
                términos será resuelta en los tribunales competentes de Cuba.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">11. Contacto</h2>
              <p className="text-muted-foreground leading-relaxed">
                Si tiene preguntas sobre estos términos y condiciones, puede contactarnos a través de:
              </p>
              <div className="mt-4 p-4 bg-accent/50 rounded-lg">
                <p className="text-foreground">
                  <strong>Email:</strong> legal@cubahomelike.com
                </p>
                <p className="text-foreground">
                  <strong>Teléfono:</strong> +53 7 123 4567
                </p>
                <p className="text-foreground">
                  <strong>Dirección:</strong> La Habana, Cuba
                </p>
              </div>
            </section>

            <div className="mt-12 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">Última actualización: Enero 2025</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
