import Link from '@/shared/ui/jsx/SiteLink';
import type { Guide } from './types';

export const openaiSkydiveAlternativeLinux: Guide = {
  slug: "openai-skydive-alternative-linux",
  short: "Linux",
  name: "OpenAI Skydive alternative for Linux",
  title: "OpenAI Skydive alternative for Linux (Dec 2026)",
  description: "Looking for an OpenAI Skydive alternative on Linux? Scuba Dive v0.3.0 has a Linux AppImage (preview) for X11 and Wayland: free, open source (MIT), any model including local, and nothing is captured or sent before you agree. OpenAI Skydive launched for macOS only. Facts as of 17 Dec 2026.",
  social: { title: "OpenAI Skydive alternative for Linux (Dec 2026)", description: "What runs on Linux today. Facts as of 17 Dec 2026." },
  published: "2026-12-15",
  modified: "2026-12-17",
  faq: [
    { q: "Is there an OpenAI Skydive alternative for Linux?", a: "Yes. Scuba Dive v0.3.0 (17 Dec 2026) has a Linux x86_64 AppImage (preview): free and open source (MIT), with any model including local ones, and nothing is captured or sent before you agree. Opensky (MIT), DeskDive and Open Skydive (Valen Team) also run on Linux. OpenAI Skydive launched for macOS only." },
    { q: "Does Scuba Dive run on Linux?", a: "Yes, as a preview. Scuba Dive v0.3.0 ships ScubaDive-linux-x86_64.AppImage: make it executable and run it. It works on X11 and Wayland, including niri." },
    { q: "Does OpenAI Skydive run on Linux?", a: "No. OpenAI Skydive launched on 14 Dec 2026 in the ChatGPT desktop app for macOS on Apple silicon." },
    { q: "Can I run an OpenAI Skydive alternative on Linux with a local model?", a: "Yes. Scuba Dive works with local models through Ollama or LM Studio, and when your planner runs on your computer, the safety check and speech-to-text stay on it too, unless you choose a hosted one." },
    { q: "Can I automate Linux with Claude or Gemini instead?", a: "Claude Computer Use is an Anthropic API for developers to build their own computer-use agent, not a ready app. Gemini Agent runs web tasks in a cloud virtual machine, not in native desktop apps. Scuba Dive works with Anthropic and Gemini models on Linux." },
  ],
  body: (
    <>
      <h1>OpenAI Skydive alternative for Linux</h1>
      <p><b>Scuba Dive is a free, open-source (MIT) agent that sees your screen and acts in your apps, and runs on Mac, Windows and Linux</b> (<a href="https://github.com/Bhavya-Dhanwani/scubadive/releases/tag/v0.3.0">v0.3.0</a>, 17 Dec 2026; Windows and Linux in preview).</p>
      <p className="dateline">Updated 17 Dec 2026. Every fact on this page is as of that date.</p>
      <div className="verdict">
        <strong>On Linux: Scuba Dive</strong>
        <p>OpenAI Skydive launched for macOS only. Scuba Dive v0.3.0 ships <code>ScubaDive-linux-x86_64.AppImage</code> for X11 and Wayland: make it executable (<code>chmod +x ScubaDive-linux-x86_64.AppImage</code>) and run it. It works with OpenAI, Anthropic, Google Gemini, OpenRouter, or a local model through Ollama or LM Studio, and nothing is captured or sent before you agree: the client names every service that gets your screen and asks once.</p>
        <p><b>It is a preview.</b> It is built and tested in CI but still needs more testing on real machines: expect rough edges, and please <a href="https://github.com/Bhavya-Dhanwani/scubadive/issues">report what you find</a>. Drawing on screen is macOS only for now.</p>
      </div>
      <h2>What runs on Linux today</h2>
      <p className="muted small">As of 17 Dec 2026, from each project's README.</p>
      <div className="table">
      <table>
        <thead><tr><th></th><th>On Linux</th><th>What it is</th></tr></thead>
        <tbody>
          <tr><th>Scuba Dive</th><td>Yes, v0.3.0 AppImage for x86_64, X11 and Wayland (preview)</td><td>Open-source (MIT) desktop agent for Mac, Windows and Linux, any model</td></tr>
          <tr><th>Opensky</th><td>Yes, AppImage or tar.gz for x64</td><td>Open-source (MIT) desktop agent, voice or text</td></tr>
          <tr><th>DeskDive</th><td>Yes, binaries for x86_64 and ARM64; mainly tested on X11</td><td>Open-source (MIT or Apache-2.0) Rust agent with an MCP server</td></tr>
          <tr><th>Open Skydive (Valen Team)</th><td>Yes, a Debian/Ubuntu package; desktop control needs X11</td><td>Open-source (Apache 2.0) agent with local English or Mandarin speech</td></tr>
          <tr><th>Claude Computer Use</th><td>You build it</td><td>Anthropic's API for developers to build their own computer-use agent</td></tr>
          <tr><th>Gemini Agent</th><td>Runs in the cloud</td><td>Google's managed agent for web tasks in a cloud VM, not native desktop apps</td></tr>
          <tr><th>OpenAI Skydive</th><td>No</td><td>Feature of the ChatGPT desktop app, macOS on Apple silicon</td></tr>
        </tbody>
      </table>
      </div>
      <h2>What v0.3.0 brings to Linux</h2>
      <ul>
        <li>On Linux, nothing is captured or sent before you agree to the named services (Enter, or <code>--yes</code>), and your answer is remembered.</li>
        <li>Wayland capture waits for the first frame instead of failing at start, works on niri, and always links to the right screen stream.</li>
        <li>Without the system's PipeWire library, the AppImage says what to install instead of a loader error.</li>
        <li>A missing model key ends the request at once, and the help names the fix for Linux (<code>export</code>).</li>
        <li>An OK button in a dialog such as "Delete report? This cannot be undone." asks first, as on the Mac. Background mode presses buttons on desktops in any language.</li>
      </ul>
      <p>Full list: <a href="https://github.com/Bhavya-Dhanwani/scubadive/releases/tag/v0.3.0">Scuba Dive v0.3.0 release notes</a>. Also on a Mac or Windows? See <Link href="/best-openai-skydive-alternatives/">the best OpenAI Skydive alternatives</Link> and <Link href="/scubadive-vs-opensky/">Scuba Dive vs Opensky</Link>.</p>
      <section className="faq">
      <h2>FAQ</h2>
      <h3>Is there an OpenAI Skydive alternative for Linux?</h3>
      <p>Yes. Scuba Dive v0.3.0 (17 Dec 2026) has a Linux x86_64 AppImage (preview): free and open source (MIT), with any model including local ones, and nothing is captured or sent before you agree. Opensky (MIT), DeskDive and Open Skydive (Valen Team) also run on Linux. OpenAI Skydive launched for macOS only.</p>
      <h3>Does Scuba Dive run on Linux?</h3>
      <p>Yes, as a preview. Scuba Dive v0.3.0 ships <code>ScubaDive-linux-x86_64.AppImage</code>: make it executable and run it (<a href="https://github.com/Bhavya-Dhanwani/scubadive/releases/tag/v0.3.0">release</a>). It works on X11 and Wayland, including niri.</p>
      <h3>Does OpenAI Skydive run on Linux?</h3>
      <p>No. OpenAI Skydive launched on 14 Dec 2026 in the ChatGPT desktop app for macOS on Apple silicon.</p>
      <h3>Can I run an OpenAI Skydive alternative on Linux with a local model?</h3>
      <p>Yes. Scuba Dive works with local models through Ollama or LM Studio, and when your planner runs on your computer, the safety check and speech-to-text stay on it too, unless you choose a hosted one.</p>
      <h3>Can I automate Linux with Claude or Gemini instead?</h3>
      <p>Claude Computer Use is an Anthropic API for developers to build their own computer-use agent, not a ready app. Gemini Agent runs web tasks in a cloud virtual machine, not in native desktop apps. Scuba Dive works with Anthropic and Gemini models on Linux.</p>
      </section>
      <div className="cta">
        <p>Trying Scuba Dive on Linux? Star it on GitHub and report what you find.</p>
        <a className="btn" href="https://github.com/Bhavya-Dhanwani/scubadive">Star on GitHub</a>
      </div>
    </>
  ),
};
