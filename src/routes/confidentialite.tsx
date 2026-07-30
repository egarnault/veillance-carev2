import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({
    meta: [
      { title: "Politique de confidentialité | Veillance" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Confidentialite,
});

function Confidentialite() {
  return (
    <section className="section-y">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <h1 className="text-3xl font-extrabold text-primary md:text-4xl">
            Politique de confidentialité
          </h1>
        </Reveal>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <p className="rounded-2xl border border-border bg-card p-5 text-primary">
            ⚠️ Contenu à finaliser : les champs entre crochets doivent être complétés (identité du
            responsable de traitement, DPO le cas échéant, hébergeur définitif) avant mise en
            ligne. Ce texte décrit fidèlement les traitements réellement effectués par le site tel
            qu'il existe aujourd'hui, mais doit être validé par un professionnel du droit avant
            publication, en particulier compte tenu du public visé (secteur médico-social).
          </p>

          <div>
            <h2 className="text-lg font-bold text-primary">Responsable du traitement</h2>
            <p className="mt-3">
              [Raison sociale de la société], [adresse du siège social], est responsable du
              traitement des données collectées sur ce site. Pour toute question relative à vos
              données, contactez-nous à contact@veillance.fr.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-primary">Données collectées et finalité</h2>
            <p className="mt-3">
              Ce site collecte des données uniquement via les formulaires « Nous écrire » et
              « Demander une démo » de la page Contact : nom, e-mail professionnel, téléphone,
              établissement et contenu de votre message. Ces données sont utilisées exclusivement
              pour répondre à votre demande de contact ou organiser une démonstration commerciale.
            </p>
            <p className="mt-3">
              Base légale : intérêt légitime à répondre à une demande commerciale que vous nous
              adressez volontairement (article 6.1.f du RGPD).
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-primary">Destinataires des données</h2>
            <p className="mt-3">
              Les données soumises via les formulaires sont transmises par e-mail à l'équipe
              Veillance via Resend, notre prestataire d'envoi d'e-mails transactionnels, qui agit
              en tant que sous-traitant au sens du RGPD. Aucune donnée n'est vendue ni cédée à des
              tiers à des fins commerciales.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-primary">Durée de conservation</h2>
            <p className="mt-3">
              Les données transmises via les formulaires sont conservées le temps nécessaire au
              traitement de votre demande, puis pendant une durée maximale de [durée, ex. 3 ans]
              à des fins de suivi commercial, sauf demande de suppression de votre part.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-primary">Cookies</h2>
            <p className="mt-3">
              Ce site n'utilise, à ce jour, aucun cookie de mesure d'audience ni de traceur
              publicitaire.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-primary">Vos droits</h2>
            <p className="mt-3">
              Conformément au RGPD, vous disposez d'un droit d'accès, de rectification,
              d'effacement, de limitation, d'opposition et de portabilité sur vos données
              personnelles. Vous pouvez exercer ces droits en écrivant à contact@veillance.fr.
              Vous disposez également du droit d'introduire une réclamation auprès de la CNIL
              (www.cnil.fr).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
