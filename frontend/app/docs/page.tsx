"use client"

import { DocPage } from "@/components/docs/doc-page"
import { DocH2, DocP, DocList } from "@/components/docs/doc-content"
import { CodeBlock } from "@/components/code-block"
import { useLocale } from "@/components/locale-provider"

const copy = {
  en: {
    eyebrow: "Get started",
    title: "EveryCli",
    description: "EveryCli is a local-first command discovery tool: describe a task in plain language, then review the command before you run it.",
    intro: "Command line work is powerful. Remembering every flag and exact syntax is not. EveryCli keeps useful commands close to your terminal, so you can find the right next step without breaking your flow.",
    what: "What it does",
    items: [
      "Searches indexed commands from a plain-language description.",
      "Works with Git, Docker, Linux, npm, Composer, SSH, Python, and more.",
      "Keeps search local-first, with a lexical fallback when a semantic model is unavailable.",
      "Lets you review multi-step actions with Sentinel before execution.",
    ],
    try: "Try a search",
    tryP: "Install the self-contained release first (see Installation), then run a local search:",
    next: "Where to next",
    nextItems: [
      "Installation : one-line release setup for Linux and Windows.",
      "Quick Start : search and inspect a command in minutes.",
      "CLI Commands : the full command reference.",
    ],
  },
  fr: {
    eyebrow: "Démarrer",
    title: "EveryCli",
    description: "EveryCli est un outil local de découverte de commandes : décrivez une tâche en langage naturel, puis relisez la commande avant de l’exécuter.",
    intro: "Le terminal est puissant. Retenir chaque flag et chaque syntaxe ne l’est pas. EveryCli garde les commandes utiles près de votre shell, pour avancer sans casser le flux.",
    what: "Ce qu’il fait",
    items: [
      "Cherche des commandes indexées à partir d’une description en langage naturel.",
      "Couvre Git, Docker, Linux, npm, Composer, SSH, Python, et plus encore.",
      "Reste local d’abord, avec un repli lexical si le modèle sémantique n’est pas disponible.",
      "Permet de relire les actions en plusieurs étapes avec Sentinel avant exécution.",
    ],
    try: "Essayer une recherche",
    tryP: "Installez d’abord la release autonome (voir Installation), puis lancez une recherche locale :",
    next: "Et ensuite",
    nextItems: [
      "Installation : une commande pour Linux et Windows.",
      "Démarrage rapide : chercher et inspecter une commande en quelques minutes.",
      "Commandes CLI : la référence complète.",
    ],
  },
}

export default function IntroductionPage() {
  const t = copy[useLocale()]
  return (
    <DocPage eyebrow={t.eyebrow} title={t.title} description={t.description} href="/docs">
      <DocP>{t.intro}</DocP>
      <DocH2>{t.what}</DocH2>
      <DocList items={t.items} />
      <DocH2>{t.try}</DocH2>
      <DocP>{t.tryP}</DocP>
      <CodeBlock code={'everycli search "undo my last commit"'} label="bash" shell />
      <DocH2>{t.next}</DocH2>
      <DocList items={t.nextItems} />
    </DocPage>
  )
}
