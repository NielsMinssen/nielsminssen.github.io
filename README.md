# nielsminssen.github.io

Site personnel de Niels Minssen : [nielsminssen.github.io](https://nielsminssen.github.io).

Site statique [Astro](https://astro.build), en français (`/`) et en anglais (`/en/`).

## Modifier le contenu

**Presque tout se passe dans [`src/data/profile.ts`](src/data/profile.ts)** : identité, services, compétences, expériences, formation, langues et articles.

Chaque texte s'écrit dans les deux langues :

```ts
role: { fr: "Data Scientist & Développeur logiciel", en: "Data Scientist & Software Developer" },
```

Si une traduction manque, le build échoue et indique la ligne. La recherche du hero est indexée automatiquement à partir de ce fichier : rien d'autre à mettre à jour.

| Pour…                                    | Fichier                       |
| ---------------------------------------- | ----------------------------- |
| Ajouter une expérience, un outil, etc.   | `src/data/profile.ts`         |
| Ajouter un logo                          | `src/assets/logos/` (puis l'importer dans `profile.ts`) |
| Changer les questions suggérées de la recherche « Interrogez mon profil » | `searchSuggestions` dans `src/data/profile.ts` |
| Changer un libellé (boutons, titres)     | `src/i18n.ts`                 |
| Changer les couleurs / le style          | `src/styles/global.css` (variables en haut du fichier) |
| Modifier la mise en page du site         | `src/components/Home.astro`   |

## Mettre en production

```bash
git commit -am "Mise à jour du contenu"
git push
```

C'est tout : chaque push sur `main` lance [le workflow GitHub Actions](.github/workflows/deploy.yml), qui vérifie le code, construit le site et le publie en une minute environ. Suivi dans l'onglet **Actions** du dépôt.

On peut aussi modifier `profile.ts` directement dans l'interface GitHub (icône crayon) : le commit déclenche la mise en ligne.

## En local

Il faut Node 22.23 ou plus récent (voir `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:4321, rechargement à chaud
npm run build    # vérification des types + build dans dist/
npm run preview  # sert le build
```
