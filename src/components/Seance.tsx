import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const steps = [
  { num: "01", title: "Prise de contact", text: "Vous me contactez par téléphone, email ou via le formulaire. Nous échangeons brièvement sur vos besoins." },
  { num: "02", title: "Questionnaire préalable", text: "Je vous envoie un questionnaire détaillé afin de préparer notre rencontre et d'établir un premier état des lieux." },
  { num: "03", title: "Premier échange & bilan", text: "Lors de notre premier rendez-vous, nous prenons le temps d'un échange approfondi pour comprendre votre situation globale." },
  { num: "04", title: "Accompagnement personnalisé", text: "Vous repartez avec des conseils concrets et un plan adapté. Un suivi est proposé pour ajuster et avancer ensemble." },
];

const appointments = [
  {
    label: "Première consultation de naturopathie",
    price: "60 €",
    duration: "1 h 30",
    href: "https://cal.com/doucementsoi/premiere-consultation-naturopathie",
  },
  {
    label: "Consultation de suivi",
    price: "45 €",
    duration: "1 h",
    href: "https://cal.com/doucementsoi/suivi-de-naturopathie",
  },
  {
    label: "Massage crânien",
    price: "45 €",
    duration: "45 min",
    detail: "30 min de massage",
    href: "https://cal.com/doucementsoi/massage-cranien",
  },
  {
    label: "Drainage lymphatique du visage",
    price: "60 €",
    duration: "45 min",
    href: "https://cal.com/doucementsoi/drainage-lymphatique-visage",
  },
  {
    label: "Drainage lymphatique du corps",
    price: "130 €",
    duration: "1 h 20",
    href: "https://cal.com/doucementsoi/drainage-lymphatique-du-corps",
  },
  {
    label: "Duo corps et visage",
    price: "180 €",
    duration: "1 h 45",
    href: "https://cal.com/doucementsoi/duo-corps-visage",
  },
];

const cures = [
  {
    title: "Cure de 3 séances",
    items: [
      { label: "Corps", price: "360 €", regularPrice: "390 €" },
      { label: "Visage", price: "155 €", regularPrice: "180 €" },
      { label: "Duo corps & visage", price: "500 €", regularPrice: "540 €" },
    ],
  },
  {
    title: "Cure de 6 séances",
    items: [
      { label: "Corps", price: "730 €", regularPrice: "780 €" },
      { label: "Visage", price: "320 €", regularPrice: "360 €" },
      { label: "Duo corps & visage", price: "1 010 €", regularPrice: "1 080 €" },
    ],
  },
];

const Seance = () => {
  return (
    <section className="py-20 md:py-28 px-6 md:px-16 bg-card/60">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection className="text-center mb-14">
          <p className="text-sm font-body font-medium tracking-widest uppercase text-secondary mb-4">Déroulement</p>
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-primary">Comment se déroule une séance ?</h2>
          <div className="mt-1 mx-auto w-16 h-px bg-primary/30" />
        </AnimatedSection>

        <div className="space-y-0 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ x: 6 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: i * 0.12 }}
              className="flex gap-6 md:gap-8 cursor-default"
            >
              <div className="flex flex-col items-center">
                <motion.div
                  className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-sm font-heading font-semibold text-primary"
                  whileHover={{ scale: 1.15, backgroundColor: "hsl(var(--secondary) / 0.35)" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {step.num}
                </motion.div>
                {i < steps.length - 1 && <div className="w-px flex-1 bg-primary/15 my-1" />}
              </div>
              <div className="pb-10">
                <h3 className="text-lg font-heading font-semibold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm font-body text-foreground/70 leading-relaxed max-w-lg">{step.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          id="tarifs"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
          className="mt-16 scroll-mt-24"
        >
          <AnimatedSection className="text-center mb-8">
            <p className="text-sm font-body font-medium tracking-widest uppercase text-secondary mb-4">Tarifs</p>
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-primary">Choisissez votre rendez-vous</h2>
            <div className="mt-1 mx-auto w-16 h-px bg-primary/30" />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {appointments.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6, boxShadow: "0 12px 32px -8px hsl(var(--primary) / 0.12)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-background border border-primary/10 rounded-sm p-6 text-center hover:border-secondary/30 flex flex-col"
              >
                <h3 className="text-base font-heading font-semibold text-primary min-h-12 flex items-center justify-center">
                  {item.label}
                </h3>
                <p className="mt-3 text-3xl font-heading font-semibold text-primary">{item.price}</p>
                <p className="mt-2 text-sm font-body text-foreground/60">{item.duration}</p>
                {item.detail && <p className="mt-1 text-xs font-body text-foreground/50">{item.detail}</p>}
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex justify-center bg-primary text-primary-foreground px-5 py-3 text-sm font-body font-medium tracking-wide rounded-sm hover:opacity-90 transition-opacity"
                  aria-label={`Prendre rendez-vous pour ${item.label}`}
                >
                  Prendre rendez-vous
                </a>
              </motion.div>
            ))}
          </div>

          <AnimatedSection className="mt-14 text-center">
            <p className="text-sm font-body font-medium tracking-widest uppercase text-secondary mb-3">Drainage lymphatique</p>
            <h3 className="text-2xl font-heading font-semibold text-primary">Cures</h3>
            <p className="mt-3 text-sm font-body text-foreground/65">
              Des formules avantageuses pour inscrire les bienfaits dans la durée.
            </p>
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {cures.map((cure, i) => (
              <motion.div
                key={cure.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-background border border-primary/10 rounded-sm p-6 md:p-8"
              >
                <h4 className="text-xl font-heading font-semibold text-primary text-center">{cure.title}</h4>
                <div className="mt-5 space-y-4">
                  {cure.items.map((item) => (
                    <div key={item.label} className="flex items-baseline justify-between gap-4 border-b border-primary/10 pb-3 last:border-0 last:pb-0">
                      <span className="text-sm font-body text-foreground/75">{item.label}</span>
                      <span className="text-right whitespace-nowrap">
                        <strong className="font-heading text-lg text-primary">{item.price}</strong>
                        <span className="ml-2 text-xs font-body text-foreground/45 line-through">{item.regularPrice}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <p className="mt-7 text-center text-sm font-body text-foreground/65">
            Pour réserver une cure,{" "}
            <a href="#contact" className="font-medium text-primary underline underline-offset-4 hover:text-secondary transition-colors">
              contactez Amélie
            </a>.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Seance;
