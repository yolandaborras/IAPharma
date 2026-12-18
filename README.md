# Campus IA Pharma

Plataforma personal de formación del Programa Avanzado en IA para la Industria Farmacéutica. Es una web estática de una sola página, sin servidor ni base de datos.

## Contenido

Diez módulos (del 0 al 9) con 55 lecciones y esquemas, notas personales por lección, menú lateral plegable, tests de 20 preguntas que cambian en cada intento, avance bloqueado hasta aprobar, favoritos, glosario de más de 100 términos, bibliografía con fuentes oficiales y documentos en PDF por módulo, del curso completo y del glosario. Al completar los diez módulos se desbloquea un certificado de finalización personalizado con el nombre, los temas, las horas de estudio y la nota media, descargable en PDF (requiere conexión para cargar la biblioteca jsPDF desde cdnjs). El contenido refleja la normativa conocida a diciembre de 2026.

## Estructura

| Ruta | Qué contiene |
| --- | --- |
| `index.html` | La plataforma completa, lista para abrir o publicar |
| `logo-icon.png`, `logo-full.png` | Logotipo (modo oscuro) |
| `logo-icon-light.png`, `logo-full-light.png` | Logotipo (modo claro) |
| `pdf/` | Documentos en PDF |
| `src/` | Fuentes: estilos y estructura (`head2.html`), lógica (`app2.js`), módulos (`m0.js` a `m9.js`), ampliaciones (`x1.js` a `x8.js`), casos prácticos (`casos*.js`), glosario y bibliografía (`ref.js`), esquemas de las lecciones (`figs.js`) |
| `tools/build.sh` | Reconstruye `index.html` a partir de `src/` |
| `tools/generar_pdfs.py` | Regenera los PDF a partir de `src/` |

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta a un repositorio.
2. En el repositorio, ve a Settings › Pages, elige la rama `main` y la carpeta raíz, y guarda.
3. La plataforma quedará disponible en la dirección que indique GitHub Pages.

También puedes abrir `index.html` directamente en el navegador.

## Idiomas

El selector de la cabecera (ES, EN, CA, PT, IT, DE) cambia toda la plataforma de idioma: interfaz, lecciones, tests, glosario, ayuda, trabajo final, certificado y documentos PDF.

Dentro de Claude, la primera vez que eliges un idioma la plataforma lo prepara: Claude traduce todo el curso una sola vez y lo guarda en tu cuenta y en el navegador. A partir de ahí el cambio es instantáneo, y los PDF y el certificado se generan en ese idioma. Fuera de Claude (por ejemplo en GitHub Pages) se usa el traductor web de Google y los PDF se descargan en español.

## Progreso

Fuera de Claude, el progreso (lecciones leídas, tests, favoritos y tareas) se guarda en el almacenamiento local del navegador: es propio de cada navegador y dispositivo, y se pierde si se borran los datos del sitio.

## Editar el contenido

Modifica los archivos de `src/` y ejecuta:

```bash
bash tools/build.sh
python3 tools/generar_pdfs.py   # opcional, para actualizar los PDF
```

Cada módulo es un objeto con su `id`, título (`t`), descripción (`d`), lecciones (`l`, cada una con `id`, `t` y el HTML en `b`) y preguntas (`q`, con enunciado, cuatro opciones, índice de la correcta y razonamiento).

## Aviso

Material formativo de uso personal. No sustituye el asesoramiento legal o regulatorio. Comprueba siempre la versión vigente de las normas en las fuentes oficiales enlazadas en la bibliografía.

---

© 2026 NexoraX Campus IA Pharma. Todos los derechos reservados.
