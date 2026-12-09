import type { Metadata } from "next";
import Link from "next/link";
import { Fact, LegalDocument, LegalSection, PrivacyContact } from "@/components/site/PublicChrome";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Datos personales y acceso con Google en el piloto de AgenticOS by Softvibes.",
};
const toc = [
  { id: "responsable", title: "1. Responsable" },
  { id: "datos", title: "2. Datos y finalidades" },
  { id: "google", title: "3. Google" },
  { id: "terceros", title: "4. Proveedores" },
  { id: "conservacion", title: "5. Conservación y seguridad" },
  { id: "arco", title: "6. Derechos ARCO" },
  { id: "limitar", title: "7. Revocación y límites" },
  { id: "cookies", title: "8. Cookies y cambios" },
];
export default function PrivacidadPage() {
  return <LegalDocument title="Aviso de privacidad integral" toc={toc} intro={<p>Borrador para revisión conforme a la legislación mexicana de protección de datos personales. Describe el piloto actual; no acredita una revisión legal ni la disponibilidad de funciones futuras.</p>}>
    <LegalSection id="responsable" title="1. Responsable">
      <p><Fact field="responsable" />, con domicilio en <Fact field="domicilio" />, es responsable de los datos personales tratados por AgenticOS by Softvibes. Contacto de privacidad: <PrivacyContact />.</p>
    </LegalSection>
    <LegalSection id="datos" title="2. Datos y finalidades del piloto">
      <p>Tratamos nombre, correo, estado de verificación del correo, identificador de Google y foto de perfil cuando Google la proporciona. También registramos sesiones, fechas, dirección IP y datos del navegador para administrar el acceso y prevenir abusos.</p>
      <p>Estos datos se usan para crear y administrar tu cuenta, autenticarte, mostrar tu identidad y atender soporte o solicitudes de privacidad. Las sesiones vencen a los 14 días y pueden renovarse con la actividad.</p>
      <p>Si autorizas el guardado en «Cuéntame tu proyecto», conservamos tus respuestas estructuradas: nombre preferido, ocupación, zona horaria, código de taller opcional, proyecto, objetivos, oferta, audiencia, fortalezas, fricciones, tarea, herramientas, preferencias y aprendizaje. Guardamos el borrador para retomarlo y, tras tu confirmación, el resumen vigente para mostrarlo en Inicio y Mi bóveda. Registramos la versión y fecha de la autorización, revisión y confirmación. No se conserva una transcripción de conversación ni se envían estas respuestas a modelos de IA.</p>
      <p>La ruta personalizada y la carga de archivos siguen pendientes. La conexión con Muse es un piloto restringido a una cuenta autorizada: requiere un consentimiento separado antes de abrir un navegador Chrome aislado en el VPS. El texto de acceso a Meta y los mensajes que envíes pasan por la infraestructura de Softvibes; los mensajes solicitados se transmiten a Muse, que trata lo recibido según sus propias políticas. La autorización para guardar contexto no autoriza esta conexión ni compartir respuestas con Muse.</p>
      <p>No solicitamos datos sensibles ni contraseñas de Google. No subas datos de otras personas sin autorización. El piloto no incluye campañas promocionales, analítica publicitaria ni entrenamiento de modelos con tus datos.</p>
    </LegalSection>
    <LegalSection id="google" title="3. Inicio de sesión con Google">
      <p>Solicitamos únicamente los permisos <code>openid email profile</code>: nombre, correo, foto e identificador de cuenta. No accedemos a Gmail, Drive, Calendar ni contactos. Google procesa tu autenticación conforme a sus propias políticas.</p>
      <p>Los datos de Google se utilizan para la cuenta y el acceso, no para publicidad, venta de datos o entrenamiento de IA. Better Auth almacena información de la cuenta y tokens de autenticación; el cifrado de tokens OAuth está habilitado. No utilizamos esos tokens para acceder a otros servicios de Google.</p>
      <p>El uso y transferencia de información recibida de las API de Google se sujetará a la <a href="https://developers.google.com/terms/api-services-user-data-policy">Política de Datos del Usuario de los Servicios de las API de Google</a>, incluidos sus requisitos de Uso Limitado. Esta declaración forma parte del borrador sujeto a aprobación del responsable.</p>
      <p>Puedes revocar el acceso en <a href="https://myaccount.google.com/connections">las conexiones de tu cuenta de Google</a>. Revocarlo no elimina automáticamente la cuenta ni las sesiones existentes en AgenticOS: solicita también su cancelación si lo deseas.</p>
    </LegalSection>
    <LegalSection id="terceros" title="4. Proveedores y posibles transferencias">
      <p>El piloto se aloja en <Fact field="hostingProvider" />. Google participa en la autenticación. Resend es el proveedor previsto para enlaces por correo, pero el envío todavía no está habilitado en este entorno. Meta/Muse participa solo si la cuenta elegida activa el piloto y autoriza expresamente el envío; no usamos la sesión de otro usuario ni compartimos la clave del servidor de Hermes con Muse.</p>
      <p>Antes de activar otros proveedores deben confirmarse ubicación del tratamiento, contratos, medidas de protección y condiciones aplicables a remisiones o transferencias internacionales. No se presume que todo envío a un tercero esté exento de consentimiento.</p>
      <p>No vendemos ni rentamos datos. Cualquier entrega a autoridades deberá tener fundamento legal.</p>
    </LegalSection>
    <LegalSection id="conservacion" title="5. Conservación y seguridad">
      <p>Los registros de cuenta se conservan mientras la cuenta esté activa y se revisan al recibir una solicitud de cancelación. El vencimiento de una sesión o enlace no equivale por sí solo al borrado físico de su registro.</p>
      <p>Se usa HTTPS en el sitio publicado, cookies de sesión protegidas y acceso restringido al almacenamiento del servidor. Los enlaces mágicos, cuando se habiliten, tendrán vigencia de 15 minutos y su token de verificación se guardará como hash (no como cifrado reversible).</p>
      <p>Los datos de cuenta en SQLite no tienen cifrado por campo. Si activas el piloto Muse, su perfil Chrome aislado conserva cookies de Meta hasta que revocas y se confirma el borrado local; si el servidor falla, señalamos la limpieza pendiente y bloqueamos una nueva activación. Revocar aquí no cierra automáticamente sesiones aún activas en Meta: también puedes cerrarlas allí. Ningún sistema es infalible. La política final de conservación, excepciones legales y copias de respaldo debe aprobarse antes del lanzamiento general; no prometemos eliminación instantánea de todas las copias.</p>
    </LegalSection>
    <LegalSection id="arco" title="6. Acceso, rectificación, cancelación y oposición">
      <p>Solicita el ejercicio de tus derechos ARCO escribiendo a <PrivacyContact />. Incluye tu nombre, correo de cuenta, derecho solicitado y una descripción de los datos involucrados. Para rectificación, indica la corrección requerida.</p>
      <p>Se verificará tu identidad o representación mediante un procedimiento proporcional. No envíes contraseñas, tokens ni documentos de identidad innecesarios en el primer correo. Se te indicará si hace falta información adicional y un medio apropiado para aportarla.</p>
      <p>Las solicitudes deberán atenderse conforme a los plazos y procedimientos legales aplicables. Puedes acudir a la autoridad competente si consideras que no se atendieron tus derechos. Consulta también <Link href="/eliminar-datos">las instrucciones de eliminación</Link>.</p>
    </LegalSection>
    <LegalSection id="limitar" title="7. Revocación y límites de uso">
      <p>Puedes solicitar la revocación de tu consentimiento, limitar el uso o divulgación y pedir la cancelación por correo a <PrivacyContact />. Se te informará de los efectos y de cualquier impedimento legal. La cuenta autorizada del piloto Muse puede revocar desde «Conecta tu Muse»: el permiso se corta de inmediato y el estado informa si falta confirmar la eliminación del perfil del navegador. Para otras cuentas, el acceso MCP de lectura tiene su propia opción de revocación.</p>
    </LegalSection>
    <LegalSection id="cookies" title="8. Cookies, menores y cambios">
      <p>Para no repetir la bienvenida de instalación, recordamos localmente si tú la cerraste. También recordamos si este navegador detectó una instalación; estas preferencias permanecen hasta que borres los datos del sitio. No contienen respuestas de tu proyecto ni se envían al servidor. La instalación no habilita almacenamiento offline de páginas privadas.</p>
      <p>Se utilizan cookies esenciales de autenticación, no de publicidad. Puedes eliminarlas desde el navegador; esto cierra el acceso en ese navegador, pero no borra tu cuenta.</p>
      <p>El piloto está dirigido a mayores de 18 años. Si se detectan datos de menores, contacta al responsable.</p>
      <p>Las actualizaciones se publicarán en esta página con su fecha. Los cambios relevantes de finalidades o proveedores deberán informarse antes de aplicar nuevos tratamientos.</p>
    </LegalSection>
  </LegalDocument>;
}
