"use client"

import { DocPage } from "@/components/docs/doc-page"
import { useLocale } from "@/components/locale-provider"
import { DocH2, DocP, DocNote, DocCode } from "@/components/docs/doc-content"
import { CodeBlock } from "@/components/code-block"

export default function ShellIntegrationPage() {
  const fr = useLocale() === "fr"
  return (
    <DocPage
      eyebrow="Guides"
      title={fr ? "Intégration shell" : "Shell integration"}
      description={
        fr
          ? "Placez un résultat EveryCli relu dans le buffer éditable de votre shell, sans exécution automatique."
          : "Bring a reviewed EveryCli result into your shell's editable command buffer without automatic execution."
      }
      href="/docs/guides/configuration"
    >
      <DocH2>{fr ? "Mode shell sûr" : "Safe shell mode"}</DocH2>
      <DocP>
        <DocCode>--shell</DocCode>
        {fr
          ? " n’envoie que la commande résolue brute sur la sortie standard, sans saut de ligne final — tout le reste (namespace/id, commande, explication, score) va sur "
          : " sends only the raw resolved command to standard output, with no trailing newline — everything else (namespace/id, command, explanation, score) goes to "}
        <DocCode>stderr</DocCode>
        {fr
          ? ". Il n’y a pas de confirmation dans le mode "
          : ". There is no confirmation prompt in "}
        <DocCode>--shell</DocCode>
        {fr
          ? " lui-même ; un script wrapper décide s’il faut demander avant d’exécuter. Il ne se combine pas avec la sélection interactive, la copie, l’exécution, le diagnostic d’erreur, ni un nombre de résultats autre que un."
          : " mode itself; a wrapper script decides whether to ask before running it. It cannot be combined with interactive selection, copy, run, error diagnosis, or a result count other than one."}
      </DocP>

      <DocH2>{fr ? "Éditable, jamais automatique" : "Editable, never automatic"}</DocH2>
      <DocP>
        {fr
          ? "Une intégration shell peut placer le résultat choisi dans un buffer de commande éditable, mais elle ne doit jamais exécuter la commande automatiquement. Relisez-la et décidez vous-même d’appuyer sur Entrée."
          : "A shell integration may place the selected result into an editable command buffer, but it must never execute the command automatically. Review the command and decide yourself whether to press Enter."}
      </DocP>
      <DocNote>
        {fr ? "Les intégrations personnalisées peuvent définir " : "Custom integrations can set "}
        <DocCode>EVERYCLI_BIN</DocCode>
        {fr
          ? " sur le chemin complet de l’exécutable installé. Le dépôt ne garantit pas de wrapper shell officiel tant que chaque shell supporté n’a pas été testé de bout en bout."
          : " to the full path of the installed executable. The repository does not guarantee an official shell wrapper until each supported shell path has been tested end to end."}
      </DocNote>
    </DocPage>
  )
}
