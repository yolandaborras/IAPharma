#!/usr/bin/env bash
# Reconstruye index.html a partir de los archivos de src/. Ejecutar desde la raíz del repositorio.
set -e
cd "$(dirname "$0")/../src"
{ cat head2.html
  for f in m0 m1 m2 m3 m4 m5 m6 m7 m8 m9 x1 x2 x3 x4 x5 x6 x7 x8 casos1 casos2 casos3 casos_apply ref figs; do echo "<script>"; cat $f.js; echo "</script>"; done
  echo "<script>"; cat app2.js; echo "</script>"; echo "</body></html>"; } > ../index.html
echo "index.html generado"
