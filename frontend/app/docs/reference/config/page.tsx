"use client"

import { DocPage } from "@/components/docs/doc-page"
import { useLocale } from "@/components/locale-provider"
import { DocH2, DocP, DocTable, DocCode } from "@/components/docs/doc-content"

export default function ConfigReferencePage() {
  const fr = useLocale() === "fr"
  return (
    <DocPage
      eyebrow={fr ? "Référence" : "Reference"}
      title={fr ? "Configuration d’environnement" : "Environment configuration"}
      description={
        fr
          ? "Configuration via variables d’environnement et le corpus YAML local."
          : "Configuration available through environment variables and the local YAML command corpus."
      }
      href="/docs/reference/config"
    >
      <DocH2>{fr ? "Variables d’environnement" : "Environment variables"}</DocH2>
      <DocTable
        head={fr ? ["Variable", "Rôle", "Défaut"] : ["Variable", "Purpose", "Default"]}
        rows={[
          [
            <DocCode key="port">EVERYCLI_PORT</DocCode>,
            fr
              ? "Port TCP local client ↔ daemon."
              : "Port used for local client-to-daemon TCP communication.",
            "51821",
          ],
          [
            <DocCode key="data">EVERYCLI_DATA_DIR</DocCode>,
            fr
              ? "Dossier du corpus YAML intégré."
              : "Directory containing the built-in YAML corpus.",
            "../everycli/data/commands (relative to the daemon's launch directory)",
          ],
          [
            <DocCode key="userdata">EVERYCLI_USER_DATA_DIR</DocCode>,
            fr
              ? "Dossier de vos commandes personnelles (everycli add)."
              : "Directory containing your personal commands (everycli add).",
            "~/.everycli/commands",
          ],
          [
            <DocCode key="model">EVERYCLI_MODEL_DIR</DocCode>,
            fr
              ? "Dossier contenant model.onnx et tokenizer.json."
              : "Directory containing model.onnx and tokenizer.json.",
            "onnx-bench/models/everycli-minilm-ft",
          ],
          [
            <DocCode key="dylib">EVERYCLI_ONNXRUNTIME_DYLIB</DocCode>,
            fr
              ? "Chemin de la bibliothèque partagée ONNX Runtime."
              : "Path to the ONNX Runtime shared library.",
            "onnx-bench/runtime/onnxruntime.dll (or .so)",
          ],
          [
            <DocCode key="bin">EVERYCLI_BIN</DocCode>,
            fr
              ? "Chemin complet de l’exécutable everycli utilisé par le wrapper PowerShell."
              : "Full path to the everycli executable used by the PowerShell wrapper.",
            fr ? "Non défini" : "Not set",
          ],
        ]}
      />

      <DocH2>{fr ? "Format des scénarios" : "Command scenario format"}</DocH2>
      <DocP>
        {fr ? "Les scénarios sont stockés dans " : "Scenarios are stored in "}
        <DocCode>everycli/data/commands/*.yaml</DocCode>
        {fr
          ? ". Leurs champs décrivent l’intention, les variantes de commande, l’explication et un avertissement optionnel. Le nom de fichier (sans extension) est le "
          : ". Their fields describe the intent, command variants, explanation, and optional safety warning. The filename (without extension) is the "}
        <em>{fr ? "namespace" : "namespace"}</em>
        {fr ? " de tous les scénarios qu’il contient." : " for all scenarios it contains."}
      </DocP>
      <pre className="overflow-x-auto border border-white/15 bg-black/20 p-4 text-xs leading-6 text-white/70">{`- id: unique_id\n  description: Natural-language task\n  tags: [git, history]\n  commands:\n    linux: "git ..."\n    windows: "git ..."\n    macos: "git ..."\n  explanation: What the command does\n  warning: Optional safety note`}</pre>

      <DocH2>{fr ? "Corpus utilisateur local" : "Local user corpus"}</DocH2>
      <DocP>
        {fr ? "Les commandes ajoutées avec " : "Commands added with "}
        <DocCode>everycli add</DocCode>
        {fr ? " sont écrites dans " : " are written to "}
        <DocCode>~/.everycli/commands/&lt;namespace&gt;.yaml</DocCode>
        {fr
          ? ". Elles sont fusionnées au corpus intégré au moment de la recherche."
          : ". They are merged with the built-in corpus at search time."}
      </DocP>

      <DocH2>{fr ? "Communication avec le daemon" : "Daemon communication"}</DocH2>
      <DocP>
        {fr ? "Le daemon n’écoute que sur " : "The daemon listens only on "}
        <DocCode>127.0.0.1:{"{EVERYCLI_PORT}"}</DocCode>
        {fr ? ". Il accepte des messages JSON ligne par ligne (actions : " : ". It accepts JSON messages line-by-line (actions: "}
        <DocCode>search</DocCode>, <DocCode>ping</DocCode>, <DocCode>reload</DocCode>
        {fr ? ")." : ")."}
      </DocP>
    </DocPage>
  )
}
