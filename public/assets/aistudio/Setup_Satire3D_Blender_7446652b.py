"""
Setup_Satire3D_Blender.py
Skrip otomasi Blender (bpy) untuk menyiapkan scene animasi 3D clay/toy satir
vertikal 9:16 (1080x1920, 24 FPS) berdasarkan skill `dunia-ngonten-satire-3d`.

Cara pakai:
  blender --python Setup_Satire3D_Blender.py
atau tempel di tab Scripting Blender lalu klik Run Script.
"""

import math
import bpy


# ------------------------------------------------------------
# 1. Konfigurasi Kanvas & Render 9:16 @ 24 FPS
# ------------------------------------------------------------
FPS = 24
WIDTH = 1080
HEIGHT = 1920
DURATION_SEC = 84

CHAPTER_MARKERS = [
    (0.0, "01_Hook_Masalah_Ekstrem"),
    (7.0, "02_Eskalasi_1_Absurd"),
    (24.0, "03_Eskalasi_2_Sistem_Fiktif"),
    (43.0, "04_Eskalasi_3_Naik_Level"),
    (62.0, "05_Klimaks_Rapat_Tunjangan"),
    (74.0, "06_Punchline_Galaksi_CTA"),
]


def setup_scene():
    scene = bpy.context.scene
    scene.render.fps = FPS
    scene.render.resolution_x = WIDTH
    scene.render.resolution_y = HEIGHT
    scene.render.resolution_percentage = 100
    scene.frame_start = 1
    scene.frame_end = int(DURATION_SEC * FPS)

    # Gunakan EEVEE / Cycles sesuai versi Blender
    if "BLENDER_EEVEE_NEXT" in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items.keys():
        scene.render.engine = "BLENDER_EEVEE_NEXT"
    else:
        scene.render.engine = "BLENDER_EEVEE"

    scene.render.image_settings.file_format = "FFMPEG"
    scene.render.ffmpeg.format = "MPEG4"
    scene.render.ffmpeg.codec = "H264"
    scene.render.ffmpeg.constant_rate_factor = "HIGH"
    scene.render.ffmpeg.audio_codec = "AAC"
    scene.render.ffmpeg.audio_bitrate = 192

    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "Medium Contrast"

    # Bersihkan marker lama lalu tambahkan marker 6 babak Escalating Satire Loop
    scene.timeline_markers.clear()
    for sec, label in CHAPTER_MARKERS:
        frame_idx = int(sec * FPS) + 1
        scene.timeline_markers.new(name=label, frame=frame_idx)


# ------------------------------------------------------------
# 2. Helper Material Matte Clay / Toy
# ------------------------------------------------------------
def make_clay_material(name: str, rgba, roughness: float = 0.76, sss: float = 0.0):
    mat = bpy.data.materials.get(name) or bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = rgba
        bsdf.inputs["Roughness"].default_value = roughness
        if "Specular IOR Level" in bsdf.inputs:
            bsdf.inputs["Specular IOR Level"].default_value = 0.2
        if sss > 0 and "Subsurface Weight" in bsdf.inputs:
            bsdf.inputs["Subsurface Weight"].default_value = sss
    return mat


# ------------------------------------------------------------
# 3. Pencahayaan 3-Titik Lembut (Soft Matte Studio)
# ------------------------------------------------------------
def add_area_light(name: str, location, rotation_deg, energy: float, size: float, color):
    light_data = bpy.data.lights.new(name=name, type="AREA")
    light_data.energy = energy
    light_data.size = size
    light_data.color = color
    light_obj = bpy.data.objects.new(name=name, object_data=light_data)
    bpy.context.collection.objects.link(light_obj)
    light_obj.location = location
    light_obj.rotation_euler = tuple(math.radians(a) for a in rotation_deg)
    return light_obj


def setup_lighting_and_world():
    world = bpy.context.scene.world
    if world and world.use_nodes:
        bg = world.node_tree.nodes.get("Background")
        if bg:
            bg.inputs["Color"].default_value = (0.72, 0.80, 0.90, 1.0)
            bg.inputs["Strength"].default_value = 0.65

    add_area_light("Key_Light_Soft", (4.5, -5.0, 5.5), (55, 0, 38), 320, 4.5, (1.0, 0.96, 0.90))
    add_area_light("Fill_Light_Cool", (-4.8, -4.0, 3.8), (65, 0, -45), 140, 5.0, (0.86, 0.93, 1.0))
    add_area_light("Rim_Light_Clean", (0.0, 4.8, 4.2), (125, 0, 0), 190, 3.2, (1.0, 0.98, 0.92))


# ------------------------------------------------------------
# 4. Placeholder Panggung, Karakter Siluet & Kamera Vertikal
# ------------------------------------------------------------
def setup_stage_and_cameras():
    # Lantai pastel matte
    bpy.ops.mesh.primitive_plane_add(size=18, location=(0, 0, 0))
    floor = bpy.context.active_object
    floor.name = "Stage_Floor_Matte"
    floor.data.materials.append(make_clay_material("Mat_Floor_Cream", (0.88, 0.84, 0.78, 1.0), 0.85))

    # Placeholder karakter utama dengan jambul siluet ikonik
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.45, location=(0, 0, 1.55))
    head = bpy.context.active_object
    head.name = "Hero_Head_Placeholder"
    bpy.ops.object.shade_smooth()
    head.data.materials.append(make_clay_material("Mat_Skin_Warm", (0.78, 0.56, 0.42, 1.0), 0.68, sss=0.08))

    bpy.ops.mesh.primitive_cylinder_add(radius=0.34, depth=0.85, location=(0, 0, 0.92))
    torso = bpy.context.active_object
    torso.name = "Hero_Torso_Outfit_Stage1"
    torso.data.materials.append(make_clay_material("Mat_Outfit_Green", (0.24, 0.62, 0.31, 1.0), 0.78))

    # Kamera utama (50mm medium-wide untuk dialog & establishing)
    cam_data = bpy.data.cameras.new("Cam_Main_50mm")
    cam_data.lens = 50
    cam_obj = bpy.data.objects.new("Cam_Main_50mm", cam_data)
    bpy.context.collection.objects.link(cam_obj)
    cam_obj.location = (0.0, -5.2, 1.45)
    cam_obj.rotation_euler = (math.radians(88), 0, 0)
    bpy.context.scene.camera = cam_obj

    # Kamera close-up (80mm untuk reaksi & punchline)
    cu_data = bpy.data.cameras.new("Cam_Closeup_80mm")
    cu_data.lens = 80
    cu_obj = bpy.data.objects.new("Cam_Closeup_80mm", cu_data)
    bpy.context.collection.objects.link(cu_obj)
    cu_obj.location = (0.25, -3.1, 1.6)
    cu_obj.rotation_euler = (math.radians(89), 0, math.radians(4.5))


if __name__ == "__main__":
    setup_scene()
    setup_lighting_and_world()
    setup_stage_and_cameras()
    print("[dunia-ngonten-satire-3d] Scene 1080x1920 @ 24fps siap digunakan!")
