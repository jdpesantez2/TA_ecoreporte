# EcoReporte Cuenca v0.1 · Semana 7

Perfil en **AsyncStorage** + reportes en **SQLite** (expo-sqlite). Todo se conserva al cerrar y abrir la app.

## Cómo ejecutarlo

```bash
npm install
npx expo start               # escanea el QR con Expo Go
npx expo start --tunnel      # si el celular no está en la misma red
```

Este ZIP ya incluye todo lo que producen los pasos 1 y 2 de la práctica
(proyecto creado, `reset-project` aplicado, `expo-sqlite` y `async-storage` instalados
en `package.json`, y `"name": "EcoReporte Cuenca"` en `app.json`).

## Estructura

```
src/
  app/          _layout.tsx · index.tsx (Reportes) · perfil.tsx
  components/   ReporteItem.tsx
  constants/    colores.ts
  db/           database.ts · reportes.ts
  storage/      perfil.ts
```

## Pruebas (paso 6)

1. Crea 2-3 reportes, márcalos como resueltos (✓) y elimina uno (✕).
2. Guarda tu perfil en la pestaña "Mi perfil".
3. Cierra la app por completo y ábrela: todo debe seguir ahí.
4. Pregunta de la práctica: ¿qué pasa si quitas `await cargar()` en `guardar()`?
   (El reporte sí se guarda en el disco, pero la lista no se refresca hasta recargar.)

## Subir a GitHub

```bash
git init
git add .
git commit -m "EcoReporte Cuenca v0.1"
git tag semana-7
git remote add origin <URL-de-tu-repo>
git push -u origin main --tags
```
