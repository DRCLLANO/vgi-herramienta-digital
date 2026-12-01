# Registro del proceso de desarrollo

**Desarrollo asistido por inteligencia artificial de una aplicación web de escalas geriátricas**

Documento de respaldo del depósito. Su núcleo describe la versión 2.10.6 de la
herramienta, la que analiza el manuscrito enviado a la Revista Española de
Geriatría y Gerontología. Las secciones 3, 4, 6, 8, 9, 10, 11 y 12 se han
ampliado con las versiones posteriores; última actualización: versión 2.18.1, 1
de diciembre de 2026.

Autor del desarrollo: Cristian Camilo Llano Ceballos, médico geriatra.
ORCID 0000-0001-9745-3863.

---

## 1. Síntesis del proceso

La aplicación es un desarrollo original de Cristian Camilo Llano Ceballos,
médico geriatra, construido mediante trabajo conversacional con Claude
(Anthropic), un modelo de lenguaje de propósito general que actuó como
asistente de programación, extracción documental y redacción. El clínico
definió el alcance, aportó las fuentes, tomó todas las decisiones de contenido
y validó cada resultado; el modelo implementó, verificó parámetros contra
fuentes primarias y construyó las pruebas automatizadas.

Las versiones 2.10.1 y 2.10.4, limitadas a la interfaz visual, se elaboraron
con otro modelo de lenguaje de propósito general (ChatGPT, OpenAI). Ninguna de
las dos modificó el contenido clínico, aunque la 2.10.4 originó el incidente 6
(sección 8.6).

El proceso no siguió una especificación cerrada. Fue **iterativo**, en dos
ciclos de desarrollo de contenido separados por tres semanas y en dos
interfaces distintas del mismo asistente, seguidos de un tercer ciclo dedicado
al depósito, a la identidad visual y a los archivos de derechos, sin cambios en
el contenido clínico; **reactivo**, en tanto cada incorporación surgió de una necesidad
clínica identificada durante el uso y no de un plan trazado de antemano; y con
**captación explícita de errores**, tanto de contenido, mediante verificación
bibliográfica dirigida y confrontación entre fuentes discordantes, como de
funcionamiento, mediante tres niveles de prueba automatizada y el uso real de
la herramienta por parte del clínico. Los errores detectados, su origen y su
corrección se documentan en las secciones 8 y 9, porque el modo en que
aparecieron forma parte de lo que hace verificable el resultado.

*Las solicitudes que se recogen en la tabla de la sección 5 se presentan
reformuladas en lenguaje técnico; conservan la intención y el orden reales del
trabajo.*

## 2. Antecedentes: herramientas existentes en Iberoamérica

Existen varias herramientas digitales orientadas a la difusión y el cálculo de
escalas geriátricas en el ámbito iberoamericano.

**GeriatriApp** es un software para la difusión y el cálculo de escalas de
valoración geriátrica integral, desarrollado por el Programa de Geriatría de la
Facultad de Medicina de la Universidad Nacional de Colombia. Está disponible en
Google Play desde marzo de 2018, fue construido con MIT App Inventor, ocupa
cerca de 3 MB y cubre siete dominios: cognitivo, emocional, funcional,
fragilidad, comorbilidad, farmacológico y nutricional. En sus primeros doce
meses registró 3.280 descargas. Sus autores publicaron después un estudio
descriptivo transversal sobre percepción de utilidad entre 228 usuarios.

> Bautista HA, Perafán D, Torres C, López JH. Presentación de GeriatriApp: una
> app para la evaluación geriátrica integral en español. Aten Primaria.
> 2020;52(6):436-8. doi:10.1016/j.aprim.2019.07.011
>
> Bautista-Mier HA, Rodríguez-Gutiérrez AF, Torres-Espinosa C,
> López-Ramírez JH. Uso y percepción del personal de salud sobre una aplicación
> móvil para la valoración geriátrica integral. MedUNAB. 2021;24(2):169-75.
> doi:10.29375/01237047.4041

**El autor del presente desarrollo no tiene relación alguna con GeriatriApp ni
con sus desarrolladores.** Se cita como antecedente nacional obligado.

**Geriatric Helper** es una aplicación Android desarrollada en la Universidad
de Aveiro, concebida como guía de bolsillo para la valoración geriátrica
integral, con diseño centrado en el usuario y evaluación de usabilidad.

> Silva S, Felgueiras R, Oliveira IC. Geriatric Helper: an mHealth application
> to support comprehensive geriatric assessment. Sensors (Basel).
> 2018;18(4):1285. doi:10.3390/s18041285

Se han descrito además otras herramientas de alcance más limitado: **Escalas
Geriátricas**, en portugués; **Indicadores de Dependencia**, de Grupo
Trevenque, que reúne diez instrumentos funcionales, psicoafectivos y
sociofamiliares orientados al trabajo social; y **Valoración de la Fragilidad**,
centrada en un solo dominio. En el plano internacional, la Organización Mundial
de la Salud dispone de la aplicación asociada al manual ICOPE.

### 2.1 Qué distingue a este desarrollo

Reunir escalas y automatizar sus cálculos no es, por sí mismo, una aportación
original: existen aplicaciones de cálculo en el punto de atención, algunas con
finalidad formativa (por ejemplo, GeriKit), y sistemas estandarizados de
evaluación multidimensional. La única evaluación publicada en el contexto
colombiano midió percepción de utilidad entre usuarios en ejercicio.

La aportación de este desarrollo está en la combinación de una herramienta
multidominio, la trazabilidad bibliográfica instrumento por instrumento, la
supervisión clínica durante la implementación y la documentación de los modos
de fallo detectados al convertir conocimiento geriátrico en software con
asistencia de inteligencia artificial. Su utilidad educativa no ha sido
evaluada todavía. Tres decisiones de diseño responden a ese propósito
formativo: la atribución de cada escala a sus autores originales, con la
referencia primaria y las validaciones locales visibles en la propia
herramienta, que permite al aprendiz auditar el umbral que se le aplica; la
representación gráfica de la posición del puntaje entre los puntos de corte,
que hace visible la distancia al umbral siguiente; y la distinción explícita
entre los instrumentos que provienen del manual de referencia y los
complementarios.

Se añaden dos diferencias de orden técnico. La primera es de plataforma: al ser
una aplicación web, funciona en cualquier dispositivo con navegador. La segunda
es de método de construcción: una búsqueda no sistemática en PubMed, Scopus y
Google Scholar, hasta septiembre de 2026, no identificó el reporte de una
herramienta multidominio de valoración geriátrica integral desarrollada
mediante trabajo conversacional con un modelo de lenguaje, con documentación de
sus incidentes. Esa búsqueda no equivale a una revisión sistemática ni de
alcance, y así se declara.

## 3. Roles y responsabilidad

**El clínico**, autor único del desarrollo, definió el alcance, aportó las
fuentes, tomó todas las decisiones de contenido, resolvió las discordancias
entre referencias, identificó los vacíos del manual y validó cada resultado.

**El modelo de lenguaje** realizó la extracción estructurada de las fuentes, la
implementación en código, la redacción preliminar de los textos de
interpretación, la construcción de las pruebas automatizadas y la verificación
de parámetros contra fuentes primarias mediante búsqueda bibliográfica.

La división operativa fue: el modelo no incorporó ningún instrumento ni umbral
sin fuente identificable, y el clínico no aceptó ninguna implementación sin
revisar su procedencia.

Hasta la versión 2.14.1 el autor subió personalmente cada cambio al
repositorio. Los archivos de la 2.15.0 los subió el asistente desde el
navegador del autor, y la corrección 2.15.1 la hizo el asistente directamente
en GitHub a pedido del autor, incluida la fusión. Desde el 17 de noviembre de
2026 el autor autorizó que el asistente escriba en el repositorio solo con su
verificación y aprobación. En la 2.15.2 el asistente preparó el cambio en una
rama, corrió las pruebas y abrió la solicitud de cambio (pull request); el
autor la revisó y la fusionó con la verificación automática de GitHub en verde.
Desde esa versión, los commits del asistente llevan "Claude" como autor y la
línea Co-Authored-By, para que el historial de Git distinga quién hizo cada
cambio. La rama principal sigue protegida: ningún cambio
entra sin esa verificación ni sin la aprobación del autor.

En la 2.16.0 y la 2.17.0 el asistente construyó primero un prototipo aparte,
que el autor revisó; con su aprobación subió cada rama y abrió la solicitud de
cambio (#10 y #11). El autor fusionó la #10, y la #11 quedó fusionada el mismo
día. Por un descuido del asistente, el commit de la 2.16.0 (1d09c0e) quedó con
el autor como autor de Git en lugar de "Claude"; la línea Co-Authored-By sí
identifica al asistente.

El 27 de noviembre de 2026 el autor amplió la autorización y la dejó escrita en
`AGENTS.md`: el asistente puede subir una rama, fusionarla en la rama principal
con la verificación de GitHub en verde y crear el release, siempre que antes
pida confirmación en la conversación y reciba un sí expreso para esa acción.
Con esa regla el asistente fusionó la 2.18.0 y la 2.18.1 (solicitudes #12 y
#13). Los commits de ese día llevan al autor como autor de Git y la línea
Co-Authored-By del asistente, así que la convención de autoría de los commits
no es uniforme y queda pendiente de fijarse. Los releases no se pudieron crear
desde la sesión del asistente y siguen a cargo del autor.

Los coautores del manuscrito que describe este trabajo no participaron en la
construcción de la herramienta. La autoría del software corresponde
exclusivamente a Cristian Camilo Llano Ceballos.

## 4. Cronología

### Iteración 1 · 14 de agosto de 2026 · aplicación móvil

Realizada íntegramente desde la aplicación móvil del asistente. Fuente:

> Chavarro-Carvajal DA, Heredia Ramírez RA, Cano-Gutiérrez CA, editores.
> *Escalas de uso frecuente en Geriatría*. 2.ª edición. Bogotá: Pontificia
> Universidad Javeriana, Facultad de Medicina, Instituto de Envejecimiento,
> Unidad de Geriatría, Centro de Memoria y Cognición Intellectus; Hospital
> Universitario San Ignacio; 2020. ISBN 978-958-781-310-4.

Producto: aplicación web de archivo único con nueve escalas distribuidas en los
cuatro ejes, cada una con puntaje, interpretación, conducta sugerida, desglose
por ítem y referencia primaria. Ya en esta iteración se marcaron como
complementarios los instrumentos que no provenían del manual.

### Iteración 2 · 5 a 8 de septiembre de 2026 · interfaz web

Fuente:

> Chavarro-Carvajal DA, Heredia Ramírez RA, Cano-Gutiérrez CA, editores.
> *Abordaje geriátrico integral: escalas de uso frecuente en geriatría*.
> 1.ª edición. Bogotá: Editorial Pontificia Universidad Javeriana, Facultad de
> Medicina; 2024. ISBN 978-958-781-931-1.
> doi:10.11144/Javeriana.9789587819304.

Producto: expansión a 43 escalas y una calculadora de conversión de opioides,
más las funciones de trazabilidad de evidencia y de valoración integral.

### Iteración 3 · 10 a 14 de septiembre de 2026 · depósito y presentación

Producto: fusión de las dos copias divergentes denominadas 2.9 (2.10), capa
visual adaptable (2.10.1, elaborada con ChatGPT), descargos de derechos
(2.10.2), depósito en el Open Science Framework con DOI persistente y
vinculación con el registro ORCID del autor (2.10.3), identidad visual propia
(2.10.4, elaborada con ChatGPT), corrección de esa identidad (2.10.5) y
restitución de los archivos de derechos (2.10.6). La versión 2.10.6 es la que
analiza el manuscrito. Ninguna de estas versiones modifica instrumentos, ítems,
opciones de respuesta, reglas de cálculo, puntos de corte ni interpretaciones.

### Iteración 4 · 16 de septiembre a 17 de octubre de 2026 · lanzamiento, analítica y verificación contra fuentes

Producto: corrección de metadatos y avisos de finalidad y de desarrollo con
inteligencia artificial (2.10.7 a 2.10.9); lanzamiento público el 26 de
septiembre; corrección de la franja del resultado (2.10.10); estadísticas
anónimas de uso con GoatCounter desde el 28 de septiembre (2.10.11); secciones
de valoración prequirúrgica y de futilidad en TAVI, con las que la herramienta
llega a 47 escalas (2.11.0); correcciones de interfaz, agradecimientos e
identidad visual renovada (2.11.1 a 2.11.5); cambio de la licencia del código a
PolyForm Noncommercial 1.0.0 (2.12.0); transiciones de interfaz (2.12.1 y
2.12.2); y correcciones del CDR, de la PPS, de varios instrumentos contra sus
fuentes originales y del conversor de opioides, buena parte a partir de
revisiones externas (2.12.3 a 2.13.4; secciones 8.8 a 8.12). Entre el 12 y el 17
de octubre se montó el arnés de verificación: pruebas automáticas que GitHub
ejecuta en cada cambio, protección de la rama principal (todo cambio entra por
solicitud de cambio con las pruebas en verde) y la prueba de puntos de corte
contra las fuentes. La 2.13.4 quedó registrada en OSF Registries.

### Iteración 5 · 11 a 19 de noviembre de 2026 · interfaz, Trayectoria y origen de las visitas

Producto: rediseño de la interfaz con pantalla de Inicio, símbolo animado y
tema oscuro automático, a partir de una propuesta de un auditor externo
(ChatGPT) que se prototipó aparte antes de llevarla al repositorio (2.14.0), y
ajuste de las transiciones en pantallas táctiles (2.14.1); función Trayectoria,
para comparar mediciones de una misma persona en el tiempo en modo hospitalario
y ambulatorio, con umbrales de cambio documentados (2.15.0), y corrección de su
clasificación hospitalaria tras un caso que el autor detectó en uso (2.15.1;
sección 8.13); y registro del origen de las visitas, para medir el tráfico que
llega desde enlaces institucionales (2.15.2; sección 8.14). Ninguna de estas
versiones modifica instrumentos, ítems, opciones de respuesta, reglas de
cálculo, puntos de corte ni interpretaciones; la Trayectoria reutiliza los
puntajes de las escalas existentes.

### Iteración 6 · 25 y 26 de noviembre de 2026 · navegación

Producto: rediseño de la navegación y de las entradas (2.16.0) y su
simplificación (2.17.0). La 2.16.0 muestra en el Inicio una rueda de los cinco
ejes, con cada arco proporcional a sus instrumentos, y módulos por eje con sus
grupos desplegables; da a cada eje una banda de entrada con filtros por tipo e
índice de grupos; da a la Trayectoria una entrada propia con la gráfica de
basal, ingreso y alta de las piezas de difusión, y muestra en las fichas, en
pantallas anchas, un mapa de sus ítems. El autor pidió el rediseño, revisó el
prototipo y decidió dos ajustes: esa entrada de Trayectoria y el rótulo "VGI
Digital: Valoración Geriátrica Integral" en el Inicio. Al día siguiente, a
partir de una crítica externa de la interfaz que el autor llevó a la sesión, la
2.17.0 dejó la barra en cuatro destinos (Inicio, Escalas, Resumen y
Trayectoria), concentró el Inicio en un buscador, las favoritas y recientes y
una ficha por eje, y retiró elementos repetidos de la biblioteca. Ninguna de
las dos versiones modifica escalas, puntajes, puntos de corte,
interpretaciones, conversor ni Trayectoria (sección 6.2).

### Iteración 7 · 27 de noviembre de 2026 · vacunación

Producto: sección Vacunas, de promoción y prevención, con las recomendaciones
de vacunación del adulto mayor del Consenso Colombiano de Vacunación en el
Adulto 2026 de la Asociación Colombiana de Medicina Interna (2.18.0), y su
rediseño como menú de recomendaciones y registro de las vacunas que el paciente
tiene (2.18.1). El contenido se escribió, se cotejó con las fuentes y se aprobó
antes de programarlo; las decisiones del autor constan en la sección 9. Por
decisión del autor, la sección no está dentro de un eje sino en la barra de
navegación, debajo de Resumen. No es una escala: ninguna escala, puntaje, punto
de corte ni interpretación cambia, y las 48 fichas son las mismas.

El historial completo de versiones, con el cambio introducido en cada una, está
en [`CHANGELOG.md`](CHANGELOG.md) y se reproduce dentro de la propia
herramienta, en su sección "Acerca de".

## 5. Secuencia de la segunda iteración

| Fase | Solicitud, en formulación técnica | Producto |
|---|---|---|
| 1 | Ampliar la cobertura al manual de 2024, conservando los instrumentos ya implementados y organizándolos según los cuatro ejes descritos en la fuente | 38 instrumentos, agrupados por dominio dentro de cada eje, con buscador |
| 2 | Incorporar un instrumento de evaluación del dolor aplicable a la persona con demencia que no puede autorreportarlo | PAINAD, con su validación en español |
| 3 | Incorporar herramientas de estimación pronóstica en cuidados paliativos y de mortalidad | PaP Score, índice de Walter e índice de Lee |
| 4 | Incorporar una calculadora de dosis equianalgésicas a partir de dos fuentes de referencia locales | Conversor de 20 opioides y vías, con declaración de la fuente de cada factor |
| 5 | Corregir el ingreso de dosis decimales | Aceptación de coma y punto; precisión adaptada a la magnitud |
| 6 | Someter la herramienta a revisión externa y priorizar las recomendaciones recibidas | Priorización argumentada, con recomendaciones aceptadas y rechazadas |
| 7 | Implementar trazabilidad de la evidencia y un modo de valoración integral | Ficha de evidencia con puntos de corte derivados del código; modo de valoración con resumen |
| 8 | Separar los instrumentos de identificación de necesidades paliativas de los de estimación pronóstica | Reorganización taxonómica y sección propia de paliativos y pronóstico |
| 9 | Explicitar los criterios que operativizan la definición de enfermedad crónica avanzada | Reconstrucción del NECPAL sobre la versión 3.1 del instrumento |
| 10 | Incorporar un instrumento de cribado de delirium aplicable al paciente somnoliento o que no colabora, en quien el CAM no puede completarse | 4AT, junto al CAM en el eje mental |

## 6. Arquitectura

Aplicación web progresiva sin servidor de aplicación ni base de datos. El
núcleo funcional está contenido en `index.html`; la presentación adaptable se
mantiene en `ui-v3.css`, y el paquete instalable se completa con
`manifest.json`, el trabajador de servicio (`sw.js`) y los iconos.
Todo el cálculo ocurre en el dispositivo y no se transmiten respuestas ni
resultados clínicos a ningún servidor. Desde la versión 2.10.11 la página carga
GoatCounter, que registra estadísticas anónimas de uso (visitas e identificador
de las fichas abiertas) sin cookies ni datos personales.

La versión 2.10.6 tiene un núcleo HTML de aproximadamente 252 KB y una hoja de
estilos local de aproximadamente 14 KB; no depende de bibliotecas de código
externas. Google Fonts puede generar una solicitud de red
para las tipografías, pero la aplicación declara alternativas del sistema y
mantiene su funcionamiento si esa solicitud falla. Tras una primera carga
correcta desde la URL, el trabajador de servicio almacena los recursos de la
aplicación en caché y permite el uso posterior sin conexión; los navegadores
compatibles también pueden ofrecer su instalación como aplicación web
progresiva. La disponibilidad exacta de la instalación y de la caché depende
del navegador y de que el registro inicial del trabajador de servicio se haya
completado correctamente.

Las únicas preferencias que persisten en el dispositivo son escalas favoritas,
escalas recientes y tamaño de texto; las respuestas de cada escala y la
valoración en curso se pierden al cerrar la aplicación. El acceso al
almacenamiento local está protegido frente a fallos (modo privado, visor
incrustado, permisos restringidos): la aplicación funciona igual si no está
disponible.

Cada instrumento se representa como una estructura de datos con eje, dominio,
denominación, ítems con sus opciones y valores, puntaje máximo, función de
interpretación y referencia bibliográfica. Esta uniformidad permitió construir
verificaciones automáticas aplicables a todos los instrumentos por igual.

Una decisión de diseño merece mención por sus consecuencias sobre la validez
del contenido: **los puntos de corte que la aplicación muestra al usuario no
están escritos aparte, sino que se derivan recorriendo el rango completo de
puntajes y detectando los cambios de veredicto**. Lo que la ficha de evidencia
documenta es exactamente lo que el programa calcula, y no puede desincronizarse
con el tiempo.

### 6.1 Contenido clínico y versiones posteriores

La actualización 2.10.1 modificó exclusivamente la presentación adaptable y la
accesibilidad de la interfaz. La 2.10.2 amplía los descargos de la aplicación:
añade una sección propia de derechos y permisos que hace constar la
autorización de los editores del manual, la existencia de instrumentos con
titular de derechos propio y la finalidad educativa del uso. Ninguna de las dos
modifica el bloque clínico de la versión 2.10: instrumentos, ítems, opciones,
reglas de cálculo, puntos de corte, interpretaciones y referencias se conservan
sin cambios.

| Elemento | Cantidad |
|---|---|
| Escalas | 43 |
| Conversor de dosis equianalgésicas de opioides | 1 |
| Ítems | 337 |
| Opciones de respuesta | 1 193 |
| Puntos de corte | 60 |
| Escalas sumativas | 31 |
| Escalas algorítmicas | 12 |
| Instrumentos marcados como complementarios | 8 |

Distribución por eje: clínico 10, funcional 11, mental 11, social 5,
paliativos y pronóstico 7 (el conversor de opioides se contabiliza en este
último).

Las versiones 2.10.3 a 2.10.6 conservan ese bloque clínico sin cambios. La
2.10.3 añadió metadatos de autoría legibles por máquina y la forma sugerida de
citación dentro de la aplicación; la 2.10.4 incorporó la identidad visual "VGI
Digital"; la 2.10.5 corrigió los defectos de presentación que esa identidad
introdujo; la 2.10.6 restituyó los archivos de derechos y retiró de la ficha del
Mini-Cog una afirmación de permiso que no consta documentada. Las cifras de la
tabla anterior siguen siendo válidas para todas ellas.

Desde la 2.11.0 la herramienta tiene 47 escalas y el conversor (48 fichas). La
prueba automática de la 2.13.4 a la 2.18.1 da los mismos recuentos en todas
esas versiones: 372 ítems, 1 277 opciones de respuesta, 68 umbrales derivados,
34 escalas sumativas y 13 algorítmicas, sin fallos
(`verificacion/resultado-<versión>.json`). La presentación se reparte desde la
2.14.0 entre `ui-v3.css`, `ui-v4.css` y `ui-motion.css`, y desde la 2.16.0
también en `ui-v5.css` y `ui-v5.js` (sección 6.2).

### 6.2 Capa de presentación y sección de vacunación (2.16.0 a 2.18.1)

La 2.16.0 separó parte de la lógica de presentación en un archivo de script
propio, `ui-v5.js`, que se carga después del núcleo. Sustituye solo las
funciones que pintan el Inicio, la biblioteca de cada eje, las tarjetas y la
barra de navegación, y añade la entrada de Trayectoria; sus cifras se calculan
de los datos de la aplicación y no los modifica. La 2.17.0 cambió solo ese
archivo y `ui-v5.css`.

La 2.18.0 añadió `vacunacion.js` y `vacunacion.css`: un motor de reglas con las
recomendaciones del consenso, que toma la edad y las condiciones que se marcan
y, si ya están registrados en el resumen de la VGI, el fenotipo de Fried, la
CFS, el Barthel y el MNA-SF. No define ni modifica ninguna escala. Como el
resumen de la VGI y la Trayectoria, la vacunación vive solo en memoria: no
guarda ni transmite datos. Su prueba, `verificar-vacunacion.mjs`, se describe en
`verificacion/LEEME.md`.

## 7. Atribución bibliográfica de los instrumentos

**Todas las escalas incorporadas se referencian según sus autores originales.**
El manual de la Pontificia Universidad Javeriana fue la fuente de organización
y de los umbrales adoptados, no el origen de los instrumentos: cada escala
pertenece a quienes la desarrollaron, y así se declara en la aplicación.

Cada ficha contiene la referencia de la publicación original o, cuando la
herramienta sigue una adaptación, la de esa adaptación; y, cuando existe, la de
la validación, adaptación o valores de referencia en población colombiana o
latinoamericana. La relación completa de las 44 fichas, con su tipo, número de
ítems, umbrales derivados, referencias y titular de derechos cuando existe,
está en `trazabilidad-instrumentos.csv`. Algunos ejemplos:

| Instrumento | Referencia primaria | Adaptación o validación citada |
|---|---|---|
| MNA-SF | Rubenstein LZ, et al. J Gerontol. 2001 | Kaiser MJ, et al. 2009; Deossa-Restrepo GC, et al. Rev Univ Salud. 2016 (Colombia) |
| Charlson | Charlson M, et al. J Clin Epidemiol. 1994 | Oliveros H, Buitrago G. BMJ Open. 2022 (Colombia) |
| SARC-F | Malmstrom TK, Morley JE. JAMDA. 2013 | Parra-Rodríguez L, et al. JAMDA. 2016 (Latinoamérica) |
| SPPB | Guralnik JM, et al. J Gerontol. 1994 | Ramírez-Vélez R, et al. Front Med. 2020 (valores normativos colombianos) |
| MOS | Sherbourne CD, Stewart AL. Soc Sci Med. 1991 | Londoño Arredondo NH, et al. Int J Psychol Res. 2012 (Colombia) |
| Zarit | Zarit SH, et al. Gerontologist. 1980 | Martín M, et al. 1996; Barreto-Osorio RV, et al. Aquichan. 2015 (Colombia) |
| PAINAD | Warden V, et al. JAMDA. 2003 | García-Soler Á, et al. Rev Esp Geriatr Gerontol. 2014 (versión española) |
| 4AT | Bellelli G, et al. Age Ageing. 2014 | Delgado-Parada E, et al. Eur J Psychiatry. 2022 (versión española validada) |

La aplicación muestra esa referencia en la ficha de evidencia de cada
instrumento, junto con el tipo de instrumento, el rango de puntuación, los
puntos de corte aplicados y la procedencia, y permite copiar la cita en formato
citable. Ocho de las cuarenta y cuatro fichas están marcadas como
complementarias por no provenir del manual de referencia: PAINAD, 4AT, NECPAL,
PaP Score, índice de Walter, índice de Lee, escala de Zarit y el conversor de
opioides.

Esta trazabilidad no es solo una exigencia de integridad académica: es un
componente del diseño educativo, porque permite al aprendiz auditar de dónde
procede el umbral que la herramienta está aplicando y advertir cuándo un
instrumento carece de calibración en población local.

**Consideración pendiente sobre condiciones de uso.** Algunos instrumentos
tienen restricciones propias de reproducción. Las condiciones conocidas y las
que quedan por verificar antes de una distribución amplia se detallan en el
archivo [`NOTICE.md`](NOTICE.md) de este depósito.

## 8. Captación de errores

Los seis incidentes descritos en esta sección corresponden a los cinco modos de
fallo que analiza el manuscrito: fidelidad de la extracción (incidente 1),
conflicto entre fuentes (2), vigencia documental (3), integración funcional (4)
y divergencia entre copias (5 y 6). Las fuentes de los tres primeros se
detallan en la tabla suplementaria S3 del manuscrito.

Los hallazgos se registraron siguiendo la técnica de incidentes críticos de
Flanagan. El registro fue **retrospectivo**: los incidentes se reconstruyeron a
partir del historial de trabajo, no se documentaron en el momento en que
ocurrieron. Denominador de referencia: 337 ítems, 1 193 opciones de respuesta y
60 puntos de corte.

### 8.1 Errores de contenido

Cada parámetro numérico se contrastó con la publicación original del
instrumento, o con la adaptación que la herramienta sigue, antes de
implementarse. El modelo hizo el primer cotejo y el clínico lo revisó. Cuando la fuente aportada no contenía el dato con suficiente
precisión, se realizó búsqueda bibliográfica dirigida y se verificó contra la
publicación original. Tres casos ilustran el procedimiento.

**Incidente 1. Pérdida de información en la extracción documental.** La
extracción automática de texto de la escala de depresión geriátrica de Yesavage
sugería que dos ítems puntuaban en sentido contrario al esperado. Se resolvió
inspeccionando visualmente la página del manual, donde la respuesta que puntúa
está en negrita: la extracción de texto había perdido esa marca tipográfica. El
resultado coincidió con el estándar internacional.

**Incidente 2. Discordancia entre fuentes.** El conversor de opioides se
construyó sobre dos referencias que no coinciden en varios factores. Para la
hidrocodona, una fuente la considera prácticamente equipotente con la morfina
oral y la otra la agrupa con la codeína en una razón de diez a uno; aplicar la
segunda al rotar hacia ese fármaco produciría una dosis diez veces mayor a la
debida. La herramienta no oculta la discrepancia: adopta un valor, lo justifica
y muestra el alternativo en la ficha de cada conversión.

**Incidente 3. Versión desactualizada del instrumento.** El NECPAL estaba
implementado sobre la descripción publicada en 2013. Al revisar el instrumento
oficial en su versión 3.1 se comprobó que los umbrales operativos habían
cambiado y eran más precisos. Se reconstruyó el instrumento completo
(versión 2.8 de la aplicación).

### 8.2 Errores de funcionamiento

Tres niveles de prueba automatizada, ejecutados tras cada cambio.

**Pruebas estructurales.** Verifican que todo instrumento esté clasificado en
un eje, que el puntaje máximo declarado coincida con la suma de los máximos de
sus ítems, y que todo instrumento tenga función de interpretación o algoritmo.

**Pruebas de interpretación.** Recorren el rango completo de puntajes de cada
escala y verifican que toda puntuación posible produzca un veredicto definido,
sin zonas ciegas entre bandas.

**Pruebas de interacción.** Ejecutan la aplicación en un navegador simulado y
reproducen la secuencia completa de uso: abrir cada instrumento, responderlo,
obtener el resultado e incorporarlo a la valoración.

### 8.3 El límite de la verificación automatizada

**Incidente 4.** Los dos primeros niveles de prueba verificaban funciones
aisladas y no la interacción real. Cuando se añadió el modo de valoración
integral, la función que dibuja el encabezado no contemplaba la vista nueva e
intentaba leer datos de un instrumento inexistente, lo que detenía el dibujado
completo de esa pantalla. Las pruebas existentes no lo detectaron porque nunca
simulaban un clic.

**El error lo detectó el clínico usando la aplicación**, y solo entonces se
construyó el tercer nivel de pruebas, que lo reprodujo y permitió corregirlo
(versión 2.5.1 de la aplicación).

La consecuencia metodológica es que la verificación automatizada de una
herramienta desarrollada con asistencia de inteligencia artificial no sustituye
el uso real por parte del experto, y que el ciclo de desarrollo debe preverlo
de manera explícita.

### 8.4 Corrección bibliográfica registrada

Durante la revisión del manuscrito se detectó que el primer autor de la
referencia del interRAI Acute Care es Devriendt E, no Wellens NIH
(BMC Geriatr. 2013;13:90). Corregido.

### 8.5 Divergencia entre la copia depositada y la publicada

**Incidente 5.** Al comparar el archivo depositado con el publicado se
encontró que ambos se denominaban "versión 2.9" y que ninguno contenía todo el
trabajo: la copia depositada conservaba el 4AT y la versión anterior del
conversor de opioides, mientras que la copia publicada incorporaba el conversor
reescrito y el funcionamiento sin conexión, pero había perdido el 4AT por
completo (su estructura de datos, su agrupamiento en el eje mental, su cita
bibliográfica y su mención en el texto de instrumentos complementarios). La
aplicación en uso ofrecía 42 escalas y no 43, y faltaba justamente el
instrumento incorporado por criterio experto para el paciente en quien el CAM
no puede completarse.

Ninguno de los tres niveles de prueba automatizada podía detectarlo: cada copia
era internamente coherente y pasaba la totalidad de las verificaciones. El
hallazgo solo fue posible al comparar archivo contra archivo entre el
repositorio y el depósito.

La corrección consistió en fusionar ambas ramas sin descartar trabajo de
ninguna (versión 2.10) y en verificar después, mediante suma de comprobación,
que el archivo publicado y el depositado fueran idénticos.

La consecuencia metodológica es que la verificación de contenido y de
funcionamiento no cubre la integridad de la distribución. Cuando un desarrollo
asistido por inteligencia artificial avanza en sesiones sucesivas y sobre más de
una copia del archivo, hace falta un control explícito de identidad entre lo
que se publica y lo que se deposita, ejecutado en cada versión.

### 8.6 Pérdida de contenido en los archivos de derechos

**Incidente 6.** La versión 2.10.4, elaborada con ChatGPT y declarada y
verificada como un cambio únicamente visual, había modificado además los dos archivos que delimitan los
derechos sobre el contenido. El archivo `LICENSE` pasó de 4 282 a 1 462 bytes:
perdió las cuatro exclusiones numeradas (contenido de las escalas y alcance de
la autorización de los editores, instrumentos con titular propio, documentación
bajo CC BY 4.0 y fotografía del autor) y su versión completa en inglés,
reducidas a un párrafo de remisión. El archivo `NOTICE.md` pasó de 3 956 a
3 021 bytes: la relación de instrumentos con titular externo quedó convertida en
una lista sin titulares, desapareció la sección sobre qué publicar si un titular
no autoriza la reproducción abierta de sus ítems y la numeración de secciones
saltó de la 3 a la 6. El historial de esa versión afirmaba, además, haber
aclarado en la licencia el alcance de la identidad visual, aclaración que solo
llegó a constar en `NOTICE.md`.

Ninguna de las capas de verificación podía detectarlo. Las pruebas comprueban
instrumentos, ítems, puntajes, puntos de corte, ausencia de errores de consola y
respuestas del servidor, es decir, el comportamiento del código. Los archivos de
derechos no son código y no participan en ninguna de esas comprobaciones. El
hallazgo se produjo al diferenciar, archivo por archivo, el estado depositado
contra el estado publicado, el mismo control que había originado el incidente
anterior.

La corrección (versión 2.10.6) consistió en restituir ambos archivos desde la
última versión íntegra y en incorporar de forma explícita la cláusula sobre la
identidad visual.

La consecuencia metodológica es doble. Primero, un cambio declarado como
cosmético puede alcanzar archivos ajenos a la interfaz, de modo que el alcance
declarado de una modificación no sustituye a la comparación efectiva. Segundo,
los archivos de licencia y de aviso legal necesitan un control de integridad
propio, porque quedan fuera del perímetro que cubren las pruebas de
funcionamiento.

### 8.7 Verificación reproducible de la versión analizada

Para que un tercero pueda repetir las tres pruebas sin depender de la sesión de
desarrollo, la carpeta `verificacion/` contiene un script
(`verificar-escalas.mjs`) que abre el archivo `index.html` en un navegador sin
conexión a red y comprueba: la clasificación de cada instrumento y la
coincidencia entre el máximo declarado y la suma de sus ítems; que toda
puntuación posible produzca un veredicto; y que cada instrumento pueda abrirse,
responderse, mostrar su resultado e incorporarse al resumen por esferas sin
errores. Si se le indica `trazabilidad-instrumentos.csv`, comprueba además que
los tramos derivados de cada escala coinciden con los registrados, lo que
permite advertir un cambio silencioso de umbrales entre versiones. El script
registra la suma SHA-256 del archivo evaluado y los recuentos
de escalas, ítems, opciones y umbrales. El resultado de la versión 2.10.6 está
en `verificacion/resultado-2.10.6.json`: 43 escalas y un conversor, 337 ítems,
1 193 opciones de respuesta, 60 umbrales derivados, 31 escalas sumativas, 12
algorítmicas, ningún fallo y ningún error de JavaScript. El script se escribió
también con asistencia del modelo de lenguaje; por eso reproduce las pruebas,
pero no sustituye una auditoría independiente.

La suma SHA-256 de cada archivo del depósito consta en `SHA256SUMS.txt`, que
permite comprobar que la copia del repositorio y la del Open Science Framework
son idénticas.

### 8.8 Regla clínica incompleta en un instrumento algorítmico

El 8 de octubre de 2026, al revisar qué instrumentos merecían rediseño, se
comparó la lógica del CDR de la versión 2.12.2 con las reglas de puntaje global
de Washington University (Knight ADRC) en las 15.625 combinaciones posibles. No
coincidían en 7.149. El código aplicaba solo las reglas generales, con el umbral
"más de tres" en lugar de "tres o más", y omitía los casos especiales de memoria
0, 0,5 y 1 o más. El caso clínicamente más relevante era la memoria 0,5 con las
demás áreas en 0, que la aplicación clasificaba como normal (CDR 0) en lugar de
0,5.

Ninguna de las pruebas existentes podía detectarlo: la de interpretación exige
que toda combinación produzca un veredicto, y lo producía; solo que no el que
dictan las reglas. El error se detectó contrastando el algoritmo contra su
fuente primaria de forma exhaustiva. Se corrigió en la versión 2.12.3 y se
añadió `verificacion/verificar-cdr.mjs`, que repite esa comparación. Es un
modo de fallo propio de los instrumentos algorítmicos: una regla resumida que
cubre los casos típicos y parece correcta en la revisión clínica de unos pocos
ejemplos.

### 8.9 Reglas de puntuación distintas de la fuente original

El 8 de octubre de 2026 una revisión externa con otro modelo de lenguaje
contrastó el cálculo de las 47 escalas con sus fuentes y señaló errores que
cambiaban resultados. Se confirmaron en el código y en las publicaciones
originales: el VES-13 puntuaba cada actividad por separado (máximo 15) en lugar
de los bloques de Saliba 2001 (máximo 10), de modo que una persona con ayuda solo
para bañarse quedaba como no vulnerable; el PPI asignaba 4,5 puntos al delirium
en lugar de 4; el texto de la PPS atribuía 4 puntos de PPI al 30 %, que vale 2,5;
y el conversor recalculaba la metadona aunque el destino fuera la misma metadona.
La revisión del mismo día por el modelo con el que se desarrolla la herramienta,
sobre la PPS y el CDR, no los había advertido.

Es el mismo modo de fallo de la sección 8.8, ahora en cuatro instrumentos: las
pruebas comprobaban que cada combinación produjera un veredicto, no que el
veredicto fuera el de la fuente. La lección es que una revisión que se limita a
leer el código y a probar casos sueltos no basta, aunque la haga un modelo de
lenguaje con acceso a la fuente; hace falta una transcripción independiente de
la regla publicada y una comparación exhaustiva. Se corrigió en la versión 2.13.1
y se añadió `verificacion/verificar-fuentes.mjs`. Una segunda revisión externa, más
exhaustiva, añadió errores confirmados en Charlson (enfermedad cerebrovascular
con el peso de la versión colombiana), Charlson Colombia (tumor puntuable dos
veces), Lawton (cuidado de la casa), SPPB (intervalos con huecos y equilibrio no
jerárquico), CDR (0,5 en cuidado personal) y EQ-5D (codificación y suma no
oficial), además de un defecto general: las preguntas de selección múltiple
contaban como respondidas sin tocarlas. Todo se corrigió en la misma 2.13.1 y
sus casos de referencia quedaron en la prueba. Otros hallazgos de esa revisión
dependen de la versión que adopta el manual (NPI, Downton modificada,
autopercepción, vulnerabilidad social, trastornos de memoria, MOS, Zarit, FTS
y Charlson colombiano) y quedan pendientes de cotejo.

### 8.10 Referencia de prueba con la misma lectura que el código

El 8 de octubre de 2026, al revisar de nuevo el CDR de la 2.13.1, se advirtió que
la regla de memoria 1 o más ("el CDR no puede ser 0; es 0,5 cuando la mayoría de
las áreas secundarias están en 0") se aplicaba antes de las reglas generales. En
la página de Knight ADRC figura entre las excepciones y su propósito es impedir
un CDR de 0, de modo que actúa como piso sobre el resultado de las reglas
generales. Aplicada antes, anulaba el reparto tres y dos: memoria 1 con las
demás áreas en 0, 0, 0, 2 y 2 daba 0,5 en lugar de 1. Afectaba a 50 de las
12.500 combinaciones y siempre rebajaba el estadio.

La prueba exhaustiva de la sección 8.8 no lo detectó porque su transcripción de
las reglas, escrita aparte pero con la misma lectura, ponía la regla en el mismo
orden. Coincidían en las 12.500 combinaciones porque compartían el error. La
lección completa la de la sección 8.8: una comparación exhaustiva solo es tan
independiente como la interpretación de la regla en que se apoya, y conviene
añadir casos fijos en los límites entre reglas, no solo en su centro. Se
corrigió en la versión 2.13.2, en la aplicación y en la referencia, con tres
casos fijos nuevos.

### 8.11 Lo que la pantalla propone a partir de un cálculo correcto

El 8 de octubre de 2026 una revisión externa de la 2.13.2 reprodujo en la web
dos fallos del conversor de opioides con potencial de error grave, y la revisión
con el modelo de desarrollo encontró el mismo problema del parche por otra vía.
Primero, al cambiar el opioide de origen la dosis escrita se conservaba y pasaba
a leerse en la nueva unidad: 500 mcg de fentanilo IV quedaban como 500 mg de
morfina oral. Segundo, la presentación de parche sugerida era la más cercana a
la liberación calculada, aunque quedara por encima: con buprenorfina, morfina
oral 30 mg daba 12,3 mcg/h y se proponía el parche de 35, el doble del origen;
con fentanilo, 1,39 mcg/h se redondeaban a 12, 8,6 veces más. Además, el
conversor no advertía que el fentanilo transdérmico exige tolerancia previa a
opioides.

En ambos casos el cálculo era correcto y las pruebas lo confirmaban en 19.200
combinaciones. El fallo estaba en lo que la interfaz hacía con ese cálculo: un
estado que sobrevivía al cambio de unidad y una sugerencia derivada que nadie
comparaba con la cifra de la que salía. Es un modo de fallo distinto de los de
las secciones 8.8 a 8.10: no una regla mal transcrita, sino una salida
secundaria sin verificar junto a una salida principal verificada. Se corrigió
en la versión 2.13.3 y las comprobaciones quedaron en `verificar-fuentes.mjs`.

### 8.12 Revisión externa de los factores y decisión clínica

Una segunda revisión externa de la 2.13.3, el 8 de octubre de 2026, propuso
cambiar varios factores del conversor por los de otras fuentes (fentanilo
transdérmico de origen, meperidina IV y tramadol IV) y añadir restricciones a la
rotación hacia metadona. El autor decidió mantener los factores del nomograma y
del taller, que son las referencias declaradas de la herramienta, y no añadir
más advertencias. Sí adoptó tres cambios: retirar la meperidina, que no debe
usarse en la persona mayor; calcular el rescate con parche sobre la presentación
sugerida, que había quedado inconsistente tras el redondeo hacia abajo de la
2.13.3; e indicar el rescate con metadona de destino con morfina o hidromorfona,
porque las tabletas de metadona disponibles en Colombia (10 y 40 mg) no
permiten fraccionar un rescate del 10 %.

La revisión señaló además un límite que conviene dejar escrito: las pruebas del
conversor usan como referencia los mismos factores que la aplicación, así que
confirman que el programa hace lo que se decidió, no que lo decidido sea
farmacológicamente correcto. Esa validación depende de la revisión clínica de
las fuentes. Se publicó como 2.13.4.

### 8.13 Rótulo de una clasificación nueva que contradice su propio dato

La Trayectoria de la 2.15.0 clasificaba la evolución hospitalaria del Índice de
Barthel. Bastaba con que una sola actividad volviera a su nivel basal para
rotular "Pérdida con recuperación parcial", aunque las demás empeoraran y el
total del alta quedara por debajo del ingreso. El autor lo detectó el mismo 14
de noviembre de 2026 al usar la versión publicada con un caso de caída abrupta
(basal 100, ingreso 25, alta 20): el rótulo decía recuperación y los recuadros
de cambio mostraban deterioro.

La prueba de la Trayectoria no lo detectó porque su "caso mixto" esperaba
justamente esa regla: la prueba comprobaba lo que se había programado, no lo
que tenía sentido clínico. Se corrigió en la 2.15.1: con pérdida al ingreso, la
evolución durante la estancia se decide por el cambio neto del total frente al
ingreso, y se añadió la categoría "deterioro adicional durante la estancia". La
prueba incluye el caso reportado y los bordes de la regla nueva, y falló sobre
la 2.15.0 antes de corregir. Es el mismo límite de la sección 8.10: una prueba
escrita con la misma lectura que el código confirma la coherencia, no la
validez clínica.

### 8.14 Lo que mide la analítica depende del instrumento de medida

El 19 de noviembre de 2026, antes de entregar a la Asociación Colombiana de
Gerontología y Geriatría (ACGG) los enlaces para promocionar la herramienta, el
autor probó un enlace etiquetado (`?utm_source=prueba&utm_campaign=prueba`)
desde un computador del hospital, en una ventana de incógnito, y luego desde su
celular con datos móviles. En ninguno de los dos casos apareció la etiqueta en
el panel de GoatCounter.

La lectura del código fuente de GoatCounter explicó el motivo: el servicio
atribuye el sitio de procedencia y la campaña solo a la primera visita de cada
sesión, y reconoce la sesión por la combinación de navegador y dirección IP
durante hasta 8 horas. En una red institucional muchos equipos salen a internet
con la misma IP y el mismo navegador, de modo que una visita etiquetada podía
quedar dentro de la sesión de otra persona y no sumar. La aplicación funcionaba
bien; lo que fallaba era la medición.

Ninguna prueba del repositorio podía detectarlo, porque es un comportamiento
del servicio externo y no del programa. Se detectó solo al probar la cadena
completa (enlace, red real, panel) en el entorno de uso. La 2.15.2 registra el
origen como un evento propio, `origen/<etiqueta>`, igual que las fichas
abiertas: GoatCounter cuenta un evento la primera vez que aparece en cada
sesión, así que el origen queda registrado aunque la sesión ya exista. Solo se
acepta una etiqueta de 1 a 40 caracteres con letras, números y guiones. La
prueba de integridad comprueba una etiqueta válida, una inválida y la ausencia
de etiqueta, y su caso válido falló sobre la 2.15.1. Una simulación con el
script real de GoatCounter confirmó que se envían la visita y el evento. Tras
publicar la versión, la misma prueba desde el mismo computador del hospital
mostró `origen/prueba` en el panel.

Consecuencias para el uso de estos datos en investigación: (1) las visitas de
prueba del 19 de noviembre (`origen/prueba` y las etiquetas `prueba` y
`prueba-celular`) deben excluirse del análisis; (2) antes de la 2.15.2 el sitio
de procedencia está subestimado en redes institucionales; (3) los navegadores o
extensiones que bloquean rastreadores impiden todo registro, de modo que las
cifras siguen siendo un mínimo. La lección de método: antes de usar una cifra de
tráfico como dato, conviene probar el instrumento de medida en el entorno real,
igual que se prueba el instrumento clínico.

## 9. Decisiones de contenido tomadas por el clínico

**Ubicación de fragilidad y sarcopenia en el eje funcional**, siguiendo la
organización del manual de 2024, aunque la versión de la primera iteración las
clasificaba en el eje clínico.

**Separación entre necesidades paliativas y pronóstico.** Identificar a quien
se beneficia de un abordaje paliativo y estimar cuánto tiempo de vida le queda
son preguntas distintas. El NECPAL lo advierte de manera explícita: identifica
necesidades, no pronostica. Mantenerlos juntos invitaba a la confusión, de modo
que se separaron en secciones distintas.

**Identificación de vacíos en la fuente.** El manual no incluye ningún
instrumento de evaluación del dolor para la persona que no puede
autorreportarlo, pese a que el capítulo de ortogeriatría insiste en evaluar la
intensidad del dolor antes de iniciar analgesia. Ese vacío motivó la
incorporación del PAINAD. De manera análoga, la imposibilidad de completar el
CAM en el paciente somnoliento o que no colabora motivó la incorporación del
4AT.

**Distinción de procedencia.** Los instrumentos que no provienen del manual
están marcados como complementarios en la interfaz, para que el usuario no
atribuya a todo el contenido la misma fuente.

**Vacunación del adulto mayor (2.18.0).** La sección de promoción y
prevención se diseñó por escrito antes de programarla, en un documento de
contenido que el autor revisó punto por punto el 27-nov-2026. El asistente
extrajo las recomendaciones del Consenso Colombiano de Vacunación en el Adulto
2026 (ACMI), primero de la página web y después de los PDF oficiales de las dos
partes que aportó el autor; el cotejo con el PDF corrigió cinco filas (escenario
de PCV13 más PPSV23, definición de obesidad mórbida, alternativa en influenza,
Td y esquema de hepatitis B). Después se cotejó con el CDC, la OMS, la OPS y el
calendario de España: donde difieren (intervalo del zóster, dengue en mayores
de 60), el autor decidió mantener el consenso colombiano. El autor fijó los
puntos de corte de fragilidad (Fried de 3 o más o CFS de 6 o más), dependencia
(Barthel de 60 o menos; de 65 a 95, individualizar) y malnutrición (MNA-SF de 7
o menos), adoptó la pauta de la OMS para la COVID-19 en inmunosupresión y la
definición del CDC de los factores de riesgo de la diabetes para el VSR,
resolvió cuatro inconsistencias internas del consenso y aprobó tres reglas de
precedencia. Los 20 casos con resultado esperado se escribieron y se aprobaron
antes del código, y la prueba automática se construyó sobre ellos.

**Rediseño de la vacunación (2.18.1).** Tras ver la 2.18.0 publicada, el autor
pidió que la sección dejara de ser una lista para llenar: primero, un menú
desplegable con las vacunas indicadas según la edad y el contexto; después, el
registro de cuáles tiene, y un texto para copiar centrado en las ya aplicadas.
También pidió retirar las menciones al PAI. El motor de reglas y los 20 casos
aprobados no cambiaron. Al revisar las capturas, el asistente notó que un
neumococo registrado como "solo PCV13" se copiaba como aplicado sin decir que
faltaba una dosis, y añadió la marca "Por completar" con el paso siguiente.
La prueba nueva se corrió también sobre la 2.18.0, donde da 16 fallos.

## 10. Limitaciones del proceso

El modelo redactó los textos de interpretación de todos los instrumentos.
Aunque cada punto de corte fue verificado contra su fuente, la redacción de la
conducta clínica derivada requiere revisión sistemática por el responsable
clínico antes de un uso ampliado, y esa revisión está pendiente.

Los criterios por patología del bloque específico del NECPAL provienen del
anexo del instrumento oficial, que no fue posible obtener textualmente. Se
operativizaron con los criterios de enfermedad avanzada de la National Hospice
and Palliative Care Organization, que es la fuente de la que deriva ese anexo y
la de uso más difundido, y así se declara dentro de la aplicación.

Varios instrumentos pronósticos incorporados provienen de cohortes
estadounidenses cuya calibración en población colombiana no ha sido estudiada.
La herramienta lo advierte en cada caso, pero la advertencia no sustituye la
validación local.

El funcionamiento sin conexión depende de una primera carga satisfactoria y
del registro del trabajador de servicio. La instalación y la persistencia de
la caché pueden variar según el navegador, las políticas del dispositivo y la
eliminación posterior de datos del sitio; por ello no deben asumirse sin una
prueba específica en el entorno de uso.

El registro de incidentes es retrospectivo, no concurrente, salvo los de las
secciones 8.13 y 8.14, que se documentaron el mismo día en que ocurrieron.

Las recomendaciones de vacunación siguen un consenso nacional de 2026 y algunos
criterios del autor, que la aplicación señala como tales. Su prueba comprueba
que la herramienta cumple los resultados esperados, que redactó el asistente a
partir del consenso y validó el autor, no que el consenso ni esos criterios
sean correctos.

Las estadísticas de uso dependen de un servicio externo (GoatCounter) y de su
forma de agrupar sesiones. No cuentan el uso sin conexión ni las visitas desde
navegadores que bloquean rastreadores, y antes de la 2.15.2 subestimaban el
sitio de procedencia en redes compartidas (sección 8.14).

La delimitación de la aportación respecto del método de desarrollo proviene de
una búsqueda no sistemática, cuyas cadenas constan en el anexo 1 del
manuscrito.

La herramienta operativiza el contenido de un manual del que el autor es
coautor de un capítulo, no de la obra completa. Los editores del manual
autorizaron el uso de su contenido en esta herramienta; esa autorización cubre
la aplicación y no se extiende a quien la reutilice o la redistribuya. Los
derechos sobre el manual siguen perteneciendo a sus autores y a la Pontificia
Universidad Javeriana.

Varios de los instrumentos incluidos tienen titular de derechos propio,
distinto del manual. Se reproducen con finalidad educativa y de apoyo
asistencial, sin ánimo de lucro, citando en cada caso su fuente primaria. Los
titulares identificados constan en el archivo `NOTICE.md` del depósito. Esa
relación identifica al titular de cada instrumento y no afirma que se haya
obtenido autorización de ninguno de ellos: la verificación de las condiciones de
uso con cada titular está pendiente y debe completarse antes de cualquier
redistribución, traducción o incorporación a otro producto. La relación es
orientativa y no constituye asesoría legal.

Hasta la versión 2.10.5, tanto `NOTICE.md` como la ficha del Mini-Cog dentro de
la aplicación afirmaban que ese instrumento se reimprimía con permiso de su
autor. No existe constancia documentada de esa autorización y la afirmación se
retiró en la 2.10.6. El episodio deja una advertencia de método: al restituir
contenido perdido se reintrodujo sin examinarlo, y restituir no equivale a
verificar. Todo texto recuperado de una versión anterior debe revisarse como si
se redactara por primera vez, en particular cuando afirma hechos sobre
terceros.

## 11. Autoría y transparencia

El desarrollo es original del autor. Se usaron dos modelos de lenguaje: Claude
(Anthropic) en todo el desarrollo de contenido y ChatGPT (OpenAI) en las
versiones 2.10.1 y 2.10.4. En la 2.14.0 y la 2.17.0 el autor llevó a la sesión
críticas de la interfaz hechas con otras herramientas de inteligencia
artificial (en la 2.14.0, ChatGPT); sirvieron como insumo y no dejaron código
en el repositorio. Conforme a las recomendaciones del ICMJE y del COPE,
ninguna herramienta de inteligencia artificial cumple los criterios de
autoría, dado que no puede asumir responsabilidad por el contenido ni aprobar
la versión final; su uso se declara en la sección de métodos del manuscrito y
se detalla en este documento.

La responsabilidad sobre cada instrumento, umbral, factor de conversión y texto
interpretativo contenidos en la aplicación es enteramente del autor humano.

## 12. Datos y privacidad

La herramienta no recoge, transmite ni almacena datos de pacientes. Todo el
cálculo ocurre en el dispositivo del usuario. No se utilizaron datos de
pacientes en el desarrollo ni en la verificación.

Desde la versión 2.10.11 se registran estadísticas anónimas de uso mediante
GoatCounter, un servicio de analítica de código abierto que no usa cookies ni
identificadores persistentes y no guarda datos personales. Se registran las
visitas (con país, navegador, tamaño de pantalla y sitio de procedencia) y el
identificador de cada ficha abierta. No se envían respuestas, puntajes,
resultados ni ningún dato de la valoración. El uso sin conexión no se
contabiliza, por lo que las cifras representan un mínimo.

Desde la versión 2.15.2, cuando la aplicación se abre desde un enlace con una
etiqueta de origen (`utm_source`, por ejemplo la del enlace de una asociación),
se registra además esa etiqueta como el evento `origen/<etiqueta>`. Solo se
acepta una etiqueta corta de letras, números y guiones, y no se registra ningún
otro dato. La sección Privacidad de la aplicación lo declara.

La sección de vacunación (desde la 2.18.0) trabaja solo en memoria: la edad,
las condiciones y las vacunas registradas no se guardan en el dispositivo ni se
transmiten, y su prueba comprueba que no quede ningún dato en el
almacenamiento.
