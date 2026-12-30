# Math Miniature Lab | AI数学实验室

**Make geometry tangible.** Turn mathematical problems into interactive miniature dioramas: drag a point, watch the golden path move, observe live measurements, and discover why a theorem works.

把抽象的数学题做成可操作的微缩沙盘：不是 PPT，不是静态效果图。拖动红点、观察光线和数值实时变化，再理解公式与证明。

![Bridge example — independently rendered Blender design reference](bridge-blender-reference.jpg)
*造桥选址：Blender 独立三维设计参考，不是 HTML 实机截图。*

![Bridge motion — software Canvas fallback](bridge-canvas-fallback.gif)
*动态光效验收：兼容 Canvas 实际渲染，不代表 GPU 三维测试。*

## 试一下 / Quick start

Open the [interactive demo index](index.html) from a downloaded copy of the repository, or download and extract the [complete editable source project](AI-Math-Lab-v0.1.1-Source.zip) and double-click `demo/index.html` in Chrome or Edge. Each interactive lesson loads separately. No sign-in, database, CDN, cloud rendering or API key is required.

| Model | Mathematics | Implementation |
|---|---|---|
| 将军饮马 / Reflection shortest path | Reflection, triangle inequality | Original preserved bundled benchmark, Three.js |
| 造桥选址 / Bridge placement | Translation, fixed-width bridge | Three.js miniature + glow + compatibility drawing |
| 风筝模型 / Kite areas | Diagonals and area relations | Three.js miniature + glow + compatibility drawing |
| 切线长定理 / Equal tangents | Equal tangents, boundary cases | Three.js miniature + glow + compatibility drawing |
| 长方体展开 / Cuboid net | Exact face rotations and surface area | Canvas 3D-coordinate projection |

The original General Drinks Horse benchmark is preserved as a bundled implementation; the three new miniature scenes have readable authored lesson source split from the shared engine. The first release is a **five-example production kit**, not the full private courseware collection, and not a universal one-click geometry generator. It provides editable source and a repeatable method for an agent/developer to make new lessons correctly.

## Agent Skill

The root `SKILL.md` describes the workflow; the downloadable source archive includes the complete installable Skill, editable sources and scripts. Download and extract [the full source project](AI-Math-Lab-v0.1.1-Source.zip), then copy the extracted **entire math-miniature-lab folder** into your agent's supported skills directory (for Codex, typically `~/.codex/skills/math-miniature-lab/`). Do not copy only SKILL.md. Follow your agent's own skill discovery/installation instructions and restart/reload if necessary.

Example request:

> Use the math-miniature-lab skill to make a miniature garden demonstration of the equal tangents theorem. Make P draggable, preserve exact geometry and labels, animate meaningful paths, handle inside/on/outside cases, verify the math, and deliver offline HTML.

> 按《将军饮马》的视觉标准制作新的微缩数学沙盘，红点可拖动、金色光线流动、公式实时变化，保留独立 HTML 文件并验证数学与兼容视图。

## Rebuild and extend / 自己制作

Extract the source archive and run the following commands in the extracted math-miniature-lab folder. Python 3.9+ and Node.js are sufficient for building and syntax checks. The full test suite additionally needs `@napi-rs/canvas` (listed in package.json).

```bash
python scripts/build.py
node tests/check.cjs
npm install
npm test
```

Create a new editable scaffold using the closest scene:

```bash
python scripts/new_model.py orthogonal-path --id EX01 --title "New geometry lesson" --from-model bridge-placement
```

This copies the old lesson and marks the new index entry **unverified scaffold**. Implement the new mathematics and its scene in the copied source folder; remove the scaffold marker and update the manifest title only after passing your own tests. Modify `assets/starter/models.json` to register supported lessons. See [model contract](model-contract.md), [production guide](production.md) and [verification](verification.md).

### Optional offline media generation

For a procedural Blender reference, use the commands in the [production guide](production.md). Blender is optional. The preview is a separate design render and does not replace the interactive browser scene.

The cuboid paper demo includes a separate, silent video export script. With FFmpeg, Node and a CJK font installed, run `node scripts/render-cuboid-video.cjs`. It renders from the actual lesson state and exports a horizontal clip to `test-results/video/`. It neither publishes nor uses a voice provider.

## Audio and voice-over / 声音与独立配音

**Voice-over is a separate production step.** The open-source skill and demo generate the mathematical visuals, interactions, timed explanations and silent video export. They do not automatically generate or bundle a teacher's voice. Record your own narration or use a voice service whose license covers your intended public/commercial use, then align the narration to the proof stages and mix it into the rendered video. API keys, speaker credentials and licensed voice assets are not part of this repo. The optional browser speech synthesis in some demos depends on the device's available voices; it is not a ready-to-publish voice-over.

**声音需要单独配音。** 开源工程负责数学模型、交互动画、分步骤讲解和无声视频导出；正式视频旁白请另外录制或使用具有相应用途授权的语音服务，再按分镜时间线完成混音。不附带任何付费音色、私人录音或 API 密钥。部分课件的浏览器语音仅为可选辅助功能，不等于正式成片配音。

## Source archive layout

- `SKILL.md`: agent workflow and quality bar.
- `assets/starter/shared/`: reusable bundled Three.js foundation, licensed font and generated silent animation clock.
- `assets/starter/models/`: authored lesson source; HTML, JS and separate fragments.
- `scripts/`: local deterministic build, unverified scaffold creator, optional render.
- `references/`: math/scene contracts, QA, production process, reference Blender script.
- `demo/`: compiled offline examples; small index, independent scripts, shared resources.
- `tests/`: independent math checks, actual lesson script tests with a synthetic renderer, actual 2D pixel checks.
- `docs/`: source project preview and test record.

## Validation status

See [QA](QA.md). Synthetic 3D traversal and software Canvas tests do not substitute for real Chrome/Edge WebGL, mobile touch or performance testing. No claim of universal device compatibility is made.

## License

MIT for the original authored code and documentation (see LICENSE); Three.js MIT and the Ma Shan Zheng font SIL OFL 1.1 retain their separate notices in THIRD_PARTY_NOTICES.txt. The reusable data assets are original procedural examples; the 58-second silent clock contains no speech or music. No private audio, accounts, original exam scans or child data are distributed. Review the license and repository contents before your public release. Third-party dependencies installed by npm retain their own licenses.

## Distribution / 分发方式

The repository contains individual runnable demo HTML/JS files, shared assets, the skill overview, documentation, and the complete source archive. For a reproducible build and installation of the skill, extract the source archive. The examples in this repository use the refreshed AI数学实验室 branding.

**Full source / 完整源码：** [AI-Math-Lab-v0.1.1-Source.zip](AI-Math-Lab-v0.1.1-Source.zip)

**Web demo / 演示主页：** [index.html](index.html)

![Kite miniature — software Canvas compatibility preview](kite-canvas-preview.jpg)

![Equal tangents — software Canvas compatibility preview](tangent-canvas-verified.png)
