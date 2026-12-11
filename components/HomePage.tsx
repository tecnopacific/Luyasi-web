import Link from "next/link";

import { AbrazoMark, LEFT_ARC, RIGHT_ARC } from "@/components/Abrazo";
import { ArrowDoodle, DoorDoodle, NoAdsDoodle, PhoneDoodle, SwitchDoodle } from "@/components/Doodles";
import { HelpLines } from "@/components/HelpLines";
import { Phone } from "@/components/Phone";
import { StoreLinks } from "@/components/StoreLinks";
import { homeCopy } from "@/lib/content/home";
import { localePath, type Locale } from "@/lib/i18n";

const shots = ["chat", "reflexionar", "biblioteca"] as const;
const doodles = [PhoneDoodle, SwitchDoodle, NoAdsDoodle, DoorDoodle];

/** La onda del modo voz de la app: barras que suben y bajan. */
function Wave() {
  return (
    <span className="wave" aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => (
        <span key={i} style={{ animationDelay: `${(i % 4) * -0.18}s` }} />
      ))}
    </span>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  return (
    <main id="contenido">
      <section className="hero">
        <div className="hero-copy">
          <h1>{t.heading}</h1>
          <p className="hero-lede">{t.lede}</p>
          <StoreLinks locale={locale} />
          <p className="hero-fine">{t.fine}</p>
        </div>

        {/* El logo, con la app en el lugar de la luz. */}
        <div className="embrace">
          <svg viewBox="300 185 655 640" aria-hidden="true">
            <path className="arc arc-left" d={LEFT_ARC} />
            <path className="arc arc-right" d={RIGHT_ARC} />
          </svg>
          <Phone
            shot="bienvenida"
            alt={t.heroAlt}
            priority
          />
        </div>
      </section>

      <section className="voice" id="voz" aria-labelledby="voice-title">
        <div className="voice-stage">
          <Phone shot="voz" alt={t.voiceAlt} />
        </div>
        <div className="voice-copy">
          <p className="voice-tag">
            <Wave />
            {t.voiceTag}
          </p>
          <h2 id="voice-title">{t.voiceTitle}</h2>
          <p className="voice-lede">{t.voiceText}</p>
          <ul className="voice-points">
            {t.voicePoints.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          <p className="voice-fine">{t.voiceFine}</p>
        </div>
      </section>

      <section className="inside" id="como-funciona" aria-labelledby="inside-title">
        <h2 id="inside-title">{t.insideTitle}</h2>
        <ul className="inside-list">
          {t.inside.map((item, i) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Phone shot={shots[i]!} alt={item.alt} />
            </li>
          ))}
        </ul>
      </section>

      <section className="limits" aria-labelledby="limits-title">
        <div className="limits-intro">
          <h2 id="limits-title">{t.limitsTitle}</h2>
          <p>{t.limitsText}</p>
          <ArrowDoodle />
        </div>
        <div className="limits-chat">
          {t.limits.map((item) => (
            <div key={item.ask} className="limits-pair">
              <p className="bubble-you">{item.ask}</p>
              <p className="bubble-luyasi">
                <AbrazoMark size={22} />
                <span>{item.answer}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="yours" id="privacidad" aria-labelledby="yours-title">
        <div className="yours-head">
          <h2 id="yours-title">{t.yoursTitle}</h2>
          <Link href={localePath(locale, "/privacidad")} className="text-link">
            {t.privacyLink}
          </Link>
        </div>
        <ul className="yours-list">
          {t.yours.map((text, i) => {
            const Doodle = doodles[i]!;
            return (
              <li key={text}>
                <Doodle />
                <p>{text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="urgent" aria-labelledby="urgent-title">
        <div className="urgent-inner">
          <div>
            <h2 id="urgent-title">{t.urgentTitle}</h2>
            <p>{t.urgentText}</p>
          </div>
          <HelpLines locale={locale} compact />
        </div>
      </section>
    </main>
  );
}
