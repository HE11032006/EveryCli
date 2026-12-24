# EveryCli — Bugs trouvés en test complet (session du 22/08/2026, tard)

Tests menés : installation → recherche (tous les flags) → interactif → erreurs → `add`/`list`/`remove` → `config` → désinstallation. Ce fichier liste ce qui reste à corriger, avec mon diagnostic et ma proposition de fix pour chacun — à vérifier/adapter par qui reprend, pas à prendre pour argent comptant sans re-larguer.

**Contexte important** : du code a évolué en parallèle sans que je (l'assistant qui a écrit ce fichier) en ait connaissance — `everycli ask`, `everycli config set/get/show` (fournisseurs API : openai, groq, gemini, mistral, openrouter, claude, deepseek, cloudflare), sélection de langue à l'installation. Je n'ai pas le code source de ces fonctionnalités sous les yeux, donc mes diagnostics ci-dessous sur ces zones sont des hypothèses à vérifier en lisant le vrai code, pas des certitudes.

---

## PRIORITÉ 1 — Une commande personnalisée n'apparaît pas dans sa propre recherche

**Repro** : `everycli add` avec description `"vouloir verifier la connexion"`, tags `ping,verifier,connexion`, commande `ping 8.8.8.8`, namespace `my_scripts` → id généré `my_scripts_verifier_le_ping`. Puis `everycli search "verifier le ping"` : ne retourne QUE `network_ping`/`bash_ping` (corpus intégré), la commande perso n'apparaît pas du tout, alors que le texte est quasi identique à la description.

**Diagnostic à mener** : relancer avec `everycli search "verifier le ping" --debug --top 10` pour voir si `my_scripts_verifier_le_ping` apparaît dans la liste des candidats scorés (même avec un score bas) ou si elle est absente du pool de candidats entièrement.

**Hypothèses par ordre de probabilité** :
1. **Le `reload` après `add` n'a pas vraiment pris effet côté daemon** — vérifier que `handle_connection`/l'action `reload` recharge bien `user_dir` en plus de `data_dir` (voir `everycli-daemon/src/main.rs`, fonction `build_corpus`, doit appeler `load_corpus_merged(data_dir, user_dir, ...)` pas juste `load_corpus(data_dir)`).
2. **`--top 10` par défaut n'était pas demandé dans le premier test** — la recherche initiale n'utilisait que le top par défaut (probablement 1-2), donc peut-être que la commande perso a un score juste un peu trop bas pour apparaître dans le top mais existe bien dans le classement complet. À confirmer avec `--top 10 --debug`.
3. **Le texte embeddé pour le scoring sémantique ne correspond pas à ce qu'on attend** — vérifier dans `build_corpus` (`everycli-daemon`) quel texte est réellement construit pour un scénario venant du corpus utilisateur (description+tags×3+explication+commande×3, cf. logique existante) — si un champ est vide/mal rempli pour une commande `add`, l'embedding peut être dégradé.
4. **Le fichier YAML écrit par `cmd_add` n'est pas dans le bon format** — vérifier `~/.everycli/commands/my_scripts.yaml` directement (`Get-Content`) pour confirmer qu'il est bien parsable par `parse_corpus_file` (indentation stricte, voir format documenté dans `docs/reference_config.md`).

**Si le diagnostic confirme #1** (le plus probable) : le fix est de s'assurer que TOUT reload (daemon startup ET action "reload") utilise systématiquement `load_corpus_merged`, pas `load_corpus` seul, à vérifier ligne par ligne dans `everycli-daemon/src/main.rs`.

---

## PRIORITÉ 2 — `--copy`/`--run` ambigus quand plusieurs résultats sont affichés

**Repro** : `everycli search "dernier commit"` retourne 2 résultats proches (liste informative, pas de blocage — comportement voulu depuis le fix de désambiguïsation). Mais `--copy` n'a pas de cible claire dans ce cas : le code actuel (`if let Some(first) = shown.first() { ... copy ... }`) copie silencieusement le **premier** de la liste, sans le dire clairement à l'utilisateur.

**Ce que je pense qu'il faut faire** (à trancher avec l'utilisateur, pas une décision unilatérale) :
- Option A : `--copy`/`--run` avec plusieurs résultats affichés → afficher clairement "commande copiée : X" en précisant laquelle, pour lever toute ambiguïté (pas de changement de logique, juste de la clarté).
- Option B : `--copy`/`--run` combinés avec un résultat ambigu (`shown.len() > 1`) devrait forcer `--interactive` implicitement, ou refuser avec un message explicite ("plusieurs résultats proches, utilise --interactive ou précise ta requête").
- Je pencherais pour l'option A (moins de surprise, cohérent avec la philosophie "montrer l'info, pas bloquer" du reste de la session) mais c'est un vrai choix produit à valider avec l'utilisateur, pas à trancher seul.

**Fichier concerné** : `rust/everycli-rs/src/main.rs`, section après l'affichage (`if let Some(first) = shown.first() { if copy {...} if run_it {...} }`).

---

## PRIORITÉ 3 — Incohérence de langue

**Repro** : `config show` indique `language = en`, mais :
- `--shell` affiche le diagnostic ("Crée un nouveau commit...") en **français**.
- `--interactive` : le prompt de sélection est en français, le résultat confirmé après sélection est en anglais.
- `--debug` : entièrement en anglais, cohérent avec la config.

**Diagnostic à mener** : chercher tous les points d'affichage de texte dans `everycli-rs/src/main.rs` (et potentiellement `everycli-core`) et vérifier lesquels passent par un mécanisme de traduction (basé sur `config.language`) et lesquels affichent le texte brut du YAML (`description`/`explanation`, qui eux-mêmes sont stockés en français dans le corpus — dans ce cas ce n'est PAS un bug de traduction, c'est le contenu lui-même qui est en français, la traduction ne s'applique qu'à l'interface, pas au contenu). Distinguer ces deux cas avant de conclure à un bug.

**Point d'attention** : je n'ai pas vu le code de `config`/traduction dans cette session (ajouté en parallèle) — nécessite de le lire avant tout diagnostic fiable.

---

## PRIORITÉ 4 — Donnée corrompue dans le corpus intégré

**Repro** : `bash_pushd_popd` a pour `explanation` la valeur littérale `"|"` (un seul caractère).

**Fix** : ouvrir `everycli/data/commands/bash.yaml` (ou le fichier concerné), chercher l'entrée `bash_pushd_popd`, corriger le champ `explanation` avec un vrai texte descriptif. Pas un bug de code, une donnée à corriger à la main.

---

## PRIORITÉ 5 (mineure, décision produit à discuter)

Une requête complètement hors-sujet (`"xyzabc123 requete qui matche rien"`) retourne quand même 2 résultats avec confiance, sans signal "rien de pertinent trouvé". Pourrait valoir un seuil de score minimum en dessous duquel on affiche "aucun résultat pertinent" plutôt que de forcer un résultat. À discuter — pas forcément un bug, peut être voulu (toujours donner une piste plutôt que rien).

---

## PRIORITÉ 6 (cosmétique)

`scripts/windows/stage-release.ps1` a le même problème d'encodage d'accents dans `Write-Host` qu'on avait corrigé dans `install.ps1`/`uninstall.ps1` (accents mal rendus dans le terminal) — jamais reporté sur ce script-là. Fix : remplacer les caractères accentués par leur équivalent sans accent dans les chaînes `Write-Host`, comme fait dans les deux autres scripts.

---

## Ce qui a été confirmé fonctionnel dans ce test complet

- Installation service Windows (auto-élévation, cache d'embeddings, PATH)
- Recherche standard, `--top`, `--json`, `--no-daemon`
- `everycli add` (écriture + reload) — écrit correctement, mais voir Priorité 1 pour la recherche ensuite
- `everycli list`/`everycli remove` (suppression + confirmation)
- Désinstallation (`uninstall.ps1`, service retiré, PATH nettoyé, commandes perso conservées)
- `--interactive` (sélection fléchée fonctionnelle)

## Fonctionnalités découvertes non documentées dans mes fichiers de suivi précédents

`everycli ask`, `everycli config set/get/show` (multi-fournisseurs API : openai, groq, gemini, mistral, openrouter, claude, deepseek, cloudflare), sélection de langue à l'installation (`install.ps1` demande maintenant EN/FR). **Je n'ai pas le code de ces fonctionnalités** — quiconque reprend doit les lire dans `rust/everycli-rs/src/main.rs` avant de les considérer comme acquises/comprises. Elles ne sont probablement pas dans mon `HACKATHON_PLAN.md`/`fichier_regle.md` précédents — à intégrer au plan général une fois auditées.
