import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, LegalSection, PrivacyContact } from "@/components/site/PublicChrome";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Eliminar mis datos",
  description: "Cómo pedir la eliminación de tu cuenta y tus datos en AgenticOS.",
};

const toc = [
  { id: "como", title: "Cómo pedirlo" },
  { id: "que", title: "Qué eliminamos" },
  { id: "terceros", title: "Google y tu asistente" },
];

export default async function EliminarDatosPage() {
  const session = await getSession();
  return (
    <LegalDocument
      title="Eliminar mis datos"
      signedIn={Boolean(session)}
      toc={toc}
      intro={<p>Puedes pedir que eliminemos tu cuenta de AgenticOS y todos los datos asociados en cualquier momento.</p>}
    >
      <LegalSection id="como" title="Cómo pedirlo">
        <ol>
          <li>
            Escribe a <PrivacyContact /> desde el correo con el que usas AgenticOS, con el asunto{" "}
            <strong>“Eliminar mi cuenta”</strong>.
          </li>
          <li>Te confirmaremos la solicitud por correo para verificar que eres tú.</li>
          <li>Eliminamos tu cuenta y te avisamos cuando el proceso termine, dentro de los plazos que establece la ley.</li>
        </ol>
        <p>
          Estamos preparando un botón para hacerlo directamente desde <em>Perfil</em>; mientras tanto, el correo es la vía
          oficial.
        </p>
      </LegalSection>

      <LegalSection id="que" title="Qué eliminamos">
        <ul>
          <li>Tu cuenta: nombre, correo, foto y vínculo con tu cuenta de Google.</li>
          <li>Tus sesiones y enlaces de acceso.</li>
          <li>El contenido de tu bóveda, tus respuestas de la entrevista, tu ruta y tus avances.</li>
          <li>En este piloto todavía no se generan tokens personales ni conexiones con asistentes; si estas funciones se habilitan, se actualizará el procedimiento de cancelación.</li>
        </ul>
        <p>
          Las copias de seguridad se eliminan en su ciclo normal de rotación, y podemos conservar solo lo que la ley nos
          obligue a guardar. Más detalles en el <Link href="/privacidad#conservacion">Aviso de privacidad</Link>.
        </p>
      </LegalSection>

      <LegalSection id="terceros" title="Google y tu asistente">
        <ul>
          <li>
            Para quitar el acceso de AgenticOS a tu cuenta de Google entra a{" "}
            <a href="https://myaccount.google.com/connections" target="_blank" rel="noreferrer">myaccount.google.com/connections</a>.
          </li>
          <li>
            Lo que tu asistente (por ejemplo, Muse) ya haya recibido lo administra su proveedor según sus propias políticas;
            revisa las opciones de privacidad de ese servicio.
          </li>
        </ul>
      </LegalSection>
    </LegalDocument>
  );
}
