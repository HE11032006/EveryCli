"use client"

import { DocPage } from "@/components/docs/doc-page"
import { DocCode } from "@/components/docs/doc-content"
import { useLocale } from "@/components/locale-provider"

const FAQ = {
  en: {
    eyebrow: "Help",
    title: "FAQ & troubleshooting",
    description: "Answers based on the current EveryCli workflow.",
    still: "Still blocked? Open an issue on GitHub with the output of",
    items: [
      { q: "The daemon does not respond", a: "The daemon runs as a Windows service. Check its status with sc.exe query EveryCliDaemon. If it is not running, start it, or run a search with --no-daemon." },
      { q: "Can I work without a connection?", a: "Yes. EveryCli is local-first. The semantic model runs on your machine; lexical retrieval is always available as a fallback." },
      { q: "Does Sentinel execute the command it suggests?", a: "No. everycli plan only returns a command, risk level, and checks. It never runs a shell command." },
      { q: "How do I add a command to the corpus?", a: "Run everycli add. Your entry is saved to ~/.everycli/commands/<namespace>.yaml and merged with the built-in corpus at search time." },
      { q: "How do I list or remove my custom commands?", a: "Use everycli list and everycli remove <id> (the tool prompts for confirmation)." },
      { q: "How do I use the PowerShell helper?", a: "Source everycli.ps1, then use evc. The result goes into PSReadLine’s editable buffer; it is not executed automatically." },
      { q: "How do I install or uninstall the daemon service?", a: "Run .\\install.ps1 to register the daemon as a Windows service. Run .\\uninstall.ps1 to remove it." },
    ],
  },
  fr: {
    eyebrow: "Aide",
    title: "FAQ & dépannage",
    description: "Réponses selon le workflow actuel d’EveryCli.",
    still: "Toujours bloqué ? Ouvrez une issue GitHub avec la sortie de",
    items: [
      { q: "Le daemon ne répond pas", a: "Le daemon tourne comme service Windows. Vérifiez avec sc.exe query EveryCliDaemon. S’il est arrêté, démarrez-le, ou lancez une recherche avec --no-daemon." },
      { q: "Puis-je travailler hors connexion ?", a: "Oui. EveryCli est local d’abord. Le modèle sémantique tourne sur votre machine ; le repli lexical reste disponible." },
      { q: "Sentinel exécute-t-il la commande proposée ?", a: "Non. everycli plan renvoie une commande, un niveau de risque et des contrôles. Il n’exécute jamais de commande." },
      { q: "Comment ajouter une commande au corpus ?", a: "Lancez everycli add. L’entrée va dans ~/.everycli/commands/<namespace>.yaml et est fusionnée au corpus intégré à la recherche." },
      { q: "Comment lister ou supprimer mes commandes ?", a: "everycli list et everycli remove <id> (confirmation demandée)." },
      { q: "Comment utiliser l’helper PowerShell ?", a: "Sourcez everycli.ps1, puis utilisez evc. Le résultat va dans le buffer éditable de PSReadLine ; il n’est pas exécuté automatiquement." },
      { q: "Comment installer ou désinstaller le service daemon ?", a: "Lancez .\\install.ps1 pour l’enregistrer. Lancez .\\uninstall.ps1 pour le retirer." },
    ],
  },
}

export default function FaqPage() {
  const t = FAQ[useLocale()]
  return (
    <DocPage eyebrow={t.eyebrow} title={t.title} description={t.description} href="/docs/faq">
      <div className="flex flex-col">
        {t.items.map((item, index) => (
          <details key={item.q} className="group [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 text-[16px] font-medium text-[#F5F3F2]">
              <span className="flex items-start gap-3 text-pretty">
                <span className="select-none text-[#FA4747]">{String(index + 1).padStart(2, "0")}</span>
                {item.q}
              </span>
              <span className="select-none text-lg leading-none text-[#FA4747] transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-5 pl-9 text-[16px] leading-7 text-[#C9C5C2] text-pretty">{item.a}</p>
          </details>
        ))}
      </div>
      <p className="mt-8 text-[16px] leading-7 text-[#A6A3A0]">
        {t.still} <DocCode>sc.exe query EveryCliDaemon</DocCode>.
      </p>
    </DocPage>
  )
}
