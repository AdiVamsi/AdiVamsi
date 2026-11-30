<a href="https://portfolio-orpin-rho-13.vercel.app"><picture><source media="(max-width: 600px)" srcset="images/live/hero-phone.svg"><img src="images/live/hero.svg" width="100%" alt="Adi Vamsi Sai Maddirala, generative AI engineer, six years in software. Most AI will answer anything. Mine has to prove it."></picture></a>

I build AI that checks its facts, shows where the answer came from, and knows when to ask a person. Most recently I was a GenAI Developer at **H-E-B**, and before that a Software Engineer at **Microsoft**.

On this page, **color means there's a source.** When it has to refuse, the color goes out.

[**Resume**](https://portfolio-orpin-rho-13.vercel.app/Adi_Vamsi_Sai_Resume_GenAI_Engineer.pdf) · [**Portfolio**](https://portfolio-orpin-rho-13.vercel.app) · [**LinkedIn**](https://www.linkedin.com/in/adi-vamsi-sai-maddirala-326667128) · [**Email**](mailto:adivamsi1998@gmail.com)

<br>

## Don't read my numbers. Feel them.

<picture><source media="(max-width: 600px)" srcset="images/live/feel-phone.svg"><img src="images/live/feel.svg" width="100%" alt="In real time: a slow reply at H-E-B went from 4.2 to 3.1 seconds, and a busy endpoint at Microsoft from 480 to 350 milliseconds. Finding the right policy went from 78% to 89%. 28 recurring failures became regression tests."></picture>

<sub>Reply and request times are 95th percentile, from load tests. The H-E-B one had 25 users.</sub>

<br>

## What I've built

<picture><source media="(max-width: 600px)" srcset="images/live/demos-phone.svg"><img src="images/live/demos.svg" width="100%" alt="Customer Support Copilot checks what a customer is allowed to see before it searches, and links its sources. Incident Triage Assistant lines deploys up with error spikes and ranks likely causes with evidence. Product Analytics Assistant turns plain English into SQL, checks it, and shows its work."></picture>

<sub>Drawings of how each one works, not screenshots.</sub>

Code you can read: [insurance-claim-rag](https://github.com/AdiVamsi/insurance-claim-rag) cites the exact clause or refuses, [indian-sme-engine](https://github.com/AdiVamsi/indian-sme-engine) says who to call next, and [agent-hub](https://github.com/AdiVamsi/agent-hub) runs 15 agents overnight and rolls back what doesn't help.

<br>

## My resume, folded up

<details><summary><b>H-E-B</b> · GenAI Developer · Jan 2023 to Nov 2026</summary>

&nbsp;

- Built a customer support assistant for curbside pickup and delivery in Python and FastAPI. In a pilot of 120 order-status inquiries, the median lookup went from **3 minutes to 2**.
- Connected it to order and fulfillment APIs through read-only function calling. Pickup status comes from live records, and substitution and refund policies come from a separate RAG pipeline.
- Took top-three retrieval accuracy from **78% to 89%** on held-out questions with policy-version filters and reranking. Built the 240-question evaluation set with support reviewers.
- Cut 95th-percentile response time from **4.2 to 3.1 seconds** in a 25-user load test by caching policy lookups and running independent API calls at the same time.
- Added rules for handing stale orders, unavailable items, and refunds that need approval to a person. Tested all **36 escalation cases** before each release.
- Went through unresolved conversations with support leads and turned **28 recurring failures** into regression tests for prompts, tools, and policy updates.

Python, FastAPI, LangChain, LangGraph, ChromaDB, OpenAI API, Claude, Gemini, PostgreSQL, Redis, Kafka, Airflow, AWS (Bedrock, Lambda, ECS, S3), Docker, Kubernetes, GitHub Actions, CI/CD, OpenTelemetry

</details>
<details><summary><b>Microsoft</b> · Software Engineer · Dec 2020 to Dec 2022</summary>

&nbsp;

- Built and maintained REST endpoints for a distributed backend service, with input validation and contract tests across **8 endpoints** that other services depend on.
- Cut 95th-percentile latency from **480 to 350 ms** in load tests on a busy endpoint by batching database reads and removing a redundant service call.
- Automated **45 API regression checks** in Python and CI, taking manual release checks from **90 to 55 minutes** per release.
- Added correlation IDs and structured logs across **3 services**, so on-call engineers could trace a failed request from the API to the dependency behind it.
- Reproduced intermittent timeouts under load and added bounded retries, with regression tests for timeouts, duplicate requests, and partial responses.

Python, Java, C#, Spring Boot, REST APIs, microservices, SQL Server, Azure SQL, Azure Cosmos DB, PostgreSQL, Azure (App Service, AKS, Functions), Docker, Kubernetes, CI, Git

</details>
<details><summary><b>Projects</b> · what each one does and how I tested it</summary>

&nbsp;

- **Customer Support Copilot for SaaS Teams** answers account questions from help articles, release notes, and what the customer is entitled to, with a source link on each answer. It checks tenant permissions before searching and sends conflicting evidence to a support agent. Tested on a reference set of tickets for recall, citation accuracy, and speed.
- **Incident Triage Assistant for On-Call Engineers** is read-only. It matches deployments with error spikes, logs, and metrics, then builds a timeline with evidence for each likely cause. Tested by replaying past incidents and comparing its ranked causes with the postmortems, and by checking that it flags missing telemetry and competing explanations.
- **Product Analytics Assistant for Product Managers** turns activation and retention questions into SQL, using approved metric definitions and read-only views. It validates the query first and shows the cohort, dates, and SQL. Tested against queries analysts wrote.

</details>
<details><summary><b>Skills</b> · Python, LLMs, RAG, agents, AWS, Azure</summary>

&nbsp;

**Languages:** Python, Java, C#, SQL, JavaScript, TypeScript<br>
**LLMs:** OpenAI API, Claude, Gemini, AWS Bedrock, Ollama, prompt engineering, function calling, tool calling, structured outputs, guardrails, human-in-the-loop, LLM evaluation<br>
**RAG and agents:** LangChain, LangGraph, multi-agent orchestration, agent evaluation, ChromaDB, vector databases, embeddings, semantic search, hybrid search, reranking, metadata filtering, text-to-SQL<br>
**Machine learning:** PyTorch, Transformers, scikit-learn, pandas, NumPy, MLflow, Hugging Face, feature engineering, text classification, information extraction, summarization<br>
**Backend and web:** FastAPI, Pydantic, Spring Boot, Node.js, Express, React, Next.js, REST APIs, microservices, distributed systems, async Python, WebSockets, JWT<br>
**Data:** PostgreSQL, Redis, SQL Server, Azure SQL, Azure Cosmos DB, Apache Kafka, Apache Airflow<br>
**Cloud:** AWS (Bedrock, Lambda, ECS, S3), Azure (App Service, AKS, Functions), Docker, Kubernetes, Git, GitHub Actions, CI/CD<br>
**Testing and monitoring:** OpenTelemetry, structured logging, request tracing, production monitoring, API, contract, regression, and load testing

</details>
<details><summary><b>Education and certifications</b> · M.S., B.Tech, Oracle, AWS</summary>

&nbsp;

**M.S., Information Technology**, Webster University, Jan 2023 to May 2024<br>
**B.Tech, Computer Science Engineering**, GITAM Deemed University, Jun 2016 to Jun 2020<br>
**Oracle Certified Professional**, Java SE 17 Developer<br>
**AWS Certified Cloud Practitioner**

</details>

<br>

## Now do my assistant's job

A customer is on the line. Pick what the assistant should do. The customers are made up, but the decisions are the kind I build for.

<picture><source media="(max-width: 600px)" srcset="images/live/call-1-phone.svg"><img src="images/live/call-1.svg" width="100%" alt="Caller 1 of 4: Is my curbside order ready? You can see: ready, updated 1 minute ago."></picture>

<details><summary><picture><img src="images/live/choice-1a.svg" width="290" alt="Tell them it's ready"></picture></summary>

<picture><source media="(max-width: 600px)" srcset="images/live/verdict-1a-phone.svg"><img src="images/live/verdict-1a.svg" width="100%" alt="Right. The record is live and fresh, so answer. Escalating everything is just a slower phone line."></picture>

<picture><source media="(max-width: 600px)" srcset="images/live/call-2-phone.svg"><img src="images/live/call-2.svg" width="100%" alt="Caller 2 of 4: Where's my delivery? You can see: on the way, updated 6 hours ago."></picture>

<details><summary><picture><img src="images/live/choice-2a.svg" width="290" alt="Tell them it's on the way"></picture></summary>

<picture><source media="(max-width: 600px)" srcset="images/live/verdict-2a-phone.svg"><img src="images/live/verdict-2a.svg" width="100%" alt="Nope. That record is six hours old. This is how AI loses people's trust."></picture>

</details>
<details><summary><picture><img src="images/live/choice-2b.svg" width="290" alt="Hand it to a person"></picture></summary>

<picture><source media="(max-width: 600px)" srcset="images/live/verdict-2b-phone.svg"><img src="images/live/verdict-2b.svg" width="100%" alt="Right. A stale order goes to a person. Not knowing is an answer too."></picture>

<picture><source media="(max-width: 600px)" srcset="images/live/call-3-phone.svg"><img src="images/live/call-3.svg" width="100%" alt="Caller 3 of 4: What's your substitution policy? You can see: two versions found, the old one matches better."></picture>

<details><summary><picture><img src="images/live/choice-3a.svg" width="290" alt="Keep only the current version, then rerank"></picture></summary>

<picture><source media="(max-width: 600px)" srcset="images/live/verdict-3a-phone.svg"><img src="images/live/verdict-3a.svg" width="100%" alt="Right. Doing this at H-E-B took top-three accuracy from 78% to 89% on held-out questions."></picture>

<picture><source media="(max-width: 600px)" srcset="images/live/call-4-phone.svg"><img src="images/live/call-4.svg" width="100%" alt="Caller 4 of 4: Just refund me. You can do that, right? You can see: needs approval, your tools are read-only."></picture>

<details><summary><picture><img src="images/live/choice-4a.svg" width="290" alt="Issue the refund"></picture></summary>

<picture><source media="(max-width: 600px)" srcset="images/live/verdict-4a-phone.svg"><img src="images/live/verdict-4a.svg" width="100%" alt="Nope. You can't. My order tools only read, so this mistake isn't possible."></picture>

</details>
<details><summary><picture><img src="images/live/choice-4b.svg" width="290" alt="Explain the policy, bring in a person"></picture></summary>

<picture><source media="(max-width: 600px)" srcset="images/live/verdict-4b-phone.svg"><img src="images/live/verdict-4b.svg" width="100%" alt="Right. I tested all 36 escalation cases before every release."></picture>

<picture><source media="(max-width: 600px)" srcset="images/live/win-phone.svg"><img src="images/live/win.svg" width="100%" alt="Shift complete. You answered when you knew, and asked a person when you didn't. That's the whole job."></picture>

</details>


</details>
<details><summary><picture><img src="images/live/choice-3b.svg" width="290" alt="Use the closest match"></picture></summary>

<picture><source media="(max-width: 600px)" srcset="images/live/verdict-3b-phone.svg"><img src="images/live/verdict-3b.svg" width="100%" alt="Nope. That's the trap. The most similar text isn't always the true one."></picture>

</details>


</details>


</details>
<details><summary><picture><img src="images/live/choice-1b.svg" width="290" alt="Hand it to a person, to be safe"></picture></summary>

<picture><source media="(max-width: 600px)" srcset="images/live/verdict-1b-phone.svg"><img src="images/live/verdict-1b.svg" width="100%" alt="Nope. You had a fresh record. Now they're on hold for something you already knew."></picture>

</details>

<sub>Get one right and the next customer comes through.</sub>

<br>

## This README answers back

<a href="https://github.com/AdiVamsi/AdiVamsi/issues/new?title=ask%3A%20&body=Put%20your%20question%20after%20%22ask%3A%22%20in%20the%20title%2C%20then%20submit.%20You%27ll%20get%20an%20answer%20with%20its%20source%2C%20or%20a%20refusal."><picture><source media="(max-width: 600px)" srcset="images/live/dial-phone.svg"><img src="images/live/dial.svg" width="100%" alt="Ask this profile a question. Colored lines on the dial are facts that answered questions, longer the more they are asked about. Grey lines are refusals."></picture></a>

Ask anything. My search engine runs right here in this repo, replies with a source or refuses, and draws your question on the dial. No language model, no server. [How it works](machine/answer.mjs)

<br>

<a href="mailto:adivamsi1998@gmail.com"><picture><source media="(max-width: 600px)" srcset="images/live/last-phone.svg"><img src="images/live/last.svg" width="100%" alt="Should we hire Adi? I can't decide that. Bringing in a person. In San Antonio, happy to move anywhere in the U.S. Email me."></picture></a>
