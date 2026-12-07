# monacua.info · Monacua Global Company

Sitio informativo del grupo Monacua Global Company. HTML estático, sin compilación ni dependencias.

## Estructura
- `index.html`: la página.
- `css/sitio.css`, `js/sitio.js`: estilos y animaciones.
- `img/`: logos e imagen para compartir.

## Ejecutar localmente
```bash
python3 -m http.server 4321
```
y abrir http://127.0.0.1:4321

## Ramas
- `main`: producción (monacua.info). Solo por PR.
- `staging`: verificación (entorno `staging` de Railway).
- `feat/…`, `fix/…`: trabajo.

La versión anterior del sitio (Hielos Claritas, con la calculadora) queda en el historial de `main` y en la rama `backup/hielos-claritas`.
