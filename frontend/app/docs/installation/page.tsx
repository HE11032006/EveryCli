"use client"

import { DocPage } from "@/components/docs/doc-page"
import { DocH2, DocP, DocNote, DocCode } from "@/components/docs/doc-content"
import { CodeBlock } from "@/components/code-block"
import { useLocale } from "@/components/locale-provider"

const copy = {
  en: {
    eyebrow: "Get started",
    title: "Installation",
    description: "Install the self-contained EveryCli release without Rust, Cargo, Python, or a compiler. The bundle includes the CLI, daemon, model, tokenizer, native ONNX Runtime, corpus, and installer.",
    linux: "Linux x86_64 : one command",
    linuxP: "Run the installer from a normal Bash terminal. It downloads the latest Linux release, verifies its checksum, installs the binaries and model in your user directories, and configures the user-level systemd daemon.",
    linuxAfter: "Open a new terminal, or reload your profile, then verify the installation:",
    win: "Windows x86_64 : one command",
    winP: "Run the command from PowerShell. It downloads the latest Windows release, verifies the archive, installs the CLI and daemon in your user profile, and starts user-level startup without administrator rights.",
    winAfter: "Open a new PowerShell window so the updated PATH is loaded, then run:",
    winNote: "The one-line mode uses the user-level startup path. For a Windows service with automatic restart, download the release archive, inspect the script, and run install.ps1 from a local file with administrator elevation.",
    req: "Requirements",
    reqP: "You need a 64-bit x86_64 Windows or Linux system, PowerShell or Bash, HTTPS for the first download, and about 1 GB of free disk. Rust, Cargo, Python, Node.js, and a compiler are not required. 4 GB of RAM is a practical minimum; 8 GB is more comfortable.",
    manual: "Manual archive installation",
    manualP: "If you prefer to inspect files first, download the Linux or Windows archive from GitHub Releases, verify SHA256SUMS, extract it, and run the matching installer included in the archive.",
    uninstall: "Uninstall",
    uninstallP: "The uninstallers remove binaries, links, PATH entries, and background startup. They keep your personal configuration and commands by default.",
    note: "EveryCli’s main search path is local and does not need an API key. everycli ask is optional and needs an OpenAI-compatible API key only when you want an external model.",
  },
  fr: {
    eyebrow: "Démarrer",
    title: "Installation",
    description: "Installez la release autonome EveryCli sans Rust, Cargo, Python ni compilateur. Le bundle contient le CLI, le daemon, le modèle, le tokenizer, ONNX Runtime, le corpus et l’installeur.",
    linux: "Linux x86_64 : une commande",
    linuxP: "Lancez l’installeur depuis un terminal Bash. Il télécharge la dernière release Linux, vérifie la checksum, installe les binaires et le modèle dans vos répertoires utilisateur, et configure le daemon systemd utilisateur.",
    linuxAfter: "Ouvrez un nouveau terminal, ou rechargez votre profil, puis vérifiez l’installation :",
    win: "Windows x86_64 : une commande",
    winP: "Lancez la commande depuis PowerShell. Elle télécharge la dernière release Windows, vérifie l’archive, installe le CLI et le daemon dans votre profil, et démarre le mode utilisateur sans droits administrateur.",
    winAfter: "Ouvrez une nouvelle fenêtre PowerShell pour charger le PATH, puis lancez :",
    winNote: "Le mode une ligne utilise le démarrage utilisateur. Pour un service Windows avec redémarrage automatique, téléchargez l’archive, inspectez le script, et exécutez install.ps1 depuis un fichier local avec élévation.",
    req: "Prérequis",
    reqP: "Il faut un système Windows ou Linux x86_64 64 bits, PowerShell ou Bash, HTTPS pour le premier téléchargement, et environ 1 Go d’espace disque. Rust, Cargo, Python, Node.js et un compilateur ne sont pas requis. 4 Go de RAM au minimum, 8 Go plus confortable.",
    manual: "Installation manuelle depuis l’archive",
    manualP: "Si vous préférez inspecter les fichiers d’abord, téléchargez l’archive Linux ou Windows depuis GitHub Releases, vérifiez SHA256SUMS, extrayez, et lancez l’installeur inclus.",
    uninstall: "Désinstallation",
    uninstallP: "Les désinstalleurs retirent binaires, liens, PATH et démarrage en arrière-plan. Ils conservent votre configuration et vos commandes personnelles par défaut.",
    note: "Le chemin search principal est local et n’a pas besoin de clé API. everycli ask est optionnel et n’exige une clé compatible OpenAI que si vous voulez un modèle externe.",
  },
}

export default function InstallationPage() {
  const t = copy[useLocale()]
  return (
    <DocPage eyebrow={t.eyebrow} title={t.title} description={t.description} href="/docs/installation">
      <DocH2>{t.linux}</DocH2>
      <DocP>{t.linuxP}</DocP>
      <CodeBlock code="curl -fsSL https://raw.githubusercontent.com/HE11032006/EveryCli/main/install.sh | bash" label="bash" shell />
      <DocP>
        {t.linuxAfter} <DocCode>source ~/.profile</DocCode>
      </DocP>
      <CodeBlock code={'source ~/.profile\neverycli search "undo my last commit" --top 2 -i'} label="bash" shell />
      <DocH2>{t.win}</DocH2>
      <DocP>{t.winP}</DocP>
      <CodeBlock code="irm https://raw.githubusercontent.com/HE11032006/EveryCli/main/install.ps1 | iex" label="powershell" shell />
      <DocP>{t.winAfter}</DocP>
      <CodeBlock code={'everycli search "undo my last commit" --top 2 -i'} label="powershell" shell />
      <DocP>
        {t.winNote} <DocCode>install.ps1</DocCode>
      </DocP>
      <DocH2>{t.req}</DocH2>
      <DocP>{t.reqP}</DocP>
      <DocH2>{t.manual}</DocH2>
      <DocP>
        {t.manualP}{" "}
        <a href="https://github.com/HE11032006/EveryCli/releases" className="text-[#FA4747] hover:text-[#FF6B6B]">
          GitHub Releases
        </a>
        . <DocCode>SHA256SUMS</DocCode>
      </DocP>
      <DocH2>{t.uninstall}</DocH2>
      <DocP>
        {t.uninstallP} <DocCode>uninstall.sh</DocCode> / <DocCode>uninstall.ps1</DocCode>
      </DocP>
      <DocNote>{t.note}</DocNote>
    </DocPage>
  )
}
