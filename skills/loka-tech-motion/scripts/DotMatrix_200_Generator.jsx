/**
 * DotMatrix_200_Generator.jsx
 * Script ExtendScript After Effects untuk membuat Grid Matriks 200-Kotak (20x10)
 * dengan kontrol Slider Persentase Lulus (Hijau) vs Gagal (Merah).
 */

(function () {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    alert("Buka atau pilih sebuah Composition terlebih dahulu.");
    return;
  }

  app.beginUndoGroup("Buat Matriks 200 Kotak");

  var ctrl = comp.layers.addNull();
  ctrl.name = "MATRIX_200_CONTROLLER";
  ctrl.property("Transform").property("Position").setValue([540, 840]);

  var passSlider = ctrl.property("Effects").addProperty("ADBE Slider Control");
  passSlider.name = "Persentase Lulus";
  passSlider.property("Slider").setValueAtTime(0, 0);
  passSlider.property("Slider").setValueAtTime(2.5, 55);

  var cols = 20;
  var rows = 10;
  var boxSize = 36;
  var gap = 8;
  var totalW = cols * boxSize + (cols - 1) * gap;
  var totalH = rows * boxSize + (rows - 1) * gap;

  var matrixLayer = comp.layers.addShape();
  matrixLayer.name = "DotMatrix_200_Grid";
  matrixLayer.parent = ctrl;
  matrixLayer.property("Transform").property("Position").setValue([0, 0]);

  for (var r = 0; r < rows; r++) {
    for (var c = 0; c < cols; c++) {
      var idx = r * cols + c + 1;
      var x = -totalW / 2 + boxSize / 2 + c * (boxSize + gap);
      var y = -totalH / 2 + boxSize / 2 + r * (boxSize + gap);

      var grp = matrixLayer.property("Contents").addProperty("ADBE Vector Group");
      grp.name = "Unit_" + idx;

      var rect = grp.property("Contents").addProperty("ADBE Vector Shape - Rect");
      rect.property("Size").setValue([boxSize, boxSize]);
      rect.property("Roundness").setValue(5);

      var fill = grp.property("Contents").addProperty("ADBE Vector Graphic - Fill");
      var colorExpr = [
        "var pct = thisComp.layer('MATRIX_200_CONTROLLER').effect('Persentase Lulus')('Slider');",
        "var activeUnits = Math.round(pct * 2);",
        "var isPass = ((" + idx + " * 7) % 100) < pct;",
        "if (" + idx + " > activeUnits) {",
        "  [0.14, 0.22, 0.34, 1];",
        "} else if (isPass) {",
        "  [0.13, 0.77, 0.37, 1];",
        "} else {",
        "  [0.95, 0.25, 0.37, 1];",
        "}"
      ].join("\n");
      fill.property("Color").expression = colorExpr;

      grp.property("Transform").property("Position").setValue([x, y]);
    }
  }

  app.endUndoGroup();
  alert("Matriks 200-kotak berhasil dibuat dengan kontrol slider 'Persentase Lulus'!");
})();
