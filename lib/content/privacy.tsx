import Link from "next/link";

import { site } from "@/app/config";
import type { DocCopy } from "./types";

const { operator, privacyEmail } = site;

function Spanish() {
  return (
    <>
      <h2>En pocas palabras</h2>
      <ul>
        <li>Puedes usar Luyasi sin cuenta. Como invitado, no guardamos el texto de tus conversaciones.</li>
        <li>
          Con cuenta, el historial es opcional: te lo preguntamos sin respuesta marcada, y puedes apagarlo y borrarlo
          cuando quieras.
        </li>
        <li>Tus mensajes solo se usan para responderte. No los vendemos, no hacemos publicidad con ellos y no se usan para entrenar modelos de IA.</li>
        <li>Puedes borrar tu cuenta y sus datos desde la app.</li>
      </ul>

      <h2 id="responsable">Quién es responsable</h2>
      <p>
        El responsable del tratamiento de tus datos es <a href={operator.website}>{operator.legalName}</a> (en adelante,
        «TecnoPacific»), con sede en {operator.location}. Para cualquier asunto de privacidad, escríbenos a{" "}
        <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>.
      </p>

      <h2 id="datos">Qué datos tratamos y para qué</h2>
      <div className="doc-table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Dato</th>
              <th scope="col">Cuándo</th>
              <th scope="col">Para qué</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Identificador de invitado y verificación del dispositivo (App Attest en iPhone, Play Integrity en Android)</td>
              <td>Al abrir la app por primera vez</td>
              <td>Crear tu sesión y dar los créditos de bienvenida una sola vez por dispositivo</td>
            </tr>
            <tr>
              <td>Correo electrónico, o el identificador que entregan Google o Apple</td>
              <td>Si creas una cuenta</td>
              <td>Identificarte y mantener tu saldo y tus preferencias</td>
            </tr>
            <tr>
              <td>Nombre o apodo</td>
              <td>Si decides darlo</td>
              <td>Llamarte como prefieras</td>
            </tr>
            <tr>
              <td>Preferencia espiritual</td>
              <td>Si decides indicarla</td>
              <td>Acompañarte desde tu tradición, o con lenguaje abierto. Se guarda solo en tu teléfono y viaja con cada mensaje; no la guardamos en nuestros servidores</td>
            </tr>
            <tr>
              <td>País</td>
              <td>Cuando lo eliges en Ayuda; si no lo eliges, se toma la región de tu teléfono</td>
              <td>Mostrarte las líneas de ayuda correctas. Se guarda solo en tu teléfono; no nos lo envía</td>
            </tr>
            <tr>
              <td>Preferencias de la app: apariencia, tamaño de letra y voz de Luyasi</td>
              <td>Cuando las eliges</td>
              <td>Mostrarte la app como prefieres. Se guardan solo en tu teléfono; la voz elegida acompaña cada petición de audio</td>
            </tr>
            <tr>
              <td>Mensajes, intenciones de oración y preguntas sobre lecturas</td>
              <td>Cada vez que escribes o dictas</td>
              <td>Revisar si hay señales de riesgo y generar la respuesta. Solo se guardan si activas el historial</td>
            </tr>
            <tr>
              <td>Tu voz</td>
              <td>Si usas el micrófono (solo con cuenta)</td>
              <td>Convertirla en texto mientras hablas, también al conversar por voz. El audio no se guarda</td>
            </tr>
            <tr>
              <td>Respuestas de Luyasi leídas en voz alta</td>
              <td>Al llegar cada respuesta si «Hablar al responder» está activo (viene activado; se apaga en «Mi espacio»), al tocar el altavoz o al conversar por voz</td>
              <td>Convertir en voz el texto de la respuesta</td>
            </tr>
            <tr>
              <td>Créditos, compras y suscripción</td>
              <td>Al usar créditos o comprar</td>
              <td>Llevar tu saldo y aplicar tus compras. No recibimos los datos de tu tarjeta</td>
            </tr>
            <tr>
              <td>Reportes de respuestas: el texto de Luyasi que reportas, el motivo y tu comentario si lo escribes</td>
              <td>Si tocas «Reportar respuesta»</td>
              <td>Revisar y mejorar las respuestas de Luyasi. No se asocian a tu cuenta ni a tu identificador</td>
            </tr>
            <tr>
              <td>Aviso de que hubo una situación de riesgo, sin su contenido</td>
              <td>Si la protección se activa</td>
              <td>Comprobar que la protección funciona</td>
            </tr>
            <tr>
              <td>Datos técnicos: dirección IP, tipo de dispositivo, errores</td>
              <td>Al conectarte</td>
              <td>Proteger el servicio contra abusos y corregir fallos. Los registros no incluyen el texto de tus mensajes</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="sensibles">Datos sensibles y tu consentimiento</h2>
      <p>
        Tus creencias religiosas y lo que cuentas sobre tu salud emocional son datos sensibles según la ley colombiana
        (Ley 1581 de 2012) y la de muchos otros países. Por eso:
      </p>
      <ul>
        <li>Indicar tu preferencia espiritual, tu nombre o guardar el historial es siempre opcional. Puedes usar Luyasi sin hacerlo.</li>
        <li>Solo tratamos estos datos con tu autorización expresa, que das al tocar «Acepto y empiezo» la primera vez que abres la app (y de nuevo al crear una cuenta), y puedes retirarla en cualquier momento.</li>
        <li>Están cifrados en nuestros servidores y no se usan para ningún otro fin.</li>
      </ul>
      <p>
        Si estás en la Unión Europea, la base para tratar estos datos es tu consentimiento explícito; para el resto (tu
        cuenta, tu saldo y tus compras), la ejecución del servicio que pides.
      </p>

      <h2 id="ia">Cómo funciona la inteligencia artificial</h2>
      <p>
        Las respuestas las genera un modelo de lenguaje que se ejecuta en Amazon Bedrock, el servicio de IA de Amazon Web
        Services, dentro de nuestra cuenta. Enviamos al modelo solo lo necesario: tus últimos mensajes de la conversación
        (hasta ocho), tu nombre y tu preferencia si los diste.
      </p>
      <ul>
        <li>El registro de peticiones del modelo está desactivado: Amazon no guarda tus mensajes.</li>
        <li>La empresa que creó el modelo no recibe tus textos.</li>
        <li>Ni nosotros ni nuestros proveedores usamos tus conversaciones para entrenar modelos de IA.</li>
      </ul>
      <p>
        Antes de responder, cada texto pasa por una revisión automática que busca señales de riesgo (ideas de suicidio,
        autolesión o violencia). Si las encuentra, Luyasi no genera una respuesta normal: te muestra líneas de ayuda de tu
        país. De ese momento solo queda constancia de que ocurrió y por qué función llegó, nunca de lo que escribiste.
        Ninguna persona lee tus mensajes para hacer esta revisión.
      </p>

      <h2 id="proveedores">Con quién compartimos datos</h2>
      <p>No vendemos ni alquilamos tus datos. Solo los compartimos con proveedores que nos ayudan a prestar el servicio y que los tratan siguiendo nuestras instrucciones:</p>
      <ul>
        <li>
          <strong>Amazon Web Services</strong>: alojamiento, base de datos, inicio de sesión (Amazon Cognito), IA (Amazon
          Bedrock), voz a texto (Amazon Transcribe), texto a voz de respaldo (Amazon Polly) y correo (Amazon SES). Tenemos activada la exclusión que impide
          que Amazon use el contenido para mejorar sus servicios de IA.
        </li>
        <li>
          <strong>ElevenLabs</strong>: genera la voz de Luyasi. Recibe solo el texto de las respuestas de Luyasi que se
          leen en voz alta, sin tu nombre, tu correo ni tu identificador. Nunca recibe tus mensajes.
        </li>
        <li>
          <strong>Apple y Google</strong>: verificación del dispositivo, inicio de sesión si eliges esas opciones y cobro de
          las compras dentro de la app.
        </li>
        <li>
          <strong>RevenueCat</strong>: validación de compras y suscripciones. Solo recibe tu identificador de usuario y los
          datos de la compra, nunca tus mensajes.
        </li>
      </ul>
      <p>También podríamos entregar datos si una autoridad competente lo exige conforme a la ley.</p>

      <h2 id="transferencias">Dónde se guardan</h2>
      <p>
        Nuestros servidores están en Amazon Web Services, en Estados Unidos (región de Virginia del Norte). Al usar Luyasi
        desde otro país, tus datos se transfieren allí. AWS aplica medidas de seguridad y contractuales para estas
        transferencias.
      </p>

      <h2 id="conservacion">Cuánto tiempo los guardamos</h2>
      <div className="doc-table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Dato</th>
              <th scope="col">Plazo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sesión y créditos de invitado</td>
              <td>30 días si no creas una cuenta; después se borran sin posibilidad de recuperarlos</td>
            </tr>
            <tr>
              <td>Conversaciones con el historial activado</td>
              <td>Hasta que las borres, apagues el historial y elijas borrarlo, o borres tu cuenta</td>
            </tr>
            <tr>
              <td>Conversaciones con el historial apagado</td>
              <td>No se guardan en nuestros servidores</td>
            </tr>
            <tr>
              <td>Audio de las respuestas leídas en voz alta</td>
              <td>Sin historial, no se guarda. Con historial, alrededor de 1 a 2 días</td>
            </tr>
            <tr>
              <td>Audio que dictas</td>
              <td>No se guarda</td>
            </tr>
            <tr>
              <td>Reportes de respuestas</td>
              <td>1 año; después se borran solos</td>
            </tr>
            <tr>
              <td>Correos que nos escribes a soporte o privacidad</td>
              <td>Se reenvían a nuestro buzón de atención; la copia en el servidor de correo se borra a los 7 días</td>
            </tr>
            <tr>
              <td>Registros técnicos</td>
              <td>30 días, sin texto de mensajes</td>
            </tr>
            <tr>
              <td>Copias de seguridad</td>
              <td>Lo borrado desaparece de ellas en 35 días como máximo</td>
            </tr>
            <tr>
              <td>Constancia de una cuenta borrada (solo el identificador y la fecha)</td>
              <td>90 días, para descartar avisos de compra que lleguen tarde</td>
            </tr>
            <tr>
              <td>Datos mínimos de compras</td>
              <td>El tiempo que exija la ley contable, sin mensajes ni preferencias</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="seguridad">Cómo los protegemos</h2>
      <p>
        Los datos viajan cifrados y se guardan cifrados. Los audios están en un almacenamiento privado al que solo se accede
        con enlaces que caducan a los 15 minutos. Las claves y secretos no están dentro de la app, y el acceso a los
        sistemas está limitado a las personas que los operan.
      </p>

      <h2 id="derechos">Tus derechos</h2>
      <p>Puedes, en cualquier momento:</p>
      <ul>
        <li>Conocer qué datos tuyos tratamos y pedir una copia.</li>
        <li>Actualizarlos o corregirlos.</li>
        <li>Pedir que los borremos y retirar tu autorización.</li>
        <li>Oponerte a un tratamiento o pedir que lo limitemos.</li>
        <li>Pedir prueba de la autorización que nos diste.</li>
      </ul>
      <p>
        Muchos de estos cambios los puedes hacer directamente en la app, en Mi espacio. Para lo demás, escribe a{" "}
        <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a> desde el correo de tu cuenta. En Colombia respondemos las
        consultas en un máximo de 10 días hábiles y los reclamos en 15 días hábiles.
      </p>
      <p>
        Si no quedas conforme, puedes acudir a la autoridad de protección de datos de tu país: en Colombia, la
        Superintendencia de Industria y Comercio; en España, la Agencia Española de Protección de Datos; en México, la
        autoridad que la ley designe.
      </p>

      <h2 id="edad">Edad mínima</h2>
      <p>
        Luyasi es solo para mayores de 18 años. Si sabemos que una persona menor de edad nos dio datos, los borramos.
      </p>

      <h2 id="borrado">Borrar tu cuenta</h2>
      <p>
        Puedes borrar tu cuenta desde la app o pedirlo por correo. Te explicamos qué se borra y qué se conserva en{" "}
        <Link href="/eliminar-cuenta">Eliminar cuenta</Link>.
      </p>

      <h2 id="cambios">Cambios en esta política</h2>
      <p>
        Si cambiamos algo importante, te avisaremos en la app antes de que se aplique. La fecha de arriba indica la última
        actualización.
      </p>
    </>
  );
}

function English() {
  return (
    <>
      <h2>In short</h2>
      <ul>
        <li>You can use Luyasi without an account. As a guest, we do not store the text of your conversations.</li>
        <li>
          With an account, history is optional: we ask you with no answer preselected, and you can turn it off and delete it
          whenever you want.
        </li>
        <li>Your messages are only used to answer you. We do not sell them, we do not advertise with them and they are not used to train AI models.</li>
        <li>You can delete your account and its data from the app.</li>
      </ul>

      <h2 id="responsable">Who is responsible</h2>
      <p>
        The controller of your data is <a href={operator.website}>{operator.legalName}</a> (hereinafter, “TecnoPacific”),
        based in {operator.location}. For any privacy matter, write to us at{" "}
        <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>.
      </p>

      <h2 id="datos">What data we process and why</h2>
      <div className="doc-table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Data</th>
              <th scope="col">When</th>
              <th scope="col">What for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Guest identifier and device verification (App Attest on iPhone, Play Integrity on Android)</td>
              <td>When you open the app for the first time</td>
              <td>To create your session and give the welcome credits only once per device</td>
            </tr>
            <tr>
              <td>Email address, or the identifier provided by Google or Apple</td>
              <td>If you create an account</td>
              <td>To identify you and keep your balance and preferences</td>
            </tr>
            <tr>
              <td>Name or nickname</td>
              <td>If you choose to give it</td>
              <td>To call you what you prefer</td>
            </tr>
            <tr>
              <td>Spiritual preference</td>
              <td>If you choose to state it</td>
              <td>To accompany you from your tradition, or with open language. It is stored only on your phone and sent with each message; we do not store it on our servers</td>
            </tr>
            <tr>
              <td>Country</td>
              <td>When you choose it in Help; if you don’t, your phone’s region is used</td>
              <td>To show you the right help lines. It is stored only on your phone; it is not sent to us</td>
            </tr>
            <tr>
              <td>App preferences: appearance, text size and Luyasi’s voice</td>
              <td>When you choose them</td>
              <td>To show the app the way you prefer. They are stored only on your phone; the chosen voice goes with each audio request</td>
            </tr>
            <tr>
              <td>Messages, prayer intentions and questions about readings</td>
              <td>Each time you write or dictate</td>
              <td>To check for signs of risk and generate the response. They are only stored if you turn on history</td>
            </tr>
            <tr>
              <td>Your voice</td>
              <td>If you use the microphone (only with an account)</td>
              <td>To turn it into text while you speak, including in voice conversations. The audio is not stored</td>
            </tr>
            <tr>
              <td>Luyasi’s responses read aloud</td>
              <td>When each response arrives if “Speak replies” is on (on by default; you can turn it off in “My space”), when you tap the speaker, or in voice conversations</td>
              <td>To turn the response text into speech</td>
            </tr>
            <tr>
              <td>Credits, purchases and subscription</td>
              <td>When you use credits or make a purchase</td>
              <td>To keep your balance and apply your purchases. We do not receive your card details</td>
            </tr>
            <tr>
              <td>Response reports: the Luyasi text you report, the reason and your comment if you write one</td>
              <td>If you tap “Reportar respuesta” (Report response)</td>
              <td>To review and improve Luyasi’s responses. They are not linked to your account or identifier</td>
            </tr>
            <tr>
              <td>Notice that a risk situation occurred, without its content</td>
              <td>If the protection is triggered</td>
              <td>To check that the protection works</td>
            </tr>
            <tr>
              <td>Technical data: IP address, device type, errors</td>
              <td>When you connect</td>
              <td>To protect the service against abuse and fix faults. The logs do not include the text of your messages</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="sensibles">Sensitive data and your consent</h2>
      <p>
        Your religious beliefs and what you share about your emotional health are sensitive data under Colombian law (Law
        1581 of 2012) and that of many other countries. For this reason:
      </p>
      <ul>
        <li>Stating your spiritual preference or your name, or saving history, is always optional. You can use Luyasi without doing so.</li>
        <li>We only process this data with your express authorization, which you give by tapping “Acepto y empiezo” (I accept and start) the first time you open the app (and again when you create an account), and you can withdraw it at any time.</li>
        <li>It is encrypted on our servers and is not used for any other purpose.</li>
      </ul>
      <p>
        If you are in the European Union, the basis for processing this data is your explicit consent; for the rest (your
        account, your balance and your purchases), it is the performance of the service you request.
      </p>

      <h2 id="ia">How the artificial intelligence works</h2>
      <p>
        Responses are generated by a language model that runs on Amazon Bedrock, Amazon Web Services’ AI service, within our
        account. We send the model only what is necessary: your latest messages in the conversation (up to eight), and your
        name and preference if you gave them.
      </p>
      <ul>
        <li>Model request logging is turned off: Amazon does not store your messages.</li>
        <li>The company that created the model does not receive your texts.</li>
        <li>Neither we nor our providers use your conversations to train AI models.</li>
      </ul>
      <p>
        Before responding, each text goes through an automatic check that looks for signs of risk (thoughts of suicide,
        self-harm or violence). If it finds any, Luyasi does not generate a regular response: it shows you help lines for
        your country. The only record of that moment is that it occurred and which feature it came through, never what you
        wrote. No person reads your messages to carry out this check.
      </p>

      <h2 id="proveedores">Who we share data with</h2>
      <p>We do not sell or rent your data. We only share it with providers that help us deliver the service and that process it following our instructions:</p>
      <ul>
        <li>
          <strong>Amazon Web Services</strong>: hosting, database, sign-in (Amazon Cognito), AI (Amazon Bedrock), speech to
          text (Amazon Transcribe), backup text to speech (Amazon Polly) and email (Amazon SES). We have enabled the opt-out that
          prevents Amazon from using the content to improve its AI services.
        </li>
        <li>
          <strong>ElevenLabs</strong>: generates Luyasi’s voice. It only receives the text of Luyasi’s responses that are
          read aloud, without your name, email or identifier. It never receives your messages.
        </li>
        <li>
          <strong>Apple and Google</strong>: device verification, sign-in if you choose those options, and payment for in-app
          purchases.
        </li>
        <li>
          <strong>RevenueCat</strong>: validation of purchases and subscriptions. It only receives your user identifier and
          the purchase data, never your messages.
        </li>
      </ul>
      <p>We may also hand over data if a competent authority requires it under the law.</p>

      <h2 id="transferencias">Where it is stored</h2>
      <p>
        Our servers are on Amazon Web Services, in the United States (Northern Virginia region). When you use Luyasi from
        another country, your data is transferred there. AWS applies security and contractual measures to these transfers.
      </p>

      <h2 id="conservacion">How long we keep it</h2>
      <div className="doc-table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Data</th>
              <th scope="col">Period</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Guest session and credits</td>
              <td>30 days if you don’t create an account; they are then deleted and cannot be recovered</td>
            </tr>
            <tr>
              <td>Conversations with history on</td>
              <td>Until you delete them, turn off history and choose to delete it, or delete your account</td>
            </tr>
            <tr>
              <td>Conversations with history off</td>
              <td>Not stored on our servers</td>
            </tr>
            <tr>
              <td>Audio of responses read aloud</td>
              <td>Without history, not stored. With history, around 1 to 2 days</td>
            </tr>
            <tr>
              <td>Audio you dictate</td>
              <td>Not stored</td>
            </tr>
            <tr>
              <td>Response reports</td>
              <td>1 year; then they are deleted automatically</td>
            </tr>
            <tr>
              <td>Emails you send to support or privacy</td>
              <td>Forwarded to our service inbox; the copy on the mail server is deleted after 7 days</td>
            </tr>
            <tr>
              <td>Technical logs</td>
              <td>30 days, without message text</td>
            </tr>
            <tr>
              <td>Backups</td>
              <td>Deleted data disappears from them within 35 days at most</td>
            </tr>
            <tr>
              <td>Record of a deleted account (only the identifier and the date)</td>
              <td>90 days, to discard purchase notices that arrive late</td>
            </tr>
            <tr>
              <td>Minimum purchase data</td>
              <td>For as long as accounting law requires, without messages or preferences</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="seguridad">How we protect it</h2>
      <p>
        Data is encrypted in transit and at rest. Audio is kept in private storage that can only be accessed with links that
        expire after 15 minutes. Keys and secrets are not inside the app, and access to the systems is limited to the people
        who operate them.
      </p>

      <h2 id="derechos">Your rights</h2>
      <p>At any time, you can:</p>
      <ul>
        <li>Know what data of yours we process and ask for a copy.</li>
        <li>Update or correct it.</li>
        <li>Ask us to delete it and withdraw your authorization.</li>
        <li>Object to its processing or ask us to restrict it.</li>
        <li>Ask for proof of the authorization you gave us.</li>
      </ul>
      <p>
        You can make many of these changes directly in the app, in “Mi espacio” (My space). For everything else, write to{" "}
        <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a> from your account’s email address. In Colombia we answer
        inquiries within a maximum of 10 business days and complaints within 15 business days.
      </p>
      <p>
        If you are not satisfied, you can contact your country’s data protection authority: in Colombia, the
        Superintendencia de Industria y Comercio; in Spain, the Agencia Española de Protección de Datos; in Mexico, the
        authority designated by law.
      </p>

      <h2 id="edad">Minimum age</h2>
      <p>
        Luyasi is only for people aged 18 and over. If we learn that a minor has given us data, we delete it.
      </p>

      <h2 id="borrado">Deleting your account</h2>
      <p>
        You can delete your account from the app or request it by email. We explain what is deleted and what is kept in{" "}
        <Link href="/en/delete-account">Delete account</Link>.
      </p>

      <h2 id="cambios">Changes to this policy</h2>
      <p>
        If we change something important, we will notify you in the app before it applies. The date above shows the last
        update.
      </p>
    </>
  );
}

export const privacyCopy: DocCopy = {
  path: "/privacidad",
  updated: site.legalUpdated,
  es: {
    title: "Política de privacidad",
    description: "Qué datos trata Luyasi, para qué, con quién y cuánto tiempo, y cómo ejercer tus derechos.",
    heading: "Política de privacidad",
    summary: "Hablar de tu fe o de cómo te sientes es íntimo. Aquí explicamos qué datos trata Luyasi, para qué, con quién y durante cuánto tiempo.",
    Body: Spanish,
  },
  en: {
    title: "Privacy policy",
    description: "What data Luyasi processes, why, with whom and for how long, and how to exercise your rights.",
    heading: "Privacy policy",
    summary:
      "Talking about your faith or how you feel is intimate. Here we explain what data Luyasi processes, why, with whom and for how long.",
    Body: English,
  },
};
