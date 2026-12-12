# Registro de decisiones y cambios

Las peticiones que aparecen resumidas aquí recogen la conversación de trabajo. No se presentan como citas literales cuando no se conserva su redacción exacta.

## Fecha no indicada · Definición del proyecto

**Petición:** adaptar los prompts de contexto y creación a la investigación de Jana usando sus datos y los referentes del proyecto, sin completar huecos con invenciones.

**Criterio:** la pregunta, los datos, el tono y los referentes deben corresponder al material real del proyecto.

**Decisión:** construir la web como una exploración de la actividad digital según la hora del día, basada en los registros de Tiempo de uso del iPhone.

## Fecha no indicada · Identidad visual y estructura

**Petición:** usar Archivo Black en títulos, DM Sans Regular en el cuerpo y DM Mono Medium en etiquetas; organizar la web por pregunta, datos, distribución horaria, patrones, comportamiento y conclusiones.

**Decisión:** añadir una sección narrativa visual con paleta, tipografías y referentes.

## Fecha no indicada · Gráfico horario

**Petición:** sustituir el primer gráfico de 24 horas por un reloj que muestre la media de uso por aplicación. Repartir los minutos de franjas de varias horas entre las horas incluidas y permitir superposiciones.

**Decisión:** se representan anillos por aplicación y una hora seleccionable. El total del 20/10 se incorporó al conjunto como 5 h 47 min.

## 24/11/2026 · Jerarquía de la portada y menú

**Petición:** centrar la pregunta en la primera pantalla, incluir debajo la explicación completa del proyecto y colocar las estadísticas a un lado. Mostrar en el menú solo títulos, sin números. No destacar el total del 20/10 ni acompañar los referentes con notas sobre su interacción.

**Decisión:** la portada presenta pregunta, explicación y datos estadísticos; el menú conserva los títulos de sección sin numeración y el total diario aparece con el mismo tratamiento que los demás.

## 24/11/2026 · Ubicación del reloj

**Petición:** hacer evidente dónde se selecciona la hora y colocar el reloj junto a la distribución horaria para que se entienda la relación con los resultados.

**Decisión:** mover el reloj a «Distribución horaria», encima de los filtros y la lista de registros, con una indicación directa de que al pulsar una hora se actualizan las aplicaciones y los registros de esa franja.


## 11/12/2026 · 15 DÍAS con todas las apps

**Petición:** añadir al gráfico de 15 DÍAS las aplicaciones que quedaban fuera de las tres principales.

**Decisión:** cada app restante (WhatsApp, Risk, Safari, Fotos) tiene su propio sector en el semicírculo, en tonos verdes, y aparece en una lista 2x2 bajo los tres bloques principales con su porcentaje. El resto de secciones no se ha tocado.

## 11/12/2026 · DIARIO: calendario y panel por día

**Petición:** rehacer #diario con un calendario de 7 columnas (lunes a domingo) con los 15 días registrados, una barra por día cuyo verde indica la intensidad de uso, y al pulsar un día un panel con una línea de tiempo tipo Gantt (una fila por app, barras según franja horaria).

**Decisión:** el calendario sustituye a la fila de 15 círculos. El panel es una ventana modal (hoja inferior en móvil) con fecha, total de uso del día (de dailyTotals), app más usada, tooltip en cada barra con app y horario exacto, flechas ← → para cambiar de día (también con el teclado) y botón × (o Esc) para cerrar. Colores solo verdes. La lógica está en renderDiary() de app.js y los estilos dentro de la propia sección #diario. Se elimina renderCalendar(). El resto de secciones no se ha tocado.

## 11/12/2026 · PATRONES: rueda de horas girable

**Petición:** rehacer #patrones imitando la referencia (arco fino con los números de hora en abanico, la hora seleccionada en grande y la app dominante al lado), con día medio calculado desde los 15 días y tres tarjetas por franja (mañana 6-13 h, tarde 14-20 h, noche 21-5 h).

**Decisión:** para cada hora se suman los minutos por app de los 15 días (las franjas de varias horas reparten sus minutos por igual entre las horas que abarcan) y el porcentaje es la parte de esa hora que se lleva la app dominante. La rueda gira con la rueda del ratón (solo con el cursor encima), arrastrando, con las flechas del teclado y al pulsar un número. Las horas sin registros (03 a 06) muestran "Sin registros". Las tarjetas de franja llevan la rueda a la hora con más uso de esa franja. Colores solo verdes. La lógica está en renderPatterns() de app.js (sustituye a renderClock) y los estilos dentro de la sección #patrones. El resto de secciones no se ha tocado.

## 11/12/2026 · Se elimina ADIVINA y se construye TU DÍA

**Petición:** eliminar el apartado #adivina y crear #tu-dia: el usuario construye su día de 24 horas y lo compara con el mío.

**Decisión:** se quitan la sección #adivina y su enlace del menú (queda 15 DÍAS · DIARIO · HORAS · PATRONES · TU DÍA · MEMORIA). En TU DÍA el usuario elige una app y pinta horas tocando o arrastrando (una app por hora; tocar una hora ya pintada con la misma app la borra; hay un modo Borrar). COMPARAR muestra dos anillos de 24 horas: exterior el del usuario (verdes más claros) e interior el mío (verdes oscuros), con la app dominante de cada hora tomada del mismo cálculo que PATRONES. Cuenta como coincidencia una hora con la misma app o una hora en la que ninguno de los dos usa el móvil (03 a 06 en mis datos); el resultado detalla ambas cifras. Las frases se generan con datos reales: cómo empieza el día cada uno (primera hora desde las 06:00 con app), la hora de más uso mía y la app con más diferencia de horas. REPETIR vacía todo. La lógica está en renderTuDia() de app.js y los estilos dentro de la sección. El resto de secciones no se ha tocado.

## 12/12/2026 · MEMORIA completa con menú propio

**Petición:** construir MEMORIA con un menú secundario que solo aparece dentro de ese apartado y con los bloques: pregunta de investigación, referentes, datos, narrativa, valores y tono.

**Decisión:** MEMORIA pasa a ser una sola sección (#memoria) con un menú sticky propio (PREGUNTA · REFERENTES · DATOS · NARRATIVA · VALORES · TONO) que resalta el bloque que se está leyendo; los bloques son div, no section, para no alterar el resaltado del menú principal. PREGUNTA: la pregunta de contexto.md centrada y la explicación del proyecto debajo, con cifras calculadas desde los datos. REFERENTES: los tres de contexto.md (What is Buddhism?, TimeMD, Apple) con sus capturas, más tres propuestos tras buscarlos (Dear Data, Feltron Annual Reports y The Pudding), cada uno con su botón a la web. DATOS: explicación de la fuente (Tiempo de uso, diario a mano), reproducción interactiva de la pantalla Tiempo de uso con los datos reales (día, hora y app) y gráfico simple de los 15 días sincronizado. NARRATIVA: style tile con tipografías, tamaños y colores leídos de la propia web, botones, moodboard (assets/moodboard/) y las cuatro preguntas en acordeón. VALORES: rueda tipo selector del iPhone. TONO: mezclador con cuatro faders que se fijan y se iluminan al llegar al tono (posiciones editables en el array channels de renderMemoria()). La lógica está en renderMemoria() de app.js y los estilos dentro de la sección. Los textos de ¿A quién va dirigida?, ¿Por qué lo estoy haciendo?, los valores y las posiciones del tono son borradores pendientes de que Jana los confirme. El resto de secciones no se ha tocado.

## 12/12/2026 · Ajustes de MEMORIA

**Petición:** referentes sin imágenes y sin los tres últimos; añadir títulos de paleta y botones; quitar la foto de VANTA; convertir las capturas de gráficos en bocetos y quitar el apartado de título.

**Decisión:** los referentes pasan a tarjetas de texto numeradas (se mantienen What is Buddhism?, TimeMD y Apple; se retiran Dear Data, Feltron y The Pudding, quedando un comentario en el HTML para añadir los nuevos). El style tile muestra ahora los rótulos PALETA DE COLORES y BOTONES. El moodboard sustituye las capturas copiadas por tres bocetos SVG propios (gráfico radial, línea de tiempo y rueda de horas), sin la imagen de VANTA ni la ficha de título; la carpeta assets/moodboard se elimina. Las capturas de assets/referentes ya no se usan en la web. Pendiente: incorporar la lista de nuevos referentes de Jana.
