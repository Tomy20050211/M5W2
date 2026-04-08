# Login modular con CRUD y decorador

Proyecto en React + TypeScript que implementa:

- Login modular con validación de credenciales.
- Clase `UserStore` con operaciones CRUD y logs simulando llamadas HTTP.
- Decorador para enriquecer automáticamente los usuarios creados.
- Estructura simple y modular en carpetas `components`, `interfaces`, `data` y `utils`.

## Estructura

```text
src/
  components/
  data/
  interfaces/
  utils/
```

## Cómo ejecutar

En la carpeta del proyecto:

```bash
npm install
npm start
```

La aplicación abrirá en `http://localhost:3000`.

## Cómo probar el login

Puedes iniciar sesión con cualquiera de estos usuarios mock:

- `ana@email.com` / `1234`
- `luis@email.com` / `abcd`
- `marta@email.com` / `pass123`

Si las credenciales son correctas, se muestra un mensaje de éxito y la app redirige al panel principal.  
Si son incorrectas, se muestra un mensaje de error.

## Cómo probar el CRUD

Después del login verás botones para probar:

- `Crear usuario`
- `Buscar Ana`
- `Actualizar primero`
- `Eliminar último`

Cada acción usa la clase `UserStore` y deja un log en consola simulando llamadas:

- `GET`
- `POST`
- `PATCH`
- `DELETE`

## Decorador

El método `create` de `UserStore` está decorado desde `src/utils/decorators.ts`.

Cuando se crea un usuario, se agregan automáticamente:

- `role: "user"`
- `createdAt: Date.now()`

Esto se hace sin cambiar la lógica principal del método `create`.

## Scripts útiles

```bash
npm start
npm test
npm run build
```
