/*
 * Guarda cada confirmación de asistencia (RSVP) en la hoja de Google Sheets:
 * https://docs.google.com/spreadsheets/d/1XWjEiICi8x9rGCFOmUzSr-BPjN5rSbXpd4hO-wEu2LI/edit
 *
 * CÓMO INSTALARLO (una sola vez, 2 minutos):
 * 1. Abre esa hoja de cálculo.
 * 2. Menú "Extensiones" → "Apps Script".
 * 3. Borra el código de ejemplo que aparece y pega TODO este archivo.
 * 4. Arriba a la derecha, botón "Implementar" → "Nueva implementación".
 * 5. En "Tipo", elige el ícono de engranaje y selecciona "Aplicación web".
 * 6. "Ejecutar como": Yo (tu cuenta). "Quién tiene acceso": Cualquier usuario.
 * 7. Clic en "Implementar". Google pedirá autorizar permisos: acepta (es tu
 *    propia hoja, el aviso de "app no verificada" es normal para scripts
 *    personales — clic en "Avanzado" → "Ir a (nombre del proyecto)").
 * 8. Copia la URL que termine en "/exec" que te entrega.
 * 9. Pega esa URL como valor de CFG.sheets en web/index.html.
 *
 * Si alguna vez cambias este código, hay que volver a "Implementar" →
 * "Gestionar implementaciones" → editar (lápiz) → "Nueva versión" → Implementar,
 * para que el cambio quede activo en la misma URL.
 */
function doPost(e) {
  var hoja = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  if (hoja.getLastRow() === 0) {
    hoja.appendRow(["Fecha", "Nombre", "Cuántos van", "Mensaje"]);
  }

  var p = e.parameter || {};
  hoja.appendRow([
    new Date(),
    p.nombre || "",
    p.cuantos || "",
    p.nota || ""
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
