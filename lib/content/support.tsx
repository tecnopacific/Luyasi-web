import Link from "next/link";

import { site } from "@/app/config";
import type { DocCopy } from "./types";

const faqsEs: { q: string; a: React.ReactNode }[] = [
  {
    q: "¿Luyasi es una persona?",
    a: (
      <p>
        No. Es una inteligencia artificial, y siempre lo dice. Bajo su nombre verás «Acompañante virtual con IA». Esta
        versión no incluye conversación con una persona.
      </p>
    ),
  },
  {
    q: "¿Tengo que tener una religión para usarla?",
    a: (
      <p>
        No. Luyasi acompaña a cualquier persona, con o sin creencia. Indicar tu preferencia espiritual es opcional y
        puedes cambiarla cuando quieras en Mi espacio, sin perder tu historial.
      </p>
    ),
  },
  {
    q: "¿Qué tradiciones conoce?",
    a: (
      <>
        <p>
          Hay contenido revisado por personas de cada tradición para el cristianismo católico y evangélico, el judaísmo,
          el islam, el budismo, el hinduismo y la espiritualidad sin religión.
        </p>
        <p>Si la tuya no está, Luyasi te acompaña con lenguaje abierto y te dice que aún no tiene lecturas verificadas de ella.</p>
      </>
    ),
  },
  {
    q: "¿Cómo funcionan los créditos?",
    a: (
      <>
        <p>
          Cada mensaje, oración o explicación de una lectura cuesta 1 crédito. Empiezas con 5 sin cuenta y recibes 20 más
          al crearla. Leer y escuchar la biblioteca, la ayuda y las respuestas en una situación de riesgo son siempre
          gratis.
        </p>
        <p>
          Si una respuesta falla, el crédito vuelve a tu saldo. Los detalles están en los{" "}
          <Link href="/terminos#creditos">términos</Link>.
        </p>
      </>
    ),
  },
  {
    q: "¿Quién puede leer lo que escribo?",
    a: (
      <p>
        Tus mensajes solo se usan para responderte. Sin historial, no se guardan en nuestros servidores. Con historial,
        se guardan cifrados para que puedas retomarlos, hasta que los borres. Más en la{" "}
        <Link href="/privacidad">política de privacidad</Link>.
      </p>
    ),
  },
  {
    q: "Luyasi me mostró líneas de ayuda en lugar de responder",
    a: (
      <>
        <p>
          Cuando detecta en un mensaje señales de que alguien puede estar en peligro, Luyasi muestra las líneas de ayuda
          de tu país en lugar de una respuesta normal. No se cobra ningún crédito.
        </p>
        <p>
          Si fue un error, puedes seguir escribiendo con otras palabras. Si no lo fue, por favor llama: hay personas
          preparadas para escucharte ahora.
        </p>
      </>
    ),
  },
  {
    q: "¿Cómo cancelo la suscripción?",
    a: (
      <p>
        Desde los ajustes de tu cuenta de App Store o de Google Play, en Suscripciones. La app no puede cancelarla por ti.
        Conservas el plan hasta el final del periodo pagado.
      </p>
    ),
  },
  {
    q: "Compré créditos y no aparecen",
    a: (
      <p>
        Cierra y vuelve a abrir la app con la misma cuenta. Si siguen sin aparecer después de unos minutos, escríbenos
        con la fecha de la compra y el correo de tu cuenta. No envíes datos de tu tarjeta.
      </p>
    ),
  },
  {
    q: "¿Cómo borro mi cuenta?",
    a: (
      <p>
        Desde la app, en Mi espacio. También puedes pedirlo por correo. Ver <Link href="/eliminar-cuenta">Eliminar cuenta</Link>.
      </p>
    ),
  },
];

function Spanish() {
  return (
    <>
      <h2>Preguntas frecuentes</h2>
      <dl className="faq">
        {faqsEs.map((f) => (
          <div key={f.q}>
            <dt>{f.q}</dt>
            <dd>{f.a}</dd>
          </div>
        ))}
      </dl>

      <div className="contact-box">
        <h2>Escríbenos</h2>
        <p>
          Respondemos por correo, normalmente en uno o dos días hábiles. Cuéntanos qué pasó y desde qué teléfono, sin
          incluir el contenido de tus conversaciones.
        </p>
        <p>
          <a className="button" href={`mailto:${site.supportEmail}?subject=Soporte%20Luyasi`}>
            Escribir a {site.supportEmail}
          </a>
        </p>
        <p>
          Este correo no atiende emergencias. Si estás en peligro, ve a <Link href="/ayuda">Ayuda inmediata</Link>.
        </p>
      </div>
    </>
  );
}

const faqsEn: { q: string; a: React.ReactNode }[] = [
  {
    q: "Is the app available in English?",
    a: <p>Not yet. This website is in English, but the app and Luyasi’s answers are in Spanish.</p>,
  },
  {
    q: "Is Luyasi a person?",
    a: (
      <p>
        No. It is an artificial intelligence, and it always says so. Under its name you will see “Acompañante virtual con
        IA” (Virtual AI companion). This version does not include conversations with a person.
      </p>
    ),
  },
  {
    q: "Do I need to have a religion to use it?",
    a: (
      <p>
        No. Luyasi is for anyone, with or without a belief. Stating your spiritual preference is optional, and you can
        change it whenever you want in “Mi espacio” (My space) without losing your history.
      </p>
    ),
  },
  {
    q: "Which traditions does it know?",
    a: (
      <>
        <p>
          There is content reviewed by people from each tradition for Catholic and Evangelical Christianity, Judaism,
          Islam, Buddhism, Hinduism and spirituality without religion.
        </p>
        <p>If yours isn’t there, Luyasi keeps you company with open language and tells you it doesn’t have verified readings from it yet.</p>
      </>
    ),
  },
  {
    q: "How do credits work?",
    a: (
      <>
        <p>
          Each message, prayer or explanation of a reading costs 1 credit. You start with 5 without an account and receive
          20 more when you create one. Reading and listening to the library, the help section and the responses in a risk
          situation are always free.
        </p>
        <p>
          If a response fails, the credit goes back to your balance. The details are in the{" "}
          <Link href="/en/terms#creditos">terms</Link>.
        </p>
      </>
    ),
  },
  {
    q: "Who can read what I write?",
    a: (
      <p>
        Your messages are only used to answer you. Without history, they are not stored on our servers. With history, they
        are stored encrypted so you can pick them up again, until you delete them. More in the{" "}
        <Link href="/en/privacy">privacy policy</Link>.
      </p>
    ),
  },
  {
    q: "Luyasi showed me help lines instead of answering",
    a: (
      <>
        <p>
          When it detects signs in a message that someone may be in danger, Luyasi shows the help lines for your country
          instead of a regular response. No credit is charged.
        </p>
        <p>
          If it was a mistake, you can keep writing in other words. If it wasn’t, please call: there are people trained to
          listen to you right now.
        </p>
      </>
    ),
  },
  {
    q: "How do I cancel my subscription?",
    a: (
      <p>
        From your App Store or Google Play account settings, under Subscriptions. The app cannot cancel it for you. You
        keep the plan until the end of the paid period.
      </p>
    ),
  },
  {
    q: "I bought credits and they don’t show up",
    a: (
      <p>
        Close the app and open it again with the same account. If they still don’t appear after a few minutes, write to us
        with the date of the purchase and your account’s email address. Don’t send your card details.
      </p>
    ),
  },
  {
    q: "How do I delete my account?",
    a: (
      <p>
        From the app, in “Mi espacio” (My space). You can also request it by email. See{" "}
        <Link href="/en/delete-account">Delete account</Link>.
      </p>
    ),
  },
];

function English() {
  return (
    <>
      <h2>Frequently asked questions</h2>
      <dl className="faq">
        {faqsEn.map((f) => (
          <div key={f.q}>
            <dt>{f.q}</dt>
            <dd>{f.a}</dd>
          </div>
        ))}
      </dl>

      <div className="contact-box">
        <h2>Write to us</h2>
        <p>
          We answer by email, usually within one or two business days. Tell us what happened and on which phone, without
          including the content of your conversations.
        </p>
        <p>
          <a className="button" href={`mailto:${site.supportEmail}?subject=Luyasi%20support`}>
            Email {site.supportEmail}
          </a>
        </p>
        <p>
          This inbox does not handle emergencies. If you are in danger, go to <Link href="/en/help">Immediate help</Link>.
        </p>
      </div>
    </>
  );
}

export const supportCopy: DocCopy = {
  path: "/soporte",
  es: {
    title: "Soporte",
    description: "Preguntas frecuentes sobre Luyasi y cómo contactarnos.",
    heading: "Soporte",
    summary: "Respuestas a las dudas más comunes. Si no encuentras la tuya, escríbenos.",
    Body: Spanish,
  },
  en: {
    title: "Support",
    description: "Frequently asked questions about Luyasi and how to contact us.",
    heading: "Support",
    summary:
      "Answers to the most common questions. If you can’t find yours, write to us.",
    Body: English,
  },
};
