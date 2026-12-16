<h1 align="center">Ailun (Allan) Pei</h1>
<p align="center">
  <strong>Software Engineer · Backend Systems &amp; Interactive Graphics</strong><br>
  BS &amp; MS in Computer Science · Arizona State University
</p>
<p align="center">
  <a href="https://dollars7.github.io/"><strong>Explore my 3D portfolio</strong></a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/ailun-pei/"><strong>LinkedIn</strong></a>
</p>

I build order and inventory services with **Java, Spring Boot, MySQL, and Redis**. At ASU, I helped teach graphics programming. My side projects explore learning, sound, and light.

<details>
<summary><strong>What do a retried order update and a held note have in common?</strong></summary>

Both can look like a new event. In the order service, I check the event ID before processing a retry. I also check the current order state so a late update can't undo a newer one.

In my visualizer, there's no event ID. I compare the sound across frames. [This test](https://github.com/Dollars7/music-visualizer-studio/blob/main/src/audio/features/AudioFeatureExtractor.test.ts#L45-L58) feeds the detector silence, then two identical frames of a 1 kHz tone. Only the first tone frame should register a new note.

</details>

## Three projects to explore

<p align="center">
  <img src="./tests.svg" width="372" alt="Test cases in source. Shader Playground 38, NoteFlow Agent 13, Music Visualizer 11.">
  <img src="./languages.svg" width="372" alt="Application source by file size. TypeScript 66.2%, CSS 19.2%, JavaScript 11.8%, GLSL 1.7%, HTML 1.1%.">
</p>

### [NoteFlow Agent](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026) &nbsp;·&nbsp; Study planning

Choose **I got stuck** on a flashcard and see how your next session changes. A Firestore batch keeps the plan and its history in sync. Pub/Sub sends longer analysis jobs to a Cloud Run worker.

**[Try it without an account](https://note-flow-agent-hackathon-2026.vercel.app/)** · [Watch the walkthrough](https://www.youtube.com/watch?v=j2gfKoYyCZQ) · [Architecture](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026/blob/main/docs/architecture.png) · [Batched writes](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026/blob/main/hackathon-agent/agent.ts#L152-L168)

### [Music Visualizer Studio](https://github.com/Dollars7/music-visualizer-studio) &nbsp;·&nbsp; Sound in motion

Turn a song into a video without uploading it. In this React and TypeScript app, an AudioWorklet analyzes the sound off the UI thread while Canvas 2D draws the spectrum.

**[Run locally](https://github.com/Dollars7/music-visualizer-studio#quick-start)** · [Audio pipeline](https://github.com/Dollars7/music-visualizer-studio/blob/main/docs/ARCHITECTURE.md) · [Test a held note](https://github.com/Dollars7/music-visualizer-studio/blob/main/src/audio/features/AudioFeatureExtractor.test.ts#L45-L58)

### [WebGL Shader Playground](https://github.com/Dollars7/WebGL-Shader-Playground) &nbsp;·&nbsp; One shape, nine shaders

Switch from **Phong** to **Fresnel** and watch the rim light up. I split a single branching shader into nine GLSL files. You can compare them on the same mesh.

**[Play with the light](https://dollars7.github.io/WebGL-Shader-Playground/)** · [Fresnel shader](https://github.com/Dollars7/WebGL-Shader-Playground/blob/main/src/shaders/fresnel.frag#L15-L27) · [Geometry tests](https://github.com/Dollars7/WebGL-Shader-Playground/blob/main/src/geometry/Geometry.test.js)

---

**More work** &nbsp; [Original NoteFlow](https://github.com/Dollars7/NoteFlow) · [Mesh mapping in Python](https://github.com/Dollars7/Spherical-Conformal-Parameterization-of-3D-Meshes) · [UpsideDown gameplay](https://www.youtube.com/watch?v=Z3AwuDivoNo) · [Swift activity tracker](https://github.com/Dollars7/Daily-Activity-Monitoring-System)

<sub>[How the charts are built](https://github.com/Dollars7/Dollars7/blob/main/profile_stats.py) · Test definitions and app source bytes across these three repositories</sub>
