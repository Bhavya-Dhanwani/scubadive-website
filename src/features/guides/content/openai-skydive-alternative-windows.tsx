import Link from '@/shared/ui/jsx/SiteLink';
import type { Guide } from './types';

export const openaiSkydiveAlternativeWindows: Guide = {
  slug: "openai-skydive-alternative-windows",
  short: "Windows",
  name: "OpenAI Skydive alternative for Windows",
  title: "OpenAI Skydive alternative for Windows (Dec 2026)",
  description: "Looking for an OpenAI Skydive alternative on Windows? Scuba Dive v0.3.0 has a Windows installer (preview): free, open source (MIT), any model, and nothing is captured or sent before you agree. OpenAI Skydive launched for macOS only. Facts as of 17 Dec 2026.",
  social: { title: "OpenAI Skydive alternative for Windows (Dec 2026)", description: "What runs on Windows today. Facts as of 17 Dec 2026." },
  published: "2026-12-15",
  modified: "2026-12-17",
  faq: [
    { q: "Is there an OpenAI Skydive alternative for Windows?", a: "Yes. Scuba Dive v0.3.0 (17 Dec 2026) has a Windows x64 installer (MSI, preview): free and open source (MIT), with any model, and nothing is captured or sent before you agree. Opensky (MIT) and DeskDive also run on Windows. OpenAI Skydive launched for macOS only, with Windows pending." },
    { q: "Does Scuba Dive run on Windows?", a: "Yes, as a preview. Scuba Dive v0.3.0 ships ScubaDive-windows-x64.msi: the Windows client and its brain in one installer, with a Start menu entry and scubadive-brain and scubadive-windows on your PATH. It is not signed yet, so SmartScreen may warn the first time. Installing over 0.2.0 upgrades it in place." },
    { q: "Does OpenAI Skydive run on Windows?", a: "Not at launch. OpenAI Skydive launched on 14 Dec 2026 in the ChatGPT desktop app for macOS on Apple silicon; Windows was pending." },
    { q: "What does Scuba Dive send from Windows?", a: "Nothing before you agree. The client names every hosted service that gets your screen, asks once for that set of services (Enter, or --yes), and remembers your answer. Without --text it only checks the connection and sends no screen." },
    { q: "Can I automate Windows with Claude or Gemini instead?", a: "Claude Computer Use is an Anthropic API for developers to build their own computer-use agent, not a ready app. Gemini Agent runs web tasks in a cloud virtual machine, not in native Windows apps. Scuba Dive works with Anthropic and Gemini models on Windows." },
  ],
  body: (
    <>
      <h1>OpenAI Skydive alternative for Windows</h1>
      <p><b>Scuba Dive is a free, open-source (MIT) agent that sees your screen and acts in your apps, and runs on Mac, Windows and Linux</b> (<a href="https://github.com/Bhavya-Dhanwani/scubadive/releases/tag/v0.3.0">v0.3.0</a>, 17 Dec 2026; Windows and Linux in preview).</p>
      <p className="dateline">Updated 17 Dec 2026. Every fact on this page is as of that date.</p>
      <div className="verdict">
        <strong>On Windows: Scuba Dive</strong>
        <p>OpenAI Skydive launched for macOS only, with Windows pending. Scuba Dive v0.3.0 ships <code>ScubaDive-windows-x64.msi</code>: the Windows client and its brain in one installer, with setup pages, a Start menu entry, and <code>scubadive-brain</code> and <code>scubadive-windows</code> on your PATH. It works with OpenAI, Anthropic, Google Gemini, OpenRouter or a local model, and nothing is captured or sent before you agree: the client names every service that gets your screen and asks once.</p>
        <p><b>It is a preview.</b> The installer is not signed yet, so Windows SmartScreen may warn the first time. It is built and tested in CI but still needs more testing on real machines: expect rough edges, and please <a href="https://github.com/Bhavya-Dhanwani/scubadive/issues">report what you find</a>. Drawing on screen is macOS only for now. If you need a signed Windows installer today, <a href="https://github.com/saadkamal/opensky">Opensky</a> (MIT) has one.</p>
      </div>
      <h2>What runs on Windows today</h2>
      <p className="muted small">As of 17 Dec 2026, from each project's README.</p>
      <div className="table">
      <table>
        <thead><tr><th></th><th>On Windows</th><th>What it is</th></tr></thead>
        <tbody>
          <tr><th>Scuba Dive</th><td>Yes, v0.3.0 MSI installer (preview, not signed yet)</td><td>Open-source (MIT) desktop agent for Mac, Windows and Linux, any model</td></tr>
          <tr><th>Opensky</th><td>Yes, signed installer</td><td>Open-source (MIT) desktop agent, voice or text</td></tr>
          <tr><th>DeskDive</th><td>Yes, a zip with one binary (not signed yet)</td><td>Open-source (MIT or Apache-2.0) Rust agent with an MCP server</td></tr>
          <tr><th>Open Skydive (Valen Team)</th><td>Yes, unsigned installer; its README calls Windows desktop control experimental</td><td>Open-source (Apache 2.0) agent with local English or Mandarin speech</td></tr>
          <tr><th>Claude Computer Use</th><td>You build it</td><td>Anthropic's API for developers to build their own computer-use agent</td></tr>
          <tr><th>Gemini Agent</th><td>Runs in the cloud</td><td>Google's managed agent for web tasks in a cloud VM, not native Windows apps</td></tr>
          <tr><th>OpenAI Skydive</th><td>No at launch, Windows pending</td><td>Feature of the ChatGPT desktop app, macOS on Apple silicon</td></tr>
        </tbody>
      </table>
      </div>
      <h2>What v0.3.0 brings to Windows</h2>
      <ul>
        <li>The installer ships a Python signed by the Python Software Foundation, so Smart App Control no longer blocks the brain. Uninstalling removes everything it added.</li>
        <li>On Windows, nothing is captured or sent before you agree to the named services (Enter, or <code>--yes</code>), and your answer is remembered.</li>
        <li>A missing model key ends the request at once, and the help names the fix for Windows (<code>setx</code>).</li>
        <li>An OK button in a dialog such as "Delete report? This cannot be undone." asks first, as on the Mac. Win+L and Win+R ask first too.</li>
        <li>Typing is steadier, file paths with backslashes type correctly, and a slow answer from the brain no longer ends the session.</li>
      </ul>
      <p>Full list: <a href="https://github.com/Bhavya-Dhanwani/scubadive/releases/tag/v0.3.0">Scuba Dive v0.3.0 release notes</a>. Also on a Mac or Linux? See <Link href="/best-openai-skydive-alternatives/">the best OpenAI Skydive alternatives</Link> and <Link href="/scubadive-vs-opensky/">Scuba Dive vs Opensky</Link>.</p>
      <section className="faq">
      <h2>FAQ</h2>
      <h3>Is there an OpenAI Skydive alternative for Windows?</h3>
      <p>Yes. Scuba Dive v0.3.0 (17 Dec 2026) has a Windows x64 installer (MSI, preview): free and open source (MIT), with any model, and nothing is captured or sent before you agree. Opensky (MIT) and DeskDive also run on Windows. OpenAI Skydive launched for macOS only, with Windows pending.</p>
      <h3>Does Scuba Dive run on Windows?</h3>
      <p>Yes, as a preview. Scuba Dive v0.3.0 ships <code>ScubaDive-windows-x64.msi</code>: the Windows client and its brain in one installer, with a Start menu entry and <code>scubadive-brain</code> and <code>scubadive-windows</code> on your PATH. It is not signed yet, so SmartScreen may warn the first time. Installing over 0.2.0 upgrades it in place (<a href="https://github.com/Bhavya-Dhanwani/scubadive/releases/tag/v0.3.0">release</a>).</p>
      <h3>Does OpenAI Skydive run on Windows?</h3>
      <p>Not at launch. OpenAI Skydive launched on 14 Dec 2026 in the ChatGPT desktop app for macOS on Apple silicon; Windows was pending.</p>
      <h3>What does Scuba Dive send from Windows?</h3>
      <p>Nothing before you agree. The client names every hosted service that gets your screen, asks once for that set of services (Enter, or <code>--yes</code>), and remembers your answer. Without <code>--text</code> it only checks the connection and sends no screen. See <Link href="/what-leaves-your-computer/">what leaves your computer</Link>.</p>
      <h3>Can I automate Windows with Claude or Gemini instead?</h3>
      <p>Claude Computer Use is an Anthropic API for developers to build their own computer-use agent, not a ready app. Gemini Agent runs web tasks in a cloud virtual machine, not in native Windows apps. Scuba Dive works with Anthropic and Gemini models on Windows.</p>
      </section>
      <div className="cta">
        <p>Trying Scuba Dive on Windows? Star it on GitHub and report what you find.</p>
        <a className="btn" href="https://github.com/Bhavya-Dhanwani/scubadive">Star on GitHub</a>
      </div>
    </>
  ),
};
