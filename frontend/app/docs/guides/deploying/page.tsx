"use client"

import { DocPage } from "@/components/docs/doc-page"
import { useLocale } from "@/components/locale-provider"
import { DocH2, DocP, DocList, DocNote } from "@/components/docs/doc-content"
import { CodeBlock } from "@/components/code-block"

export default function BuildFromSourcePage() {
  const fr = useLocale() === "fr"
  return (
    <DocPage
      eyebrow="Guides"
      title={fr ? "Compiler depuis les sources" : "Build from source"}
      description={
        fr
          ? "Préparez un environnement de développement, compilez les binaires Rust, et assemblez un bundle local. Les utilisateurs finaux doivent suivre le guide d’installation de la release."
          : "Set up a development environment, compile the Rust binaries, and stage a local bundle. End users should follow the release installation guide instead."
      }
      href="/docs/guides/deploying"
    >
      <DocH2>{fr ? "Prérequis" : "Prerequisites"}</DocH2>
      <DocList
        items={
          fr
            ? [
                "Toolchain Rust (stable, via rustup.rs).",
                "Bibliothèque partagée ONNX Runtime : téléchargez le zip de votre plateforme depuis les releases GitHub microsoft/onnxruntime et décompressez-le à côté du binaire (ou définissez ONNXRUNTIME_LIB_PATH).",
                "Git.",
              ]
            : [
                "Rust toolchain (stable, via rustup.rs).",
                "ONNX Runtime shared library : download the zip for your platform from the microsoft/onnxruntime GitHub releases and unzip it next to the binary (or set ONNXRUNTIME_LIB_PATH).",
                "Git.",
              ]
        }
      />

      <DocH2>{fr ? "Cloner et compiler" : "Clone and build"}</DocH2>
      <CodeBlock
        code={"git clone https://github.com/HE11032006/EveryCli.git\ncd EveryCli\\rust\ncargo build --release"}
        label="powershell"
        shell
      />

      <DocH2>
        {fr ? "Assembler et installer un bundle local (Windows)" : "Stage and install a local bundle (Windows)"}
      </DocH2>
      <DocP>
        {fr
          ? "Depuis la racine du dépôt, assemblez un bundle au format release, puis passez-le explicitement à l’installeur. Ce chemin développeur est distinct de la commande une ligne du guide d’installation utilisateur :"
          : "From the repository root, assemble a release-shaped bundle, then pass it explicitly to the installer. This developer path is different from the one-line release command in the user installation guide:"}
      </DocP>
      <CodeBlock
        code={".\\scripts\\windows\\stage-release.ps1\n.\\install.ps1 -LocalSource .\\dist\\windows"}
        label="powershell"
        shell
      />

      <DocH2>{fr ? "Désinstaller le bundle local" : "Uninstall the local bundle"}</DocH2>
      <CodeBlock code={".\\uninstall.ps1"} label="powershell" shell />

      <DocNote>
        {fr
          ? "L’ancien daemon Python/PyInstaller a été remplacé par un daemon 100 % Rust avec ONNX Runtime. Il n’y a plus d’étape PyInstaller."
          : "The old Python/PyInstaller daemon has been replaced by a 100% Rust daemon using ONNX Runtime. There is no PyInstaller build step anymore."}
      </DocNote>
    </DocPage>
  )
}
