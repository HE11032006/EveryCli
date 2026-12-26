"use client"

import { DocPage } from "@/components/docs/doc-page"
import { useLocale } from "@/components/locale-provider"
import { DocH2, DocP, DocCode } from "@/components/docs/doc-content"
import { CodeBlock } from "@/components/code-block"

export default function ExamplesPage() {
  const fr = useLocale() === "fr"
  return (
    <DocPage
      eyebrow={fr ? "Exemples" : "Examples"}
      title={fr ? "Workflows courants" : "Common workflows"}
      description={
        fr
          ? "Workflows EveryCli pour découvrir une commande, planifier plus sûrement, personnaliser le corpus, et intégrer le shell."
          : "Real EveryCli workflows for command discovery, safer planning, corpus customisation, and shell integration."
      }
      href="/docs/examples"
    >
      <DocH2>{fr ? "Trouver une commande Git" : "Find a Git command"}</DocH2>
      <DocP>
        {fr
          ? "Décrivez la tâche en langage naturel et laissez le corpus local retrouver la commande :"
          : "Describe the task in natural language and let the local corpus retrieve the command:"}
      </DocP>
      <CodeBlock code={'everycli search "undo my last commit without losing my changes"'} label="bash" shell />

      <DocH2>{fr ? "Cadrer une recherche Docker" : "Scope a Docker search"}</DocH2>
      <DocP>
        {fr
          ? "Ajoutez un indice de namespace dans la requête quand l’outil est connu :"
          : "Use a namespace hint in the query when the tool is known:"}
      </DocP>
      <CodeBlock code={'everycli search "docker: remove unused images"'} label="bash" shell />

      <DocH2>{fr ? "Inspecter plusieurs candidats" : "Inspect several candidates"}</DocH2>
      <DocP>
        <DocCode>--top</DocCode>
        {fr ? " renvoie d’autres correspondances ; " : " returns additional matches; "}
        <DocCode>--interactive</DocCode>
        {fr ? " permet d’en choisir une avec les flèches." : " lets you pick one with arrow keys."}
      </DocP>
      <CodeBlock
        code={'everycli search "create an SSH key" --top 3\neverycli search "create an SSH key" --interactive'}
        label="bash"
        shell
      />

      <DocH2>{fr ? "Ajouter une commande perso" : "Add a custom command"}</DocH2>
      <DocP>
        {fr
          ? "Enregistrez une commande que vous utilisez souvent dans le corpus local pour qu’EveryCli la propose ensuite :"
          : "Save a command you use often to the local corpus so EveryCli can surface it in future searches:"}
      </DocP>
      <CodeBlock code={"everycli add"} label="bash" shell />

      <DocH2>{fr ? "Planifier avant une action risquée" : "Plan before a risky action"}</DocH2>
      <DocP>
        {fr
          ? "Sentinel renvoie un niveau de risque et des contrôles : il n’exécute jamais rien tout seul."
          : "Sentinel returns risk level and preflight checks : it never runs anything automatically."}
      </DocP>
      <CodeBlock code={'everycli plan "remove unused Docker images safely"'} label="bash" shell />

      <DocH2>{fr ? "Demander à un LLM et sauver dans le corpus" : "Ask an LLM and save to corpus"}</DocH2>
      <DocP>
        {fr
          ? "Si une commande n’est pas encore dans votre corpus, interrogez une API LLM configurée et enregistrez éventuellement la commande pour un lookup hors ligne :"
          : "If a command is not yet in your corpus, ask any configured LLM API and optionally save the returned command for instant offline lookup:"}
      </DocP>
      <CodeBlock
        code={
          '# 1. Configure once\neverycli config set api_key sk-...\n\n# 2. Ask and optionally save into ~/.everycli/commands/\neverycli ask "compress a folder into tar.gz"'
        }
        label="bash"
        shell
      />

      <DocH2>{fr ? "Lister et retirer des entrées personnelles" : "List and remove personal corpus entries"}</DocH2>
      <CodeBlock code={"everycli list\neverycli remove my_custom_id"} label="bash" shell />
    </DocPage>
  )
}
