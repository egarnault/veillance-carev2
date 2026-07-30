import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, Check, Minus, Radar, Lock, Cpu, BellRing, Server } from "lucide-react";
import radar from "@/assets/radar-illustration.jpg";

export const Route = createFileRoute("/technologie")({
  head: () => ({
    meta: [
      { title: "Technologie radar — Détection de chute sans caméra | Veillance" },
      {
        name: "description",
        content:
          "Capteurs radar millimétriques et IA embarquée : comment Veillance détecte les chutes sans image, sans objet connecté porté et dans le respect de la vie privée.",
      },
      { property: "og:title", content: "Technologie radar sans caméra | Veillance" },
      {
        property: "og:description",
        content:
          "Ondes radar, analyse de posture par IA et alerte instantanée : le fonctionnement détaillé de Veillance.",
      },
    ],
  }),
  component: Technology,
});

const pipeline = [
  {
    icon: Radar,
    title: "Émission d'ondes radar",
    text: "Le capteur émet des ondes millimétriques de très faible puissance qui balayent la pièce en continu, sans contact ni lumière.",
  },
  {
    icon: Cpu,
    title: "Analyse du signal par IA",
    text: "Les réflexions forment un nuage de points anonyme. Nos modèles y lisent la posture, la vitesse et la position au sol.",
  },
  {
    icon: Server,
    title: "Traitement local",
    text: "Le calcul s'effectue sur le capteur. Seul un événement — chute, incertitude, retour à la normale — quitte la chambre.",
  },
  {
    icon: BellRing,
    title: "Alerte des soignants",
    text: "L'événement confirmé déclenche une alerte immédiate vers vos outils existants, avec la localisation de la chambre.",
  },
];

const comparison = [
  { criteria: "Aucune image du résident", radar: true, camera: false, wearable: true },
  { criteria: "Fonctionne dans le noir total", radar: true, camera: false, wearable: true },
  { criteria: "Utilisable en salle de bain", radar: true, camera: false, wearable: false },
  { criteria: "Rien à porter ni à recharger", radar: true, camera: true, wearable: false },
  { criteria: "Détection automatique sans geste", radar: true, camera: true, wearable: false },
  { criteria: "Acceptation par les familles", radar: true, camera: false, wearable: true },
];

function Cell({ ok }: { ok: boolean }) {
  return ok ? (
    <Check className="mx-auto h-5 w-5 text-brand" aria-label="Oui" />
  ) : (
    <Minus className="mx-auto h-5 w-5 text-muted-foreground/60" aria-label="Non" />
  );
}

function Technology() {
  return (
    <>
      <section className="hero-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-16 md:pb-24 md:pt-24 lg:grid-cols-[1fr_1fr]">
          <div>
            <Reveal>
              <span className="eyebrow">Technologie</span>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] text-primary md:text-5xl">
                Le radar voit le mouvement, jamais la personne
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Veillance repose sur des capteurs radar millimétriques et une intelligence
                artificielle embarquée. Une combinaison qui offre la fiabilité d'une surveillance
                continue sans aucune des contreparties des caméras ou des objets portés.
              </p>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-lift">
              <img
                src={radar}
                alt="Illustration technique de la détection de chute par ondes radar"
                width={1408}
                height={1008}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="max-w-2xl">
              <span className="eyebrow">Le capteur</span>
              <h2 className="mt-5 text-3xl font-extrabold text-primary md:text-4xl">
                Comprendre le radar millimétrique
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Le capteur émet des ondes radio et mesure le temps et la fréquence de leur retour.
                Ce décalage révèle la distance, la direction et la vitesse de chaque point en
                mouvement dans la pièce — assez pour reconnaître une chute, jamais assez pour
                reconnaître un visage.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pipeline.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <div className="h-full rounded-2xl border border-border bg-card p-7 shadow-soft">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-primary">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface section-y">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <div>
              <span className="eyebrow">
                <Lock className="h-3.5 w-3.5" />
                Privacy first
              </span>
              <h2 className="mt-5 text-3xl font-extrabold text-primary md:text-4xl">
                La vie privée n'est pas une option, c'est le point de départ
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Notre architecture rend l'intrusion techniquement impossible plutôt que simplement
                interdite. C'est ce qui permet aux directions de déployer la solution jusque dans
                les zones les plus sensibles.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-4">
            {[
              {
                t: "Aucune caméra, aucun microphone",
                d: "Le capteur ne dispose ni d'optique ni de micro. Il n'existe aucun flux image ou audio à protéger, à stocker ou à divulguer.",
              },
              {
                t: "Données anonymes par nature",
                d: "Le signal radar produit des points de mouvement, sans traits du visage, sans couleur, sans identité.",
              },
              {
                t: "Traitement au plus près",
                d: "L'analyse est réalisée localement ; seules les alertes et statistiques agrégées sont transmises.",
              },
              {
                t: "Conformité et hébergement maîtrisés",
                d: "Approche conforme au RGPD, minimisation des données et hébergement en Europe.",
              },
            ].map((x, i) => (
              <Reveal key={x.t} delay={i * 90}>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <h3 className="text-base font-bold text-primary">{x.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="max-w-2xl">
              <span className="eyebrow">Comparatif</span>
              <h2 className="mt-5 text-3xl font-extrabold text-primary md:text-4xl">
                Radar, caméra ou dispositif porté ?
              </h2>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
              <table className="w-full min-w-[620px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface">
                    <th className="p-5 text-left font-semibold text-primary">Critère</th>
                    <th className="p-5 text-center font-semibold text-brand">Veillance (radar)</th>
                    <th className="p-5 text-center font-semibold text-muted-foreground">Caméra</th>
                    <th className="p-5 text-center font-semibold text-muted-foreground">
                      Bracelet / médaillon
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.criteria} className="border-b border-border last:border-0">
                      <td className="p-5 text-foreground">{row.criteria}</td>
                      <td className="p-5">
                        <Cell ok={row.radar} />
                      </td>
                      <td className="p-5">
                        <Cell ok={row.camera} />
                      </td>
                      <td className="p-5">
                        <Cell ok={row.wearable} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center md:py-20">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-primary md:text-4xl">
              Voir la détection en conditions réelles
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              Nous organisons des démonstrations dans votre établissement ou en visioconférence,
              avec un scénario adapté à vos chambres.
            </p>
            <div className="mt-8 flex justify-center">
              <Button asChild size="lg" className="rounded-full px-7 text-base">
                <Link to="/contact" search={{ demo: true }}>
                  Demander une démo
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
