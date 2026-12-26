"use client"

import { DocPage } from "@/components/docs/doc-page"
import { useLocale } from "@/components/locale-provider"
import { DocH2, DocP, DocTable, DocCode, DocNote } from "@/components/docs/doc-content"
import { CodeBlock } from "@/components/code-block"

export default function CommandsReferencePage() {
  const fr = useLocale() === "fr"
  return (
    <DocPage
      eyebrow={fr ? "Référence" : "Reference"}
      title={fr ? "Commandes CLI" : "CLI commands"}
      description={
        fr
          ? "Toute la surface EveryCli : recherche, planification sûre, corpus, et contrôle du daemon."
          : "The full EveryCli command surface: search, safe planning, corpus management, and daemon control."
      }
      href="/docs/reference/commands"
    >
      <DocH2>{fr ? "Commandes" : "Commands"}</DocH2>
      <DocTable
        head={fr ? ["Commande", "Description"] : ["Command", "Description"]}
        rows={[
          [
            <DocCode key="search">everycli search &lt;query&gt;</DocCode>,
            fr
              ? "Trouver des candidats à partir d’une description en langage naturel."
              : "Find command candidates from a natural-language task description.",
          ],
          [
            <DocCode key="plan">everycli plan &lt;query&gt;</DocCode>,
            fr
              ? "Préparer une commande ancrée dans le corpus, avec niveau de risque et contrôles."
              : "Prepare a corpus-grounded command with risk level and preflight checks.",
          ],
          [
            <DocCode key="add">everycli add</DocCode>,
            fr
              ? "Ajouter interactivement un scénario au corpus local."
              : "Interactively add a command scenario to the local corpus.",
          ],
          [
            <DocCode key="list">everycli list</DocCode>,
            fr
              ? "Lister tous les scénarios du corpus utilisateur local."
              : "List all command scenarios stored in the local user corpus.",
          ],
          [
            <DocCode key="remove">everycli remove &lt;id&gt;</DocCode>,
            fr
              ? "Retirer un scénario du corpus local (demande confirmation)."
              : "Remove a command scenario from the local corpus (prompts for confirmation).",
          ],
          [
            <DocCode key="ask">everycli ask &lt;question&gt;</DocCode>,
            fr
              ? "Interroger une API LLM externe et éventuellement enregistrer la commande dans le corpus local."
              : "Query an external LLM API and optionally save the command into the local corpus.",
          ],
          [
            <DocCode key="config">everycli config set|get|show</DocCode>,
            fr
              ? "Gérer la configuration locale du CLI (clés API, endpoints, noms de modèles)."
              : "Manage local CLI configuration (API keys, endpoints, model names).",
          ],
        ]}
      />

      <DocH2>{fr ? "Options de recherche" : "Search options"}</DocH2>
      <DocTable
        head={fr ? ["Option", "Description"] : ["Option", "Description"]}
        rows={[
          [
            <DocCode key="top">--top, -t</DocCode>,
            fr
              ? "Nombre de candidats à renvoyer (défaut : 1)."
              : "Return a chosen number of command candidates (default: 1).",
          ],
          [
            <DocCode key="env">--env</DocCode>,
            fr
              ? "Indice de namespace (git, docker…) pour booster les résultats pertinents."
              : "Hint a namespace such as git or docker to boost relevant results.",
          ],
          [
            <DocCode key="interactive">--interactive, -i</DocCode>,
            fr
              ? "Choisir parmi les candidats avec les flèches."
              : "Choose among returned candidates with arrow keys.",
          ],
          [
            <DocCode key="copy">--copy, -c</DocCode>,
            fr ? "Copier la commande choisie dans le presse-papiers." : "Copy the selected command to the clipboard.",
          ],
          [
            <DocCode key="no-daemon">--no-daemon</DocCode>,
            fr
              ? "Forcer une recherche locale directe, sans contacter le daemon."
              : "Force direct local search without contacting the daemon.",
          ],
          [
            <DocCode key="error">--error &lt;msg&gt;</DocCode>,
            fr
              ? "Trouver une commande qui corrige un message d’erreur donné."
              : "Find a command that fixes a given error message.",
          ],
        ]}
      />

      <DocH2>{fr ? "Planifier" : "Plan"}</DocH2>
      <DocP>
        {fr ? "Le planificateur n’exécute jamais de commande shell. Utilisez " : "The planner never runs a shell command. Use "}
        <DocCode>--local</DocCode>
        {fr ? " pour forcer le planificateur hors ligne." : " to force the offline planner."}
      </DocP>
      <CodeBlock
        code={'everycli plan "remove unused Docker images safely"\neverycli plan --local "see which branch I am on"'}
        label="usage"
      />

      <DocH2>{fr ? "Gestion du daemon" : "Daemon management"}</DocH2>
      <DocP>
        {fr ? "Le daemon est un service Windows installé par " : "The daemon is a Windows service installed by "}
        <DocCode>install.ps1</DocCode>
        {fr
          ? ". Gérez-le avec les commandes Windows standard :"
          : ". Manage it with the standard Windows service control commands:"}
      </DocP>
      <CodeBlock
        code={"# Start\nsc.exe start EveryCliDaemon\n\n# Stop\nsc.exe stop EveryCliDaemon\n\n# Query status\nsc.exe query EveryCliDaemon\n\n# Uninstall\n.\\uninstall.ps1"}
        label="powershell"
      />

      <DocNote>
        {fr ? "Il n’existe pas de sous-commande " : "There is no "}
        <DocCode>everycli daemon</DocCode>
        {fr ? ". Le cycle de vie du daemon est géré par " : " sub-command. Daemon lifecycle is handled by "}
        <DocCode>install.ps1</DocCode> / <DocCode>uninstall.ps1</DocCode>
        {fr ? " et " : " and "}
        <DocCode>sc.exe</DocCode>.
      </DocNote>
    </DocPage>
  )
}
