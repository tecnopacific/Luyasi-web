import Link from "next/link";

import { site } from "@/app/config";
import type { DocCopy } from "./types";

const { operator, supportEmail } = site;

function Spanish() {
  return (
    <>
      <h2 id="servicio">Quién presta el servicio</h2>
      <p>
        Luyasi es un producto desarrollado y operado por <a href={operator.website}>{operator.legalName}</a> (en adelante,
        «TecnoPacific»), con sede en {operator.location}. En estos términos, «nosotros» se refiere a TecnoPacific y
        «tú», a quien usa la app.
      </p>

      <h2 id="que-es">Qué es Luyasi</h2>
      <p>
        Luyasi es un acompañante espiritual virtual que funciona con inteligencia artificial. Te escucha, conversa
        contigo y puede crear oraciones y reflexiones o explicar lecturas de textos sagrados.
      </p>
      <div className="doc-note">
        <p>
          <strong>Luyasi no es una persona.</strong> No es sacerdote, pastor, guía religioso, terapeuta ni profesional de
          la salud, y no habla en nombre de Dios ni de ninguna tradición. No ofrece confesión, sacramentos ni absolución,
          y no reemplaza la terapia, la atención médica ni la ayuda profesional.
        </p>
      </div>

      <h2 id="emergencias">En una emergencia</h2>
      <p>
        Luyasi no es un servicio de emergencias y no incluye conversación con una persona. Si tu vida o la de alguien
        está en peligro, llama a los servicios de emergencia de tu país o consulta las{" "}
        <Link href="/ayuda">líneas de ayuda</Link>. Cuando la app detecta señales de riesgo, te muestra esas líneas sin
        costo, pero esa detección es automática y puede fallar: no dependas de ella.
      </p>

      <h2 id="edad">Edad</h2>
      <p>Debes tener al menos 18 años para usar Luyasi.</p>

      <h2 id="cuenta">Invitado y cuenta</h2>
      <ul>
        <li>Puedes empezar como invitado, sin cuenta. La sesión de invitado y sus créditos caducan a los 30 días si no creas una cuenta.</li>
        <li>Para guardar historial, usar la voz o comprar, necesitas una cuenta con correo, Google o Apple.</li>
        <li>Eres responsable de mantener seguro el acceso a tu cuenta.</li>
        <li>Puedes borrar tu cuenta cuando quieras desde la app. Ver <Link href="/eliminar-cuenta">Eliminar cuenta</Link>.</li>
      </ul>

      <h2 id="creditos">Créditos</h2>
      <p>Luyasi funciona con créditos. Antes de cada acción que los consume, la app te lo indica.</p>
      <ul>
        <li>Cuesta 1 crédito: cada mensaje, cada oración o reflexión creada y cada explicación de una lectura.</li>
        <li>
          Es gratis: la respuesta cuando hay señales de riesgo, la sección de ayuda, leer y escuchar la biblioteca y volver
          a escuchar una respuesta ya generada.
        </li>
        <li>Como invitado recibes 5 créditos, una sola vez por dispositivo. Al crear tu cuenta recibes 20 más y conservas los de invitado que no usaste.</li>
        <li>Los créditos gratis de la cuenta y los de paquetes comprados no vencen. Los del plan mensual se renuevan cada mes y los no usados no se acumulan.</li>
        <li>Si una respuesta falla por un error nuestro, el crédito se te devuelve.</li>
        <li>Los créditos no son dinero, no se pueden canjear por efectivo ni transferir a otra persona.</li>
      </ul>

      <h2 id="compras">Suscripción y compras</h2>
      <ul>
        <li>
          Luyasi Plus (mensual o anual) y los paquetes de créditos se compran dentro de la app con el sistema de pago de
          Apple o de Google, y se rigen también por sus condiciones.
        </li>
        <li>Antes de pagar verás el precio, el periodo, cómo se renueva y cómo cancelar.</li>
        <li>
          La suscripción se renueva automáticamente hasta que la canceles desde los ajustes de tu cuenta de App Store o de
          Google Play. Al cancelar, conservas el plan hasta el final del periodo pagado.
        </li>
        <li>Borrar tu cuenta de Luyasi no cancela la suscripción: debes cancelarla en la tienda.</li>
        <li>
          Los reembolsos los gestionan Apple o Google según sus políticas. Si te reembolsan un paquete, se retiran los
          créditos que aún queden de ese paquete.
        </li>
      </ul>

      <h2 id="contenido">Lo que genera Luyasi</h2>
      <ul>
        <li>Las respuestas, oraciones y reflexiones se generan con IA y pueden contener errores. Úsalas con tu propio criterio.</li>
        <li>Las oraciones y reflexiones siempre llevan la etiqueta «creada por Luyasi»: no son textos tradicionales ni oficiales de ninguna religión.</li>
        <li>
          Los textos de la biblioteca proceden de ediciones verificadas, indicadas en cada lectura. Luyasi no debe citar
          textos sagrados fuera de ese catálogo; si lo hace, no tomes la cita como exacta.
        </li>
        <li>Puedes usar lo que Luyasi crea para ti con fines personales.</li>
      </ul>

      <h2 id="uso">Uso aceptable</h2>
      <p>Al usar Luyasi, te comprometes a no:</p>
      <ul>
        <li>Usarla para hacer daño a otras personas o para planear actos ilegales.</li>
        <li>Intentar saltarte los límites de créditos, la verificación del dispositivo o las protecciones del servicio.</li>
        <li>Acceder de forma automatizada, copiar el servicio o intentar obtener sus instrucciones internas.</li>
        <li>Hacerte pasar por otra persona o presentar lo que genera Luyasi como palabra de una autoridad religiosa.</li>
      </ul>
      <p>Podemos suspender una cuenta o un dispositivo que incumpla estas reglas.</p>

      <h2 id="propiedad">Propiedad intelectual</h2>
      <p>
        La app, la marca Luyasi, su logo y su diseño nos pertenecen. Los textos de la biblioteca pertenecen a sus
        titulares y se muestran según su licencia o porque son de dominio público.
      </p>

      <h2 id="disponibilidad">Disponibilidad y cambios</h2>
      <p>
        Hacemos lo posible para que Luyasi esté disponible siempre, pero puede haber interrupciones. Podemos mejorar,
        cambiar o retirar funciones. Si un cambio afecta lo que pagaste, te avisaremos con antelación.
      </p>

      <h2 id="responsabilidad">Responsabilidad</h2>
      <p>
        Luyasi es un acompañamiento, no un consejo profesional. En la medida en que la ley lo permita, no respondemos por
        decisiones que tomes basándote en sus respuestas. Nada en estos términos limita los derechos que te da la ley de
        protección al consumidor de tu país.
      </p>

      <h2 id="ley">Ley aplicable</h2>
      <p>
        Estos términos se rigen por las leyes de Colombia, sin perjuicio de las normas de protección al consumidor que te
        correspondan en tu país de residencia.
      </p>

      <h2 id="cambios">Cambios en estos términos</h2>
      <p>
        Si cambiamos algo importante, te avisaremos en la app antes de que se aplique. Si no estás de acuerdo, puedes
        dejar de usar Luyasi y borrar tu cuenta.
      </p>

      <h2 id="contacto">Contacto</h2>
      <p>
        Escríbenos a <a href={`mailto:${supportEmail}`}>{supportEmail}</a>. La forma en que tratamos tus datos está en la{" "}
        <Link href="/privacidad">política de privacidad</Link>.
      </p>
    </>
  );
}

function English() {
  return (
    <>
      <h2 id="servicio">Who provides the service</h2>
      <p>
        Luyasi is a product developed and operated by <a href={operator.website}>{operator.legalName}</a> (hereinafter,
        “TecnoPacific”), based in {operator.location}. In these terms, “we” refers to TecnoPacific and “you” to the person
        using the app.
      </p>

      <h2 id="que-es">What Luyasi is</h2>
      <p>
        Luyasi is a virtual spiritual companion that runs on artificial intelligence. It listens to you, talks with you and
        can create prayers and reflections or explain readings from sacred texts.
      </p>
      <div className="doc-note">
        <p>
          <strong>Luyasi is not a person.</strong> It is not a priest, pastor, religious guide, therapist or health
          professional, and it does not speak on behalf of God or of any tradition. It does not offer confession,
          sacraments or absolution, and it does not replace therapy, medical care or professional help.
        </p>
      </div>

      <h2 id="emergencias">In an emergency</h2>
      <p>
        Luyasi is not an emergency service and does not include conversations with a person. If your life or someone
        else’s is in danger, call your country’s emergency services or check the <Link href="/en/help">help lines</Link>.
        When the app detects signs of risk, it shows you those lines at no cost, but that detection is automatic and can
        fail: do not depend on it.
      </p>

      <h2 id="edad">Age</h2>
      <p>You must be at least 18 years old to use Luyasi.</p>

      <h2 id="cuenta">Guest and account</h2>
      <ul>
        <li>You can start as a guest, without an account. The guest session and its credits expire after 30 days if you don’t create an account.</li>
        <li>To save history, use voice or make purchases, you need an account with email, Google or Apple.</li>
        <li>You are responsible for keeping access to your account secure.</li>
        <li>You can delete your account from the app whenever you want. See <Link href="/en/delete-account">Delete account</Link>.</li>
      </ul>

      <h2 id="creditos">Credits</h2>
      <p>Luyasi works with credits. Before each action that uses them, the app tells you.</p>
      <ul>
        <li>These cost 1 credit: each message, each prayer or reflection created and each explanation of a reading.</li>
        <li>
          These are free: the response when there are signs of risk, the help section, reading and listening to the library,
          and listening again to a response already generated.
        </li>
        <li>As a guest you receive 5 credits, once per device. When you create your account you receive 20 more and keep any guest credits you didn’t use.</li>
        <li>The account’s free credits and those from purchased packs do not expire. Those from the monthly plan renew each month, and unused ones do not roll over.</li>
        <li>If a response fails because of an error on our side, the credit is returned to you.</li>
        <li>Credits are not money and cannot be exchanged for cash or transferred to another person.</li>
      </ul>

      <h2 id="compras">Subscription and purchases</h2>
      <ul>
        <li>
          Luyasi Plus (monthly or annual) and credit packs are purchased inside the app with Apple’s or Google’s payment
          system, and are also governed by their terms.
        </li>
        <li>Before paying you will see the price, the period, how it renews and how to cancel.</li>
        <li>
          The subscription renews automatically until you cancel it from your App Store or Google Play account settings.
          When you cancel, you keep the plan until the end of the paid period.
        </li>
        <li>Deleting your Luyasi account does not cancel the subscription: you must cancel it in the store.</li>
        <li>
          Refunds are handled by Apple or Google under their policies. If a pack is refunded, any credits remaining from
          that pack are removed.
        </li>
      </ul>

      <h2 id="contenido">What Luyasi generates</h2>
      <ul>
        <li>Responses, prayers and reflections are generated with AI and may contain errors. Use them with your own judgment.</li>
        <li>Prayers and reflections always carry the label “creada por Luyasi” (created by Luyasi): they are not traditional or official texts of any religion.</li>
        <li>
          The library’s texts come from verified editions, indicated in each reading. Luyasi should not quote sacred texts
          from outside that catalog; if it does, do not take the quote as exact.
        </li>
        <li>You may use what Luyasi creates for you for personal purposes.</li>
      </ul>

      <h2 id="uso">Acceptable use</h2>
      <p>When using Luyasi, you agree not to:</p>
      <ul>
        <li>Use it to harm other people or to plan illegal acts.</li>
        <li>Try to bypass the credit limits, the device verification or the service’s protections.</li>
        <li>Access it by automated means, copy the service or try to obtain its internal instructions.</li>
        <li>Impersonate another person or present what Luyasi generates as the word of a religious authority.</li>
      </ul>
      <p>We may suspend an account or device that breaks these rules.</p>

      <h2 id="propiedad">Intellectual property</h2>
      <p>
        The app, the Luyasi brand, its logo and its design belong to us. The library’s texts belong to their owners and are
        shown under their license or because they are in the public domain.
      </p>

      <h2 id="disponibilidad">Availability and changes</h2>
      <p>
        We do what we can to keep Luyasi available at all times, but there may be interruptions. We may improve, change or
        remove features. If a change affects something you paid for, we will notify you in advance.
      </p>

      <h2 id="responsabilidad">Liability</h2>
      <p>
        Luyasi offers companionship, not professional advice. To the extent the law allows, we are not liable for decisions
        you make based on its responses. Nothing in these terms limits the rights that your country’s consumer protection
        law gives you.
      </p>

      <h2 id="ley">Governing law</h2>
      <p>
        These terms are governed by the laws of Colombia, without prejudice to the consumer protection rules that apply to
        you in your country of residence.
      </p>

      <h2 id="cambios">Changes to these terms</h2>
      <p>
        If we change something important, we will notify you in the app before it applies. If you do not agree, you can
        stop using Luyasi and delete your account.
      </p>

      <h2 id="contacto">Contact</h2>
      <p>
        Write to us at <a href={`mailto:${supportEmail}`}>{supportEmail}</a>. How we handle your data is described in the{" "}
        <Link href="/en/privacy">privacy policy</Link>.
      </p>
    </>
  );
}

export const termsCopy: DocCopy = {
  path: "/terminos",
  updated: site.legalUpdated,
  es: {
    title: "Términos y condiciones",
    description: "Las condiciones para usar Luyasi: qué es, qué no es, créditos, compras y responsabilidades.",
    heading: "Términos y condiciones",
    summary: "Las reglas para usar Luyasi, escritas para que se entiendan. Al usar la app, las aceptas.",
    Body: Spanish,
  },
  en: {
    title: "Terms and conditions",
    description: "The conditions for using Luyasi: what it is, what it is not, credits, purchases and responsibilities.",
    heading: "Terms and conditions",
    summary:
      "The rules for using Luyasi, written to be understood. By using the app, you accept them.",
    Body: English,
  },
};
