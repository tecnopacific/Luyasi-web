import Link from "next/link";

import { site } from "@/app/config";
import type { DocCopy } from "./types";

function Spanish() {
  const mailto = `mailto:${site.privacyEmail}?subject=${encodeURIComponent("Eliminar mi cuenta de Luyasi")}&body=${encodeURIComponent(
    "Quiero eliminar mi cuenta de Luyasi y sus datos.\n\nCorreo de la cuenta: \nInicio de sesión con (correo, Google o Apple): ",
  )}`;
  return (
    <>
      <div className="doc-note">
        <p>
          <strong>Si tienes Luyasi Plus, cancélalo primero</strong> en App Store o Google Play. Borrar la cuenta no detiene
          los cobros de la tienda, y la app no puede cancelarlos por ti.
        </p>
      </div>

      <h2 id="app">Desde la app</h2>
      <ol>
        <li>Abre Luyasi e inicia sesión con la cuenta que quieres borrar.</li>
        <li>Ve a Mi espacio y entra en tu cuenta.</li>
        <li>Toca «Borrar cuenta» y confirma.</li>
      </ol>
      <p>Te avisaremos cuando el borrado termine.</p>

      <h2 id="correo">Por correo, si no puedes entrar a la app</h2>
      <p>
        Escribe a <a href={mailto}>{site.privacyEmail}</a> desde el correo de tu cuenta, o indica con qué la creaste
        (correo, Google o Apple). Podemos pedirte que confirmes que eres tú antes de borrarla.
      </p>
      <p style={{ margin: "20px 0 8px" }}>
        <a className="button" href={mailto}>
          Pedir el borrado por correo
        </a>
      </p>

      <h2 id="que-se-borra">Qué se borra</h2>
      <ul>
        <li>Tu perfil, nombre, país y preferencias.</li>
        <li>Todas tus conversaciones guardadas y sus audios, de inmediato.</li>
        <li>Tu saldo de créditos, incluidos los comprados que no hayas usado. No se pueden recuperar.</li>
        <li>Tu usuario de inicio de sesión y tu registro en el sistema de compras.</li>
      </ul>

      <h2 id="que-se-conserva">Qué se conserva, y por cuánto</h2>
      <ul>
        <li>Los datos mínimos de tus compras que exija la ley contable, sin mensajes ni preferencias.</li>
        <li>Una constancia sin datos personales (el identificador borrado y la fecha) durante 90 días, para descartar avisos de compra que lleguen tarde.</li>
        <li>Las copias de seguridad se renuevan solas: lo borrado desaparece de ellas en 35 días como máximo.</li>
      </ul>
      <p>
        Si usaste Luyasi solo como invitado, no hay cuenta que borrar: tu sesión y sus créditos se eliminan solos a los 30
        días, y puedes borrar la conversación del teléfono desinstalando la app. Más detalles en la{" "}
        <Link href="/privacidad#conservacion">política de privacidad</Link>.
      </p>
    </>
  );
}

function English() {
  const mailto = `mailto:${site.privacyEmail}?subject=${encodeURIComponent("Delete my Luyasi account")}&body=${encodeURIComponent(
    "I want to delete my Luyasi account and its data.\n\nAccount email: \nI sign in with (email, Google or Apple): ",
  )}`;
  return (
    <>
      <div className="doc-note">
        <p>
          <strong>If you have Luyasi Plus, cancel it first</strong> in the App Store or Google Play. Deleting your account
          does not stop the store’s charges, and the app cannot cancel them for you.
        </p>
      </div>

      <h2 id="app">From the app</h2>
      <ol>
        <li>Open Luyasi and sign in with the account you want to delete.</li>
        <li>Go to “Mi espacio” (My space) and open your account.</li>
        <li>Tap “Borrar cuenta” (Delete account) and confirm.</li>
      </ol>
      <p>We will let you know when the deletion is complete.</p>

      <h2 id="correo">By email, if you can’t get into the app</h2>
      <p>
        Write to <a href={mailto}>{site.privacyEmail}</a> from your account’s email address, or tell us how you created
        it (email, Google or Apple). We may ask you to confirm it’s you before deleting it.
      </p>
      <p style={{ margin: "20px 0 8px" }}>
        <a className="button" href={mailto}>
          Request deletion by email
        </a>
      </p>

      <h2 id="que-se-borra">What is deleted</h2>
      <ul>
        <li>Your profile, name, country and preferences.</li>
        <li>All your saved conversations and their audio, immediately.</li>
        <li>Your credit balance, including purchased credits you haven’t used. They cannot be recovered.</li>
        <li>Your sign-in user and your record in the purchase system.</li>
      </ul>

      <h2 id="que-se-conserva">What is kept, and for how long</h2>
      <ul>
        <li>The minimum purchase data that accounting law requires, without messages or preferences.</li>
        <li>A record without personal data (the deleted identifier and the date) for 90 days, to discard purchase notices that arrive late.</li>
        <li>Backups renew themselves: deleted data disappears from them within 35 days at most.</li>
      </ul>
      <p>
        If you only used Luyasi as a guest, there is no account to delete: your session and its credits are deleted
        automatically after 30 days, and you can erase the conversation from your phone by uninstalling the app. More
        details in the <Link href="/en/privacy#conservacion">privacy policy</Link>.
      </p>
    </>
  );
}

export const deleteAccountCopy: DocCopy = {
  path: "/eliminar-cuenta",
  updated: site.legalUpdated,
  es: {
    title: "Eliminar cuenta",
    description: "Cómo borrar tu cuenta de Luyasi y qué datos se eliminan.",
    heading: "Eliminar tu cuenta",
    summary: "Puedes borrar tu cuenta de Luyasi y sus datos cuando quieras, desde la app o por correo.",
    Body: Spanish,
  },
  en: {
    title: "Delete account",
    description: "How to delete your Luyasi account and what data is removed.",
    heading: "Delete your account",
    summary:
      "You can delete your Luyasi account and its data whenever you want, from the app or by email.",
    Body: English,
  },
};
