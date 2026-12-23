<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="docs/social.png" width="600" alt="Opensky — Your computer, by voice. Open source. Use your ChatGPT plan, your own key or local AI."></a>
</p>

# The best open-source alternative to OpenAI Skydive

**Opensky is a free AI desktop agent for macOS, Windows and Linux.** Tell it what to do by voice or text. It can open apps, point to buttons, click, scroll and type across windows. Sign in with ChatGPT, use your own API key, or [keep everything on your computer](docs/local.md). Voice works as soon as you install it on Mac and Windows.

**[Download Opensky](#download)** · [33-second demo](https://saadkamal.github.io/opensky/#demo) · [Quick start](#quick-start) · [Compare with Skydive](#opensky-vs-openai-skydive) · [FAQ](#frequently-asked-questions) · [74 languages](docs/languages/README.md)

**📣 [Thank you, and where I want to take Opensky](ANNOUNCEMENT.md).** A note from Saad to everyone who’s using Opensky or helping to build it.

[Community discussions](https://github.com/saadkamal/opensky/discussions) · [Roadmap and where to help](ROADMAP.md) · [Product guide](PRODUCT.md) · [Every screen](design/SCREENS.md) · [Contributing](CONTRIBUTING.md) · [Security and privacy](SECURITY.md) · [How decisions are made](GOVERNANCE.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="docs/demo/opensky.gif" width="640" alt="Asked to pull up reviews for a pink camera, Opensky opens the review and spots that it covers the white version."></a>
</p>

**“Can you pull up the reviews?”** I was shopping for a pink camera. Opensky found the only review and pointed out that it was for the white version. [How I recorded it](#shopping-by-voice).

<p align="center">
  <a href="https://github.com/saadkamal/opensky/actions/workflows/ci.yml"><img alt="Build and test" src="https://github.com/saadkamal/opensky/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://github.com/saadkamal/opensky/releases"><img alt="GitHub release" src="https://img.shields.io/github/v/release/saadkamal/opensky?color=2768ed&amp;label=download"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-1767d6"></a>
  <a href="docs/linux.md"><img alt="Omarchy setup" src="https://img.shields.io/badge/Omarchy-Hyprland-165d74"></a>
</p>

## Download

[Opensky 0.9.11](https://github.com/saadkamal/opensky/releases/tag/v0.9.11) · [SHA-256 checksums](https://github.com/saadkamal/opensky/releases/download/v0.9.11/SHA256SUMS) · [Build from source](#build-from-source)

| Desktop               | Download                                                                                                                                                                                                                       | First launch                                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| macOS · Apple Silicon | [**Mac installer (.dmg)**](https://github.com/saadkamal/opensky/releases/download/v0.9.11/Opensky-0.9.11-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.11/Opensky-0.9.11-mac-arm64.zip)       | Open the DMG and drag Opensky to Applications.                                                                           |
| Windows · x64         | [**Windows installer (.exe)**](https://github.com/saadkamal/opensky/releases/download/v0.9.11/Opensky-0.9.11-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.11/Opensky-0.9.11-win-x64.zip) | Run Setup. For the ZIP, extract the whole folder and open `Opensky.exe`.                                                 |
| Linux · x64           | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.11/Opensky-0.9.11-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.11/Opensky-0.9.11-linux-x64.tar.gz)        | Install the [desktop tools](docs/linux.md) and make the AppImage executable. For tar.gz, extract it and run `./opensky`. |

**The Mac and Windows downloads are signed.** Apple also notarized the Mac app and disk image.

**Updating from 0.8.0 or earlier?** Your AI, keys and settings stay. The app looks different and setup is new, so you may want to run **Settings → More → Set up again**. Leave Smart App Control enabled on Windows.

**Try it without an account or API key.** When setup asks you to choose an AI, press **Decide later** and finish. Type `label Hello` in the bar and press Enter. A label appears on your screen. Next, type `open downloads` to open your Downloads folder. Both commands run on your computer.

**Voice is included on Mac and Windows.** Setup asks for your microphone and tries it with you. By default, speech becomes text on your computer. With a live conversation, your voice goes to the AI you chose. **Settings → Voice** shows who hears you, so check it before you speak. If you said no to the microphone, open **Settings → Access → Microphone**. On Linux, [add Whisper yourself](docs/local.md#add-voice-with-whisper) or let an AI that understands speech hear you.

**Using Omarchy?** Follow the [Hyprland guide](docs/linux.md) to float the bar and bind shortcuts to show and stop it. Use one active display on Hyprland. X11 uses `xdotool`.

**Using GNOME on Wayland?** [Set up the desktop portal](docs/linux.md#gnome-on-wayland). Approve GNOME’s permission dialog when it opens.

**Using niri or Sway?** Try the [experimental mode](docs/linux.md#niri-and-sway) for `scroll`, `screenshot`, `open` and `label` on one active display. Keyboard commands, voice and model requests are disabled.

### Updates

Opensky keeps itself up to date. Once a day, it gets new versions from GitHub in the background, about 130 to 190 MB each, and installs them when you quit. If you’d rather not wait, press **Restart** when the bar says an update is ready. It never restarts by itself. Before the first check, a message tells you about this and lets you turn it off. You can change it under **Settings → More → Updates**, or choose **Check for updates** there or in the menu bar or tray.

On 0.9.0 or earlier, choose **Check for updates** once to get this. If you’re on Windows 0.6.0, quit Opensky from the tray and run the latest installer once.

Keep the AppImage in a folder you can write to. The Windows ZIP, the Linux archive and an app that runs from the disk image can’t replace themselves, so Opensky shows you a link to the new version.

## Quick start

Open Opensky and follow setup. It tries your microphone, helps you choose an AI, turns on what your computer needs to allow and lets you practice three short requests.

<p align="center">
  <img src="docs/screenshots/setup-ai.png" width="640" alt="Choose your AI: use ChatGPT, keep it on this Mac, use an API key or connect your own server">
</p>

| Choose | What it means |
| --- | --- |
| **Use ChatGPT** | Sign in with the account you have. Requests count toward your plan. Best for most people. |
| **Keep it on this Mac** or **this PC** | Private and free after one 1.9 GB download. Nothing you say or show leaves your computer. On Mac and Windows. |
| **Use an API key** | Paste a key from OpenAI, Google, Anthropic, OpenRouter, Vercel, DeepSeek or TrustedRouter. Opensky recognizes whose it is. You pay that company. |
| **Connect your own server** | Enter the address of Ollama, MonstarX Studio, LM Studio, vLLM, Azure OpenAI or anything else that speaks the OpenAI API. |

[More about each one](#choose-a-connection) · [Costs](#what-does-it-cost) · [Screenshots](#inside-opensky) · [What each company receives](SECURITY.md#what-leaves-your-computer)

Press <kbd>Ctrl</kbd> + <kbd>Space</kbd> (<kbd>⌃</kbd> <kbd>Space</kbd> on a Mac) or choose **Ask Opensky** from the menu bar or tray. If Opensky isn’t listening yet, press the microphone. Typing in the bar stops listening. Drag the bar to move it. Point at it to see the settings button. If another app already uses the shortcut, press a new one under **Settings → Shortcut**.

With several displays, Opensky works on the one you’re using. To keep it on one, choose **Settings → More → Screen to share until you quit**. You can [keep typing in another app](docs/commands.md#your-mouse-and-opensky) while Opensky reads the screen or presses a supported button.

To have Opensky ready when you sign in, turn on **Settings → Open at login**. It starts quietly and waits for the shortcut. Starting at login doesn’t turn on the microphone or screen sharing, and Opensky doesn’t listen until you open the bar. To close it completely, choose **Quit Opensky** in the menu bar or tray.

After quitting, open Opensky from the Windows Start menu or the Mac Applications folder. On Linux, set up a [launcher shortcut](docs/linux.md#4-open-opensky-from-a-launcher). The [Omarchy shortcuts](docs/linux.md#3-set-up-shortcuts-on-omarchy) let you start Opensky with **Super + Alt + O**.

> [!IMPORTANT]
> Press **Stop** to end what Opensky is doing. With local speech recognition, you can also say **Stop** on its own. On Mac and Windows, Opensky turns speech into text locally by default and starts listening when you open the bar. Hiding it stops listening. When the AI hears you directly, press the microphone to start or turn on **Settings → Voice → Start listening when Opensky opens**. **A live conversation shares your mic and the selected screen with your AI provider while listening, even when you’re silent.** Close private windows and watch each action. [What leaves your computer?](SECURITY.md)

Where global shortcuts work, press <kbd>Esc</kbd> during a task to stop. Press it again within a second to hide the bar. On Hyprland, use the [stop shortcut](packaging/omarchy/opensky.lua) or run `opensky --stop`.

**Try “point to the Search button.”** Opensky checks the active window locally first. When it finds a matching control, it can point without sending a new screenshot to the model. For supported buttons, it can perform a requested click without moving your mouse. [How targeting works](docs/commands.md#how-opensky-checks-a-target)

**When does it ask first?** Before it sends, buys, deletes, moves or records something, Opensky shows exactly what it’s about to do. Press or say **Allow**, or the other button. Paying and deleting need a click or a key. Prefer to approve every click and keystroke? Choose that under **Settings → Ask before**. [What it asks about](SECURITY.md#when-opensky-asks-first)

**Prefer to choose by number?** On Mac, Windows or X11, type `show numbers` to label the controls in the active window. If the one you want has a 2 beside it, type `click 2` and check the preview before approving. [Choose a control by number](docs/commands.md#choose-a-control-by-number)

**Doing the same thing every day?** [Save a workflow](docs/commands.md#save-and-replay-a-workflow) to repeat a short sequence of local commands. For example, save the steps for searching a page, then tell Opensky what to find each time.

**Working with a small button?** On supported connections, your AI can ask for a close-up. Opensky checks the same spot again before clicking. In a saved workflow, try `expect selected Page 1` before `click Next` to keep a second run from skipping a page.

**Want to fill a web form by name?** Type `open browser https://example.org/` to try a [separate browser window](docs/browser.md). You choose the site and approve each click or replacement. These typed commands work without an AI. To see how we test for wrong clicks and missed stops, see the [desktop benchmarks](docs/desktop-benchmarks.md).

**Want to use your mouse while it works?** Go ahead. On Mac and Windows, Opensky shows its own blue pointer, and moving your mouse doesn’t stop it. Typing does, and so does **Stop**. [How it shares the mouse](docs/commands.md#your-mouse-and-opensky)

### Use your language

<p align="center">
  <a href="docs/languages/es.md">Español</a> ·
  <a href="docs/languages/fr.md">Français</a> ·
  <a href="docs/languages/de.md">Deutsch</a> ·
  <a href="docs/languages/pt-BR.md">Português</a> ·
  <a href="docs/languages/ar.md">العربية</a> ·
  <a href="docs/languages/sw.md">Kiswahili</a> ·
  <a href="docs/languages/hi.md">हिन्दी</a> ·
  <a href="docs/languages/bn.md">বাংলা</a> ·
  <a href="docs/languages/zh.md">简体中文</a> ·
  <a href="docs/languages/ja.md">日本語</a> ·
  <a href="docs/languages/ko.md">한국어</a> ·
  <a href="docs/languages/README.md"><strong>All languages →</strong></a>
</p>

Onboarding, settings, and the main controls follow your operating system’s preferred language, with English as the fallback. The app includes English, Korean, Simplified Chinese and Traditional Chinese.

For Chinese, an explicit script (`zh-Hans` or `zh-Hant`) takes priority. Otherwise Taiwan, Hong Kong, and Macao use Traditional Chinese and other Chinese locales use Simplified Chinese.

**Settings → Voice → Language** controls commands and replies independently. Changing the interface language does not change built-in command syntax or which languages a model understands.

[Read Opensky’s README in 74 languages](docs/languages/README.md). Each guide covers installation, permissions, choosing a model, local voice control, latency, costs and troubleshooting. I kept the setting names in English so you can find them in the app.

Does a sentence sound awkward in your language? [Suggest a correction in a comment](https://github.com/saadkamal/opensky/discussions/176). You can reply in your own language.

Open **Settings → Voice → Language**. Leave it on **Automatic** to switch languages, or pick one for short voice commands and replies.

Try typing `Desplázate hacia abajo`, `مرر للأسفل`, `Sogeza chini` or `向下滚动` in Automatic mode. All four scroll down locally. More complex requests depend on your model. The speech model in the Mac and Windows apps understands many languages. [See which commands it recognized and how long they took](docs/benchmarks/whisper.md).

## Opensky vs. OpenAI Skydive

Both apps let you control your desktop by voice or text. With Opensky, you choose the model and whether it processes your screen and audio locally or in the cloud.

|                  | Opensky                                                                                                               | OpenAI Skydive                                        |
| ---------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Desktop          | [macOS, Windows and Linux downloads](#download)                                                                       | ChatGPT desktop app for macOS 26 or later             |
| Access           | Free under the [MIT license](LICENSE). Built-in commands need no account. Hosted models can cost extra.               | Eligible ChatGPT Pro plans and Business Premium seats |
| Voice and screen | [Speech on your computer](docs/local.md), screenshots on demand, or a live conversation with Gemini or OpenAI                      | Live screen video and microphone audio in voice mode  |
| Models           | [ChatGPT, Gemini, OpenAI Realtime, OpenRouter, TrustedRouter, local models and compatible APIs](#choose-a-connection) | OpenAI models in ChatGPT                              |

Skydive availability varies by region. See [OpenAI’s access guide](https://learn.chatgpt.com/docs/features/skydive) and [launch announcement](https://openai.com/index/meet-skydive/) for the December 2026 details.

[Tokenstrom’s comparison of open-source Skydive alternatives](https://tokenstrom.com/posts/skydive-for-free-the-open-source-clones-compared-and-where-local-hits/) recommends Opensky for Windows and Linux. You can [check the latency measurements](#how-fast-is-it) and [inspect the test setup](https://saadkamal.github.io/opensky/inside-opensky/).

## Shopping by voice

I asked Opensky to open Chrome, find a pink Instax Mini 13 at JB Hi-Fi and check the review. Then I asked it to add the camera to my cart and show me the result. I stopped before checkout.

[![Watch the 33-second Opensky demo of shopping by voice on Linux](docs/demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Watch with captions · 33 seconds**](https://saadkamal.github.io/opensky/#demo) · [Download the MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4) · [Latency tests](#how-fast-is-it)

I recorded this on Linux with ChatGPT and GPT-6.3 Astra in Fast mode. The run took 73 seconds. I trimmed the pauses and added a generated voiceover and music.

## From 2048 to a new wallpaper

**“Hey Opensky, can you open Chrome?”** I play a few moves, hand over the game, then ask Opensky to put a screenshot of the board beside a poem in LibreOffice. We plan a night of stargazing in Excalidraw and pick a new desktop background from the Webb gallery.

[![Play the 3 minute 40 second Opensky desktop demo on Linux](docs/demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**Watch with captions · 3 min 40 s**](https://saadkamal.github.io/opensky/#stargazing) · [MP4](https://saadkamal.github.io/opensky/demo/stargazing.mp4) · [How I recorded it and image credits](https://saadkamal.github.io/opensky/#recording)

I edited together several real Linux runs, shortened the waits and added a voiceover. For unedited timings, see [the latency tests](#how-fast-is-it).

## Inside Opensky

<table>
<tr><td width="50%"><img src="docs/screenshots/bar-typing.png" alt="The small bar with a typed question about a budget"></td><td width="50%"><img src="docs/screenshots/bar-reply.png" alt="The bar with a short answer below it"></td></tr>
<tr><td align="center">Type or say what you want</td><td align="center">Read the answer and ask more</td></tr>
<tr><td><img src="docs/screenshots/setup-welcome.png" alt="Setup opens on a night sky over mountains"></td><td><img src="docs/screenshots/setup-access.png" alt="Setup shows what Opensky is allowed to do"></td></tr>
<tr><td align="center">Set up by voice</td><td align="center">Stay in control of what it can do</td></tr>
<tr><td><img src="docs/screenshots/settings-main.png" alt="Settings inside the bar, with your AI, voice, when to ask, access and the shortcut"></td><td><img src="docs/screenshots/settings-ask.png" alt="Choose when Opensky asks: only when it matters, every click and keystroke, or never"></td></tr>
<tr><td align="center">Change one thing at a time</td><td align="center">Decide when it asks first</td></tr>
</table>

These screenshots show Opensky on macOS with sample data. [See every screen](design/SCREENS.md).

## How fast is it?

**“Scroll down” took 266 ms** on my Mac with local Whisper and my ChatGPT subscription connected. I measured from the last voiced audio block to the first changed pixels in an offscreen Electron window. I picked GPT-6.1 Terra for harder requests. The scroll itself used **zero screenshots, zero model calls and no OpenAI API key**. With just Whisper, the median was 267 ms.

All 20 warm scrolls went the right way in **262–271 ms**. I used generated speech on an M3 Max. A real microphone, OS input and physical display add work. Finding a button or finishing a task takes a different test.

**[Get the same setup, see how it works and rerun the test →](docs/fast-voice.md)** · [Raw data](docs/benchmarks/README.md) · [Engineering blog](https://saadkamal.github.io/opensky/inside-opensky/)

### Which setup should I use?

| I want to…                            | I’d start with                                                                                                                                       | What I measured                                                                                                      |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Get started with live screen sharing  | A [Google AI Studio key](https://aistudio.google.com/apikey) with **Live conversation** turned on. One connection handles voice and screen updates.                 | **1.31 s** to request a label after a color change.                                                                  |
| Navigate quickly with my ChatGPT plan | **ChatGPT**, with **Turn speech into text on this computer** on. Select Terra if your account offers it.                                                                       | **266 ms** to see a scroll in the test window. A request that needs ChatGPT takes longer.                            |
| Keep speech and images on my computer | **Keep it on this Mac** or **this PC**, which uses Qwen3-VL 2B. I timed the same model in [Ollama](docs/local.md#ollama). | **1.14 s** for the 2B model to point at a control from a screenshot. Built-in scroll commands skip the vision model. |

Those are three different tasks. [How I timed each one](docs/latency.md)

### What if the screen changes while I talk?

I asked Gemini Live to label the background color on a simulated desktop. Halfway through the voice clip, I switched the screen from blue to red. **All eight runs came back red**, four per model.

| Live model                       | Time to connect | End of speech to first action request |
| -------------------------------- | --------------: | ------------------------------------: |
| Gemini 4 Live · Google AI Studio |          0.83 s |                            **1.31 s** |
| Gemini 3.8 Live · OpenRouter     |          3.47 s |                            **1.16 s** |

These are medians from real API calls with generated speech. Setup happens once per session. The second timer starts at the end of the clip and stops when an action is ready, before any click or keystroke. [See all eight runs and try the test yourself](docs/latency.md).

### How fast are local models?

I asked each model to point at seven controls in the [original screenshots](docs/benchmarks/screenshots/). The clock starts with an image in memory and stops when Opensky has checked the proposed mark. Every attempt counts, including misses.

| Vision model                                                                    | Median wait | Points inside the control |
| ------------------------------------------------------------------------------- | ----------: | ------------------------: |
| Qwen3-VL 2B · Ollama                                                            |  **1.14 s** |                       7/7 |
| Gemma 3 4B · Ollama                                                             |      1.58 s |                       1/7 |
| Qwen4 35B-A3B · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |      1.77 s |                       7/7 |
| Qwen3-VL 4B · Ollama                                                            |      2.33 s |                       7/7 |
| Qwen3-VL 8B · Ollama                                                            |      4.94 s |                       7/7 |

**MiniCPM Live** answered a different question. I changed the color of a circle while speaking. It named the new color in all six warm trials, with a median wait of **1.31 s** for text. Studio’s Memory Saver reduced the server’s sampled peak from **11.47 to 9.89 GiB** in a separate session. MiniCPM can answer questions on its own. For desktop actions, choose a vision model and Whisper.

[Run locally](docs/local.md) · [How I timed each task and corrected a scoring error](docs/latency.md#local-models) · [Raw results](docs/benchmarks/)

### Does it work like [Skydive](https://learn.chatgpt.com/docs/features/skydive)?

[OpenAI’s Skydive](https://openai.com/index/meet-skydive/) streams screen video and voice to the model while it works. Opensky’s closest option is **Gemini Live**. It streams speech and checks for screen changes about once a second. A change immediately after a frame can take nearly a second to show up.

For “scroll down” I took a shortcut. Whisper starts transcribing while Opensky waits for the pause at the end of the command. If you keep talking, Opensky throws away that early transcript. If you stop and the command matches, it can scroll immediately.

![Opensky starts local transcription during the pause. An exact command scrolls locally. Requests that need vision take a separate route.](docs/voice-paths.svg)

[OpenAI’s speed test](https://openai.com/index/meet-skydive/) starts with new information on screen and ends with a click. My scroll test starts with the end of speech and measures a page moving. The results can’t establish which app is faster.

## Choose a connection

Choose an AI in setup, or change it later under **Settings → Your AI**. The one you have stays until the new one works. [Compare three setups](docs/fast-voice.md)

| In setup | How it works | What you need |
| --- | --- | --- |
| Use ChatGPT | On Mac and Windows, speech becomes text on your computer by default, and exact navigation and screenshot commands stay there. Other requests send the text and a screenshot. If [speech to text is off](#who-hears-my-voice), as it is at first on Linux, ChatGPT gets your voice clip instead. | A ChatGPT account. Opensky gets OpenAI’s sign-in program for you if you don’t have Codex. |
| Keep it on this Mac or this PC | Qwen3-VL 2B and speech recognition both run on your computer. | A 1.9 GB download, once. Mac and Windows. |
| API key · OpenAI | Sends text and a screenshot on demand, with storage turned off. Starts with `gpt-6.1-terra`. **Live conversation** uses `gpt-realtime-2.1`. | [OpenAI API key](https://platform.openai.com/api-keys). Billed separately from ChatGPT. |
| API key · Google | Starts with Gemini 4 Live, which streams your voice and screen while you talk. Turn off **Live conversation** to send text and a screenshot on demand with `gemini-4-neon`. | [Google Gemini API key](https://aistudio.google.com/apikey) |
| API key · Anthropic | Sends text and a screenshot on demand. Starts with `claude-haiku-5-5`. | [Claude API key](https://platform.claude.com/settings/keys). Billed separately from a Claude subscription. |
| API key · OpenRouter | Sends text and a screenshot on demand. Starts with `openai/gpt-6.1-terra`. **Live conversation** uses `google/gemini-3.8-live`. | [OpenRouter key](https://openrouter.ai/settings/keys) |
| API key · Vercel AI Gateway | Sends text and a screenshot on demand. Starts with `openai/gpt-6.1-terra`. | [AI Gateway key](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| API key · DeepSeek | Sends text and a screenshot on demand. Starts with `deepseek-flash`, with thinking off. | [DeepSeek API key](https://platform.deepseek.com/api_keys) |
| API key · TrustedRouter | Sends text and a screenshot on demand. Starts with `anthropic/claude-haiku-5.5`. | [TrustedRouter key](https://trustedrouter.com/console/api-keys) |
| Connect your own server | Sends text and screenshots to your address, and nowhere else. | An address, a model that can see pictures and use tools, and a key if your server needs one. [Ollama and MonstarX Studio](docs/local.md) work this way. |

On Linux, the app doesn’t include speech recognition yet. [Add Whisper](docs/local.md#add-voice-with-whisper), use a live conversation, or let ChatGPT hear you if its model understands speech.

<details>
<summary>Signing in, changing models and tuning voice speed</summary>

- **ChatGPT.** Press **Use ChatGPT** and sign in. If you already use Codex, Opensky uses that sign-in. On supported models such as [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra), **Settings → Your AI → Speed → Fast** shortens the pause before sending a direct voice clip from 1.2 to 0.9 seconds. It uses more of your plan. A failed request never switches you to API billing.
- **Another model.** Open **Settings → Your AI**. Opensky suggests a few. Choose **More models** to browse the rest. On a local server, Opensky checks a new model when you select it.
- **Live conversation.** Turn it on under **Settings → Your AI**. Your voice and screen go to that company until you stop, and it costs more. **Stop** ends both. Replies appear as text in the bar.
- **Your own server.** For a server on this computer, use an address like `http://127.0.0.1:8080/v1`. On a trusted network, HTTP also works with a private IP such as `http://192.168.1.20:8080/v1` or a device name such as `http://studio.local:1234/v1`. HTTP is unencrypted. Use HTTPS for public addresses and other hostnames such as `gateway.example.com`, even if they resolve to a private IP. For a server on this computer, a private IP or a `.local` address, **Connect** just lists the models. Choose one and press **Continue** to test it with a tiny picture. For other addresses, Opensky tests up to four models while building the list. If yours isn’t listed, type its name. [What the server receives and how to set an environment key](SECURITY.md#custom-gateways).
  For Azure OpenAI, enter `https://<resource>.openai.azure.com` and type your deployment name as the model.
- **API keys.** Paste your key in setup, or set `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `TRUSTEDROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `DEEPSEEK_API_KEY`, `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` before you open Opensky. One OpenRouter key works for both ways of using it.
- **Ollama, MonstarX Studio and MiniCPM from 0.8.0.** If you connected one of these before, it keeps working. New connections to Ollama and Studio go through **Connect your own server**. MiniCPM Live can’t be chosen in the new setup.

</details>

## What does it cost?

Opensky is free. Built-in commands and [local models](docs/local.md) have no API fees. ChatGPT uses your plan’s allowance.

For paid APIs, I assumed 30 six-second voice commands per hour, one action and a follow-up per command, and a new session every three commands.

| Connection                               | 1 hour | 5 hours | 8 hours |
| ---------------------------------------- | -----: | ------: | ------: |
| OpenAI · GPT-Realtime-2.1 mini           |  $0.22 |   $1.10 |   $1.76 |
| OpenAI · GPT-Realtime-2.1                |  $1.33 |   $6.63 |  $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast   |  $0.92 |   $4.58 |   $7.34 |
| DeepSeek · V4.1 Flash, off-peak          |  $0.02 |   $0.12 |   $0.20 |
| OpenRouter · Gemini 4 Neon               |  $0.55 |   $2.76 |   $4.41 |
| Gemini Live · 10 min of sharing per hour |  $0.63 |   $3.15 |   $5.04 |
| Gemini Live · 60 min of sharing per hour |  $3.08 |  $15.39 |  $24.63 |

Both Gemini Live estimates cover the same 30 commands. The difference is how long you leave sharing on between requests. DeepSeek charges double during peak hours (01:00–04:00 and 06:00–10:00 UTC on weekdays, except Chinese public holidays). [See the rates and adjust the estimate for your own use](docs/costs.md). All amounts are in USD.

## Local commands

Type one command at a time to skip the model. If you’re already sharing your screen or mic, press **Stop** first to end that stream.

Try `open downloads`, `next tab`, `zoom in`, `double click` and `bold the selection`. For a follow-up, enter `scroll down a bit`, then `a little more` within 15 seconds. The same shortcuts work by voice whenever speech is turned into text on your computer.

[Browse the local commands and see what stays on your computer →](docs/commands.md)

| Type this                                         | What happens                                                 |
| ------------------------------------------------- | ------------------------------------------------------------ |
| `open calculator` · `open files` · `open browser` | Open an app. The available apps depend on your desktop.      |
| `scroll down` · `scroll up 400`                   | Scroll under the pointer.                                    |
| `click`                                           | Click at the pointer. Submit with Enter.                     |
| `type Hello`                                      | Type `Hello` into the active app.                            |
| `press primary+a`                                 | Send Command+A on Mac or Ctrl+A on Windows and Linux.        |
| `label Look here`                                 | Show a temporary label on the screen.                        |
| `screenshot`                                      | Copy the screen to the clipboard, replacing its contents.    |
| `record 3`                                        | Save a silent WebM in Movies or Videos. Choose 1–15 seconds. |

I ran `label` 20 times on an Apple Silicon Mac with the bar already open. The median was **7.7 ms** and the 95th percentile was **10.1 ms** from submission to the overlay update, before the screen refreshed. Try `npm run smoke` on your machine.

## Frequently asked questions

### Can I use Opensky without ChatGPT?

Yes. Type [built-in commands](docs/commands.md) with no account, [run a model locally](docs/local.md) or connect another [provider](#choose-a-connection). A ChatGPT subscription is optional.

### Can voice control work offline?

Yes. Choose **Keep it on this Mac** or **this PC** in setup. After one 1.9 GB download, you can disconnect from the internet and ask Opensky to scroll, find a button or explain what’s on screen. On Linux, or to use your own model, [set up offline voice control](docs/local.md).

### Who hears my voice?

Open **Settings → Voice** before you speak. It shows where your voice goes with the AI you’re using.

- **Your computer.** This is the default on Mac and Windows, and the only way with your own server, Anthropic, DeepSeek, Vercel or TrustedRouter. Your AI gets the text.
- **A live conversation.** Your voice goes to that AI while you talk.
- **ChatGPT.** If **Turn speech into text on this computer** is off, ChatGPT gets a voice clip of each request, provided the model understands speech. It starts off on Linux. If you turned it off in an earlier version, it stays off after an update. Turn it on to keep the sound on your computer. Linux also needs [Whisper](docs/local.md#add-voice-with-whisper) for that. Starting Whisper doesn’t turn it on for you.
- **OpenRouter on Linux.** If the model you picked understands speech, OpenRouter and that model’s provider get a voice clip of each request. On Mac and Windows they get the text.

If speech recognition on your computer fails, voice stops. Opensky never sends the sound somewhere else instead.

### Does my own server hear my voice?

No. Opensky turns speech into text on your computer, even when your model accepts audio. On Linux, [start Whisper](docs/local.md#add-voice-with-whisper) first.

If the transcript matches a built-in command like `scroll down`, Opensky runs it locally. For requests that need the model, Opensky sends the text and any required screenshots to your server. [What leaves your computer?](SECURITY.md#what-leaves-your-computer)

### Why does my custom gateway show JSON instead of taking an action?

If the bar shows `{"steps": ...}` or `</tool_call>`, the model may have written an action as plain text. Opensky displays text in `message.content` and only considers actions sent through `message.tool_calls`. In **Settings → Your AI**, choose a model that supports both images and native tool calls. If you run the gateway, check that it forwards tool calls in the Chat Completions response.

### Can I ask Opensky to show me where to click?

Try **“Point to the mute button.”** Opensky can mark the control on screen. It can also press the button for you. If that could cost something, it asks first. [When Opensky asks](docs/commands.md#reviewing-an-action).

## Build from source

Use Node.js 24 and npm. On Linux, install the [desktop tools](docs/linux.md) first.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
node scripts/check-lockfile.js
npm ci --ignore-scripts
npm start
```

| Command                        | Purpose                                                                                                                                 |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                | Check formatting and run the offline tests.                                                                                             |
| `npm run audit:deps`           | [Check dependencies](SECURITY.md#dependency-checks) for known vulnerabilities and verify registry signatures. Requires internet access. |
| `npm run test:scroll`          | Time a spoken scroll in an isolated window with [local Whisper](docs/fast-voice.md#run-the-test).                                       |
| `npm run test:gemini`          | Time a [Gemini Live request](docs/latency.md#run-it-yourself) with a simulated desktop. API charges may apply.                          |
| `npm run smoke`                | Launch an isolated graphical test with synthetic screen data.                                                                           |
| `npm run cli -- "request"`     | Run a text request from the [command line](docs/cli.md) without the app window.                                                         |
| `npm run pack`                 | Build and inspect an unpacked app for this OS.                                                                                          |
| `npm run dist`                 | Build installers and archives for your platform.                                                                                        |
| `npm run test:local -- ollama` | [Test a local model](docs/latency.md#local-models) on the sample screenshots.                                                           |

If you try Opensky on a new desktop, I’d love to hear which shortcuts worked and whether the clicks landed where you expected. [Report a bug](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) or [find your way around the code](CONTRIBUTING.md).

I built Opensky with **[GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) in Codex**. Astra wrote the app and tests, helped me cut latency and packaged the builds for all three platforms. [You choose the model](#choose-a-connection) when you run it.

## License

Opensky is an independent project. You can use, change and fork the app under the [MIT license](LICENSE). The desktop drivers, tests and artwork are here too. You don’t need an Opensky account or a private backend. Third-party tools, models and hosted services have their own terms. [Benchmark credits](demo/README.md#credits).

Copyright 2026 Saad Kamal and Opensky contributors.
