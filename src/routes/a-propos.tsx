import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, Compass, HeartHandshake, Lightbulb, Target } from "lucide-react";
import caregiver from "@/assets/caregiver.jpg";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos de Veillance — Notre mission pour le grand âge" },
      {
        name: "description",
        content:
          "L'histoire de Veillance : pourquoi nous avons créé une solution de détection de chute non intrusive pour les établissements accueillant des personnes âgées.",
      },
      { property: "og:title", content: "À propos de Veillance — Notre mission pour le grand âge" },
      {
        property: "og:description",
        content:
          "Née d'un constat de terrain : trop de chutes restent invisibles. Notre mission, notre vision et nos convictions.",
      },
    ],
  }),
  component: About,
});

const values = [
  {
    icon: HeartHandshake,
    title: "La dignité d'abord",
    text: "Aucune technologie ne justifie de filmer une personne dans son intimité. Notre solution protège sans exposer.",
  },
  {
    icon: Lightbulb,
    title: "L'utilité avant la démonstration",
    text: "Nous concevons avec les soignants : si une fonctionnalité n'allège pas leur quotidien, elle n'a pas sa place.",
  },
  {
    icon: Target,
    title: "La rigueur clinique",
    text: "Nos modèles sont évalués sur des situations réelles d'établissement, pas seulement en laboratoire.",
  },
  {
    icon: Compass,
    title: "La transparence",
    text: "Ce que le capteur mesure, ce qu'il ne mesure pas, où vont les données : tout est expliqué sans zone d'ombre.",
  },
];

function About() {
  return (
    <>
      <section className="hero-surface">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 md:pb-24 md:pt-24">
          <Reveal>
            <span className="eyebrow">À propos</span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.08] text-primary md:text-5xl">
              Nous voulons qu'aucune chute ne reste invisible
            </h1>
          </Reveal>
          <Reveal delay={170}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Veillance est née de la rencontre entre des ingénieurs en traitement du signal et des
              professionnels du grand âge, autour d'une conviction simple : la sécurité des
              résidents ne doit jamais se payer au prix de leur intimité.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <div>
              <span className="eyebrow">Notre histoire</span>
              <h2 className="mt-5 text-3xl font-extrabold text-primary md:text-4xl">
                Tout a commencé par une nuit de trop
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Une résidente tombe dans sa chambre peu après minuit. Elle ne porte pas son
                  médaillon, comme souvent. Elle est retrouvée au petit matin. Ce scénario, chaque
                  établissement le connaît — et chaque équipe le redoute.
                </p>
                <p>
                  En échangeant avec des directions d'EHPAD, des cadres de santé et des familles,
                  nous avons identifié la même impasse : les dispositifs portés sont oubliés ou
                  refusés, les caméras sont inacceptables, et les rondes de nuit ne peuvent pas être
                  partout à la fois.
                </p>
                <p>
                  Nous avons alors appliqué au soin une technologie éprouvée dans l'industrie et
                  l'automobile : le radar. Une mesure fine du mouvement, sans image, sans contact,
                  sans contrainte. Veillance était née.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className="overflow-hidden rounded-3xl shadow-lift">
              <img
                src={caregiver}
                alt="Équipe soignante auprès d'une résidente"
                loading="lazy"
                width={1408}
                height={1008}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-surface section-y">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-border bg-card p-9 shadow-soft">
              <span className="eyebrow">Mission</span>
              <h2 className="mt-5 text-2xl font-extrabold text-primary md:text-3xl">
                Réduire le temps entre la chute et le soin
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Chaque minute passée au sol aggrave le pronostic. Notre mission est de rendre la
                détection immédiate, fiable et universelle dans les lieux de vie des personnes
                âgées — y compris là où aucune solution n'osait aller.
              </p>
            </div>
          </Reveal>
          <Reveal delay={110}>
            <div className="h-full rounded-2xl border border-border bg-card p-9 shadow-soft">
              <span className="eyebrow">Vision</span>
              <h2 className="mt-5 text-2xl font-extrabold text-primary md:text-3xl">
                Des lieux de vie qui veillent d'eux-mêmes
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Nous imaginons des établissements où la sécurité est intégrée aux murs plutôt qu'aux
                poignets : une veille silencieuse, permanente et respectueuse, qui libère du temps
                humain pour ce qui compte vraiment.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="max-w-2xl">
              <span className="eyebrow">Nos convictions</span>
              <h2 className="mt-5 text-3xl font-extrabold text-primary md:text-4xl">
                Ce qui guide chacune de nos décisions
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 100}>
                <div className="h-full rounded-2xl border border-border bg-card p-7 transition-shadow duration-300 hover:shadow-lift">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <v.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-primary">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center md:py-20">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-primary md:text-4xl">
              Construisons ensemble la sécurité de vos résidents
            </h2>
            <div className="mt-8 flex justify-center">
              <Button asChild size="lg" className="rounded-full px-7 text-base">
                <Link to="/contact">
                  Nous contacter
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
