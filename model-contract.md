# Editable model contract

The source lives in `assets/starter/models/<slug>/`. The build assembles the shared bundled Three.js foundation (`shared/three-engine-prefix.jsfrag`) and human-readable authored `lesson.jsfrag`. The fragments intentionally share one closure; neither fragment is a standalone JavaScript program. The original benchmark and paper demo use complete `lesson.js`. Edit the source, not generated `demo/`.

- `page.html`: lesson header, explanatory panels, controls, canvas containers, accessible labels, proof and prediction UI. Leave exactly one `<!--LESSON_SCRIPT-->` marker; shared assets are relative to generated models page.
- `MODEL_ID`: the model definition selected from the local `models` map. A scene may contain other unused model definitions inherited from the original template; changing only this ID is NOT a quality model conversion.
- `default()`, `controls`, `primary`: canonical parameters and their bounds, slider increments, primary draggable quantity.
- `values(state)`: source of truth; return mathematical points and computed measurements, including explicit states for undefined quantities.
- `data(state, guide)`: `bounds`, `faces`, `lines`, `points`, `labels` in the same planar coordinates as values. `track(state)` maps draggable positions to parameter values. `value(state)` selects the displayed measurement.
- `steps`, `formula(state, stage)`, `proof(state)`, `captions`, `at(t)`: explanation stages and deterministic auto-demonstration. Validate each stage and avoid claims that require conditions absent from the current state.
- Scene code builds real meshes from the same coordinates. Keep static terrain cached by relevant dimensions; rebuild dynamic objects only when the state changes. Geometry attributes must be typed arrays and indices finite/in range.
- Motion overlay paints transparent Canvas above the scene, `pointer-events:none`; project exact world points via the same camera as the scene. Tangent paths disappear for P inside, merge at P on the circle; never invent an intersection.
- Compatibility drawing must project the same state and labels; distinguish it from true WebGL. Ensure WebGL failure or a transparent/blank frame activates a useful visible view.

## Worked bridge example

A=(-4,-a), B=(6,w+b), P=(x,0), Q=(x,w). Bridge length w is fixed and perpendicular to banks. Translate A to A'=(-4,w-a); then AP=A'Q. For a,b,w>0, minimum = w+hypot(10,a+b) at x=-4+10a/(a+b). Verify both endpoints, all permitted slider values, and boundary conditions. The water, bridge deck, path highlight and labels move with P,Q; the houses and trees do not.

## Other reusable patterns

- Kite: area relationships and diagonal intersection, tangible paper workshop.
- Equal tangents: circular garden basin, two tangent paths, explicit absent/single/double tangent states.
- Cuboid net: exact rotation of six faces, preserve face areas and final net non-overlap; a Canvas projection, not WebGL.
- General drinks horse: reflection shortest path, the visual reference for terrain density and warm moving paths.
