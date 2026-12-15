# Allan Pei

**Backend Software Engineer** · `Java` `Spring Boot` `MySQL` `Redis` `AWS`

[LinkedIn](https://www.linkedin.com/in/ailun-pei/) · [Space Capsule Portfolio](https://dollars7.github.io/) · [Email](mailto:dollars7allen@gmail.com)

At **Polainco**, I build services that keep orders and inventory in sync across TikTok Shop, web, and retail. My webhook handlers use event IDs to catch retries and check order status changes so late updates can’t undo newer ones.

I studied ceramic sculpture before earning my BS and MS in computer science at **Arizona State University**. In my [WebGL playground](https://dollars7.github.io/WebGL-Shader-Playground/), switch from **Clay** to **Ceramic** to see how a few lines of GLSL change the way a surface catches light.

## Selected projects

| Project | What it does | Inside the code |
| :--- | :--- | :--- |
| [**NoteFlow Agent**](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026) | Revises a study plan based on what the learner recalls. Pub/Sub sends longer analyses to a Cloud Run worker. | [Background worker](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026/blob/f9d04a01ea4df397948e1057739fc87081197e0d/hackathon-agent/background-worker.mjs#L28-L66) |
| [**Music Visualizer Studio**](https://github.com/Dollars7/music-visualizer-studio) | Uses `AudioWorklet` to analyze local audio off the UI thread and `MediaRecorder` to export the animation with sound. | [Audio analysis](https://github.com/Dollars7/music-visualizer-studio/blob/81f6e79cf47637f1e67ff039b5d88bf5622b593c/src/audio/worklets/audio-feature-processor.ts#L22-L96) · [Video export](https://github.com/Dollars7/music-visualizer-studio/blob/81f6e79cf47637f1e67ff039b5d88bf5622b593c/src/export/recordVisualization.ts#L53-L68) |
| [**WebGL Shader Playground**](https://github.com/Dollars7/WebGL-Shader-Playground) | Compares nine GLSL shading models on the same mesh with interactive lighting controls. | [Shader presets](https://github.com/Dollars7/WebGL-Shader-Playground/blob/24287de9cd069a3b7ea74f981304a0c2c0d060aa/src/core/ShaderManager.js#L21-L41) |
| [**Space Capsule**](https://github.com/Dollars7/dollars7.github.io) | Presents my projects on an animated screen inside a Three.js space capsule. | [Canvas texture](https://github.com/Dollars7/dollars7.github.io/blob/cfd657965ee45f0bcf1bbd58a0616b7d892b6d12/index.html#L1743-L1767) |

## Code notes

<details open>
<summary><strong>NoteFlow Agent · How do I keep a history of plan changes?</strong></summary>

The next session reads the current plan. To preserve its history, I update that document and create a separate revision in the same Firestore batch. Both writes succeed or fail together.

```ts
const batch = firestore.batch();
batch.set(currentRef, payload, {merge: true});
batch.create(versionRef, payload);
await batch.commit();
```

[Read the persistence code](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026/blob/f9d04a01ea4df397948e1057739fc87081197e0d/hackathon-agent/agent.ts#L152-L175)

</details>

<details>
<summary><strong>Music Visualizer Studio · How do I test onset detection?</strong></summary>

I feed the analyzer silence followed by two identical frames of a 1 kHz tone. The first frame should trigger an onset. The steady second frame should not trigger another one.

[See the test case](https://github.com/Dollars7/music-visualizer-studio/blob/81f6e79cf47637f1e67ff039b5d88bf5622b593c/src/audio/features/AudioFeatureExtractor.test.ts#L45-L57)

</details>

<details>
<summary><strong>WebGL · What makes the ceramic surface look glazed?</strong></summary>

The clay shader uses ambient and diffuse light. The ceramic shader adds a specular highlight that changes with the viewing angle.

```diff
- gl_FragColor = vec4(toneMap(ambient + diffuse), 1.0);
+ gl_FragColor = vec4(toneMap(ambient + diffuse + specular), 1.0);
```

[Clay shader](https://github.com/Dollars7/WebGL-Shader-Playground/blob/24287de9cd069a3b7ea74f981304a0c2c0d060aa/src/shaders/clay.frag#L15-L22) · [Ceramic shader](https://github.com/Dollars7/WebGL-Shader-Playground/blob/24287de9cd069a3b7ea74f981304a0c2c0d060aa/src/shaders/ceramic.frag#L15-L33)

</details>

## More work

- [NoteFlow](https://github.com/Dollars7/NoteFlow) · The original Markdown study app. Its [ranking function](https://github.com/Dollars7/NoteFlow/blob/85759e99b52e8c51ecbd834e8a0f329000d139f7/lib/flow-engine.ts#L279-L330) chooses what to review next.
- [Spherical mesh parameterization](https://github.com/Dollars7/Spherical-Conformal-Parameterization-of-3D-Meshes) · A Python pipeline that maps a closed genus-zero mesh to a sphere by minimizing harmonic energy.
- [UpsideDown](https://www.youtube.com/watch?v=Z3AwuDivoNo) · Gameplay video of my GameMaker platformer. Switch between light and dark versions of a level to solve puzzles.
- [Daily Activity Monitor](https://github.com/Dollars7/Daily-Activity-Monitoring-System) · A SwiftUI app for logging activity and summarizing it over a date range.
