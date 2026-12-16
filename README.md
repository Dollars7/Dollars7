<h1 align="center">Ailun (Allan) Pei</h1>
<p align="center"><strong>Software Engineer · Backend Systems & Interactive Graphics</strong><br>
BS & MS in Computer Science, Arizona State University</p>
<p align="center"><a href="https://www.linkedin.com/in/ailun-pei/"><strong>LinkedIn</strong></a> &nbsp; · &nbsp; <a href="https://dollars7.github.io/"><strong>Interactive portfolio</strong></a></p>

I build Java and Spring Boot services that keep orders and inventory in sync across online and retail stores. I use event IDs to catch duplicate updates and check order status to keep late messages from undoing newer changes.

Outside work, I build tools for studying, making music videos, and exploring how light behaves in 3D. I also helped teach graphics programming at Arizona State University.

## Selected projects

### [NoteFlow Agent](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026) · A study plan that learns from practice

Start with a goal and a set of notes. Try answering a few questions, then see how your answers change the next study session. The app keeps a history of plan changes and sends longer analyses to a background worker.

**[Watch the demo](https://www.youtube.com/watch?v=j2gfKoYyCZQ)** &nbsp;·&nbsp; [Architecture diagram](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026/blob/main/docs/architecture.png) &nbsp;·&nbsp; [Original NoteFlow](https://github.com/Dollars7/NoteFlow)

### [Music Visualizer Studio](https://github.com/Dollars7/music-visualizer-studio) · Turn a song into a video

Choose a local track and watch the animation react to its sound. Export a video with the original audio, all in your browser. Your music stays on your device.

**[How it works](https://github.com/Dollars7/music-visualizer-studio/blob/main/docs/ARCHITECTURE.md)** &nbsp;·&nbsp; [How I test sound detection](https://github.com/Dollars7/music-visualizer-studio/blob/main/src/audio/features/AudioFeatureExtractor.test.ts#L45-L58)

### [WebGL Shader Playground](https://github.com/Dollars7/WebGL-Shader-Playground) · One shape, nine ways to light it

Move the light and switch between chrome reflections, cartoon shading, and a hologram. Keeping the shape fixed makes it easy to see what each shader changes.

**[Try the live demo](https://dollars7.github.io/WebGL-Shader-Playground/)** &nbsp;·&nbsp; [Explore the shaders](https://github.com/Dollars7/WebGL-Shader-Playground/tree/main/src/shaders)

## Tools I use

| Area | Technologies |
| --- | --- |
| Backend & data | Java, Spring Boot, MySQL, Redis, AWS |
| Cloud projects | TypeScript, Cloud Run, Firestore, Pub/Sub |
| Interactive applications | React, Web Audio, Canvas 2D, WebGL, GLSL, Three.js |

<details>
<summary><strong>Engineering notes</strong> · How do I keep a study plan and its history in sync?</summary>

In NoteFlow Agent, I save the current plan and a new revision in one Firestore batch. If either write fails, neither change takes effect. Longer analyses run separately so the learner can start practicing.

[See the two writes](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026/blob/main/hackathon-agent/agent.ts#L152-L175) · [Follow a background job](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026/blob/main/hackathon-agent/background-worker.mjs#L28-L76)

</details>

<details>
<summary><strong>Engineering notes</strong> · How does the animation follow the music?</summary>

The browser’s analyser drives the frequency bars. An AudioWorklet measures the signal in overlapping 2,048-sample windows, advancing 1,024 samples at a time. The renderer uses those measurements to adjust the bars as each sound begins.

I separated the signal analysis from the browser player. To test the difference between a new note and a sustained one, I feed the extractor silence followed by two identical frames of a 1 kHz tone. Only the first tone frame should trigger an onset.

[Audio processing](https://github.com/Dollars7/music-visualizer-studio/blob/main/src/audio/worklets/audio-feature-processor.ts) · [Drawing the bars](https://github.com/Dollars7/music-visualizer-studio/blob/main/src/audio/VisualizerEngine.ts#L262-L296) · [Recording audio and video](https://github.com/Dollars7/music-visualizer-studio/blob/main/src/export/recordVisualization.ts#L45-L68)

</details>

**More work** &nbsp;·&nbsp; [3D portfolio](https://github.com/Dollars7/dollars7.github.io) &nbsp;·&nbsp; [Mesh parameterization](https://github.com/Dollars7/Spherical-Conformal-Parameterization-of-3D-Meshes) &nbsp;·&nbsp; [UpsideDown gameplay](https://www.youtube.com/watch?v=Z3AwuDivoNo) &nbsp;·&nbsp; [Daily Activity Monitor](https://github.com/Dollars7/Daily-Activity-Monitoring-System)
