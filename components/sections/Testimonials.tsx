"use client";

import { useState } from "react";

type Testimonial = { quote: string; author: string; color: "corail" | "pervenche" | "moutarde" | "rose" | "vert-sauge" };

const colorMap: Record<Testimonial["color"], { bg: string; border: string; dot: string }> = {
  corail: { bg: "bg-corail/15", border: "border-corail", dot: "bg-corail" },
  pervenche: { bg: "bg-pervenche/15", border: "border-pervenche", dot: "bg-pervenche" },
  moutarde: { bg: "bg-moutarde/15", border: "border-moutarde", dot: "bg-moutarde" },
  rose: { bg: "bg-rose/15", border: "border-rose", dot: "bg-rose" },
  "vert-sauge": { bg: "bg-vert-sauge/15", border: "border-vert-sauge", dot: "bg-vert-sauge" },
};

// Témoignages de la brochure KOM'MEL (remplacés par ceux de l'admin s'il y en a)
const defaultTestimonials: Testimonial[] = [
  { quote: "Grâce à l’association, j’ai pris confiance en moi et j’ose beaucoup plus aujourd’hui.", author: "Emma", color: "corail" },
  { quote: "On voit une vraie évolution dans ses comportements. Le sport lui a fait énormément de bien.", author: "Parent d’un participant", color: "pervenche" },
  { quote: "Avant, je n’osais pas trop participer. Aujourd’hui, je me sens plus à l’aise.", author: "Lucas", color: "moutarde" },
];

type TestimonialsProps = { testimonials?: Testimonial[] };

export function Testimonials({ testimonials = defaultTestimonials }: TestimonialsProps) {
  const [active, setActive] = useState(0);
  const t = testimonials[active];
  const c = colorMap[t?.color ?? "corail"] ?? colorMap.corail;

  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-12 text-center font-display text-title font-extrabold uppercase text-brun">Ils témoignent</h2>
        <div key={active} className={`${c.bg} ${c.border} relative rounded-bento border-2 p-8 shadow-dure-lg sm:p-12`}>
          <span aria-hidden="true" className="absolute -top-5 left-8 font-display text-[5rem] font-black leading-none text-brun/10">&ldquo;</span>
          <blockquote>
            <p className="relative z-10 font-display text-subtitle font-bold leading-tight text-brun">&laquo;&nbsp;{t?.quote}&nbsp;&raquo;</p>
            <footer className="mt-6 font-semibold text-brun/70"><cite className="not-italic">&mdash; {t?.author}</cite></footer>
          </blockquote>
        </div>
        {testimonials.length > 1 && (
          <div className="mt-8 flex items-center justify-center gap-3" role="tablist" aria-label="Témoignages">
            {testimonials.map((tm, i) => {
              const dc = colorMap[tm.color] ?? colorMap.corail;
              return (
                <button key={i} role="tab" aria-selected={i === active} aria-label={`Témoignage ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`h-3 rounded-pill border-2 border-brun transition-all duration-300 ${i === active ? `${dc.dot} w-8` : "w-3 bg-brun/20"}`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
