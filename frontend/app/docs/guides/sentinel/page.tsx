"use client"

import { DocPage } from "@/components/docs/doc-page"
import { useLocale } from "@/components/locale-provider"
import { DocH2, DocP, DocList, DocNote, DocCode } from "@/components/docs/doc-content"
import { CodeBlock } from "@/components/code-block"

export default function SentinelPage() {
  const fr = useLocale() === "fr"
  return (
    <DocPage
      eyebrow="Guides"
      title={fr ? "Planificateur Sentinel" : "Sentinel planner"}
      description={
        fr
          ? "Transformez une tâche en plan relisible, ancré dans le corpus, avant de coller une commande dans le terminal."
          : "Turn a task into a reviewable, corpus-grounded plan before you paste a command into a terminal."
      }
      href="/docs/guides/sentinel"
    >
      <DocH2>{fr ? "Ce que Sentinel renvoie" : "What Sentinel returns"}</DocH2>
      <DocP>
        <DocCode>everycli plan</DocCode>
        {fr
          ? " récupère des candidats dans le corpus local et produit un plan que vous pouvez inspecter."
          : " retrieves candidates from the existing local corpus and produces a plan you can inspect."}
      </DocP>
      <DocList
        items={
          fr
            ? [
                "La commande retenue dans le corpus curaté.",
                "Un niveau de risque déterministe : faible, moyen ou élevé.",
                "Des contrôles préalables et une confirmation quand c’est nécessaire.",
                "La garantie que la planification n’exécute jamais de commande shell.",
              ]
            : [
                "The selected command from the curated corpus.",
                "A deterministic risk level: low, medium, or high.",
                "Preflight checks and a confirmation requirement where applicable.",
                "A guarantee that planning never runs a shell command.",
              ]
        }
      />

      <DocH2>{fr ? "Planifier une tâche" : "Plan a task"}</DocH2>
      <CodeBlock code={'everycli plan "remove unused Docker images safely"'} label="bash" shell />

      <DocH2>{fr ? "Utiliser le planificateur local" : "Use the local planner"}</DocH2>
      <DocP>
        {fr ? "Utilisez " : "Use "}
        <DocCode>--local</DocCode>
        {fr
          ? " pour forcer le planificateur hors ligne, sans clé API ni réseau."
          : " when you want the offline planner explicitly, without requiring an API key or network connection."}
      </DocP>
      <CodeBlock code={'everycli plan --local "see which branch I am on"'} label="bash" shell />

      <DocNote>
        {fr
          ? "Sentinel peut expliquer et classer les candidats retrouvés, mais il n’invente pas de commandes et ne les exécute pas."
          : "Sentinel can explain and rank retrieved candidates, but it does not invent commands or execute them for you."}
      </DocNote>
    </DocPage>
  )
}
