import { TESTIMONIALS } from "../constants/config";
import { useLang } from "../i18n";

export default function Testimonial() {
  const { t: tr } = useLang();
  if (!TESTIMONIALS.length) return null;
  return (
    <section className="section" id="testimonials">
      <div className="wrap">
        <span className="eyebrow" style={{ marginBottom: 24, display: "flex" }}>{tr.testimonial.eyebrow}</span>
        {TESTIMONIALS.map(t => (
          <div className="testimonial" key={t.id}>
            <video controls preload="metadata" poster={t.thumbnail || undefined}>
              <source src={t.videoUrl} type="video/mp4" />
            </video>
            <div>
              <blockquote>"{t.quote}"</blockquote>
              <cite><b>{t.name}</b>, {t.company}</cite>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
