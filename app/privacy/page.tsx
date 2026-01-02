import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-4xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">Política de Privacidad</h1>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Introducción</h2>
              <p className="text-muted-foreground leading-relaxed">
                En CubaHomelike, nos comprometemos a proteger su privacidad y garantizar la seguridad de su información
                personal. Esta política de privacidad explica cómo recopilamos, usamos, compartimos y protegemos su
                información cuando utiliza nuestros servicios.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. Información que Recopilamos</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Recopilamos diferentes tipos de información para proporcionar y mejorar nuestros servicios:
              </p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">2.1 Información Personal</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Nombre completo y fecha de nacimiento</li>
                <li>Dirección de correo electrónico</li>
                <li>Número de teléfono</li>
                <li>Información de identificación (pasaporte, documento de identidad)</li>
                <li>Fotografía de perfil (opcional)</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">2.2 Información de Reservas</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Detalles de alojamiento, experiencias o transporte reservados</li>
                <li>Fechas de viaje y número de huéspedes</li>
                <li>Preferencias y solicitudes especiales</li>
                <li>Historial de reservas y comunicaciones</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">2.3 Información Técnica</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Dirección IP y ubicación geográfica</li>
                <li>Tipo de navegador y dispositivo</li>
                <li>Páginas visitadas y tiempo de navegación</li>
                <li>Cookies y tecnologías similares</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. Cómo Usamos su Información</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Utilizamos la información recopilada para los siguientes propósitos:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Procesar y gestionar sus reservas</li>
                <li>Facilitar la comunicación entre usuarios y anfitriones</li>
                <li>Mejorar y personalizar su experiencia en la plataforma</li>
                <li>Enviar confirmaciones, actualizaciones y notificaciones importantes</li>
                <li>Proporcionar atención al cliente y soporte técnico</li>
                <li>Prevenir fraudes y garantizar la seguridad de la plataforma</li>
                <li>Cumplir con obligaciones legales y regulatorias</li>
                <li>Realizar análisis y estudios de mercado</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. Compartir Información</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Podemos compartir su información en las siguientes circunstancias:
              </p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">4.1 Con Anfitriones y Proveedores</h3>
              <p className="text-muted-foreground leading-relaxed">
                Compartimos información necesaria con anfitriones y proveedores de servicios para facilitar sus
                reservas, incluyendo nombre, contacto y detalles de la reserva.
              </p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">4.2 Con Proveedores de Servicios</h3>
              <p className="text-muted-foreground leading-relaxed">
                Trabajamos con terceros que nos ayudan a operar la plataforma, como servicios de hosting, análisis y
                atención al cliente. Estos proveedores tienen acceso limitado a su información.
              </p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">4.3 Por Requisitos Legales</h3>
              <p className="text-muted-foreground leading-relaxed">
                Podemos divulgar información si es requerido por ley, orden judicial o para proteger nuestros derechos,
                propiedad o seguridad.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Seguridad de la Información</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Implementamos medidas de seguridad técnicas y organizativas para proteger su información:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Encriptación de datos sensibles mediante SSL/TLS</li>
                <li>Acceso restringido a información personal</li>
                <li>Monitoreo regular de sistemas de seguridad</li>
                <li>Capacitación del personal en protección de datos</li>
                <li>Copias de seguridad periódicas</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Sin embargo, ningún método de transmisión por Internet es 100% seguro. No podemos garantizar la
                seguridad absoluta de su información.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">6. Sus Derechos</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Usted tiene los siguientes derechos respecto a su información personal:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>
                  <strong>Acceso:</strong> Solicitar una copia de su información personal
                </li>
                <li>
                  <strong>Rectificación:</strong> Corregir información inexacta o incompleta
                </li>
                <li>
                  <strong>Eliminación:</strong> Solicitar la eliminación de su información
                </li>
                <li>
                  <strong>Portabilidad:</strong> Recibir su información en formato estructurado
                </li>
                <li>
                  <strong>Oposición:</strong> Oponerse al procesamiento de su información
                </li>
                <li>
                  <strong>Restricción:</strong> Limitar cómo usamos su información
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Para ejercer estos derechos, contáctenos a través de privacy@cubahomelike.com
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">7. Cookies y Tecnologías Similares</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Utilizamos cookies y tecnologías similares para:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Mantener su sesión activa</li>
                <li>Recordar sus preferencias</li>
                <li>Analizar el uso de la plataforma</li>
                <li>Personalizar contenido y anuncios</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Puede configurar su navegador para rechazar cookies, aunque esto puede afectar la funcionalidad de la
                plataforma.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">8. Retención de Datos</h2>
              <p className="text-muted-foreground leading-relaxed">
                Conservamos su información personal durante el tiempo necesario para cumplir con los propósitos
                descritos en esta política, a menos que la ley requiera o permita un período de retención más largo.
                Después de este período, eliminamos o anonimizamos su información de manera segura.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">9. Privacidad de Menores</h2>
              <p className="text-muted-foreground leading-relaxed">
                Nuestros servicios no están dirigidos a menores de 18 años. No recopilamos intencionalmente información
                de menores. Si descubrimos que hemos recopilado información de un menor, la eliminaremos inmediatamente.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">10. Cambios a esta Política</h2>
              <p className="text-muted-foreground leading-relaxed">
                Podemos actualizar esta política de privacidad periódicamente. Le notificaremos sobre cambios
                significativos publicando la nueva política en nuestro sitio web y actualizando la fecha de "última
                actualización". Le recomendamos revisar esta política regularmente.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">11. Contacto</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Si tiene preguntas, inquietudes o solicitudes relacionadas con esta política de privacidad, puede
                contactarnos:
              </p>
              <div className="mt-4 p-6 bg-accent/50 rounded-lg space-y-2">
                <p className="text-foreground">
                  <strong>Email de Privacidad:</strong> privacy@cubahomelike.com
                </p>
                <p className="text-foreground">
                  <strong>Email General:</strong> info@cubahomelike.com
                </p>
                <p className="text-foreground">
                  <strong>Teléfono:</strong> +53 7 123 4567
                </p>
                <p className="text-foreground">
                  <strong>Dirección:</strong> Calle 23 #456, Vedado, La Habana, Cuba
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
