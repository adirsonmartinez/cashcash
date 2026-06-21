# Arquitectura — MVVM (modular por features)

Organización por **features**: cada dominio agrupa su propio Model, ViewModel y View.
Lo transversal vive en `shared/`. Las rutas de Expo Router viven en `app/` y deben ser
**vistas delgadas** que solo renderizan componentes de la feature correspondiente.

```
src/
  app/                      # Rutas Expo Router (file-based). Solo enrutan → views.
  features/
    <feature>/              # p.ej. transactions, accounts, auth
      models/               # Tipos/entidades del dominio + reglas puras (sin React)
      viewmodels/           # Hooks useXxxViewModel: estado + lógica de presentación
      views/                # Componentes de pantalla/presentación (consumen el VM)
      services/             # Acceso a datos propio de la feature (API, storage)
  shared/
    components/             # UI reutilizable (wrappers de HeroUI, etc.)
    hooks/                  # Hooks genéricos
    services/               # Clientes API, http, almacenamiento global
    models/                 # Tipos/entidades compartidas
    utils/                  # Helpers puros
    constants/              # Constantes, theme, configuración estática
    config/                 # Configuración de la app
```

## Capas (MVVM)

- **Model**: datos y reglas de negocio puras. Sin dependencias de React ni de UI.
- **ViewModel**: implementado como **custom hook** (`useXxxViewModel`). Expone estado
  y acciones a la View; orquesta models y services. Aquí vive la lógica de presentación.
- **View**: componentes de UI. No contienen lógica de negocio; consumen el ViewModel.

## Convenciones

- Import alias: `@/` → `src/` (ej. `@/features/transactions/...`, `@/shared/...`).
- Una ruta en `app/` debe limitarse a importar y renderizar una View de su feature.
- Si se necesita estado global compartido entre features, añadir **Zustand** (un store
  por feature) sin cambiar esta estructura.
