/**
 * Setup_LokaTech_Comp.jsx
 * Script Otomasi Adobe After Effects untuk Membangun Kanvas Tech-Explainer 9:16
 * Cara pakai: File > Scripts > Run Script File...
 */

(function () {
  app.beginUndoGroup("Setup Loka Tech-Explainer Comp");

  var bpmInput = prompt("Masukkan tempo musik (BPM):", "120");
  var bpm = parseFloat(bpmInput) || 120;
  var durationInput = prompt("Masukkan durasi video (detik):", "43");
  var durationSec = parseFloat(durationInput) || 43;
  var fps = 60;

  var compName = "Loka_Tech_9x16_" + bpm + "BPM";
  var comp = app.project.items.addComp(compName, 1080, 1920, 1, durationSec, fps);
  comp.openInViewer();

  // 1. Latar Belakang Navy Gelap (#091322)
  var bgSolid = comp.layers.addSolid([0.035, 0.075, 0.133], "BG_Navy_Base", 1080, 1920, 1);
  bgSolid.locked = true;

  // 2. Radial Glow Biru (#112A4A) di bagian atas
  var glowLayer = comp.layers.addShape();
  glowLayer.name = "BG_Radial_Glow";
  var glowGroup = glowLayer.property("Contents").addProperty("ADBE Vector Group");
  var ellipse = glowGroup.property("Contents").addProperty("ADBE Vector Shape - Ellipse");
  ellipse.property("Size").setValue([1200, 1200]);
  var fill = glowGroup.property("Contents").addProperty("ADBE Vector Graphic - Fill");
  fill.property("Color").setValue([0.09, 0.24, 0.42]);
  glowLayer.property("Transform").property("Position").setValue([540, 420]);
  glowLayer.property("Transform").property("Opacity").setValue(45);
  var blur = glowLayer.property("Effects").addProperty("ADBE Gaussian Blur 2");
  blur.property("Blurriness").setValue(280);
  glowLayer.locked = true;

  // 3. Grid Blueprint 48px
  var gridLayer = comp.layers.addSolid([0.22, 0.74, 0.97], "BG_Blueprint_Grid", 1080, 1920, 1);
  var gridFx = gridLayer.property("Effects").addProperty("ADBE Grid");
  gridFx.property("Size From").setValue(2); // Width & Height Sliders
  gridFx.property("Width").setValue(48);
  gridFx.property("Height").setValue(48);
  gridFx.property("Border").setValue(1.5);
  gridFx.property("Color").setValue([0.22, 0.74, 0.97, 1]);
  gridLayer.property("Transform").property("Opacity").setValue(7);
  gridLayer.locked = true;

  // 4. Layer Panduan Safe Zone TikTok / Reels
  var safeZone = comp.layers.addShape();
  safeZone.name = "GUIDE_SafeZone_TikTok (Non-Render)";
  safeZone.guideLayer = true;
  var safeGroup = safeZone.property("Contents").addProperty("ADBE Vector Group");
  var rect = safeGroup.property("Contents").addProperty("ADBE Vector Shape - Rect");
  rect.property("Size").setValue([860, 1260]);
  var stroke = safeGroup.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
  stroke.property("Color").setValue([0.98, 0.8, 0.08]);
  stroke.property("Stroke Width").setValue(2);
  safeZone.property("Transform").property("Position").setValue([490, 810]);
  safeZone.locked = true;

  // 5. Null Controller & Beat Markers otomatis sesuai BPM
  var beatNull = comp.layers.addNull();
  beatNull.name = "BEAT_MASTER_" + bpm + "BPM";
  var beatDur = 60 / bpm;
  var markerProp = beatNull.property("Marker");
  var totalBeats = Math.floor(durationSec / beatDur);

  for (var i = 0; i <= totalBeats; i++) {
    var t = i * beatDur;
    var beatInBar = (i % 4) + 1;
    var barNum = Math.floor(i / 4) + 1;
    var label = beatInBar === 1 ? "BAR " + barNum + " [DOWNBEAT]" : "Beat " + beatInBar;
    var mv = new MarkerValue(label);
    mv.label = beatInBar === 1 ? 9 : 3; // Merah/Kuning untuk Downbeat, Aqua untuk ketukan lain
    markerProp.setValueAtTime(t, mv);
  }

  app.endUndoGroup();
  alert("Komposisi '" + compName + "' berhasil dibuat dengan " + totalBeats + " marker ketukan!");
})();
