import type { Metadata } from "next";
import Link from "next/link";
import { Fact, LegalDocument, LegalSection, PrivacyContact } from "@/components/site/PublicChrome";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Condiciones de uso de AgenticOS by Softvibes.",
};

const toc = [
  { id: "aceptacion", title: "1. Aceptación" },
  { id: "servicio", title: "2. El servicio" },
  { id: "cuenta", title: "3. Tu cuenta" },
  { id: "uso", title: "4. Uso aceptable" },
  { id: "contenido", title: "5. Tu contenido" },
  { id: "ia", title: "6. Resultados de IA" },
  { id: "terceros", title: "7. Servicios de terceros" },
  { id: "precio", title: "8. Precio" },
  { id: "propiedad", title: "9. Propiedad intelectual" },
  { id: "terminacion", title: "10. Suspensión y cancelación" },
  { id: "responsabilidad", title: "11. Responsabilidad" },
  { id: "cambios", title: "12. Cambios" },
  { id: "ley", title: "13. Ley aplicable" },
  { id: "contacto", title: "14. Contacto" },
];

export default async function TerminosPage() {
  const session = await getSession();
  return (
    <LegalDocument
      title="Términos y condiciones"
      signedIn={Boolean(session)}
      toc={toc}
      intro={
        <p>
          Estos términos regulan el uso de AgenticOS by Softvibes (“AgenticOS”), que ofrece <Fact field="responsable" />.
          Léelos con calma; si tienes dudas, escríbenos antes de usar el servicio.
        </p>
      }
    >
      <LegalSection id="aceptacion" title="1. Aceptación">
        <p>
          Al crear una cuenta o usar AgenticOS aceptas estos términos y el{" "}
          <Link href="/privacidad">Aviso de privacidad</Link>. Si no estás de acuerdo, no uses el servicio. Debes ser mayor de
          18 años y tener capacidad legal para contratar.
        </p>
      </LegalSection>

      <LegalSection id="servicio" title="2. El servicio">
        <p>
          AgenticOS es un centro de mando para convertir trabajo real en flujos con inteligencia artificial: una bóveda privada
          con el contexto de tu proyecto, una ruta de aprendizaje por niveles y la conexión de tu propio asistente de IA (por
          ejemplo, Muse) mediante el protocolo MCP.
        </p>
        <p>
          El servicio está en <strong>etapa piloto</strong>: puede cambiar, tener fallas o interrupciones, y algunas funciones
          aparecen como “Próximamente” porque todavía no están disponibles. No garantizamos que el servicio esté disponible
          sin interrupciones.
        </p>
      </LegalSection>

      <LegalSection id="cuenta" title="3. Tu cuenta">
        <ul>
          <li>Entras con tu cuenta de Google o con un enlace de acceso que enviamos a tu correo.</li>
          <li>Eres responsable de mantener seguro el acceso a tu correo y a tu cuenta de Google, y de todo lo que ocurra en tu cuenta.</li>
          <li>Puedes guardar y confirmar tu entrevista para construir el contexto de tu cuenta. La conexión con Muse, la carga de archivos y la regeneración de tokens siguen pendientes. Las pantallas que todavía son demostraciones se identifican como «Datos de ejemplo».</li>
          <li>Avísanos de inmediato si detectas un uso no autorizado.</li>
        </ul>
      </LegalSection>

      <LegalSection id="uso" title="4. Uso aceptable">
        <p>No puedes usar AgenticOS para:</p>
        <ul>
          <li>Actividades ilegales, fraude, spam o para dañar a otras personas.</li>
          <li>Subir contenido que infrinja derechos de terceros o datos personales de otras personas sin su autorización.</li>
          <li>Intentar acceder a cuentas o datos de otros miembros, o a partes del sistema sin autorización.</li>
          <li>Interferir con el servicio, sobrecargarlo, hacer ingeniería inversa o extraer datos de forma automatizada sin permiso.</li>
          <li>Revender o sublicenciar el acceso al servicio.</li>
        </ul>
      </LegalSection>

      <LegalSection id="contenido" title="5. Tu contenido">
        <p>
          Lo que subes a tu bóveda (notas, documentos, respuestas de tu entrevista) sigue siendo tuyo. Nos das permiso
          limitado para guardarlo, procesarlo y entregarlo a tu asistente únicamente para prestarte el servicio. No lo
          publicamos ni lo vendemos. Puedes corregirlo o eliminarlo, y pedir la eliminación de tu cuenta en cualquier
          momento (ver <Link href="/eliminar-datos">Eliminar mis datos</Link>).
        </p>
      </LegalSection>

      <LegalSection id="ia" title="6. Resultados generados con IA">
        <p>
          Las recomendaciones, rutas, diagnósticos y respuestas generadas con inteligencia artificial pueden ser incompletas o
          incorrectas. Son apoyo, no asesoría profesional (legal, fiscal, financiera, médica u otra). Revisa cualquier
          resultado antes de usarlo o de ejecutar una acción con él. Un diagnóstico basado solo en lo que nos cuentas se
          marca como provisional.
        </p>
      </LegalSection>

      <LegalSection id="terceros" title="7. Servicios de terceros">
        <p>
          AgenticOS se integra con servicios de otras empresas, como Google (inicio de sesión) y el asistente que tú elijas
          conectar (por ejemplo, Muse de Meta). Esos servicios tienen sus propios términos y políticas, y no somos
          responsables de su funcionamiento, disponibilidad ni del tratamiento que hagan de tu información.
        </p>
      </LegalSection>

      <LegalSection id="precio" title="8. Precio">
        <p>
          Durante el piloto el acceso a AgenticOS no tiene costo. Los productos marcados como “Premium” o “Próximamente” en el
          Marketplace aún no están a la venta. Si en el futuro hay funciones de pago, te informaremos el precio y las
          condiciones antes de cobrarte cualquier cosa, y nunca te cobraremos sin tu aceptación expresa.
        </p>
      </LegalSection>

      <LegalSection id="propiedad" title="9. Propiedad intelectual">
        <p>
          La marca AgenticOS, el logotipo, el diseño, el software y los contenidos de la plataforma pertenecen a Softvibes o a
          sus licenciantes. Te damos un permiso personal, no exclusivo e intransferible para usarlos solo mientras uses el
          servicio conforme a estos términos.
        </p>
      </LegalSection>

      <LegalSection id="terminacion" title="10. Suspensión y cancelación">
        <p>
          Puedes dejar de usar AgenticOS y pedir la eliminación de tu cuenta cuando quieras. Podemos suspender o cancelar una
          cuenta que incumpla estos términos o ponga en riesgo a otros miembros o al servicio; cuando sea posible, te
          avisaremos antes y te explicaremos el motivo.
        </p>
      </LegalSection>

      <LegalSection id="responsabilidad" title="11. Limitación de responsabilidad">
        <p>
          En la medida que permita la ley, AgenticOS se ofrece “tal cual” durante el piloto y no somos responsables por daños
          indirectos, pérdida de ganancias o de datos derivados del uso del servicio o de decisiones tomadas con base en
          resultados de IA. Nada en estos términos limita los derechos que te otorga la Ley Federal de Protección al
          Consumidor u otras leyes que no puedan renunciarse.
        </p>
      </LegalSection>

      <LegalSection id="cambios" title="12. Cambios a estos términos">
        <p>
          Podemos actualizar estos términos. Publicaremos la versión vigente aquí con su fecha y, si el cambio es relevante,
          te avisaremos con anticipación por correo o dentro de la app. Si sigues usando el servicio después de la fecha de
          entrada en vigor, aceptas los cambios.
        </p>
      </LegalSection>

      <LegalSection id="ley" title="13. Ley aplicable y jurisdicción">
        <p>
          Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Para cualquier controversia, las partes se
          someten a los tribunales competentes de <Fact field="jurisdictionCity" />, sin perjuicio de los derechos que te
          correspondan como consumidor ante la Procuraduría Federal del Consumidor (PROFECO).
        </p>
      </LegalSection>

      <LegalSection id="contacto" title="14. Contacto">
        <p>
          Responsable: <Fact field="responsable" />. Domicilio: <Fact field="domicilio" />. Soporte:{" "}
          <Fact field="supportEmail" />. Privacidad: <PrivacyContact />.
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
