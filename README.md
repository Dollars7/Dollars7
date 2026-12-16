## Ailun (Allan) Pei · Software Engineer

I build **Java and Spring Boot** services that keep orders and inventory in sync across stores. I use event IDs to catch retries and check order status so late messages can’t overwrite newer updates.

At **Arizona State University**, I earned my BS and MS in computer science and helped teach graphics programming.

**[3D portfolio](https://dollars7.github.io/)** &nbsp; · &nbsp; [LinkedIn](https://www.linkedin.com/in/ailun-pei/) &nbsp; · &nbsp; [Engineering notes](#engineering-notes)

<p><a href="https://note-flow-agent-hackathon-2026.vercel.app/"><picture>
  <source media="(max-width: 620px), (min-width: 768px) and (max-width: 980px)" srcset="./noteflow-small.svg">
  <img width="100%" src="./noteflow.svg" alt="Try NoteFlow Agent. One Firestore batch saves the plan and its revision. Pub/Sub queues longer analyses for a worker.">
</picture></a></p>

<p><a href="https://dollars7.github.io/WebGL-Shader-Playground/"><picture>
  <source media="(max-width: 620px), (min-width: 768px) and (max-width: 980px)" srcset="./shaders-small.svg">
  <img width="100%" src="./shaders.svg" alt="Try WebGL Shader Playground. Compare Phong, Fresnel and toon shading on the same shape, with six more modes to explore.">
</picture></a></p>

<p><a href="https://github.com/Dollars7/music-visualizer-studio/blob/main/src/audio/features/AudioFeatureExtractor.test.ts#L45-L58"><picture>
  <source media="(max-width: 620px), (min-width: 768px) and (max-width: 980px)" srcset="./music-small.svg">
  <img width="100%" src="./music.svg" alt="Read the Music Visualizer Studio test. Of three frames, silence, a 1 kHz tone and the identical tone, only the middle frame triggers a new onset.">
</picture></a></p>

### Engineering notes

| Project | Design choice | Code |
| :--- | :--- | :--- |
| [**NoteFlow Agent**](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026) | Save the plan and its revision in one Firestore batch. Queue longer analyses so learners can start right away. | [Batch](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026/blob/main/hackathon-agent/agent.ts#L152-L168) · [Worker](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026/blob/main/hackathon-agent/background-worker.mjs#L27-L60) |
| [**WebGL Shader Playground**](https://github.com/Dollars7/WebGL-Shader-Playground) | Compare nine GLSL shaders on the same mesh. Test the geometry separately to catch invalid triangles. | [Shaders](https://github.com/Dollars7/WebGL-Shader-Playground/tree/main/src/shaders) · [Tests](https://github.com/Dollars7/WebGL-Shader-Playground/blob/main/src/geometry/Geometry.test.js#L35-L62) |
| [**Music Visualizer Studio**](https://github.com/Dollars7/music-visualizer-studio) | Analyze audio in an AudioWorklet so the UI thread can draw the spectrum with Canvas 2D. | [Worklet](https://github.com/Dollars7/music-visualizer-studio/blob/main/src/audio/worklets/audio-feature-processor.ts) · [Export](https://github.com/Dollars7/music-visualizer-studio/blob/main/src/export/recordVisualization.ts#L45-L68) |

<details>
<summary><strong>When is an event really new?</strong> &nbsp; Orders and audio</summary>

An order webhook can arrive twice. I use the event ID to recognize a retry and check the order state to catch older updates that arrive late.

A held note has no event ID. I compare the spectrum across frames. After silence, the [first frame of a 1 kHz tone](https://github.com/Dollars7/music-visualizer-studio/blob/main/src/audio/features/AudioFeatureExtractor.test.ts#L45-L58) triggers an onset. Repeating the frame produces zero spectral flux, so the detector stays quiet.

</details>

<details>
<summary><strong>Tests and languages</strong></summary>

December 2026 snapshot of test definitions and application source bytes in these three projects. [Counting method](https://github.com/Dollars7/Dollars7/blob/main/profile_stats.py)

<p align="center">
  <img src="./tests.svg" width="372" alt="38 test cases in Shader Playground, 13 in NoteFlow Agent and 11 in Music Visualizer.">
  <img src="./languages.svg" width="372" alt="Source by file size. TypeScript 66.2%, CSS 19.2%, JavaScript 11.8%, GLSL 1.7%, HTML 1.1%.">
</p>
</details>

<details>
<summary><strong>How the visuals work</strong></summary>

[Project cards](./cards.mjs) · The NoteFlow diagram traces two paths through the system. The lighting study evaluates the shader equations on a sphere. The audio plots show 144 samples from each test frame.

[Signal and Orbit](./motion.cjs) · Two code-generated loops. A pixel snake follows a wave in one and moves in front of and behind a rim-lit sphere in the other.

</details>

**More work** &nbsp; [3D mesh mapping](https://github.com/Dollars7/Spherical-Conformal-Parameterization-of-3D-Meshes) · [Swift activity tracker](https://github.com/Dollars7/Daily-Activity-Monitoring-System) · [UpsideDown gameplay](https://www.youtube.com/watch?v=Z3AwuDivoNo)

<p align="center">
  <a href="https://gist.github.com/Dollars7/1c63a034ae7cda3bba5b5f2aca992efb"><img src="./signal.gif" width="49%" alt="Signal. A blue pixel snake follows the peaks of a wave."></a>
  <a href="https://gist.github.com/Dollars7/be9ae2168e07d6630d15b9d355c301c3"><img src="./orbit.gif" width="49%" alt="Orbit. A blue pixel snake winds around a rim-lit sphere."></a>
</p>
