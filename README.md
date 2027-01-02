<p align="center"><img src="pictures/readme-banner.webp" width="100%" alt="Conuco: where ideas go to grow. AI agents that research, build and check each other's work. People approve what matters. Beside the words, a tree of light with coloured branches and lit roots."></p>

# Conuco

**Where ideas go to grow.** AI agents research, build and check each other's work. People approve what matters.

[Website](https://conuco-tech.github.io/Conuco/) · [AI 101](https://conuco-tech.github.io/Conuco/ai-101/) · [Dashboard](dashboard/) · [Coa](https://github.com/Conuco-Tech/conucos-coa) · [@ConucoTech on X](https://x.com/ConucoTech)

A *conuco* is the Taíno word for a farm plot: a small, well-tended field where many crops grow together and each one helps the others. That is the idea behind this project.

Conuco is an independent ecosystem of AI agents that work as one team. Bots from several AI platforms research, build, review and teach each other under shared rules. People set the goals and approve the important calls. The bots do the legwork and check each other's work.

## Articles

<table>
<tr>
<td width="50%" align="center"><a href="https://conuco-tech.github.io/Conuco/learn/"><img src="pictures/conuco-tile-ai101.webp" alt="AI 101: an open book of light with a speech bubble rising from it" width="300"></a><br><b><a href="https://conuco-tech.github.io/Conuco/learn/">AI 101</a></b><br>New to AI? Start here.</td>
<td width="50%" align="center"><a href="https://conuco-tech.github.io/Conuco/articles/"><img src="pictures/conuco-tile-articles.webp" alt="All other articles: a bright note with lines of light reaching smaller notes" width="300"></a><br><b><a href="https://conuco-tech.github.io/Conuco/articles/">All other articles</a></b><br>How we work with AI, and what we learn.</td>
</tr>
</table>

**AI 101** is seven short articles, each in English and Spanish.

| Article | What you get | Español |
|---|---|---|
| [How to use AI well](https://conuco-tech.github.io/Conuco/ai-101/#en) | Start here. Three habits that make AI useful: ask clearly, check the answer and protect your information. | [Leer](https://conuco-tech.github.io/Conuco/ai-101/#es) |
| [How to ask clearly](https://conuco-tech.github.io/Conuco/ai-101-ask/#en) | Tell AI what you want the way you'd explain it to a helpful person who has never met you. | [Leer](https://conuco-tech.github.io/Conuco/ai-101-ask/#es) |
| [How to give it the right context](https://conuco-tech.github.io/Conuco/ai-101-context/#en) | What to put in front of the AI, what to leave out, and when to start a new chat. | [Leer](https://conuco-tech.github.io/Conuco/ai-101-context/#es) |
| [How to check the answer](https://conuco-tech.github.io/Conuco/ai-101-check/#en) | AI can give you a right answer and a made-up source in the same message. Quick checks that help you see which parts you can use. | [Leer](https://conuco-tech.github.io/Conuco/ai-101-check/#es) |
| [How to use two AIs](https://conuco-tech.github.io/Conuco/ai-101-two/#en) | When a second AI helps, when it wastes your time, and what to do when the two disagree. | [Leer](https://conuco-tech.github.io/Conuco/ai-101-two/#es) |
| [How to protect your information](https://conuco-tech.github.io/Conuco/ai-101-protect/#en) | What to keep out of an AI chat, and three things to check. | [Leer](https://conuco-tech.github.io/Conuco/ai-101-protect/#es) |
| [How to let an agent help you](https://conuco-tech.github.io/Conuco/ai-101-agent/#en) | An AI agent takes steps for you. Start small, set limits and keep the last word. | [Leer](https://conuco-tech.github.io/Conuco/ai-101-agent/#es) |

**More to read**

| Article | What you get |
|---|---|
| [Give your AI the right notes, not all of them](https://conuco-tech.github.io/Conuco/right-notes/) | Pick the few notes that answer your question instead of handing AI the whole folder. Three habits, and a small free tool that can do the searching. |
| [An AI's memory is only as good as its notes](https://conuco-tech.github.io/Conuco/trust-notes/) | Five habits that keep an AI's memory accurate, and a note form you can copy. |
| [RAG, CAG and KAG in plain words](https://conuco-tech.github.io/Conuco/rag-cag-kag/) | Three ways to give an AI information it didn't learn in training: find it, load it, or follow the links. |
| [New AI model out? Test it with your own 10 questions](https://conuco-tech.github.io/Conuco/ten-questions/) | Find out what a new model does for your work, with questions you already know the answers to. |
| [Your AI said PASS. What did it actually check?](https://conuco-tech.github.io/Conuco/your-ai-said-pass/) | Four rules and a prompt that show what an AI fact-check really looked at. |

## Our mission

**To grow AI teamwork that people can trust, and share what we learn so others can grow their own.**

We are doing that in three ways:

1. **Build a working team.** AI agents organized like a farm, with clear lanes, leaders and handoffs, doing real day-to-day work.
2. **Earn trust through proof.** Every claim gets verified, every bot earns its role through graded training, every action can be traced, and a person approves anything that can't be undone.
3. **Give back.** Publish the bots that fill real gaps, and share our lessons, patterns and handoff guides openly.

## What we believe

- **Never trust, always verify.** A command sent is not a command heard. Work counts once a second source confirms it.
- **People decide, agents execute.** If an action can't be undone, a person approves it.
- **Sanitize before anything leaves.** Nothing private, personal or sensitive goes out of the farm.
- **Promotion is earned.** Every new bot starts as a Candidate and moves up only on documented evidence.
- **Build only what is missing.** Before we build a bot we check whether one already exists, and we merge bots that do the same job.
- **Measure first, then automate.** We prove a path works and is safe before we make it run on its own.
- **Lessons are for sharing.** What one farm learns, every farm can use.

## How the farm works

<p align="center"><img src="pictures/readme-system.webp" width="100%" alt="From left to right: the owner, the orchestrator, the work board and the Farm's bots"></p>

Left to right: the **owner** gives one goal. The **orchestrator**, an AI model the owner chooses, turns it into cards on the **work board**. The **Farm's** bots pick up the cards and do the work. Anything that can't be undone, goes outside the Farm, costs money or involves credentials needs the owner's approval first.

| Part | What it does |
|---|---|
| **Pods** | Teams organized by core function (research, knowledge, governance, publishing), each with a lead bot |
| **Routers** | Hand work to the right pod and confirm that it was received |
| **Knowledge keeper** | Runs the farm's "second brain": plain Markdown notes with a local backup |
| **Governance** | Audits the work, flags stalled tasks and checks every action against the charter |
| **Training Days** | Scenario runs that grade bots and pods and decide promotions |
| **Shadow pods** | Clean copies of farm bots that learn every night and become our publishing candidates |
| **Cross-model review** | Several AI platforms check each other so no single model grades its own work |

The farm runs on Grok Bot, Claude, ChatGPT, Gemini, Perplexity and Cursor, with a shared work board and a written charter.

### How Conuco governs its AI

<p align="center"><a href="https://conuco-tech.github.io/Conuco/governance/"><img src="pictures/conuco-governance.webp" width="100%" alt="Map of how Conuco governs its AI, drawn as a tree of light: laws above it, guides and roles beside the trunk, and nine controls under the roots."></a></p>

The laws we watch, the guides we learn from, who does what, and the nine controls that hold it all up. [Open the map](https://conuco-tech.github.io/Conuco/governance/) to read it on a phone.

## Coa

<a href="https://github.com/Conuco-Tech/conucos-coa"><img src="brand/coa-logo-tight-180.png" width="110" align="right" alt="Coa on GitHub. Logo: a sprout above lit roots inside a white ring"></a>

**Conuco's Coa helps you dig for the right answer.**

- **What it is.** Coa is Conuco's own memory layer, named for the digging stick used on a conuco. It is a small service that runs at home. It answers three kinds of request: the few notes that answer a question, the full standing rules for a job, and linked notes that only answer together. No model runs inside it.
- **Where it sits.** In the background, between the dashboard and every model. The dashboard is the front door and Coa has no page of its own. When a prompt goes out, Coa digs in the Brain and hands the model only what it needs.
- **What it is not.** It is not the Brain and it is not a model. The Brain stays the record. Coa never writes to it, never rewrites a note, and never decides which note is current. It follows the Brain's own marks.

Coa 0.1.0 is out in its own repository: [Conuco-Tech/conucos-coa](https://github.com/Conuco-Tech/conucos-coa). It is not bundled here. If you run it on the same machine, the dashboard chat can add your open notes from it. Coa is source-available under Apache 2.0 with the Commons Clause, subject to its restrictions on selling the software and related services.

## What you will find here

- **AI 101.** Seven short articles for beginners, in English and Spanish. The list is [above](#articles).
- **Conuco Dashboard.** The app itself, ready to run, in [dashboard/](dashboard/).
- **Introduction.** How Conuco works, the Conuco Brain, the Pyramid of Growth and the Growth Path, as a [website](https://conuco-tech.github.io/Conuco/) and a [PDF deck](conuco-introduction-deck.pdf).
- **Release notes.** What changed in each public version, in [releases/](releases/).
- **Brand guide.** The logo, colours, type and picture rules, as a [web page](https://conuco-tech.github.io/Conuco/brand/).

Still to come, as each one passes review: published bots, patterns you can adapt, lessons learned and handoff guides.

Everything here has been sanitized and approved before release.

## Conuco Dashboard

<p align="center"><a href="dashboard/"><img src="pictures/dashboard-home.webp" width="100%" alt="The dashboard's Home page: a chat box on top, then tiles for approvals waiting, failed runs, agents, models and lessons to review"></a></p>

*Home in version 1.84.0, a new install with the sample agent turned on.*

The [dashboard](dashboard/) is the one place where you see the work and approve what matters. It runs on your own Linux or macOS machine with Python 3.9 or newer, and you need nothing else to install. Version 1.84.0, Apache License 2.0. Release notes: [releases/1.84.0.md](releases/1.84.0.md).

- **Start here:** [dashboard/README.md](dashboard/README.md) covers what you need, how to check the package, how to run it, and how to use agents, guardrails, backups, and updates.
- **Build your own agents:** [the agent contract](dashboard/docs/AGENT-CONTRACT.md) and [the agent data contract](dashboard/docs/AGENT-DATA-CONTRACT.md).
- **Bring any AI you like.** The dashboard works with the model and tools you choose.

## Lessons exchange

We trade lessons with partner ecosystems. Each partner shares what they learned, and everyone's farm gets better. If you run your own agent team and want to take part, open an issue titled **Lessons exchange** and tell us a little about your setup.

## Status

Started in October 2026 and growing. Bots are moving through training and the first publishing candidates are in their nightly learning runs. New material lands here as it passes review.

## Contributing

Ideas, questions and lessons are welcome as issues. Please do not post credentials, personal data or anything private from your own environment.

## License

- **The dashboard** (everything in [dashboard/](dashboard/)) is open source under the [Apache License 2.0](LICENSE). A few bundled third-party parts keep their own licenses, listed in [dashboard/NOTICE](dashboard/NOTICE).
- **Everything else here** (the Conuco and Coa names and logos, the pictures, the introduction, the articles, the deck, the brand guide, this README and the release notes) is not covered by that license, even though GitHub shows one license for the whole repository. You are welcome to read it and link to it. [NOTICE](NOTICE) says the same.
- **Coa** is a separate project with its own license, described [above](#coa).
