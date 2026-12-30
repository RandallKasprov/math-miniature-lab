# Visual production

Use an actual miniature design, not a presentation graphic: diorama base, wholistic composition, material variation, small elements sized to establish scale, clear labels and soft contact shadows. Keep mathematics visually dominant. The baseline shows a river, clustered trees, model buildings/horse and golden traveling light. Avoid scattering gratuitous objects across the math area.

1. Sketch an isometric composition; prove the model and identify draggable points.
2. Build reusable low-poly props and procedural textures. Keep scene coordinates separate from screen coordinates. For WebGL draw mesh paths, then project exact points to an independent glow/label layer. Keep arrows, point pulses and highlights purposeful and readable.
3. Use a Blender design reference if visual iteration is useful. `bridge-production/render_merged.py` is the original procedural example; run ONLY in a fresh background factory-startup session because the script clears its scene:
   `blender -b --factory-startup -P references/bridge-production/render_merged.py`
   It creates its own .blend and PNG beside the script. Rename outputs or use a copied folder for experiments. It needs Blender's bpy, not Python alone. The Blender image is a separate scene design reference, not a screenshot of HTML.
4. For a short video, set a deterministic timeline and render frames from the actual lesson or a matching authored Blender animation. Preserve the movement of mathematical lines/points, reveal one proof step at a time, use platform-specific aspect ratios (e.g. 9:16 and 16:9), readable titles and a precise answer. Use only original/licensed audio or silence; captions are enough for a silent preview. Check frame continuity, target duration and full video decoding. Avoid implying that a static reference image is a working interactive model.

`bridge-production/premium_scene.js` is an isolated, readable fragment of the original scenery building logic for inspection; the complete compiled source resides in the bridge lesson. The split project includes no third-party voice samples, account data or private files.
