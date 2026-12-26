import Link from '@/shared/ui/jsx/SiteLink';
import type { Guide } from './types';

export const scubadiveVsOpenaiSkydive: Guide = {
  slug: "scubadive-vs-openai-skydive",
  short: "vs OpenAI Skydive",
  name: "Scuba Dive vs OpenAI Skydive",
  title: "Scuba Dive vs OpenAI Skydive (Dec 2026): models, price, platforms",
  description: "Scuba Dive vs OpenAI Skydive, side by side. Scuba Dive is free and open source (MIT), runs on Mac, Windows and Linux, works with any model including local ones and enforces safety checks in code. Skydive needs ChatGPT Pro or Business Premium and works only with OpenAI's model. Facts as of 17 Dec 2026.",
  social: { title: "Scuba Dive vs OpenAI Skydive (Dec 2026)", description: "Free and open source with any model, or ChatGPT Pro with OpenAI's model only. Side-by-side facts as of 17 Dec 2026." },
  published: "2026-12-15",
  modified: "2026-12-17",
  faq: [
    { q: "Is Scuba Dive better than OpenAI Skydive?", a: "For most people, yes: it is free and open source, works with any model including local ones, has a background mode that does not move your pointer, and enforces a confirmation before sending, deleting, buying or paying in code on your computer. Skydive is the simpler choice if you already pay for ChatGPT Pro or Business Premium and only want OpenAI's model." },
    { q: "Does Scuba Dive need a ChatGPT subscription?", a: "No. You use your own API key from the provider you choose and pay only that usage, or use a local model through Ollama or LM Studio and pay nothing." },
    { q: "Can Scuba Dive use OpenAI models?", a: "Yes. Scuba Dive works with OpenAI, Anthropic, Google Gemini, OpenRouter and local models." },
    { q: "Does Scuba Dive work in the EU?", a: "Scuba Dive has no ChatGPT plan or seat requirement. It runs on your computer and talks to the model provider you choose. At launch, Skydive in the EEA, the UK and Switzerland is only on ChatGPT Business Premium seats." },
    { q: "Does Scuba Dive run on Windows?", a: "Yes. Scuba Dive v0.3.0 (17 Dec 2026) ships a Windows installer and a Linux AppImage next to the Mac app; Windows and Linux are previews. On Windows and Linux nothing is captured or sent before you agree. Skydive on Windows was pending at launch." },
  ],
  body: (
    <>
      <h1>Scuba Dive vs OpenAI Skydive</h1>
      <p><b>Scuba Dive is a free, open-source (MIT) alternative to OpenAI Skydive that sees your screen and acts in your apps, with any model, and runs on Mac, Windows and Linux</b> (<a href="https://github.com/Bhavya-Dhanwani/scubadive/releases/tag/v0.3.0">v0.3.0</a>, 17 Dec 2026; Windows and Linux in preview).</p>
      <p className="dateline">Updated 17 Dec 2026. Every fact on this page is as of that date.</p>
      <div className="verdict">
        <strong>Verdict: Scuba Dive, unless you already live in ChatGPT Pro</strong>
        <p>Both let you talk to your computer and have it click, type and scroll in your apps. Scuba Dive is free and open source (MIT), works with any model (OpenAI, Anthropic, Google Gemini, OpenRouter or local), can act without moving your pointer, and enforces safety checks in code on your computer. Skydive is the simpler pick if you already pay for ChatGPT Pro or Business Premium and only want OpenAI's model.</p>
      </div>
      <h2>Side by side</h2>
      <div className="table">
      <table>
        <thead><tr><th></th><th>Scuba Dive</th><th>OpenAI Skydive</th></tr></thead>
        <tbody>
          <tr><th>What it is</th><td>Open-source desktop agent app</td><td>Feature of the ChatGPT desktop app</td></tr>
          <tr><th>License</th><td>MIT, open source</td><td>Closed source</td></tr>
          <tr><th>Models</th><td>OpenAI, Anthropic, Google Gemini, OpenRouter, your ChatGPT plan (Sign in with ChatGPT on Mac), local (Ollama, LM Studio); the best working model from its public benchmark by default</td><td>OpenAI only</td></tr>
          <tr><th>Price</th><td>Free; your own model API usage, or nothing with a local model</td><td>ChatGPT Pro ($100+ a month) or Business Premium</td></tr>
          <tr><th>Platforms</th><td>Mac (macOS 14+, Apple silicon), Windows and Linux; Windows and Linux in preview (v0.3.0, 17 Dec 2026)</td><td>macOS on Apple silicon; Windows pending at launch</td></tr>
          <tr><th>EEA, UK, Switzerland</th><td>No ChatGPT plan or seat needed</td><td>Only Business Premium seats at launch</td></tr>
          <tr><th>Interrupt by voice</th><td>Full-duplex Live voice (opt-in): talk over it and it stops, say "stop" and the work stops</td><td>Not checked</td></tr>
          <tr><th>Acts without moving your pointer</th><td>Yes, background mode</td><td>Not checked</td></tr>
          <tr><th>Confirmation before send, delete, buy, pay</th><td>Enforced in code on your computer</td><td>Not checked</td></tr>
          <tr><th>Emergency stop</th><td>Esc twice stops everything</td><td>Not checked</td></tr>
          <tr><th>Other agents can drive it</th><td>Yes, MCP server (Claude Code, Codex, Cursor)</td><td>Not checked</td></tr>
          <tr><th>Telemetry</th><td>None</td><td>Not checked</td></tr>
          <tr><th>Limit capture to one app</th><td>Yes</td><td>Not checked</td></tr>
          <tr><th>Tests</th><td>Over 300 automated tests; dependencies pinned to exact versions</td><td>Closed source</td></tr>
        </tbody>
      </table>
      </div>
      <p className="muted small">"Not checked" means we have not verified it for Skydive, not that the answer is no.</p>
      <h2>Where Scuba Dive wins</h2>
      <ul>
        <li><b>Your model, your bill.</b> Use the provider you already pay for, switch when a better model ships, or run a local model and pay nothing per request.</li>
        <li><b>No subscription gate.</b> No ChatGPT Pro, no Business seat, no region-specific seat type.</li>
        <li><b>Keeps out of your way.</b> Background mode acts inside one app while you keep using your mouse and keyboard elsewhere.</li>
        <li><b>Safety you can read.</b> The confirmation before sending messages, deleting, buying or paying is enforced in code on your computer, and the code is public.</li>
        <li><b>Works with your other agents.</b> Claude Code, Codex and Cursor can drive it over MCP.</li>
      </ul>
      <h2>Where Skydive wins</h2>
      <ul>
        <li><b>No extra install.</b> It is inside the ChatGPT desktop app you may already have; Scuba Dive is a separate download, not signed yet.</li>
        <li><b>One account.</b> If you already pay for ChatGPT Pro or Business Premium, there is no API key to manage.</li>
      </ul>
      <h2>Try Scuba Dive</h2>
      <p>Download v0.3.0 for <a href="https://github.com/Bhavya-Dhanwani/scubadive/releases/latest/download/ScubaDive-macOS.dmg">Mac</a> (macOS 14 or later, Apple silicon), <a href="https://github.com/Bhavya-Dhanwani/scubadive/releases/latest/download/ScubaDive-windows-x64.msi">Windows</a> or <a href="https://github.com/Bhavya-Dhanwani/scubadive/releases/latest/download/ScubaDive-linux-x86_64.AppImage">Linux</a> (previews), or install on a Mac with one line, which checks the download first:</p>
    <pre dangerouslySetInnerHTML={{ __html: "<code>curl -fsSL https://bhavya-dhanwani.github.io/scubadive/install.sh | sh</code>" }} />
      <p>On the Mac, "See it work first" shows a safe dry run before any setup. <Link href="/#download">Install details</Link>.</p>
      <section className="faq">
      <h2>FAQ</h2>
      <h3>Is Scuba Dive better than OpenAI Skydive?</h3>
      <p>For most people, yes: it is free and open source, works with any model including local ones, has a background mode that does not move your pointer, and enforces a confirmation before sending, deleting, buying or paying in code on your computer. Skydive is the simpler choice if you already pay for ChatGPT Pro or Business Premium and only want OpenAI's model.</p>
      <h3>Does Scuba Dive need a ChatGPT subscription?</h3>
      <p>No. You use your own API key from the provider you choose and pay only that usage, or use a local model through Ollama or LM Studio and pay nothing.</p>
      <h3>Can Scuba Dive use OpenAI models?</h3>
      <p>Yes. Scuba Dive works with OpenAI, Anthropic, Google Gemini, OpenRouter and local models.</p>
      <h3>Does Scuba Dive work in the EU?</h3>
      <p>Scuba Dive has no ChatGPT plan or seat requirement. It runs on your computer and talks to the model provider you choose. At launch, Skydive in the EEA, the UK and Switzerland is only on ChatGPT Business Premium seats.</p>
      <h3>Does Scuba Dive run on Windows?</h3>
      <p>Yes. Scuba Dive v0.3.0 (17 Dec 2026) ships a Windows installer and a Linux AppImage next to the Mac app; Windows and Linux are previews (<a href="https://github.com/Bhavya-Dhanwani/scubadive/releases/tag/v0.3.0">release</a>). On Windows and Linux nothing is captured or sent before you agree. Skydive on Windows was pending at launch.</p>
      </section>
      <p>Looking at more options? Read <Link href="/best-openai-skydive-alternatives/">the best OpenAI Skydive alternatives</Link>.</p>
      <div className="cta">
        <p>Scuba Dive is free and open source. Star it on GitHub to help others find it.</p>
        <a className="btn" href="https://github.com/Bhavya-Dhanwani/scubadive">Star on GitHub</a>
      </div>
    </>
  ),
};
