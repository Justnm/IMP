# IMP - Gestion d'importation de véhicules

## Plan de livraison
1. **Initialisation**
   - Génération du squelette Laravel 11 (`composer create-project laravel/laravel backend`)
   - Installation des dépendances front-end (`npm create vite@latest frontend -- --template react-ts`)
   - Ajout des paquets nécessaires (Sanctum, Spatie Permissions, RTK Query, MUI, etc.)
2. **Modélisation & base de données**
   - Définition des migrations, modèles et factories pour les entités principales.
   - Configuration du workflow et des politiques RBAC.
3. **API REST v1**
   - Implémentation des routes, contrôleurs, FormRequests et politiques.
   - Normalisation des réponses et gestion des transitions de workflow.
4. **Front-end React**
   - Mise en place du router, des services RTK Query et des pages principales.
   - Création du wizard de création d'import et intégration i18n.
5. **Infrastructure & qualité**
   - Docker Compose pour les services (nginx, php-fpm, node, db, redis).
   - CI GitHub Actions (lint, tests, build).

## Commandes d'initialisation
```bash
composer create-project laravel/laravel backend
cd backend
composer require laravel/sanctum spatie/laravel-permission aws/aws-sdk-php pestphp/pest pestphp/pest-plugin-laravel nunomaduro/larastan friendsofphp/php-cs-fixer
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
cd ..
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install @mui/material @emotion/react @emotion/styled @reduxjs/toolkit react-router-dom @hookform/resolvers react-hook-form i18next react-i18next axios zod
npm install -D @testing-library/react @testing-library/jest-dom jest ts-jest @types/jest @types/node @types/react @types/react-dom eslint eslint-config-airbnb eslint-config-airbnb-typescript eslint-config-prettier eslint-plugin-import eslint-plugin-jsx-a11y eslint-plugin-react eslint-plugin-react-hooks msw @types/msw
```

## Fichiers principaux
- `backend/routes/api.php`
- `backend/app/Http/Controllers/Api/V1/ImportController.php`
- `backend/app/Http/Requests/ImportTransitionRequest.php`
- `backend/app/Policies/ImportPolicy.php`
- `backend/database/migrations/2024_01_01_000000_create_imports_table.php`
- `backend/tests/Feature/Api/ImportControllerTest.php`
- `frontend/src/main.tsx`
- `frontend/src/routes.tsx`
- `frontend/src/pages/ImportListPage.tsx`
- `frontend/src/pages/ImportDetailPage.tsx`
- `frontend/src/features/imports/ImportWizardForm.tsx`
- `frontend/src/services/imports.ts`
- `frontend/tests/ImportListPage.test.tsx`
- `docker-compose.yml`
- `Dockerfile.api`
- `Dockerfile.web`
- `.github/workflows/ci.yml`
- `backend/openapi.yaml`

## Hypothèses
- Fuseaux horaires : `America/Toronto` par défaut (configuré dans `.env.example`).
- Devise par défaut : `EUR` pour les montants estimés.
- En l'absence d'antivirus S3, un hook pourra être branché plus tard (voir `DocumentController` à compléter).

## Lancement via Docker
```bash
cp backend/.env.example backend/.env
docker compose up --build
```
- API : http://localhost:8000
- Front : http://localhost:5173

Pour exécuter les tests :
```bash
cd backend && ./vendor/bin/pest
cd frontend && npm test
```
