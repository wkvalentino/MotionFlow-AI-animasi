/**
 * Setup_AICamp_9x16_Promo.jsx
 * Preset Struktur Aset Studio After Effects untuk Video Promosi AI Camp 9:16
 * Fokus Transisi: "100% GRATIS", "Konversi 20 SKS", "Siap Kerja"
 * Plus Pre-Comp Brand Identity Terkunci untuk Logo DBS Foundation & Dicoding
 * Cara pakai: File > Scripts > Run Script File...
 */

(function () {
  app.beginUndoGroup("Setup Preset AI Camp Promo 9x16");

  var bpmInput = prompt("Masukkan tempo musik (BPM):", "120");
  var bpm = parseFloat(bpmInput) || 120;
  var durationInput = prompt("Masukkan durasi video promosi (detik):", "65");
  var durationSec = parseFloat(durationInput) || 65;
  var fps = 60;

  // 1. Buat Struktur Folder Proyek Rapi di Panel Project
  var rootFolder = app.project.items.addFolder("AI_CAMP_PROMO_9x16");
  var fComps = app.project.items.addFolder("01_Main_Comps");
  var fPreComps = app.project.items.addFolder("02_PreComps");
  var fBrand = app.project.items.addFolder("03_Brand_Logos_DBS_Dicoding");
  var fAudio = app.project.items.addFolder("04_Audio_VO_MiniMax_BGM");
  var fAssets = app.project.items.addFolder("05_Assets_Mascot_UI");

  fComps.parentFolder = rootFolder;
  fPreComps.parentFolder = rootFolder;
  fBrand.parentFolder = rootFolder;
  fAudio.parentFolder = rootFolder;
  fAssets.parentFolder = rootFolder;

  // 2. Pre-Comp Brand Identity Header (DBS Foundation + Dicoding)
  var brandComp = app.project.items.addComp(
    "PC_Brand_Header_DBS_Dicoding",
    1080,
    240,
    1,
    durationSec,
    fps
  );
  brandComp.parentFolder = fPreComps;

  // Backing strip halus agar kontras logo terjaga di atas grid
  var brandBacking = brandComp.layers.addShape();
  brandBacking.name = "BG_Brand_Backing_SafeStrip";
  var backGrp = brandBacking.property("Contents").addProperty("ADBE Vector Group");
  var backRect = backGrp.property("Contents").addProperty("ADBE Vector Shape - Rect");
  backRect.property("Size").setValue([720, 96]);
  backRect.property("Roundness").setValue(20);
  var backFill = backGrp.property("Contents").addProperty("ADBE Vector Graphic - Fill");
  backFill.property("Color").setValue([0.035, 0.075, 0.133]);
  var backStroke = backGrp.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
  backStroke.property("Color").setValue([0.97, 0.98, 0.99]);
  backStroke.property("Stroke Width").setValue(1.5);
  brandBacking.property("Transform").property("Position").setValue([540, 120]);
  brandBacking.property("Transform").property("Opacity").setValue(88);

  // Garis pemisah vertikal tengah Co-Branding
  var divider = brandComp.layers.addShape();
  divider.name = "BRAND_Divider_1px";
  var divGrp = divider.property("Contents").addProperty("ADBE Vector Group");
  var divRect = divGrp.property("Contents").addProperty("ADBE Vector Shape - Rect");
  divRect.property("Size").setValue([2, 46]);
  var divFill = divGrp.property("Contents").addProperty("ADBE Vector Graphic - Fill");
  divFill.property("Color").setValue([0.97, 0.98, 0.99]);
  divider.property("Transform").property("Position").setValue([540, 120]);
  divider.property("Transform").property("Opacity").setValue(30);

  // Panduan slot logo kiri: DBS Foundation
  var dbsGuide = brandComp.layers.addText("DBS FOUNDATION LOGO (.AI/.SVG)\nMax H: 46px | Clear Space >= 24px");
  dbsGuide.name = "GUIDE_PUT_DBS_FOUNDATION_HERE (Non-Render)";
  dbsGuide.guideLayer = true;
  var dbsDoc = dbsGuide.property("Source Text").value;
  dbsDoc.fontSize = 18;
  dbsDoc.fillColor = [0.98, 0.8, 0.08];
  dbsDoc.justification = ParagraphJustification.CENTER_JUSTIFY;
  dbsGuide.property("Source Text").setValue(dbsDoc);
  dbsGuide.property("Transform").property("Position").setValue([370, 114]);

  // Panduan slot logo kanan: Dicoding
  var dicodingGuide = brandComp.layers.addText("DICODING LOGO (.AI/.SVG)\nMax H: 46px | Clear Space >= 24px");
  dicodingGuide.name = "GUIDE_PUT_DICODING_HERE (Non-Render)";
  dicodingGuide.guideLayer = true;
  var dicDoc = dicodingGuide.property("Source Text").value;
  dicDoc.fontSize = 18;
  dicDoc.fillColor = [0.22, 0.74, 0.97];
  dicDoc.justification = ParagraphJustification.CENTER_JUSTIFY;
  dicodingGuide.property("Source Text").setValue(dicDoc);
  dicodingGuide.property("Transform").property("Position").setValue([710, 114]);

  // 3. Komposisi Utama 9:16 (1080x1920 @ 60fps)
  var compName = "AICamp_Promo_9x16_" + bpm + "BPM";
  var comp = app.project.items.addComp(compName, 1080, 1920, 1, durationSec, fps);
  comp.parentFolder = fComps;
  comp.openInViewer();

  // Layer 14: Base Navy Solid (#091322)
  var bgSolid = comp.layers.addSolid([0.035, 0.075, 0.133], "14_BG_Navy_Base", 1080, 1920, 1);
  bgSolid.locked = true;

  // Layer 13: Grid Blueprint 48px
  var gridLayer = comp.layers.addSolid([0.22, 0.74, 0.97], "13_BG_Blueprint_Grid_48px", 1080, 1920, 1);
  var gridFx = gridLayer.property("Effects").addProperty("ADBE Grid");
  gridFx.property("Size From").setValue(2);
  gridFx.property("Width").setValue(48);
  gridFx.property("Height").setValue(48);
  gridFx.property("Border").setValue(1.5);
  gridFx.property("Color").setValue([0.22, 0.74, 0.97, 1]);
  gridLayer.property("Transform").property("Opacity").setValue(7);
  gridLayer.locked = true;

  // Helper bikin Hero Text dengan transisi dinamis
  var overshootExpr = [
    "amp = 0.065; freq = 3.4; decay = 7.5; n = 0;",
    "if (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) { n--; } }",
    "if (n == 0) { t = 0; } else { t = time - key(n).time; }",
    "if (n > 0 && t < 1) { v = velocityAtTime(key(n).time - thisComp.frameDuration / 10); value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t); } else { value; }"
  ].join("\n");

  // Layer 07: Hero Text 3 — "Siap Kerja" (00:38 - 00:52)
  var txtSiapKerja = comp.layers.addText("SIAP KERJA");
  txtSiapKerja.name = "07_TXT_Hero_Siap_Kerja";
  var skDoc = txtSiapKerja.property("Source Text").value;
  skDoc.fontSize = 112;
  skDoc.fillColor = [0.22, 0.74, 0.97];
  skDoc.justification = ParagraphJustification.CENTER_JUSTIFY;
  txtSiapKerja.property("Source Text").setValue(skDoc);
  txtSiapKerja.startTime = 38;
  txtSiapKerja.outPoint = 52;
  var skPos = txtSiapKerja.property("Transform").property("Position");
  skPos.setValueAtTime(38, [540, 960]);
  skPos.setValueAtTime(38.2, [540, 820]);
  txtSiapKerja.property("Transform").property("Scale").setValueAtTime(38, [70, 70]);
  txtSiapKerja.property("Transform").property("Scale").setValueAtTime(38.18, [100, 100]);
  txtSiapKerja.property("Transform").property("Scale").expression = overshootExpr;
  txtSiapKerja.motionBlur = true;

  // Layer 06: Hero Text 2 — "Konversi 20 SKS" (00:22 - 00:38)
  var txtSks = comp.layers.addText("KONVERSI 20 SKS");
  txtSks.name = "06_TXT_Hero_Konversi_20_SKS";
  var sksDoc = txtSks.property("Source Text").value;
  sksDoc.fontSize = 98;
  sksDoc.fillColor = [0.13, 0.77, 0.37];
  sksDoc.justification = ParagraphJustification.CENTER_JUSTIFY;
  txtSks.property("Source Text").setValue(sksDoc);
  txtSks.startTime = 22;
  txtSks.outPoint = 38;
  var sksPos = txtSks.property("Transform").property("Position");
  sksPos.setValueAtTime(22, [-420, 820]);
  sksPos.setValueAtTime(22.18, [540, 820]);
  sksPos.setValueAtTime(37.82, [540, 820]);
  sksPos.setValueAtTime(38, [1520, 820]);
  sksPos.expression = overshootExpr;
  txtSks.motionBlur = true;

  // Layer 05: Hero Text 1 — "100% GRATIS" (00:08 - 00:22)
  var txtGratis = comp.layers.addText("100% GRATIS");
  txtGratis.name = "05_TXT_Hero_100Persen_GRATIS";
  var grDoc = txtGratis.property("Source Text").value;
  grDoc.fontSize = 116;
  grDoc.fillColor = [0.98, 0.8, 0.08];
  grDoc.justification = ParagraphJustification.CENTER_JUSTIFY;
  txtGratis.property("Source Text").setValue(grDoc);
  txtGratis.startTime = 8;
  txtGratis.outPoint = 22;
  txtGratis.property("Transform").property("Position").setValue([540, 820]);
  var grScale = txtGratis.property("Transform").property("Scale");
  grScale.setValueAtTime(8, [165, 165]);
  grScale.setValueAtTime(8.14, [100, 100]);
  grScale.expression = overshootExpr;
  txtGratis.motionBlur = true;

  // Layer 04: Null Beat Master & BPM Markers
  var beatNull = comp.layers.addNull();
  beatNull.name = "04_CTL_Beat_Master_" + bpm + "BPM";
  var beatDur = 60 / bpm;
  var markerProp = beatNull.property("Marker");
  var totalBeats = Math.floor(durationSec / beatDur);
  for (var i = 0; i <= totalBeats; i++) {
    var t = i * beatDur;
    var beatInBar = (i % 4) + 1;
    var barNum = Math.floor(i / 4) + 1;
    var label = beatInBar === 1 ? "BAR " + barNum + " [DOWNBEAT]" : "Beat " + beatInBar;
    var mv = new MarkerValue(label);
    mv.label = beatInBar === 1 ? 9 : 3;
    markerProp.setValueAtTime(t, mv);
  }

  // Layer 03: Adjustment Layer untuk Transisi Whip/Motion Blur (DI BAWAH LOGO)
  var adjTrans = comp.layers.addSolid([1, 1, 1], "03_ADJ_Whip_Transition_MotionBlur", 1080, 1920, 1);
  adjTrans.adjustmentLayer = true;
  var dirBlur = adjTrans.property("Effects").addProperty("ADBE Motion Blur");
  dirBlur.property("Direction").setValue(90);
  var blurLen = dirBlur.property("Blur Length");
  blurLen.setValueAtTime(21.85, 0);
  blurLen.setValueAtTime(22.0, 32);
  blurLen.setValueAtTime(22.2, 0);
  blurLen.setValueAtTime(37.85, 0);
  blurLen.setValueAtTime(38.0, 32);
  blurLen.setValueAtTime(38.2, 0);

  // Layer 02: Brand Identity Header DI ATAS Adjustment Layer agar logo tetap tajam & stabil
  var brandLayer = comp.layers.add(brandComp);
  brandLayer.name = "02_BRAND_Header_DBS_Dicoding (LOCKED_TOP)";
  brandLayer.property("Transform").property("Position").setValue([540, 152]);
  brandLayer.locked = true;

  // Layer 01: Panduan Safe Zone Reels / TikTok (Non-Render)
  var safeZone = comp.layers.addShape();
  safeZone.name = "01_GUIDE_SafeZone_Reels_TikTok (Non-Render)";
  safeZone.guideLayer = true;
  var safeGroup = safeZone.property("Contents").addProperty("ADBE Vector Group");
  var rect = safeGroup.property("Contents").addProperty("ADBE Vector Shape - Rect");
  rect.property("Size").setValue([860, 1260]);
  var stroke = safeGroup.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
  stroke.property("Color").setValue([0.98, 0.8, 0.08]);
  stroke.property("Stroke Width").setValue(2);
  safeZone.property("Transform").property("Position").setValue([490, 810]);
  safeZone.locked = true;

  comp.motionBlur = true;
  app.endUndoGroup();
  alert(
    "Preset Studio AI Camp 9:16 berhasil dibuat!\n" +
    "- Buka Pre-Comp 'PC_Brand_Header_DBS_Dicoding' untuk memasukkan vektor logo DBS Foundation & Dicoding.\n" +
    "- Layer logo dikunci di Layer 02 agar bebas dari Motion Blur & Camera Shake."
  );
})();
