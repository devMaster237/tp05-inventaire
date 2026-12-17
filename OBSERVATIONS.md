## Exercice 1 - Créer le service stock et son test
- Manipulation : node --test stock/stock.test.mjs
- Attendu : trois cas couverts (disponible A1=3, épuisé B2=0, inconnu X=null)
- Observé : à compléter.
- Explication : à compléter.
- Preuve : sortie des tests

## Exercice 2 - Construire les images et vérifier la communication
- Manipulation : docker compose config, docker compose build, docker compose up -d, docker compose ps, node scripts/smoke.mjs
- Attendu : deux services listés, test HTTP valide les 4 endpoints
- Observé : sortie docker compose images vs docker compose ps
- Explication : images = modèles, ps = instances démarrées
- Preuve : sorties des commandes

## Exercice 3 - Provoquer la panne d'une dépendance
- Manipulation : docker compose stop stock, curl /health, curl /articles/A1, docker compose start stock, node scripts/smoke.mjs
- Attendu : /health = 200, /articles/A1 = 503, rétablissement après restart
- Observé : sorties curl, test final
- Explication : différence processus qui répond vs fonctionnalité dépendant d'un autre service
- Preuve : sorties HTTP, test smoke final

## Exercice 4 - Valider les images dans un workflow
- Manipulation : push workflow containers.yml, consultation Actions
- Attendu : job verify vert, artefact images-validees créé après smoke test
- Observé : moment production paquet d'images, pourquoi docker save après smoke test
- Explication : rôle de l'artefact pour transfert entre jobs
- Preuve : lien vers le run, artefact disponible

## Exercice 5 - Publier au registre et redéployer
- Manipulation : push sur main, consultation run CI CD inventaire
- Attendu : job publish vert, images poussées sur GHCR, pull + redéploiement vérifié par smoke test
- Observé : noms images, tags SHA, digests, résultat vérification finale
- Explication : rôle de docker image rm (nettoyage local avant pull), différence tag vs digest
- Preuve : liens run vert, références GHCR, digests

## Exercice 6 - Vérifier le redéploiement et son blocage
- Manipulation : branche test/stock-regression, stock A1=0, PR, run rouge, correction, fusion
- Attendu : échec test unitaire, pas de publication
- Observé : logs d'échec
- Explication : image partage noyau hôte (oui, différence VM), pourquoi SHA + digest pour retrouver contenu exact
- Preuve : liens runs rouge et vert, références GHCR

## Prolongement Kubernetes (optionnel)
- Manipulation : kind create cluster, kind load docker-image, kubectl create/expose/rollout/port-forward
- Attendu : cluster kind, deployments, services, smoke test sur port 8081, rollout échoué puis undo, rétablissement
- Observé : états rollout (échec puis succès), contrôle HTTP après restauration
- Explication : rôle du remplacement progressif (ancien Pod actif pendant échec)
- Preuve : sorties kubectl get pods, résultats smoke test