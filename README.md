# Dental Sonrisa — Portal de reservaciones

Portal público para agendar citas en la clínica Dental Sonrisa (Astro 6 + SSR + Supabase).

## Requisitos

- Node.js >= 22.12
- [pnpm](https://pnpm.io/installation) >= 9

## Configuración

1. Instala dependencias:

```sh
pnpm install
```

2. Crea o edita `.env` en la raíz:

```env
PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
DOTNET_API_URL=http://localhost:5027
```

## Comandos

| Comando | Acción |
| :------ | :----- |
| `pnpm dev` | Servidor de desarrollo en `http://localhost:4321` |
| `pnpm build` | Build de producción en `./dist/` |
| `pnpm preview` | Vista previa del build local |
| `pnpm astro ...` | CLI de Astro (`astro add`, etc.) |

## Estructura

```text
src/
├── components/   # Navbar, Footer, secciones, UI
├── layouts/      # BaseLayout
├── lib/          # supabase, formatters
└── pages/        # index.astro, api/reservar.ts
```
