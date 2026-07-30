import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Reveal } from "@/components/Reveal";
import { CalendarClock, Mail, MessageSquare, Phone, ShieldCheck } from "lucide-react";
import { submitContactForm, submitDemoRequest } from "@/lib/contact.functions";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>) => ({
    demo: search.demo === true || search.demo === "true" ? true : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Contact et demande de démo | Veillance" },
      {
        name: "description",
        content:
          "Contactez l'équipe Veillance ou demandez une démonstration de la détection de chute sans caméra pour votre EHPAD ou votre résidence.",
      },
      { property: "og:title", content: "Contact et demande de démo | Veillance" },
      {
        property: "og:description",
        content: "Parlons de vos enjeux de sécurité : réponse sous 24 heures ouvrées.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { demo } = Route.useSearch();
  const [tab, setTab] = useState(demo ? "demo" : "contact");
  const [lits, setLits] = useState("");
  const [pendingContact, setPendingContact] = useState(false);
  const [pendingDemo, setPendingDemo] = useState(false);

  const onSubmitContact = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    setPendingContact(true);
    try {
      await submitContactForm({
        data: {
          nom: fields.nom ?? "",
          email: fields.email ?? "",
          etablissement: fields.etablissement || undefined,
          telephone: fields.telephone || undefined,
          message: fields.message ?? "",
        },
      });
      toast.success("Message envoyé", {
        description: "Notre équipe vous répond sous 24 heures ouvrées.",
      });
      form.reset();
    } catch {
      toast.error("Échec de l'envoi", {
        description: "Veuillez réessayer ou nous écrire directement à contact@veillance.fr.",
      });
    } finally {
      setPendingContact(false);
    }
  };

  const onSubmitDemo = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    setPendingDemo(true);
    try {
      await submitDemoRequest({
        data: {
          nom: fields.nom ?? "",
          fonction: fields.fonction || undefined,
          email: fields.email ?? "",
          telephone: fields.telephone || undefined,
          etablissement: fields.etablissement ?? "",
          lits: lits || undefined,
          message: fields.message || undefined,
        },
      });
      toast.success("Demande de démonstration envoyée", {
        description: "Notre équipe vous répond sous 24 heures ouvrées.",
      });
      form.reset();
      setLits("");
    } catch {
      toast.error("Échec de l'envoi", {
        description: "Veuillez réessayer ou nous écrire directement à contact@veillance.fr.",
      });
    } finally {
      setPendingDemo(false);
    }
  };

  return (
    <>
      <section className="hero-surface">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-16 md:pb-16 md:pt-24">
          <Reveal>
            <span className="eyebrow">Contact</span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.08] text-primary md:text-5xl">
              Parlons de la sécurité de vos résidents
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Que vous souhaitiez une démonstration, un chiffrage pour un déploiement pilote ou
              simplement une réponse technique, notre équipe vous accompagne.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1.4fr_0.85fr] lg:items-start">
          <Reveal>
            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-9">
              <Tabs value={tab} onValueChange={setTab}>
                <TabsList className="grid w-full grid-cols-2 rounded-full">
                  <TabsTrigger value="contact" className="rounded-full">
                    Nous écrire
                  </TabsTrigger>
                  <TabsTrigger value="demo" className="rounded-full">
                    Demander une démo
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="contact" className="mt-8">
                  <form className="space-y-5" onSubmit={onSubmitContact}>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="c-nom">Nom et prénom</Label>
                        <Input id="c-nom" name="nom" required placeholder="Marie Dupont" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="c-email">E-mail professionnel</Label>
                        <Input
                          id="c-email"
                          name="email"
                          type="email"
                          required
                          placeholder="marie.dupont@etablissement.fr"
                        />
                      </div>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="c-etab">Établissement</Label>
                        <Input id="c-etab" name="etablissement" placeholder="EHPAD Les Tilleuls" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="c-tel">Téléphone</Label>
                        <Input id="c-tel" name="telephone" placeholder="06 12 34 56 78" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="c-msg">Votre message</Label>
                      <Textarea
                        id="c-msg"
                        name="message"
                        required
                        rows={5}
                        placeholder="Décrivez votre besoin, votre organisation ou vos questions techniques."
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full rounded-full text-base"
                      disabled={pendingContact}
                    >
                      {pendingContact ? "Envoi en cours…" : "Envoyer le message"}
                    </Button>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Vos informations sont utilisées uniquement pour répondre à votre demande et ne
                      sont jamais cédées à des tiers.
                    </p>
                  </form>
                </TabsContent>

                <TabsContent value="demo" className="mt-8">
                  <form className="space-y-5" onSubmit={onSubmitDemo}>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="d-nom">Nom et prénom</Label>
                        <Input id="d-nom" name="nom" required placeholder="Jean Martin" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="d-fonction">Fonction</Label>
                        <Input id="d-fonction" name="fonction" placeholder="Directeur d'EHPAD" />
                      </div>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="d-email">E-mail professionnel</Label>
                        <Input
                          id="d-email"
                          name="email"
                          type="email"
                          required
                          placeholder="direction@etablissement.fr"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="d-tel">Téléphone</Label>
                        <Input id="d-tel" name="telephone" placeholder="01 23 45 67 89" />
                      </div>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="d-etab">Établissement</Label>
                        <Input
                          id="d-etab"
                          name="etablissement"
                          required
                          placeholder="Résidence Bel Horizon"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="d-lits">Nombre de lits</Label>
                        <Select value={lits} onValueChange={setLits}>
                          <SelectTrigger id="d-lits">
                            <SelectValue placeholder="Sélectionnez" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="0-40">Moins de 40 lits</SelectItem>
                            <SelectItem value="40-80">40 à 80 lits</SelectItem>
                            <SelectItem value="80-150">80 à 150 lits</SelectItem>
                            <SelectItem value="150+">Plus de 150 lits</SelectItem>
                            <SelectItem value="groupe">Groupe multi-établissements</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="d-msg">Contexte du projet</Label>
                      <Textarea
                        id="d-msg"
                        name="message"
                        rows={4}
                        placeholder="Zones prioritaires, échéance envisagée, systèmes d'appel malade en place…"
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full rounded-full text-base"
                      disabled={pendingDemo}
                    >
                      {pendingDemo ? "Envoi en cours…" : "Demander une démonstration"}
                    </Button>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Démonstration sans engagement, en visioconférence ou dans votre établissement.
                    </p>
                  </form>
                </TabsContent>
              </Tabs>
            </div>
          </Reveal>

          <Reveal delay={130}>
            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  title: "E-mail",
                  text: "contact@veillance.fr",
                },
                {
                  icon: Phone,
                  title: "Téléphone",
                  text: "Rappel sous 24 h ouvrées sur demande",
                },
                {
                  icon: CalendarClock,
                  title: "Démonstration",
                  text: "30 minutes, en visio ou sur site",
                },
                {
                  icon: MessageSquare,
                  title: "Déploiement pilote",
                  text: "Quelques chambres, résultats mesurés",
                },
                {
                  icon: ShieldCheck,
                  title: "Confidentialité",
                  text: "Aucune donnée transmise à des tiers",
                },
              ].map((c) => (
                <div
                  key={c.title}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <c.icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-primary">{c.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
