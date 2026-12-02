import type { Locale } from "@/lib/i18n";

export const homeCopy = {
  es: {
    title: "Luyasi: un espacio para escucharte",
    description:
      "Luyasi es un acompañante espiritual con IA que te escucha a cualquier hora, desde cualquier creencia o sin ninguna. En español, para iPhone y Android.",
    heading: "Un espacio para escucharte y acompañar tu camino espiritual",
    lede: "Luyasi es un acompañante con inteligencia artificial que te escucha sin juzgarte, a cualquier hora. Tengas una fe, la estés buscando o no creas en nada.",
    fine: "Empiezas sin cuenta, con 5 mensajes gratis. Para mayores de 18 años.",
    heroAlt:
      "Pantalla de bienvenida de Luyasi: «Hola, soy Luyasi», el aviso de que es una IA y temas para empezar a conversar.",
    insideTitle: "Lo que encuentras dentro",
    inside: [
      {
        alt: "Pantalla de conversación: una persona cuenta que perdió a su abuela y Luyasi responde con calma.",
        title: "Conversa",
        text: "Te escucha y responde con calma, en pocas palabras. Por texto, o por voz si creas una cuenta.",
      },
      {
        alt: "Pantalla para pedir una oración o reflexión, con intención, enfoque y extensión.",
        title: "Pide una oración",
        text: "Escrita para tu momento, desde tu tradición o sin ninguna. Siempre marcada como creada por Luyasi.",
      },
      {
        alt: "Biblioteca con lecturas del cristianismo, judaísmo, islam, budismo e hinduismo.",
        title: "Lee textos sagrados",
        text: "De varias tradiciones, con su referencia y edición. Leerlos y escucharlos es gratis.",
      },
    ],
    limitsTitle: "Lo que Luyasi no es",
    limitsText: "Se lo puedes preguntar.",
    limits: [
      {
        ask: "¿Eres sacerdote o terapeuta?",
        answer: "No. Te escucho y te acompaño, pero no reemplazo a quienes te quieren ni a un profesional.",
      },
      {
        ask: "¿Hablas en nombre de Dios?",
        answer: "No. Cada oración que escribo va marcada como escrita por Luyasi.",
      },
      {
        ask: "¿Me puedes curar?",
        answer: "No prometo milagros ni curaciones. Si estás en peligro, te muestro a quién llamar.",
      },
    ],
    yoursTitle: "Lo que cuentas es tuyo",
    privacyLink: "Leer la política de privacidad",
    yours: [
      "Sin cuenta, tus conversaciones se quedan en tu teléfono.",
      "El historial se guarda solo si tú lo activas.",
      "Nada de publicidad ni de entrenar IA con lo que cuentas.",
      "Borras tu cuenta desde la app cuando quieras.",
    ],
    urgentTitle: "Si estás en peligro, llama ahora",
    urgentText: "Luyasi es una IA y no atiende emergencias. Estas líneas sí.",
  },
  en: {
    title: "Luyasi: a space to be heard",
    description:
      "Luyasi is an AI spiritual companion that listens at any hour, whatever you believe, or if you believe in nothing. App in Spanish, for iPhone and Android.",
    heading: "A space to be heard, and company on your spiritual path",
    lede: "Luyasi is an AI companion that listens without judging, at any hour. Whether you have a faith, are searching for one or don’t believe in anything.",
    fine: "Start without an account, with 5 free messages. Ages 18 and over. The app is in Spanish.",
    heroAlt:
      "Luyasi’s welcome screen, shown in Spanish: “Hi, I’m Luyasi”, the notice that it is an AI, and topics to start a conversation.",
    insideTitle: "What you’ll find inside",
    inside: [
      {
        alt: "Conversation screen, shown in Spanish: someone says they lost their grandmother and Luyasi answers calmly.",
        title: "Talk",
        text: "It listens and answers calmly, in few words. By text, or by voice if you create an account.",
      },
      {
        alt: "Screen to ask for a prayer or reflection, shown in Spanish, with intention, approach and length.",
        title: "Ask for a prayer",
        text: "Written for your moment, from your tradition or from none. Always marked as created by Luyasi.",
      },
      {
        alt: "Library, shown in Spanish, with readings from Christianity, Judaism, Islam, Buddhism and Hinduism.",
        title: "Read sacred texts",
        text: "From several traditions, with their reference and edition. Reading and listening are free.",
      },
    ],
    limitsTitle: "What Luyasi is not",
    limitsText: "You can ask it yourself.",
    limits: [
      {
        ask: "Are you a priest or a therapist?",
        answer: "No. I listen and keep you company, but I don’t replace the people who love you, or a professional.",
      },
      {
        ask: "Do you speak for God?",
        answer: "No. Every prayer I write is marked as written by Luyasi.",
      },
      {
        ask: "Can you heal me?",
        answer: "I don’t promise miracles or cures. If you’re in danger, I’ll show you who to call.",
      },
    ],
    yoursTitle: "What you share is yours",
    privacyLink: "Read the privacy policy",
    yours: [
      "Without an account, your conversations stay on your phone.",
      "History is saved only if you turn it on.",
      "No ads, and no training AI on what you share.",
      "Delete your account from the app whenever you want.",
    ],
    urgentTitle: "If you’re in danger, call now",
    urgentText: "Luyasi is an AI and can’t respond to emergencies. These lines can.",
  },
} satisfies Record<Locale, unknown>;
