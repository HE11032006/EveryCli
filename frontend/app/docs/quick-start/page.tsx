"use client"

import { DocPage } from "@/components/docs/doc-page"
import { DocH2, DocP, DocNote, DocCode } from "@/components/docs/doc-content"
import { CodeBlock } from "@/components/code-block"
import { useLocale } from "@/components/locale-provider"

const copy = {
  en: {
    eyebrow: "Get started",
    title: "Quick start",
    description: "Find a command, inspect it, and prepare a safer multi-step action from your terminal.",
    s1: "1. Search by intent",
    s1p: "Describe the task rather than trying to recall the exact syntax:",
    s2: "2. Narrow the results when needed",
    s2p: "Ask for more candidates or scope the search with --top and --env.",
    s3: "3. Choose interactively",
    s3p: "Add --interactive to navigate candidates with arrow keys and select one in the terminal.",
    s4: "4. Plan before you run",
    s4p: "Sentinel returns a command, its risk level, and checks to make before execution.",
    s5: "5. Add a personal command",
    s5p: "Extend the local corpus with a command you use often. Your personal entries stay separate from the built-in corpus and survive normal updates.",
    note: "EveryCli finds and explains commands. Review the result yourself; a search is not an automatic execution.",
  },
  fr: {
    eyebrow: "Démarrer",
    title: "Démarrage rapide",
    description: "Trouvez une commande, inspectez-la, et préparez une action plus sûre depuis votre terminal.",
    s1: "1. Chercher par intention",
    s1p: "Décrivez la tâche plutôt que de retrouver la syntaxe exacte :",
    s2: "2. Affiner les résultats",
    s2p: "Demandez plus de candidats ou cadrer la recherche avec --top et --env.",
    s3: "3. Choisir en interactif",
    s3p: "Ajoutez --interactive pour parcourir les candidats avec les flèches et en sélectionner un.",
    s4: "4. Planifier avant d’exécuter",
    s4p: "Sentinel renvoie une commande, son niveau de risque, et les contrôles à faire avant exécution.",
    s5: "5. Ajouter une commande personnelle",
    s5p: "Étendez le corpus local avec une commande que vous utilisez souvent. Vos entrées restent séparées du corpus intégré et survivent aux mises à jour.",
    note: "EveryCli trouve et explique des commandes. Relisez le résultat ; une recherche n’est pas une exécution automatique.",
  },
}

export default function QuickStartPage() {
  const t = copy[useLocale()]
  return (
    <DocPage eyebrow={t.eyebrow} title={t.title} description={t.description} href="/docs/quick-start">
      <DocH2>{t.s1}</DocH2>
      <DocP>{t.s1p}</DocP>
      <CodeBlock code={'everycli search "remove unused Docker images"'} label="step_01" shell />
      <DocH2>{t.s2}</DocH2>
      <DocP>
        {t.s2p} <DocCode>--top</DocCode> <DocCode>--env</DocCode>
      </DocP>
      <CodeBlock code={'everycli search "undo my last commit" --env git --top 3'} label="step_02" shell />
      <DocH2>{t.s3}</DocH2>
      <DocP>
        {t.s3p} <DocCode>--interactive</DocCode>
      </DocP>
      <CodeBlock code={'everycli search "create an SSH key" --interactive'} label="step_03" shell />
      <DocH2>{t.s4}</DocH2>
      <DocP>{t.s4p}</DocP>
      <CodeBlock code={'everycli plan "remove unused Docker images safely"'} label="step_04" shell />
      <DocH2>{t.s5}</DocH2>
      <DocP>{t.s5p}</DocP>
      <CodeBlock code={"everycli add\neverycli list\neverycli remove"} label="bash / powershell" shell />
      <DocNote>{t.note}</DocNote>
    </DocPage>
  )
}
