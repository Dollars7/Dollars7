<h1 align="center"><samp>allan@tempe:~$ whoami ▍</samp></h1>

<p align="center">
  <a href="#projects"><kbd>cd projects</kbd></a> &nbsp;
  <a href="https://dollars7.github.io/"><kbd>./portfolio</kbd></a> &nbsp;
  <a href="https://www.linkedin.com/in/ailun-pei/"><kbd>./linkedin</kbd></a> &nbsp;
  <a href="mailto:dollars7allen@gmail.com"><kbd>./email</kbd></a>
</p>

```bash
name="Ailun (Allan) Pei"
role="Backend Software Engineer"
backend=(Java "Spring Boot" MySQL Redis AWS)
lab=(WebGL GLSL "Web Audio" MonoGame)
```

I build Java services that keep orders and inventory in sync. My webhook handlers use event IDs to ignore retries and check order status changes so late events can’t undo newer ones.

I studied **ceramic sculpture** before earning my BS and MS in computer science at **Arizona State University**, where I helped teach shader programming with C# and MonoGame.

<a name="projects"></a>

## <samp>$ ls ~/projects</samp>

<table>
<tr>
<td width="50%" valign="top">
<h3><a href="https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026">NoteFlow Agent</a></h3>
<p><code>TypeScript</code> <code>Cloud Run</code> <code>Firestore</code></p>
<p>Practice feedback reshapes your study plan. Firestore saves each revision, and Pub/Sub sends longer analyses to a worker.</p>
<samp><a href="https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026/blob/f9d04a01ea4df397948e1057739fc87081197e0d/hackathon-agent/agent.ts#L152-L175">plan history</a> &nbsp;·&nbsp; <a href="https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026/blob/f9d04a01ea4df397948e1057739fc87081197e0d/hackathon-agent/background-worker.mjs#L28-L66">worker</a></samp>
</td>
<td width="50%" valign="top">
<h3><a href="https://github.com/Dollars7/WebGL-Shader-Playground">WebGL Shader Playground</a></h3>
<p><code>WebGL</code> <code>GLSL</code> <code>JavaScript</code></p>
<p>Compare nine GLSL shaders on the same mesh. Move the light to see how clay, chrome, and pearl reflect it differently.</p>
<samp><a href="https://dollars7.github.io/WebGL-Shader-Playground/">run demo</a> &nbsp;·&nbsp; <a href="https://github.com/Dollars7/WebGL-Shader-Playground/blob/24287de9cd069a3b7ea74f981304a0c2c0d060aa/src/core/ShaderManager.js#L21-L41">shaders</a></samp>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<h3><a href="https://github.com/Dollars7/music-visualizer-studio">Music Visualizer Studio</a></h3>
<p><code>React</code> <code>Web Audio</code> <code>Canvas 2D</code></p>
<p>Turn a local song into a video. AudioWorklet analyzes the sound off the UI thread. MediaRecorder captures the canvas and audio.</p>
<samp><a href="https://github.com/Dollars7/music-visualizer-studio/blob/81f6e79cf47637f1e67ff039b5d88bf5622b593c/src/audio/worklets/audio-feature-processor.ts#L22-L96">audio</a> &nbsp;·&nbsp; <a href="https://github.com/Dollars7/music-visualizer-studio/blob/81f6e79cf47637f1e67ff039b5d88bf5622b593c/src/export/recordVisualization.ts#L53-L68">export</a></samp>
</td>
<td width="50%" valign="top">
<h3><a href="https://github.com/Dollars7/dollars7.github.io">Space Capsule</a></h3>
<p><code>Three.js</code> <code>Canvas</code> <code>JavaScript</code></p>
<p>Explore my portfolio inside a 3D space capsule. I draw the onboard display on a canvas and use it as a live texture.</p>
<samp><a href="https://dollars7.github.io/">explore</a> &nbsp;·&nbsp; <a href="https://github.com/Dollars7/dollars7.github.io/blob/cfd657965ee45f0bcf1bbd58a0616b7d892b6d12/index.html#L1743-L1767">display</a></samp>
</td>
</tr>
</table>

## <samp>$ diff clay.frag ceramic.frag</samp>

What makes the same vase look like matte clay or glazed ceramic? In my [shader playground](https://dollars7.github.io/WebGL-Shader-Playground/), select **Vase** and switch from **Clay** to **Ceramic**. Here’s the change to the final color.

```diff
- gl_FragColor = vec4(toneMap(ambient + diffuse), 1.0);
+ gl_FragColor = vec4(toneMap(ambient + diffuse + specular), 1.0);
```

The `specular` term adds a highlight that shifts with the viewing angle. Compare [clay.frag](https://github.com/Dollars7/WebGL-Shader-Playground/blob/24287de9cd069a3b7ea74f981304a0c2c0d060aa/src/shaders/clay.frag#L15-L22) and [ceramic.frag](https://github.com/Dollars7/WebGL-Shader-Playground/blob/24287de9cd069a3b7ea74f981304a0c2c0d060aa/src/shaders/ceramic.frag#L15-L33).

## <samp>$ ls ~/notes</samp>

<details>
<summary><samp>$ cat agent.ts</samp> &nbsp; How do I keep a plan and its history in sync?</summary>

In NoteFlow Agent, I update the current plan and save a new revision in one Firestore batch. Both writes succeed or fail together.

```ts
const batch = firestore.batch();
batch.set(currentRef, payload, {merge: true});
batch.create(versionRef, payload);
await batch.commit();
```

[Read the implementation](https://github.com/Dollars7/NoteFlow-Agent-Hackathon-2026/blob/f9d04a01ea4df397948e1057739fc87081197e0d/hackathon-agent/agent.ts#L152-L175)

</details>

<details>
<summary><samp>$ cat AudioFeatureExtractor.test.ts</samp> &nbsp; How do I test onset detection?</summary>

I feed the analyzer silence and then two identical frames of a 1 kHz tone. Only the first frame of the tone should trigger an onset.

[Read the test](https://github.com/Dollars7/music-visualizer-studio/blob/81f6e79cf47637f1e67ff039b5d88bf5622b593c/src/audio/features/AudioFeatureExtractor.test.ts#L45-L57)

</details>

<details>
<summary><samp>$ ls ~/lab</samp> &nbsp; More projects</summary>

- [NoteFlow](https://github.com/Dollars7/NoteFlow) · The original Markdown study app. Its [ranking function](https://github.com/Dollars7/NoteFlow/blob/85759e99b52e8c51ecbd834e8a0f329000d139f7/lib/flow-engine.ts#L279-L330) chooses what to review next.
- [Spherical mesh parameterization](https://github.com/Dollars7/Spherical-Conformal-Parameterization-of-3D-Meshes) · A Python pipeline that maps a closed genus-zero mesh to a sphere by minimizing harmonic energy.
- [UpsideDown](https://www.youtube.com/watch?v=Z3AwuDivoNo) · Gameplay video of my GameMaker platformer. Switch between light and dark versions of a level to solve puzzles.
- [Daily Activity Monitor](https://github.com/Dollars7/Daily-Activity-Monitoring-System) · A SwiftUI app for logging activity and summarizing it over a date range.

</details>
