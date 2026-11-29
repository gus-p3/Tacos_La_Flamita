/**
 * Google Apps Script para Taquería La Flamita
 *
 * Cómo instalarlo en tu Google Sheet:
 * 1. Abre tu hoja "Pedidos - Taquería La Flamita":
 *    https://docs.google.com/spreadsheets/d/1fP5sRO4VPEMfy47iITvIKo1v25IHoX7CdEwhMP9BPH0/edit
 * 2. Ve a: Extensiones -> Apps Script
 * 3. Borra el código de ejemplo y pega TODO este archivo.
 * 4. Guarda (Ctrl + S).
 * 5. Haz clic en: Implementar -> Nueva implementación
 *    - Tipo: Aplicación web
 *    - Ejecutar como: Yo (tu correo)
 *    - Quién tiene acceso: Cualquier persona
 * 6. Autoriza los permisos y copia la "URL de la aplicación web".
 * 7. Pega esa URL en config.js (campo APPS_SCRIPT_URL).
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Pedidos");
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    }

    var raw = e.postData && e.postData.contents ? e.postData.contents : "{}";
    var data = JSON.parse(raw);

    var fecha = Utilities.formatDate(new Date(), "America/Mexico_City", "dd/MM/yyyy HH:mm:ss");
    var nombre = (data.nombre || "").toString().trim();
    var comida = (data.comida || "Sin comida").toString().trim();
    var bebidas = (data.bebidas || "Sin bebida").toString().trim();
    var notas = (data.notas || "").toString().trim();
    var total = Number(data.total) || 0;

    if (!nombre) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: "error", message: "Falta el nombre." }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // Inserta siempre en la siguiente fila libre de las columnas A:H
    // (así no interfiere con el cuadro de Resumen en J1:K5).
    var lastRow = getLastOrderRow(sheet);
    var nextRow = lastRow + 1;

    sheet.getRange(nextRow, 1, 1, 8).setValues([[
      fecha,
      nombre,
      comida,
      bebidas,
      notas,
      total,
      "Pendiente",
      ""
    ]]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok", row: nextRow }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok", service: "Taquería La Flamita API" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getLastOrderRow(sheet) {
  var colB = sheet.getRange("B1:B").getValues();
  var last = 1;
  for (var i = colB.length - 1; i >= 0; i--) {
    if (colB[i][0] !== "" && colB[i][0] !== null) {
      last = i + 1;
      break;
    }
  }
  return last;
}
