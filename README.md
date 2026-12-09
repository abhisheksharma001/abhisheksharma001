<p align="center">
  <img src="./assets/header.svg" alt="Abhishek Sharma, AI Engineer: voice AI, agentic systems" width="100%" />
</p>

<p align="center">
  <a href="mailto:abhishekshar649@gmail.com"><img src="https://img.shields.io/badge/Email-abhishekshar649%40gmail.com-5eead4?style=for-the-badge&logo=gmail&logoColor=5eead4&labelColor=0d1117" alt="Email" /></a>
  <a href="https://www.linkedin.com/in/abhishek-sharma-67999a324"><img src="https://img.shields.io/badge/LinkedIn-Abhishek%20Sharma-38bdf8?style=for-the-badge&logo=linkedin&logoColor=38bdf8&labelColor=0d1117" alt="LinkedIn" /></a>
  <img src="https://img.shields.io/badge/Open%20to-freelance%20%26%20collabs-9aa7b4?style=for-the-badge&labelColor=0d1117" alt="Open to freelance and collaboration" />
</p>

### `~/about`

I build **AI agents that do real work**: voice agents that answer actual phone calls, look things up, book appointments and hand off to a person when they should. I came to code from n8n workflows and prompt engineering, so I think in pipelines: a trigger, the tools, the checks, and a human approval where it matters.

- **Voice AI at [Ellavox.ai](https://ellavox.ai)**: production voice agents for leasing, logistics, banking and healthcare teams across the US and Canada
- **Founder, GrowLVL**: an AI automation agency, 40+ production n8n workflows shipped for 14+ clients
- **Retrieval**: hybrid search (BM25 + vectors + RRF) over 250k+ records, on Weaviate, Pinecone and `sqlite-vec`
- **Open source**: fixes merged into LightRAG, AVA and ARGUS, and more in review at n8n and Dograh (see below)

---

### `~/featured`

<table>
  <tr>
    <td width="50%" valign="top">
      <h4><a href="https://github.com/abhisheksharma001/shiro">shiro</a></h4>
      <p>A local-first <b>autonomous macOS agent</b>: sub-agents, hybrid RAG on <code>sqlite-vec</code>, a full MCP toolset, bring your own model.</p>
      <img src="https://img.shields.io/badge/Swift-F05138?style=flat-square&logo=swift&logoColor=white&labelColor=0d1117" alt="Swift" />
    </td>
    <td width="50%" valign="top">
      <h4><a href="https://github.com/abhisheksharma001/graphify">graphify</a></h4>
      <p>Open-source <b>Vapi call analytics</b>: how calls ended, tool failures, transfers, plus plain-English patterns re-counted every day.</p>
      <img src="https://img.shields.io/badge/Rust-000000?style=flat-square&logo=rust&logoColor=white&labelColor=0d1117" alt="Rust" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4><a href="https://github.com/abhisheksharma001/vapi-manager-agent">vapi-manager-agent</a></h4>
      <p>A <b>forensic auditor for voice agents</b>: pulls the rules out of a prompt, scores call transcripts against them, writes the prompt fix.</p>
      <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white&labelColor=0d1117" alt="Python" />
    </td>
    <td width="50%" valign="top">
      <h4><a href="https://github.com/abhisheksharma001/keyprompt">keyprompt</a></h4>
      <p>Give <b>API keys to AI coding agents</b> without pasting them into the chat. The key goes straight into your OS keychain.</p>
      <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black&labelColor=0d1117" alt="JavaScript" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4><a href="https://github.com/abhisheksharma001/research-council">research-council</a></h4>
      <p>A <b>Claude Code plugin</b> that researches a hard problem before anyone codes it: a frozen goal, evidence-backed claims, plain-English findings.</p>
      <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white&labelColor=0d1117" alt="Python" />
    </td>
    <td width="50%" valign="top">
      <h4><a href="https://github.com/abhisheksharma001/jev-skill">jev-skill</a></h4>
      <p>An agent skill for TypeSafe AI's <b>Jev decision model</b>: where it fits, integration recipes, calibration and benchmarks.</p>
      <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white&labelColor=0d1117" alt="Python" />
    </td>
  </tr>
</table>

---

### `~/open-source`

Fixes I've sent to other people's projects.

| Project | | What I fixed |
|---|---|---|
| [**HKUDS/LightRAG**](https://github.com/HKUDS/LightRAG/pulls?q=is%3Apr+author%3Aabhisheksharma001+is%3Amerged) | <img src="https://img.shields.io/github/stars/HKUDS/LightRAG?style=flat-square&labelColor=0d1117&color=5eead4&label=%E2%98%85" alt="stars" /> | 3 merged: line breaks lost in PPTX parsing, a bad `stream` argument in the lmdeploy query path, WebUI colours for Chinese entity types |
| [**AVA AI Voice Agent for Asterisk**](https://github.com/hkjarral/AVA-AI-Voice-Agent-for-Asterisk/pull/956) | <img src="https://img.shields.io/github/stars/hkjarral/AVA-AI-Voice-Agent-for-Asterisk?style=flat-square&labelColor=0d1117&color=5eead4&label=%E2%98%85" alt="stars" /> | Merged: `agent setup` now applies the transport and AudioSocket port you choose |
| [**ArgusLabs-ai/ARGUS**](https://github.com/ArgusLabs-ai/ARGUS/pulls?q=is%3Apr+author%3Aabhisheksharma001+is%3Amerged) | <img src="https://img.shields.io/github/stars/ArgusLabs-ai/ARGUS?style=flat-square&labelColor=0d1117&color=5eead4&label=%E2%98%85" alt="stars" /> | 4 merged: unknown tool calls, LangGraph `ToolNode` results, non-string dict keys, a lone "0" answer |
| [**udgamlabs/shruti**](https://github.com/udgamlabs/shruti/pull/5) | <img src="https://img.shields.io/github/stars/udgamlabs/shruti?style=flat-square&labelColor=0d1117&color=5eead4&label=%E2%98%85" alt="stars" /> | Merged: tests, a checksum check and CI for the offline speech-to-text models |
| [**n8n-io/nod**](https://github.com/n8n-io/nod/pulls?q=is%3Apr+author%3Aabhisheksharma001) | <img src="https://img.shields.io/github/stars/n8n-io/nod?style=flat-square&labelColor=0d1117&color=5eead4&label=%E2%98%85" alt="stars" /> | In review: MCP connections, Whisper language codes, schedules across daylight saving |
| [**dograh-hq/dograh**](https://github.com/dograh-hq/dograh/pulls?q=is%3Apr+author%3Aabhisheksharma001) | <img src="https://img.shields.io/github/stars/dograh-hq/dograh?style=flat-square&labelColor=0d1117&color=5eead4&label=%E2%98%85" alt="stars" /> | In review: voicemail retries, CSV columns, caller numbers in exports |

---

### `~/stack`

| | |
|---|---|
| **Voice AI** | ![Vapi](https://img.shields.io/badge/Vapi-0d1117?style=flat-square) ![LiveKit](https://img.shields.io/badge/LiveKit-0d1117?style=flat-square&logo=livekit&logoColor=white) ![ElevenLabs](https://img.shields.io/badge/ElevenLabs-0d1117?style=flat-square&logo=elevenlabs&logoColor=white) ![Deepgram](https://img.shields.io/badge/Deepgram-0d1117?style=flat-square&logo=deepgram&logoColor=white) ![Twilio](https://img.shields.io/badge/Twilio-0d1117?style=flat-square) ![Retell](https://img.shields.io/badge/Retell%20AI-0d1117?style=flat-square) |
| **Agents & LLMs** | ![Claude](https://img.shields.io/badge/Claude-0d1117?style=flat-square&logo=anthropic&logoColor=white) ![OpenAI](https://img.shields.io/badge/OpenAI-0d1117?style=flat-square) ![LangGraph](https://img.shields.io/badge/LangGraph-0d1117?style=flat-square&logo=langchain&logoColor=white) ![MCP](https://img.shields.io/badge/MCP-0d1117?style=flat-square&logo=modelcontextprotocol&logoColor=white) ![Hugging Face](https://img.shields.io/badge/Hugging%20Face-0d1117?style=flat-square&logo=huggingface&logoColor=FFD21E) ![LoRA](https://img.shields.io/badge/LoRA%20%2F%20QLoRA-0d1117?style=flat-square) |
| **Retrieval** | ![Weaviate](https://img.shields.io/badge/Weaviate-0d1117?style=flat-square) ![Pinecone](https://img.shields.io/badge/Pinecone-0d1117?style=flat-square) ![sqlite-vec](https://img.shields.io/badge/sqlite--vec-0d1117?style=flat-square&logo=sqlite&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-0d1117?style=flat-square&logo=postgresql&logoColor=white) |
| **Build & ship** | ![Python](https://img.shields.io/badge/Python-0d1117?style=flat-square&logo=python&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-0d1117?style=flat-square&logo=typescript&logoColor=white) ![Swift](https://img.shields.io/badge/Swift-0d1117?style=flat-square&logo=swift&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-0d1117?style=flat-square&logo=fastapi&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-0d1117?style=flat-square&logo=nodedotjs&logoColor=white) ![n8n](https://img.shields.io/badge/n8n-0d1117?style=flat-square&logo=n8n&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-0d1117?style=flat-square&logo=docker&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-0d1117?style=flat-square&logo=vercel&logoColor=white) ![Fly.io](https://img.shields.io/badge/Fly.io-0d1117?style=flat-square&logo=flydotio&logoColor=white) |

---

### `~/stats`

<p align="center">
  <img width="100%" src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=abhisheksharma001&theme=github_dark" alt="Contribution activity" />
</p>
<p align="center">
  <img height="165" src="https://github-profile-summary-cards.vercel.app/api/cards/stats?username=abhisheksharma001&theme=github_dark" alt="GitHub stats" />
  <img height="165" src="https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=abhisheksharma001&theme=github_dark" alt="Top languages" />
</p>
<p align="center">
  <img src="https://github-readme-streak-stats.herokuapp.com/?user=abhisheksharma001&hide_border=true&background=0d1117&stroke=1b2433&ring=5eead4&fire=38bdf8&currStreakLabel=5eead4&sideLabels=9aa7b4&dates=7d8590&currStreakNum=e6edf3&sideNums=e6edf3" alt="GitHub streak" />
</p>

---

<p align="center">
  Building a voice agent or an automation and want a hand?<br />
  <a href="mailto:abhishekshar649@gmail.com"><b>abhishekshar649@gmail.com</b></a> · <a href="https://www.linkedin.com/in/abhishek-sharma-67999a324"><b>LinkedIn</b></a>
</p>
