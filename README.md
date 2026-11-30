<a href="https://portfolio-orpin-rho-13.vercel.app"><img src="images/ask-adi.svg" width="100%" alt="Adi Vamsi Sai, generative AI engineer. I build AI that shows its source, or refuses to answer."/></a>

<p align="center">
  <b><a href="https://portfolio-orpin-rho-13.vercel.app">Ask it anything yourself</a></b> &nbsp;·&nbsp;
  <a href="https://portfolio-orpin-rho-13.vercel.app/Adi_Vamsi_Sai_Resume_GenAI_Engineer.pdf">Resume</a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/adi-vamsi-sai-maddirala-326667128">LinkedIn</a> &nbsp;·&nbsp;
  <a href="mailto:adivamsi1998@gmail.com">Email</a>
</p>

Most AI will answer anything. I build the kind that checks its facts, shows where the answer came from, and knows when to ask a person. I did that most recently at **H-E-B**, and before that I worked on backend services at **Microsoft**.

## Can you do my assistant's job?

You're the support assistant for a grocery store. Four customers are waiting. The customers are invented. The judgment calls are the kind I build for.

**1. "Is my curbside order ready?"** The order record was updated a minute ago. It says *ready*.

<details><summary>Tell them it's ready</summary>

> ✅ **Right.** The record is live and fresh, so answer. An assistant that escalates everything is just a slower phone line.

</details>
<details><summary>Hand it to a person, to be safe</summary>

> ❌ **Too careful.** You had a fresh record. Now they're on hold for something you already knew.

</details>

**2. "Where's my delivery?"** The record says *on the way*. It hasn't changed in six hours.

<details><summary>Tell them it's on the way</summary>

> ❌ **Confidently wrong.** The data is stale. This is how AI loses people's trust.

</details>
<details><summary>Hand it to a person</summary>

> ✅ **Right.** A stale order is an escalation rule. Not knowing is an answer too.

</details>

**3. "What's your substitution policy?"** Search returns two versions. The older one is a closer match to the question.

<details><summary>Use the closest match</summary>

> ❌ **That's the trap.** The most similar text isn't always the true one.

</details>
<details><summary>Filter to the current version, then rerank</summary>

> ✅ **Right.** Doing this at H-E-B took top-three retrieval accuracy from **78% to 89%** on held-out questions.

</details>

**4. "Just refund me. Your AI can do that, right?"** The refund needs approval.

<details><summary>Issue the refund</summary>

> ❌ **You can't.** My order tools are read-only, so this mistake isn't possible. That's the point.

</details>
<details><summary>Explain the policy and bring in a person</summary>

> ✅ **Right.** I tested all 36 escalation cases before every release.

</details>

**4 out of 4?** You think the way I build. [Let's talk.](mailto:adivamsi1998@gmail.com)

## Receipts

| | Before | After | Measured on |
|:--|--:|--:|:--|
| **Retrieval accuracy, top three** · H-E-B | 78% | **89%** | held-out questions from a 240-question set |
| **Slow replies (p95)** · H-E-B | 4.2 s | **3.1 s** | a 25-user load test |
| **Order lookup, median** · H-E-B | 3 min | **2 min** | a 120-question pilot |
| **Busy endpoint (p95)** · Microsoft | 480 ms | **350 ms** | load tests |
| **Manual release checks** · Microsoft | 90 min | **55 min** | each release, after 45 automated checks |

## What I've built

| **Customer Support Copilot** | **Incident Triage Assistant** | **Product Analytics Assistant** |
|:--|:--|:--|
| Checks what a customer is allowed to see *before* it searches. If sources disagree, a person decides. | Matches deploys to error spikes, then builds a timeline with the evidence for each likely cause. | Turns plain English into SQL, checks it, and shows you the query behind the number. |

**Code you can read**

- [**insurance-claim-rag**](https://github.com/AdiVamsi/insurance-claim-rag): cites the exact policy clause or refuses. Right clause in the top three for 18 of 19 test questions.
- [**indian-sme-engine**](https://github.com/AdiVamsi/indian-sme-engine): a CRM that reads WhatsApp and web leads and says who to call next.
- [**agent-hub**](https://github.com/AdiVamsi/agent-hub): 15 agents that each try to improve one number overnight. Changes that don't help get rolled back.
- [**portfolio**](https://github.com/AdiVamsi/portfolio): its search runs entirely in your browser, and the tests ship with it.

<details><summary><b>Watch one question try to get past three gates</b></summary>

&nbsp;

```text
"Does my auto policy cover flood damage?"
    │
    ▼
 classify    which kind of policy is this?
    ├── GATE 1   confidence under 0.55 ───────────► REFUSE
    ▼
 retrieve    search that policy type only
    ├── GATE 2   best match under 0.30 ───────────► REFUSE
    ▼
 ground      answer using a word-for-word quote
    ▼
 verify      is that quote really in the document?
    ├── GATE 3   quote not found ─────────────────► REFUSE
    ▼
 "Only if it's specifically endorsed."  + clause, page, audit trail
```

Gate 3 is plain code, no model involved. You can't verify a paraphrase, so the model has to quote. [Read the code](https://github.com/AdiVamsi/insurance-claim-rag/blob/main/app/graph.py)

</details>

## What I work with

| | |
|:--|:--|
| **Languages** | Python, Java, C#, SQL, TypeScript, JavaScript |
| **LLMs and agents** | OpenAI, Claude, Gemini, Bedrock, LangChain, LangGraph, function calling, guardrails |
| **Retrieval** | RAG, embeddings, hybrid search, reranking, ChromaDB, evaluation |
| **Backend and data** | FastAPI, Spring Boot, PostgreSQL, Redis, Kafka, Airflow, Cosmos DB |
| **Cloud** | AWS, Azure, Docker, Kubernetes, GitHub Actions, OpenTelemetry |
| **Certified** | Oracle Java SE 17 Developer, AWS Cloud Practitioner |

## Questions this profile refuses to answer

<details><summary>Is Adi a 10x engineer?</summary>

> **REFUSED.** No source found. See *Receipts*.

</details>
<details><summary>Is Adi passionate about leveraging cutting-edge synergies?</summary>

> **REFUSED.** Not a real question.

</details>
<details><summary>Should we hire Adi?</summary>

> **ESCALATED TO A HUMAN.** I'm in San Antonio, happy to relocate anywhere in the U.S., and can start right away. [adivamsi1998@gmail.com](mailto:adivamsi1998@gmail.com)

</details>
