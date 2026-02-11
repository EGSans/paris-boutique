# Paris Boutique

Monorepo del proyecto Paris Boutique con frontend (React + Vite) y backend (Spring Boot + MongoDB).

## Estructura

- `frontend/`: Aplicacion cliente React.
- `backend/`: API Spring Boot.
- `tools/`: Herramientas locales opcionales (por ejemplo Maven local, no versionado).

## Requisitos

- Node.js 18+
- Java 21
- Maven 3.9+ (o usar uno local)

## Ejecutar frontend

```bash
cd frontend
npm install
npm run dev
```

## Ejecutar backend

```bash
cd backend
mvn spring-boot:run
```

## Notas

- Si usas Maven local portable, mantenlo en `tools/` pero fuera de Git.
- Ajusta configuraciones sensibles (credenciales, URLs) por variables de entorno cuando aplique.
