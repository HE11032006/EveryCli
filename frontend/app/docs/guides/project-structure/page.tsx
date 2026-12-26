"use client"

import { DocPage } from "@/components/docs/doc-page"
import { useLocale } from "@/components/locale-provider"
import { DocH2, DocP, DocList, DocCode } from "@/components/docs/doc-content"

export default function HowItWorksPage() {
  const fr = useLocale() === "fr"
  return (
    <DocPage
      eyebrow="Guides"
      title={fr ? "Comment ça marche" : "How it works"}
      description={
        fr
          ? "EveryCli combine recherche lexicale et sémantique locales, servies par un daemon Rust qui garde le modèle en mémoire."
          : "EveryCli combines local lexical and semantic retrieval, served by a Rust daemon that keeps the model ready in memory."
      }
      href="/docs/guides/project-structure"
    >
      <DocH2>{fr ? "Le daemon local" : "The local daemon"}</DocH2>
      <DocP>
        {fr
          ? "Charger le modèle sémantique à chaque requête ajouterait du temps de démarrage et du CPU inutiles. EveryCli le garde chargé dans un daemon en arrière-plan (binaire Rust natif, service Windows ou "
          : "Loading the semantic model for every request would add unnecessary startup time and CPU work. EveryCli keeps it loaded in a local background daemon (a native Rust binary, installed as a Windows service or a "}
        <DocCode>systemd --user</DocCode>
        {fr
          ? " sous Linux) et communique via un socket TCP local."
          : " service on Linux) and communicates through a local TCP socket."}
      </DocP>
      <DocList
        items={
          fr
            ? [
                "Le daemon garde la session ONNX Runtime et le modèle en mémoire.",
                "Le client envoie la requête et affiche le résultat.",
                "Latence mesurée à chaud : quelques millisecondes d’inférence, environ 130–210 ms bout en bout depuis le client.",
              ]
            : [
                "The daemon keeps the ONNX Runtime session and model loaded in memory.",
                "The client sends the query and displays the result.",
                "Measured warm-search latency: single-digit milliseconds of inference, ~130-210ms end-to-end from the client.",
              ]
        }
      />

      <DocH2>{fr ? "Recherche hybride" : "Hybrid retrieval"}</DocH2>
      <DocP>
        {fr
          ? "EveryCli combine trois signaux, pas une seule stratégie. Le matching lexical est rapide et précis pour des termes exacts comme "
          : "EveryCli combines three signals, not a single search strategy. Lexical matching is fast and precise for exact terms such as "}
        <DocCode>git</DocCode>
        {fr
          ? " ; le matching sémantique (via ONNX Runtime) comprend l’intention même si le libellé diffère de la description stockée."
          : "; semantic matching (via ONNX Runtime) understands intent even when the wording differs entirely from the stored command description."}
      </DocP>
      <DocList
        items={
          fr
            ? [
                "Un scoreur lexical maison gère le recouvrement de mots-clés.",
                "Un modèle MiniLM multilingue (affiné sur le corpus EveryCli, exécuté localement via ONNX Runtime) apporte la similarité sémantique.",
                "Un indice de namespace (par ex. le mot « docker » dans la requête) bonusse les résultats correspondants — ce n’est jamais un filtre dur, donc une commande personnelle ajoutée via everycli add dans un autre namespace reste joignable.",
              ]
            : [
                "A custom lexical scorer handles exact keyword overlap.",
                "A multilingual MiniLM model (fine-tuned on the EveryCli corpus, run locally via ONNX Runtime) contributes semantic similarity.",
                "A namespace hint (e.g. the word “docker” in the query) adds a bonus to matching results — it is never a hard filter, so a personal command added via everycli add in a different namespace stays reachable.",
              ]
        }
      />

      <DocH2>{fr ? "Corpus de commandes local" : "Local command corpus"}</DocH2>
      <DocP>
        {fr ? "Les scénarios de commandes vivent dans des fichiers YAML sous " : "Command scenarios live in YAML files under "}
        <DocCode>everycli/data/commands/</DocCode>
        {fr
          ? ". Chaque scénario porte descriptions, tags, variantes par plateforme, explications et avertissements optionnels."
          : ". Each scenario carries descriptions, tags, per-platform command variants, explanations, and optional warnings."}
      </DocP>
    </DocPage>
  )
}
