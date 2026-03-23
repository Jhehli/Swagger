# Next.js Demo con 10 API

Mini progetto Next.js (App Router + TypeScript) con una semplice app task e **10 endpoint API**.

## Avvio rapido

```bash
npm install
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000)

## Documentazione Swagger

- UI Swagger: [http://localhost:3000/docs](http://localhost:3000/docs)
- Specifica OpenAPI JSON: [http://localhost:3000/openapi.json](http://localhost:3000/openapi.json)

## Le 10 API (route path)

1. `/api/health`
2. `/api/time`
3. `/api/profile`
4. `/api/notes`
5. `/api/stats`
6. `/api/tasks`
7. `/api/tasks/count`
8. `/api/tasks/completed`
9. `/api/tasks/pending`
10. `/api/tasks/:id`

Metodi supportati:

- `/api/tasks`: `GET`, `POST`
- `/api/tasks/:id`: `GET`, `PATCH`, `DELETE`

## Nota

I dati sono in memoria (`/lib/store.ts`), quindi si resettano al riavvio del server.
