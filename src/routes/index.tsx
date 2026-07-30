import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import {
  ArrowRight,
  BellRing,
  Moon,
  ShieldCheck,
  Sparkles,
  Waves,
  Watch,
  CameraOff,
  Droplets,
  Activity,
} from "lucide-react";
import heroRoom from "@/assets/hero-room.jpg";
import caregiver from "@/assets/caregiver.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Veillance — Détection de chute sans caméra pour EHPAD" },
      {
        name: "description",
        content:
          "Veillance détecte automatiquement les chutes en EHPAD grâce au radar et à l'IA : sans caméra, sans bracelet, jour et nuit, alerte immédiate des soignants.",
      },
      { property: "og:title", content: "Veillance — Détection de chute sans caméra pour EHPAD" },
      {
        property: "og:description",
        content:
          "Veillance détecte automatiquement les chutes en EHPAD grâce au radar et à l'IA : sans caméra, sans bracelet, jour et nuit, alerte immédiate des soignants.",
      },
    ],
  }),
  component: Home,
});

const stats = [
  { value: "1 sur 3", label: "personnes de plus de 65 ans chute au moins une fois par an" },
  { value: "50 %", label: "des chutes en établissement surviennent la nuit ou en salle de bain" },
  { value: "> 1 h", label: "au sol en moyenne lorsqu'une chute n'est pas détectée" },
  { value: "×2", label: "de risque de complications lorsque la prise en charge est tardive" },
];

const benefits = [
  {
    icon: CameraOff,
    title: "Aucune caméra",
    text: "Le radar ne produit aucune image. Aucun visage, aucune silhouette identifiable n'est enregistré.",
  },
  {
    icon: ShieldCheck,
    title: "Respect de l'intimité",
    text: "Une approche privacy by design, pensée pour être acceptée par les résidents et leurs familles.",
  },
  {
    icon: Watch,
    title: "Rien à porter",
    text: "Pas de bracelet, de montre ni de médaillon. Aucun geste requis, aucune batterie à recharger.",
  },
  {
    icon: Moon,
    title: "Jour et nuit",
    text: "La détection fonctionne dans l'obscurité totale, y compris pendant les phases de sommeil.",
  },
  {
    icon: Droplets,
    title: "Salles de bain incluses",
    text: "Zone la plus accidentogène, enfin couverte sans porter atteinte à la dignité des résidents.",
  },
  {
    icon: BellRing,
    title: "Alerte immédiate",
    text: "Notification en quelques secondes sur les équipements déjà utilisés par vos équipes.",
  },
];

const steps = [
  {
    n: "01",
    title: "Le capteur observe la pièce",
    text: "Un boîtier discret installé au mur ou au plafond émet des ondes radar de très faible puissance et mesure leurs réflexions.",
  },
  {
    n: "02",
    title: "L'IA analyse le mouvement",
    text: "Nos modèles interprètent la posture, la vitesse et la position au sol pour distinguer une chute d'un simple mouvement.",
  },
  {
    n: "03",
    title: "Le soignant est alerté",
    text: "En cas de chute confirmée, l'alerte part immédiatement vers le poste de soins, le téléphone ou l'appel malade existant.",
  },
];


const faqs = [
  {
    q: "Le capteur enregistre-t-il des images ?",
    a: "Non. Veillance n'utilise aucune caméra ni microphone. Le radar mesure uniquement des réflexions d'ondes : il est physiquement impossible d'en reconstituer une image identifiable.",
  },
  {
    q: "Le résident doit-il porter un équipement ?",
    a: "Aucun. Il n'y a ni bracelet, ni montre, ni médaillon. La détection est entièrement passive : le résident n'a rien à faire, rien à recharger et rien à oublier.",
  },
  {
    q: "La solution fonctionne-t-elle dans le noir et en salle de bain ?",
    a: "Oui. Le radar est insensible à la lumière, à la vapeur et à l'obscurité. Il fonctionne donc la nuit comme en salle d'eau, là où surviennent une grande partie des chutes.",
  },
  {
    q: "Les ondes radar sont-elles dangereuses ?",
    a: "Non. La puissance d'émission est très inférieure à celle d'un téléphone portable ou d'une box Wi-Fi, et conforme aux normes européennes en vigueur.",
  },
  {
    q: "Comment l'alerte parvient-elle aux soignants ?",
    a: "Veillance s'intègre à vos outils existants : appel malade, DECT, smartphones professionnels ou tableau de bord web. Vos protocoles internes restent inchangés.",
  },
  {
    q: "Quel est le délai d'installation ?",
    a: "Un capteur s'installe en quelques minutes par chambre, sans travaux ni câblage complexe. Un déploiement pilote peut être opérationnel en quelques jours.",
  },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero-surface relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 md:pb-28 md:pt-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Reveal>
              <span className="eyebrow">
                <Sparkles className="h-3.5 w-3.5" />
                Radar + Intelligence artificielle
              </span>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] text-primary md:text-6xl">
                Détecter chaque chute.
                <br />
                <span className="text-brand">Sans caméra. Sans bracelet.</span>
              </h1>
            </Reveal>
            <Reveal delay={170}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Veillance protège les résidents des EHPAD, maisons de retraite et résidences
                services grâce à un capteur radar discret. Les chutes sont détectées en temps réel,
                jour et nuit, et vos soignants sont alertés en quelques secondes.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="rounded-full px-7 text-base">
                  <Link to="/contact" search={{ demo: true }}>
                    Demander une démo
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-border px-7 text-base"
                >
                  <Link to="/technologie">Découvrir la technologie</Link>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={330}>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-muted-foreground">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-brand" /> Privacy by design
                </span>
                <span className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-brand" /> Détection temps réel
                </span>
                <span className="flex items-center gap-2">
                  <Waves className="h-4 w-4 text-brand" /> Conçu en France
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={180}>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-lift">
                <img
                  src={heroRoom}
                  alt="Chambre d'établissement équipée d'un capteur radar Veillance"
                  width={1600}
                  height={1200}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 left-4 w-64 rounded-2xl border border-border bg-background/95 p-4 shadow-soft backdrop-blur md:left-auto md:right-6">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-accent/12">
                    <span className="absolute inset-0 radar-ping rounded-full bg-accent/25" />
                    <BellRing className="relative h-4 w-4 text-accent" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-primary">Chute détectée · Ch. 214</p>
                    <p className="text-xs text-muted-foreground">Alerte envoyée en 3 secondes</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VALUE PROPOSITION */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <Reveal>
            <p className="max-w-4xl text-2xl font-semibold leading-snug text-primary md:text-3xl">
              Une veille continue, invisible et respectueuse. Veillance donne à vos équipes la
              certitude qu'aucune chute ne restera ignorée — sans transformer les chambres en
              espaces sous surveillance.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PROBLEM & STATS */}
      <section className="section-y">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <Reveal>
              <div>
                <span className="eyebrow">Le problème</span>
                <h2 className="mt-5 text-3xl font-extrabold text-primary md:text-4xl">
                  Les chutes restent la première cause d'hospitalisation chez les personnes âgées
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  Une chute non détectée, c'est un temps passé au sol qui aggrave chaque
                  conséquence : fractures, déshydratation, complications médicales, perte
                  d'autonomie durable et syndrome post-chute. La nuit, lorsque les effectifs sont
                  réduits, ce délai s'allonge encore.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Les solutions existantes reposent sur des dispositifs à porter, souvent oubliés
                  ou refusés, ou sur des caméras jugées intrusives par les résidents et leurs
                  familles.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((s, i) => (
                <Reveal key={s.value} delay={i * 90}>
                  <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft">
                    <p className="text-3xl font-extrabold text-brand md:text-4xl">{s.value}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="border-y border-border bg-surface section-y">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="max-w-2xl">
              <span className="eyebrow">La solution</span>
              <h2 className="mt-5 text-3xl font-extrabold text-primary md:text-4xl">
                Comment fonctionne Veillance
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Trois étapes, aucune contrainte pour le résident, aucune charge supplémentaire pour
                vos équipes.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 110}>
                <div className="h-full rounded-2xl border border-border bg-card p-7 shadow-soft">
                  <span className="text-sm font-bold tracking-widest text-accent">{s.n}</span>
                  <h3 className="mt-4 text-lg font-bold text-primary">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section-y">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="max-w-2xl">
              <span className="eyebrow">Les bénéfices</span>
              <h2 className="mt-5 text-3xl font-extrabold text-primary md:text-4xl">
                Plus de sécurité pour les résidents, plus de sérénité pour les équipes
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 90}>
                <div className="group h-full rounded-2xl border border-border bg-card p-7 transition-shadow duration-300 hover:shadow-lift">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <b.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-primary">{b.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HUMAN SECTION */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-3xl shadow-lift">
              <img
                src={caregiver}
                alt="Soignante accompagnant une résidente dans un établissement"
                loading="lazy"
                width={1408}
                height={1008}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <span className="eyebrow">Au service du soin</span>
              <h2 className="mt-5 text-3xl font-extrabold text-primary md:text-4xl">
                La technologie s'efface, le soignant reste au centre
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Veillance ne remplace personne : elle réduit le délai entre l'incident et
                l'intervention. Vos équipes gagnent en réactivité la nuit, limitent les rondes de
                contrôle inutiles et concentrent leur temps sur l'accompagnement humain.
              </p>
              <ul className="mt-7 space-y-3 text-sm text-muted-foreground">
                {[
                  "Réduction du temps passé au sol après une chute",
                  "Moins de réveils inutiles lors des rondes nocturnes",
                  "Historique objectif pour ajuster les plans de soins",
                  "Argument de confiance auprès des familles et des tutelles",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>


      {/* FAQ */}
      <section className="border-y border-border bg-surface section-y">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div>
              <span className="eyebrow">Questions fréquentes</span>
              <h2 className="mt-5 text-3xl font-extrabold text-primary md:text-4xl">
                Tout ce que les directions nous demandent
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Une question spécifique à votre établissement ? Notre équipe vous répond sous 24
                heures ouvrées.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-border">
                  <AccordionTrigger className="text-left text-base font-semibold text-primary hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section-y">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="hero-surface overflow-hidden rounded-3xl border border-border bg-card px-8 py-14 text-center shadow-soft md:px-16 md:py-20">
              <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-primary md:text-4xl">
                Découvrez Veillance dans votre établissement
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                Échangeons 30 minutes sur vos enjeux de sécurité et organisons une démonstration
                adaptée à votre organisation.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="rounded-full px-7 text-base">
                  <Link to="/contact" search={{ demo: true }}>
                    Demander une démo
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-border px-7 text-base"
                >
                  <Link to="/a-propos">Découvrir notre histoire</Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
