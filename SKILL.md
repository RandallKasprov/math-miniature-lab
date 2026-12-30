---
name: math-miniature-lab
description: Create or upgrade interactive mathematics lessons as handcrafted miniature 3D dioramas or exact Canvas projections, with draggable geometry, glowing animated paths, live formulas, and offline HTML deliverables. Use for creating mathematical model courseware, not for ordinary text-only exercises.
---
# Math Miniature Lab · AI数学实验室

Download and extract the [complete source project](AI-Math-Lab-v0.1.1-Source.zip) before invoking the skill. Its directory contains the scripts, original source and resources referenced below; this flat repository also contains the compiled web demo.

Use the user's chosen math problem and the visual benchmark in `general-drinks-horse.html`. If the demo is absent, run `python scripts/build.py` from this skill directory. Source and runtime are separate; the demo is a generated artifact.

1. **Prove and model the mathematics first.** Define units, point constraints, valid parameter domains, exact functions, special cases and independently derived expected answers. Each frame, label, numerical result and proof must use the same state. Ask for the problem only if it cannot be recovered; mark original examples as examples.
2. **Choose a physical metaphor.** Create a real scale diorama with a tabletop base, textured terrain, believable small objects, material/color separation, contact shadows, depth and a consistent camera. The original General Drinks Horse lesson is the visual benchmark, not a flat geometry diagram or PPT. Use the existing bridge, kite or tangent scenes as appropriate; for an abstract solid, the paper/cuboid projection may be clearer. Do not force an irrelevant landscape.
3. **Create an independent model.** See [model contract](model-contract.md). Copy the closest editable source with `python scripts/new_model.py --help`, or author a new model. A scaffold retains the old math and is not publishable until rewritten and verified. Edit model values, geometry, controls, proof stages, scene, fallback and HTML together. Never replace a working lesson until the new one passes.
4. **Animate meaning, not decoration.** Use exact projected mathematical segments; flowing gold highlights and pulsing draggable points should update in synchrony with the model. Label lengths/areas in real time, include view and auxiliary-line toggles, reset, prediction and exploration. A motion-off option and reduced-motion support are required. Cache static geometry; animation alone should not rebuild the scene.
5. **Build and verify.** Run `python scripts/build.py`. Run the relevant tests from [verification](verification.md), add independent mathematical checks for new topics, and test the actual controls in a browser when available. Force WebGL failure and check for visible, useful fallback. Never label synthetic renderer checks as GPU or device tests. Distinguish Blender design references from live interactive output.
6. **Deliver independent files.** Light index, individually loaded JS/HTML, shared assets, offline operation; no backend, external fonts/CDNs or user data. Do not include private assets or voice tracks. Voice-over is a separate production step: create or license narration independently and align it to the finished animation; never package a voice service key. Only create video or social graphics if requested; follow [production](production.md). Publication is a separate action.

The starter repository includes reusable scripts, sample sources and test harnesses. Prefer adapting them over rebuilding the entire engine. Report limitations plainly.
