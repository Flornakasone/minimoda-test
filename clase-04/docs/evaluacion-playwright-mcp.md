# Evaluación: Playwright MCP

## Fuente
- Repo: https://github.com/microsoft/playwright-mcp
- Autor/organización: Microsoft
- Versión vista el 01/12/2026: v0.0.86 (publicada hace unas 2 semanas). Es una versión 0.0.x, todavía no 1.0.
- No confundir con: el runner `@playwright/test` que ya uso.

## Permisos y acceso
- Herramientas que expone: navegación, clics, formularios, snapshots y ejecución de JS por defecto. Con flags se suman red, storage, devtools, visión (`--caps=vision`), PDF (`--caps=pdf`) y aserciones (`--caps=testing`).
- Qué puede hacer sobre el navegador: abrir y cerrar pestañas, navegar, clicar, escribir, subir archivos, ejecutar código, emular dispositivos y mockear red o storage según los permisos.
- Qué datos podría ver: lo visible en la página, la consola, las peticiones de red, cookies y storage. Usa un perfil persistente por defecto o en memoria con `--isolated`. El acceso a archivos locales se limita al workspace, salvo `--allow-unrestricted-file-access`.
- A VERIFICAR: los nombres de los flags pueden cambiar entre versiones (leídos en v0.0.86).

## 3 beneficios
1. Más liviano que las capturas: lee la estructura de la página como texto en vez de imágenes, así que no necesita un modelo que "vea".
2. Más preciso: interactúa con los elementos exactos de la página y evita errores de ubicación.
3. Navegador real: ve la página ya renderizada y el resultado tras enviar el formulario (mensajes, roles, estados). `curl` solo lee el HTML inicial: en MiniModa el mensaje de confirmación no estaba ahí.

## 3 riesgos
1. Perfil persistente: por defecto la IA podría usar o ver las cookies y el storage de mis sesiones reales y las peticiones de red, además de lo que hay en pantalla.
2. Inyección de prompt indirecta: un texto oculto en una página que el agente lee podría engañarlo para que ejecute acciones o clics no deseados.
3. Cadena de suministro: es un paquete externo que se ejecuta en mi máquina. Un compromiso o un cambio inesperado en el paquete puede afectar mi entorno.

Limitación: en páginas largas un snapshot grande puede llenar rápido el contexto del modelo y gastar muchos tokens.

## Decisión
- Probar en sandbox, y evaluar después si conviene instalarlo en un entorno de trabajo.
- Por qué: permite explorar la interfaz en vivo y probar flujos sin exponer sesiones reales ni datos sensibles.
- Condiciones si se instala:
  - Usar solo la demo de MiniModa.
  - Usar `--isolated` para no mezclar sesiones.
  - Fijar la versión exacta (no usar `@latest`) y revisar el origen antes de ejecutarlo.
  - Dejar el acceso a archivos limitado al workspace.
  - Activar solo las funciones necesarias.
  - No poner secretos ni URLs sensibles (ocultarlos ayuda, pero no es seguridad total).