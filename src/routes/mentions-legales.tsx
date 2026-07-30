import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales | Veillance" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: MentionsLegales,
});

function MentionsLegales() {
  return (
    <section className="section-y">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <h1 className="text-3xl font-extrabold text-primary md:text-4xl">Mentions légales</h1>
        </Reveal>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <p className="rounded-2xl border border-border bg-card p-5 text-primary">
            ⚠️ Contenu à finaliser : les champs entre crochets doivent être complétés avec les
            informations réelles de la société avant mise en ligne. Ce texte est un modèle et ne
            constitue pas un conseil juridique — faites-le valider par un professionnel du droit.
          </p>

          <div>
            <h2 className="text-lg font-bold text-primary">Éditeur du site</h2>
            <p className="mt-3">
              Le site veillance-care.fr est édité par [Raison sociale de la société], [forme
              juridique, ex. SAS] au capital de [montant] euros, immatriculée au Registre du
              Commerce et des Sociétés de [ville] sous le numéro [SIREN/SIRET].
            </p>
            <p className="mt-3">
              Siège social : [adresse complète].
              <br />
              Numéro de TVA intracommunautaire : [numéro].
              <br />
              Directeur de la publication : [nom, prénom, fonction].
              <br />
              Contact : contact@veillance.fr
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-primary">Hébergement</h2>
            <p className="mt-3">
              Le site est hébergé par [nom de l'hébergeur], [forme juridique], dont le siège
              social est situé [adresse de l'hébergeur].
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-primary">Propriété intellectuelle</h2>
            <p className="mt-3">
              L'ensemble des contenus présents sur ce site (textes, images, logo, illustrations)
              est protégé par le droit de la propriété intellectuelle. Toute reproduction, même
              partielle, est interdite sans autorisation préalable écrite de Veillance.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-primary">Données personnelles</h2>
            <p className="mt-3">
              Le traitement des données personnelles collectées via ce site est décrit dans notre{" "}
              <a href="/confidentialite" className="font-semibold text-brand underline">
                politique de confidentialité
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
