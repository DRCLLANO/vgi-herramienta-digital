# VGI DIGITAL: herramienta digital para la Valoración Geriátrica Integral

[![DOI](https://img.shields.io/badge/DOI-10.17605%2FOSF.IO%2FKMX8H-blue)](https://doi.org/10.17605/OSF.IO/KMX8H)
[![Licencia: PolyForm Noncommercial 1.0.0](https://img.shields.io/badge/Licencia-PolyForm%20Noncommercial%201.0.0-orange)](LICENSE)
[![ORCID](https://img.shields.io/badge/ORCID-0000--0001--9745--3863-a6ce39)](https://orcid.org/0000-0001-9745-3863)

Herramienta digital para el cálculo y la interpretación de las escalas de la
Valoración Geriátrica Integral (VGI), organizadas según los cuatro ejes de la
evaluación (clínico, funcional, mental y social) más una sección de paliativos
y pronóstico.

**Versión 2.20.0** · 47 escalas, un conversor de dosis equianalgésicas de opioides y, desde la 2.15.0, la función Trayectoria para comparar mediciones en el tiempo (hospitalización y seguimiento ambulatorio). Desde la versión 2.11.0 el eje clínico incluye las secciones de valoración prequirúrgica y de futilidad en TAVI y, desde la 2.18.0, la aplicación tiene la función Vacunas (promoción y prevención), con destino propio en la barra de navegación, para la vacunación del adulto mayor según el Consenso Colombiano de Vacunación en el Adulto 2026 (ACMI).

## Abrir la herramienta

https://drcllano.github.io/vgi-herramienta-digital/

## Qué es

Una aplicación web progresiva cuyo núcleo funcional está en `index.html` y cuya
capa visual adaptable está en `ui-v3.css`, `ui-v4.css` y `ui-v5.css` (con `ui-v5.js`, que solo pinta la interfaz). No hay servidor de aplicación ni
base de datos y no se transmiten respuestas ni resultados clínicos. El cálculo
de puntajes, la aplicación de puntos de corte y el resumen de la valoración
ocurren localmente. Desde la versión 2.10.11 se registran estadísticas anónimas
de uso con GoatCounter (sin cookies ni datos personales): visitas, país, tipo de
dispositivo y qué fichas se abren, nunca las respuestas ni los resultados.

Tras la primera visita la aplicación queda disponible sin conexión y puede
añadirse a la pantalla de inicio del teléfono.

Lo único que se conserva entre sesiones son las preferencias de uso del propio
dispositivo (escalas favoritas, escalas recientes y tamaño de texto). Las
respuestas de cada escala y la valoración en curso se pierden al cerrar la
aplicación.

**No ingrese nombres, números de documento ni ningún dato que identifique a un
paciente.**

## Finalidad y condiciones de uso

Herramienta con fines exclusivamente educativos y de investigación, sin
finalidad comercial, para el cálculo y la interpretación de escalas de
tamización. **No reemplaza la valoración clínica, el juicio profesional ni
los criterios diagnósticos vigentes.** El conversor de opioides es material
educativo y no constituye una guía de prescripción.

## Fuente del contenido

Los ítems, puntajes, puntos de corte y la organización por ejes provienen de:

> Chavarro-Carvajal DA, Heredia Ramírez RA, Cano-Gutiérrez CA, editores.
> *Abordaje geriátrico integral: escalas de uso frecuente en geriatría.*
> Primera edición. Bogotá: Editorial Pontificia Universidad Javeriana,
> Facultad de Medicina; 2024. ISBN 978-958-781-931-1 (impreso),
> 978-958-781-930-4 (digital). DOI 10.11144/Javeriana.9789587819304

Los derechos sobre el manual pertenecen a sus autores y a la Pontificia
Universidad Javeriana. **Los editores del manual autorizaron el uso de su
contenido en esta herramienta.** Esa autorización cubre esta aplicación y no se
extiende a terceros que reutilicen o redistribuyan el repositorio.

El papel de Cristian Camilo Llano Ceballos fue el desarrollo y la compilación de
la aplicación, no la autoría del contenido del manual. Cada escala conserva
además la referencia de su publicación original o de la adaptación que sigue y,
cuando existe, la de su validación en población colombiana o latinoamericana;
se muestran dentro de la ficha de cada instrumento y se reúnen en
[`trazabilidad-instrumentos.csv`](trazabilidad-instrumentos.csv).

## Autoría y desarrollo asistido por inteligencia artificial

Desarrollo original de **Cristian Camilo Llano Ceballos** (ORCID
[0000-0001-9745-3863](https://orcid.org/0000-0001-9745-3863)), autor único del
software, construido mediante trabajo conversacional con un modelo de lenguaje
(Claude, Anthropic) que actuó como asistente de programación, extracción
documental y redacción. Las versiones 2.10.1 y 2.10.4, limitadas a la interfaz
visual, se elaboraron con ChatGPT (OpenAI). El clínico definió el alcance, aportó las fuentes, tomó
todas las decisiones de contenido y validó cada resultado. Conforme a las
recomendaciones del ICMJE y del COPE, ninguna herramienta de inteligencia artificial
cumple los criterios de autoría ni figura como autora.

El registro del proceso, los ciclos de verificación y los incidentes críticos
detectados están documentados en
[`registro-desarrollo.md`](registro-desarrollo.md).

## Depósito y preservación

El archivo fuente, el registro de desarrollo y las condiciones de uso de los
instrumentos están depositados en el Open Science Framework, que es el
identificador permanente de este software:

- Proyecto: https://osf.io/kmx8h/
- DOI: [10.17605/OSF.IO/KMX8H](https://doi.org/10.17605/OSF.IO/KMX8H)

Cada versión publicada se archiva además como *registration* fechada en OSF
Registries, con su propio DOI de versión. El DOI del proyecto es el que debe
citarse.

## Verificación reproducible

La carpeta [`verificacion/`](verificacion/) contiene el script que ejecuta las
tres pruebas automatizadas sobre `index.html` y el resultado fechado de las
versiones 2.10.6 a 2.20.0, una prueba específica del puntaje global del CDR, una prueba de la función Trayectoria (desde la 2.15.0), una prueba de la sección de vacunación con los 20 casos aprobados por el autor (desde la 2.18.0), una prueba de la interfaz (legibilidad, espacio en pantalla y accesibilidad, desde la 2.20.0) y, desde la 2.13.1, una prueba contra las fuentes primarias del VES-13, el PPI, la PPS y el conversor de opioides, con los casos de referencia de una revisión externa. [`SHA256SUMS.txt`](SHA256SUMS.txt) lista la suma SHA-256 de
cada archivo, para comprobar que el repositorio y el depósito de OSF contienen
exactamente la misma versión.

## Cómo citar

Véase [`CITATION.cff`](CITATION.cff). Formato sugerido:

> Llano Ceballos CC. VGI Digital: herramienta digital
> para la Valoración Geriátrica Integral (versión 2.20.0) [software]. Open Science
> Framework; 2026. https://doi.org/10.17605/OSF.IO/KMX8H

## Licencia y derechos

El **código fuente** se publica, desde la versión 2.12.0, bajo la
[PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/)
(archivo `LICENSE`): puede usarse, estudiarse, modificarse y redistribuirse solo
con fines no comerciales, y cualquier uso comercial requiere autorización
escrita del autor. Es una licencia de código fuente disponible, no una licencia
de código abierto en el sentido de la Open Source Initiative. Las versiones 1.0
a 2.11.5 se publicaron bajo licencia MIT y conservan esa licencia.

La **documentación** de este repositorio se publica bajo CC BY 4.0.

El **logotipo, el símbolo y los iconos** de la identidad visual VGI Digital
tampoco están cubiertos por la licencia del código y no pueden reutilizarse para
identificar otra herramienta.

El **contenido de las escalas** no está cubierto por ninguna de las dos. Antes
de reutilizar, redistribuir o traducir esta herramienta, lea
[`NOTICE.md`](NOTICE.md): varios instrumentos incluidos tienen titular de
derechos propio y condiciones de uso específicas.

## Contenido del repositorio

| Archivo | Contenido |
|---|---|
| `index.html` | Núcleo funcional y contenido de la herramienta |
| `ui-v3.css` | Capa visual adaptable para escritorio y dispositivos móviles |
| `ui-motion.css` | Transiciones y respuesta al toque (desde la 2.12.1); se anula con la preferencia de movimiento reducido |
| `ui-v4.css` | Capa visual del rediseño 2.14: Inicio, escena de marca y tema oscuro automático |
| `ui-v5.css` | Capa visual del rediseño 2.16 (rueda de los ejes, entrada de Trayectoria, tarjetas y mapa de ítems) y de la navegación simplificada de la 2.17 (barra de cuatro destinos, fichas de eje y biblioteca) |
| `ui-v5.js` | Funciones de presentación de los rediseños 2.16 y 2.17 (Inicio, biblioteca, tarjetas, barra de navegación, encabezado y entrada de Trayectoria); lee los datos de las escalas sin modificarlos |
| `vacunacion.js` | Sección de promoción y prevención (desde la 2.18.0): reglas de vacunación del adulto mayor según el Consenso Colombiano de Vacunación en el Adulto 2026, menú de vacunas indicadas, registro de las que tiene y texto para la VGI; no define ni modifica escalas |
| `vacunacion.css` | Presentación de la sección de vacunación |
| `README.md` | Este documento |
| `LICENSE` | Licencia del código fuente (PolyForm Noncommercial 1.0.0) |
| `NOTICE.md` | Alcance de la licencia y derechos sobre el contenido de las escalas |
| `CITATION.cff` | Metadatos de citación |
| `CHANGELOG.md` | Historial de versiones (1.0 a 2.20.0) |
| `sw.js` | Service worker: permite el uso sin conexión tras la primera visita |
| `manifest.json` | Manifiesto de la aplicación web progresiva |
| `icon-*.png` | Iconos de la aplicación (120, 152, 167, 180, 192 y 512 px, más el icono *maskable*) |
| `vgi-digital-logo-verde.png` | Logotipo completo de la identidad visual |
| `vgi-digital-simbolo-verde.png` | Símbolo independiente de la identidad visual |
| `simbolo-marca.webp` | Símbolo comprimido para la escena animada del Inicio y de "Acerca de" |
| `registro-desarrollo.md` | Registro del proceso de desarrollo asistido por IA |
| `trazabilidad-instrumentos.csv` | Relación completa de las 48 fichas: tipo, ítems, umbrales, referencias y titular de derechos |
| `verificacion/verificar-escalas.mjs` | Script que reproduce las tres pruebas automatizadas |
| `verificacion/resultado-2.10.6.json` | Resultado fechado de esas pruebas sobre la versión 2.10.6 |
| `verificacion/resultado-2.10.7.json` | Resultado fechado de esas pruebas sobre la versión 2.10.7 |
| `verificacion/resultado-2.10.8.json` | Resultado fechado de esas pruebas sobre la versión 2.10.8 |
| `verificacion/resultado-2.10.9.json` | Resultado fechado de esas pruebas sobre la versión 2.10.9 |
| `verificacion/resultado-2.10.10.json` | Resultado fechado de esas pruebas sobre la versión 2.10.10 |
| `verificacion/resultado-2.10.11.json` | Resultado fechado de esas pruebas sobre la versión 2.10.11 |
| `verificacion/resultado-2.11.0.json` | Resultado fechado de esas pruebas sobre la versión 2.11.0 |
| `verificacion/resultado-2.11.1.json` | Resultado fechado de esas pruebas sobre la versión 2.11.1 |
| `verificacion/resultado-2.11.2.json` | Resultado fechado de esas pruebas sobre la versión 2.11.2 |
| `verificacion/resultado-2.11.3.json` | Resultado fechado de esas pruebas sobre la versión 2.11.3 |
| `verificacion/resultado-2.11.4.json` | Resultado fechado de esas pruebas sobre la versión 2.11.4 |
| `verificacion/resultado-2.11.5.json` | Resultado fechado de esas pruebas sobre la versión 2.11.5 |
| `verificacion/resultado-2.12.0.json` | Resultado fechado de esas pruebas sobre la versión 2.12.0 |
| `verificacion/resultado-2.12.1.json` | Resultado fechado de esas pruebas sobre la versión 2.12.1 |
| `verificacion/resultado-2.12.2.json` | Resultado fechado de esas pruebas sobre la versión 2.12.2 |
| `verificacion/resultado-2.12.3.json` | Resultado fechado de esas pruebas sobre la versión 2.12.3 |
| `verificacion/resultado-2.13.0.json` | Resultado fechado de esas pruebas sobre la versión 2.13.0 |
| `verificacion/resultado-2.13.1.json` | Resultado fechado de esas pruebas sobre la versión 2.13.1 |
| `verificacion/resultado-2.13.2.json` | Resultado fechado de esas pruebas sobre la versión 2.13.2 |
| `verificacion/resultado-2.13.3.json` | Resultado fechado de esas pruebas sobre la versión 2.13.3 |
| `verificacion/resultado-2.13.4.json` | Resultado fechado de esas pruebas sobre la versión 2.13.4 |
| `verificacion/resultado-2.14.0.json` | Resultado fechado de esas pruebas sobre la versión 2.14.0 |
| `verificacion/resultado-2.14.1.json` | Resultado fechado de esas pruebas sobre la versión 2.14.1 |
| `verificacion/resultado-2.15.0.json` | Resultado fechado de esas pruebas sobre la versión 2.15.0 |
| `verificacion/resultado-2.15.1.json` | Resultado fechado de esas pruebas sobre la versión 2.15.1 |
| `verificacion/resultado-2.15.2.json` | Resultado fechado de esas pruebas sobre la versión 2.15.2 |
| `verificacion/resultado-2.16.0.json` | Resultado fechado de esas pruebas sobre la versión 2.16.0 |
| `verificacion/resultado-2.17.0.json` | Resultado fechado de esas pruebas sobre la versión 2.17.0 |
| `verificacion/resultado-2.18.0.json` | Resultado fechado de esas pruebas sobre la versión 2.18.0 |
| `verificacion/resultado-2.18.1.json` | Resultado fechado de esas pruebas sobre la versión 2.18.1 |
| `verificacion/resultado-2.19.0.json` | Resultado fechado de esas pruebas sobre la versión 2.19.0 |
| `verificacion/resultado-2.19.1.json` | Resultado fechado de esas pruebas sobre la versión 2.19.1 |
| `verificacion/resultado-2.20.0.json` | Resultado fechado de esas pruebas sobre la versión 2.20.0 |
| `verificacion/verificar-fuentes.mjs` | Prueba contra las fuentes primarias del VES-13, el PPI, la coherencia PPS y PPI y el conversor de opioides, en todas sus combinaciones, y, desde la 2.13.3, de la seguridad del conversor con parche de destino |
| `verificacion/resultado-fuentes-2.13.1.json` | Resultado de esa prueba sobre la versión 2.13.1 |
| `verificacion/resultado-fuentes-2.13.2.json` | Resultado de esa prueba sobre la versión 2.13.2 |
| `verificacion/resultado-fuentes-2.13.3.json` | Resultado de esa prueba sobre la versión 2.13.3, con las comprobaciones de seguridad del conversor |
| `verificacion/resultado-fuentes-2.13.4.json` | Resultado de esa prueba sobre la versión 2.13.4 |
| `verificacion/resultado-fuentes-2.14.0.json` | Resultado de esa prueba sobre la versión 2.14.0 |
| `verificacion/resultado-fuentes-2.14.1.json` | Resultado de esa prueba sobre la versión 2.14.1 |
| `verificacion/resultado-fuentes-2.15.0.json` | Resultado de esa prueba sobre la versión 2.15.0 |
| `verificacion/resultado-fuentes-2.15.1.json` | Resultado de esa prueba sobre la versión 2.15.1 |
| `verificacion/resultado-fuentes-2.15.2.json` | Resultado de esa prueba sobre la versión 2.15.2 |
| `verificacion/resultado-fuentes-2.16.0.json` | Resultado de esa prueba sobre la versión 2.16.0 |
| `verificacion/resultado-fuentes-2.17.0.json` | Resultado de esa prueba sobre la versión 2.17.0 |
| `verificacion/resultado-fuentes-2.18.0.json` | Resultado de esa prueba sobre la versión 2.18.0 |
| `verificacion/resultado-fuentes-2.18.1.json` | Resultado de esa prueba sobre la versión 2.18.1 |
| `verificacion/resultado-fuentes-2.19.0.json` | Resultado de esa prueba sobre la versión 2.19.0 |
| `verificacion/resultado-fuentes-2.19.1.json` | Resultado de esa prueba sobre la versión 2.19.1 |
| `verificacion/resultado-fuentes-2.20.0.json` | Resultado de esa prueba sobre la versión 2.20.0 |
| `verificacion/resultado-cdr-2.13.1.json` | Resultado de la prueba del CDR sobre la versión 2.13.1 (12.500 combinaciones) |
| `verificacion/resultado-cdr-2.13.2.json` | Resultado de la prueba del CDR, con la referencia corregida, sobre la versión 2.13.2 (12.500 combinaciones) |
| `verificacion/resultado-cdr-2.13.3.json` | Resultado de la prueba del CDR sobre la versión 2.13.3 |
| `verificacion/resultado-cdr-2.13.4.json` | Resultado de la prueba del CDR sobre la versión 2.13.4 |
| `verificacion/resultado-cdr-2.14.0.json` | Resultado de la prueba del CDR sobre la versión 2.14.0 |
| `verificacion/resultado-cdr-2.14.1.json` | Resultado de la prueba del CDR sobre la versión 2.14.1 |
| `verificacion/resultado-cdr-2.15.0.json` | Resultado de la prueba del CDR sobre la versión 2.15.0 |
| `verificacion/resultado-cdr-2.15.1.json` | Resultado de la prueba del CDR sobre la versión 2.15.1 |
| `verificacion/resultado-cdr-2.15.2.json` | Resultado de la prueba del CDR sobre la versión 2.15.2 |
| `verificacion/resultado-cdr-2.16.0.json` | Resultado de la prueba del CDR sobre la versión 2.16.0 |
| `verificacion/resultado-cdr-2.17.0.json` | Resultado de la prueba del CDR sobre la versión 2.17.0 |
| `verificacion/resultado-cdr-2.18.0.json` | Resultado de la prueba del CDR sobre la versión 2.18.0 |
| `verificacion/resultado-cdr-2.18.1.json` | Resultado de la prueba del CDR sobre la versión 2.18.1 |
| `verificacion/resultado-cdr-2.19.0.json` | Resultado de la prueba del CDR sobre la versión 2.19.0 |
| `verificacion/resultado-cdr-2.19.1.json` | Resultado de la prueba del CDR sobre la versión 2.19.1 |
| `verificacion/resultado-cdr-2.20.0.json` | Resultado de la prueba del CDR sobre la versión 2.20.0 |
| `verificacion/verificar-trayectoria.mjs` | Prueba de la función Trayectoria: clasificación hospitalaria, umbrales de cambio, cruce de puntos de corte, recorrido y privacidad (desde la 2.15.0) |
| `verificacion/resultado-trayectoria-2.15.0.json` | Resultado de esa prueba sobre la versión 2.15.0 |
| `verificacion/resultado-trayectoria-2.15.1.json` | Resultado de esa prueba sobre la versión 2.15.1 (incluye el caso del incidente de la 2.15.0) |
| `verificacion/resultado-trayectoria-2.15.2.json` | Resultado de esa prueba sobre la versión 2.15.2 |
| `verificacion/resultado-trayectoria-2.16.0.json` | Resultado de esa prueba sobre la versión 2.16.0 |
| `verificacion/resultado-trayectoria-2.17.0.json` | Resultado de esa prueba sobre la versión 2.17.0 |
| `verificacion/resultado-trayectoria-2.18.0.json` | Resultado de esa prueba sobre la versión 2.18.0 |
| `verificacion/resultado-trayectoria-2.18.1.json` | Resultado de esa prueba sobre la versión 2.18.1 |
| `verificacion/resultado-trayectoria-2.19.0.json` | Resultado de esa prueba sobre la versión 2.19.0 |
| `verificacion/resultado-trayectoria-2.19.1.json` | Resultado de esa prueba sobre la versión 2.19.1 |
| `verificacion/resultado-trayectoria-2.20.0.json` | Resultado de esa prueba sobre la versión 2.20.0 |
| `verificacion/verificar-vacunacion.mjs` | Prueba de la sección de vacunación: los 20 casos aprobados por el autor, puntos de corte, reglas de precedencia, menú desplegable, registro de las que tiene, texto para la historia, recorrido y privacidad (desde la 2.18.0) |
| `verificacion/resultado-vacunacion-2.18.0.json` | Resultado de esa prueba sobre la versión 2.18.0 |
| `verificacion/resultado-vacunacion-2.18.1.json` | Resultado de esa prueba sobre la versión 2.18.1 |
| `verificacion/resultado-vacunacion-2.19.0.json` | Resultado de esa prueba sobre la versión 2.19.0 |
| `verificacion/resultado-vacunacion-2.19.1.json` | Resultado de esa prueba sobre la versión 2.19.1 |
| `verificacion/resultado-vacunacion-2.20.0.json` | Resultado de esa prueba sobre la versión 2.20.0 |
| `verificacion/verificar-interfaz.mjs` | Prueba de la interfaz: letra mínima de 12 px, tamaño de texto, botón "Aa", nombres accesibles, contraste en los temas claro y oscuro, letra monoespaciada, barra de puntaje en el celular, desbordes en 320 px y etiquetas de la barra de navegación (desde la 2.20.0) |
| `verificacion/resultado-interfaz-2.20.0.json` | Resultado de esa prueba sobre la versión 2.20.0 |
| `verificacion/verificar-cdr.mjs` | Prueba del puntaje global del CDR contra las reglas de Washington University, en todas las combinaciones (12.500 desde la 2.13.1) |
| `verificacion/resultado-cdr-2.12.3.json` | Resultado de esa prueba sobre la versión 2.12.3 |
| `verificacion/LEEME.md` | Instrucciones para ejecutar la verificación |
| `SHA256SUMS.txt` | Sumas SHA-256 de todos los archivos del depósito |
