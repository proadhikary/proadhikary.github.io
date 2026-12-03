---
title: "What if your therapist had a second pair of hands?"
date: 2024-03-03
summary: "What a coTherapist is, where the idea comes from (co-therapy, junior residents, interns), what my PhD is about, and the questions I keep coming back to."
tags: [cotherapist, co-therapy, mental healthcare, intelligent systems]
published: true
---
# What if your therapist had a second pair of hands?

> *Before you read: I wrote this on 3 March 2024, and it sat in a drawer for 1005 days. I am putting it up today, 3 December 2026, mostly as I wrote it. The thinking is from that day, but I have linked a few things that only exist now: papers of mine that grew out of these ideas (published between 2024 and 2026), and a few updated numbers. So if a 2024 entry seems to know the future, that is why. (No time machine, sadly.)*

Have you ever watched a busy doctor and thought, "this person needs one more of themselves"?

I have. Many times. And this journal is, in a way, my long answer to that thought. It is also my attempt to explain, what I have been doing for my PhD at IIT Delhi.

The idea I keep circling, I call it **coTherapist**. Thought by thought, I want to slowly build it: that intelligent systems can sit next to a therapist and take some of the load, so the therapist can do the human part of the work better. Not instead of the therapist. Next to them.

Let me start with where the word comes from.

## Two therapists, one room

There is a real thing in psychotherapy called **co-therapy**. [Wikipedia defines it](https://en.wikipedia.org/wiki/Co-therapy) simply: it is "a kind of psychotherapy conducted with more than one therapist present". It is different from couples or family therapy, where there is more than one *client*. In co-therapy, there is more than one *therapist*.

The idea is old. The Wikipedia article traces it back to the early psychoanalytic days in Vienna, where Alfred Adler called it "multiple therapy", and says the term "co-therapy" came into use in the 1940s. Carl Whitaker and Virginia Satir, two big names in family therapy, are credited as founders of the practice. There is even a whole book on it, [*The Art of Co-Therapy* by Bill Roller and Vivian Nelson (1991)](https://www.wob.com/en-au/books/bill-roller/art-of-co-therapy/9780898625578), with a chapter titled "Co-Therapy Teams in Trouble" (so yes, even therapists who work together have team problems, which is very comforting to anyone who has ever done a group project).

What I find interesting is *why* people did co-therapy. The literature collected on [that Wikipedia page](https://en.wikipedia.org/wiki/Co-therapy) lists a few reasons:

- **Support.** Each therapist has a partner to lean on. If one is absent, the other can carry on.
- **Training.** Pair an experienced therapist with a less experienced one, and the junior learns by watching and doing.
- **Covering weaknesses.** Two people can "compensate for individual weaknesses".
- **Modelling.** Two therapists who work well together show the client what a healthy relationship looks like.

And the downsides are listed too: it costs more (two salaries for one session), the pair can compete or clash, and if the two therapists get too close, their attention can drift away from the client.

Keep both lists in your head. A good coTherapist (the machine kind, which plan to create) should give the first list and avoid the second. Especially that last point. A helper that pulls attention *away* from the client is not a helper, it is a distraction.

## There is always a helper in the room

Even outside formal co-therapy, mental healthcare has always worked in pairs and ladders.

In an Indian medical college hospital that I often visit (to learn how they function), a consultant psychiatrist rarely works alone. There is a **junior resident (JR)** taking the history, writing the case sheet, following up on the patient in the ward, and a **senior resident (SR)** checking the JR's work. The consultant comes in, listens, asks the sharp questions, makes the call. The JR has done a lot of the groundwork before the consultant even sits down.

In clinical psychology it looks similar. A clinical psychologist may have an intern or a trainee counsellor who sits in, takes notes, scores the questionnaires, and slowly learns the craft. In surgery there is the famous (and much debated) slogan ["see one, do one, teach one"](https://doi.org/10.1097/PRS.0b013e318287a0b3), usually linked to William Halsted's training model at Johns Hopkins, where trainees take on more and more responsibility until they are nearly independent.

So at every stage of care, there is a probationer. Somebody learning, somebody helping, somebody doing the parts that need doing but do not need the most senior brain in the room.

Here is the thing though. JRs and interns are humans. They get tired. There are not enough of them. And the parts they do (notes, summaries, case sheets, scoring, documentation) are exactly the parts that eat time without anyone noticing. I will count how badly the numbers look when I write about the global care gap and the gap in India when i will sit with the numbers, but just to set the mood: the [World Health Organization says](https://www.who.int/news-room/fact-sheets/detail/mental-disorders) nearly 1 in 7 people in the world, about 1.2 billion, were living with a mental disorder in 2023, and only about a third of people with depression receive formal mental healthcare. That is a lot of rooms with nobody, or one exhausted person, in them.

One day, I got the opportunity to sit with a psychiatrist and observe how they take a patient's history. I was surprised by how much of the process involved things beyond the actual conversation. The psychiatrist would ask a few questions, pause for a minute or two to write things down, and then resume asking. As the history unfolded, they would also work on building a family tree to understand the patient's family background and relationships. Although this developed gradually during the conversation, putting it together still took time and occasionally interrupted the flow. What made me feel bad even more was what happened after the patient left. The psychiatrist spent almost another half an hour preparing a detailed clinical note for the record, organizing the information, documenting observations, and mapping possible causal relationships across the patient's history. It made me realize that a clinician's work does not end when the conversation ends. A significant amount of time goes into capturing, structuring, connecting, and documenting what was discussed. I started wondering how much of this administrative and cognitive load could be reduced, allowing clinicians to spend more time doing what they are trained to do: understanding and helping people.

## So what is a coTherapist?

Put the two ideas together. Co-therapy says: two minds in the room can be better than one. The hospital ladder says: there is always a helper doing the groundwork.

A **coTherapist**, as I will the word, is a toolkit of intelligent systems that plays the role of that helper. It can:

- listen to (or read the transcript of) a session and write a draft of the notes,
- summarise what happened, in a form the therapist actually wants,
- pick up signals in the conversation (symptoms, behaviours, risk) and point at them,
- remember the small detail from three sessions ago that a tired human might miss,
- and, crucially, **hand the decision back to the human**.

It does not do therapy. It does not diagnose on its own. It is more like a very diligent JR who never sleeps, has read a lot of textbooks, and still needs the consultant's signature on everything (and, like every JR, sometimes says something confidently wrong, which is why the signature matters).

A quick note on two words I will use a lot here:

**Intelligent systems.** I will mostly avoid the word "AI" in my own voice. Partly because "AI" has become a sticker that companies put on everything from chatbots to washing machines. Partly because it makes people imagine a robot with feelings. By "intelligent systems" I mean computer systems that take in information from the world (text, speech, numbers) and produce useful outputs or actions, in the spirit of the classic textbook definition of an agent that perceives and acts, from [Russell and Norvig's *Artificial Intelligence: A Modern Approach*](https://aima.cs.berkeley.edu/). Today that mostly means **language models**: large ones (LLMs) and small ones (SLMs). When I quote a paper or a person who says "AI", I will leave it as it is.

**Mental healthcare experts (MHx).** Psychiatrists, clinical psychologists, counsellors, psychiatric social workers, psychiatric nurses, therapists. Writing all of that every time would make every entry 4000 words longer (my editor, who is also me, refuses). So I will call them **MHx.** It is a bit like how we say "doctor" for everyone in a white coat, except more accurate.

## What my PhD is actually about

My PhD sits in the Computer Technology group of the Department of Electrical Engineering at IIT Delhi, and it asks one simple question: **how can language models genuinely help in mental healthcare?** Much of it happens alongside psychiatrists and psychologists, who shape both the questions and the data.

I would describe the work in three bunches.

**1. Summarization and insights.** After a counseling session, someone has to write down what happened. I am testing [how well LLMs summarize mental health counseling sessions in a benchmark study](https://mental.jmir.org/2024/1/e57306), then will go further into how intelligent systems can help with [richer psychotherapy note-making, and how to judge those notes by what clinicians actually need](https://www.medrxiv.org/content/10.1101/2025.06.25.25330252). I also plan to explore *how* a conversation flows (its discourse structure) shapes what is worth keeping in a summary, and [working in a model that uses that structure](https://ieeexplore.ieee.org/document/11661665). Or maybe someday it will able to show a lot of insights out of the conversation like a [sci-fi movie scene](https://cdn.pond5.com/blog/rs/uploads/2017/11/Films_Avengers_AOU_Banner.jpg).

**2. Predictive decisions.** Can language tell us something useful about symptoms, behaviors and treatment response? With psychiatrists, I look at where these show up in what people say. I want to work on a framework which tries to turn a patient's own narrative into a [causal model](https://arxiv.org/abs/2604.12721) a clinician can reason with. 

**3. Bias and gaps (the findings part).** A lot of my work will be investigative rather than about selling a fix. [What do the available clinical datasets cover, and what do they quietly leave out](https://arxiv.org/abs/2508.09809)? What do these systems get wrong, for whom, and why? The answers are often findings rather than solutions, and I am comfortable with that. Knowing exactly where something breaks is usually the first step to fixing it.

And where all of this is pointing: a overall toolkit that can be an intelligent  system which can support therapist or maybe just to guide the therapist [(read my paper)](https://dl.acm.org/doi/10.1145/3774904.3792988). And these models needs to be small, because hospitals in India cannot all send sensitive data to a giant model somewhere far away due to privacy reasons (and also because small models are cheaper, faster and more private, which links back to my few months on model quantization at IIIT Hyderabad, but that is a story for when I write something in praise of small language models.

> **Small and open:** a closed models like [ChatGPT](https://media.licdn.com/dms/image/v2/D5622AQH79jiZY0d3mw/feedshare-shrink_800/B56ZrZqggoH8Ak-/0/1764588391132?e=2147483647&v=beta&t=5DgnqX8jwhQLn4e3FHlTEFNLl4kcECXUrJVYLcUn3sc) runs on someone else's servers, so a therapy transcript you send it travels, gets processed, and is often stored under that company's terms(someday for sure they will use that data to train their models). A small, open-weight model can sit on a hospital server or a laptop, so the words never leave the clinic, and anyone can inspect it. The honest catch: small models usually know less and reason less well than the giants, so some jobs may still need a bigger model. My bet (more on it someday later) is a team of tiny specialists, one that transcribes, one that summarises, one that flags risk, one that checks the others, like a para adda where everyone has exactly one job.

## Why do I care about this?

The honest answer has a book in it.

When I was an undergraduate at NIT Silchar (I came to India from Bangladesh in 2019 to study Computer Science and Engineering there), [Dr. Alok Singh](https://www.linkedin.com/in/alokssingh/) introduced me to natural language processing and handed me a copy of [Jurafsky's *Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/). If you have seen this book, you know it is not small. It is the kind of book that can double as a pillow, a doorstop, or a weapon against mosquitoes. I have been in the business of language, computation and humans ever since.

I remember casually sitting with Dr. Alok Singh on the entrance steps of Jagadish Chandra Bose Hall (we call it [Hostel 9A](https://youtu.be/xdedpvDr_rA?t=662)), discussing why I should pursue NLP and what the field had to offer. He told me about its possibilities and convinced me that this was a direction worth exploring.

Three years of NLP as an undergraduate taught me something about myself: I cared less about theory for its own sake and more about where language technology actually *lands*. Give me a problem and I will keep poking at it, rebuilding and retesting, until it actually works (this is also why my website has a folder full of [small tools](https://proadhikary.github.io/tools.html), which is either a portfolio or a cry for help, depending on who you ask).

So "where should language technology land" is what always runs on my mind before I join here. Therapy felt like the most natural place to look. At its core, therapy is **two people talking**. One is trying to understand the other and offer support. And few applications ask more of a system that claims to "understand language" than that. A chatbot that books train tickets can get away with not understanding you. A system sitting in a therapy session cannot.

Rabindranath has a famous song, *"Jodi tor dak shune keu na ase, tobe ekla cholo re"* (যদি তোর ডাক শুনে কেউ না আসে, তবে একলা চলো রে). It means: "If no one answers your call, then walk alone." It is a beautiful song about courage. But for a lot of MHx, walking alone is not a choice made from courage. It is just Tuesday. The whole point of a coTherapist is that someone (or something) does answer the call, even if only to say "I have written the notes, please check them".

## The questions I keep coming back to

There is no fixed plan here where this writings will go. Think of it as a long adda: it might talk about my thesis, it might wanders out into bigger questions about humans and machines, comes back home, and then (like every good adda) refuses to end. Ideas will land whenever they arrive, sometimes in between older ones.

Still, a few threads keep pulling at me, which I will write about soon:

- **The gap.** How many people need care, how few MHx there are, who cares for the carer, the long tradition of helpers, the paperwork monster etc.
- **Machines and minds.** Computational psychiatry, ELIZA (the 1966 program people poured their hearts out to), what actually happens in a therapy session etc.
- **Talking machines.** How language models work, explained simply, compression as knowledge(from shruti and palm leaves to LLMs), and culture and bias.
- **Data and signals.** The hidden labour of annotation, who is missing from the data, code-mixed India (yes, the "ami ektu tension e achi" kind of sentence, which shows up in which language do you cry in, and what a machine should do after it flags risk.
- **The in-between.** How humans and intelligent systems lean on each other, and what happens when an intelligent system sits between two humans. This is where my head keeps drifting: HCI, the in-between of humans and intelligent systems, and digital humanities.

You do not have to read anything in order. But I will keep referring back to earlier thoughts (like a JR who keeps saying "as I mentioned in the case sheet, sir").

## What this journal is not

Let me be clear about a few things upfront, so nobody feels cheated somewhere down the line.

- **It is not a sales pitch.** I am not selling an app. Much of what I will write is about where things break.
- **It is not "machines will replace therapists".** I genuinely think the opposite. We all know therapy is a two-way process, not something a machine can simply take over. Also, I feel risk detection without a real escalation plan is dangerous. Both ideas will come back again and again.
- **It is not only for computer people.** If you are an MHx, a student, a curious relative, or someone who has been to therapy and wondered what happens to all those words, this is for you too. I might explain the technical parts very simply, and when I fail, please tell me in the feedback box.

Before building any helper, though, I want to know how badly help is needed, which is why the very next thing on my mind is a counting exercise: how many people need a listener, and how many listeners the world has.

## Now please give it a think

Think of the last time someone helped you do your job well. Not by doing it for you, but by quietly taking something off your plate so you could focus on the part only you could do. What did they take, and what did they leave for you? If we build a machine helper for MHx, which parts should it take, and which parts should it never touch?

## Further reading

- Wikipedia contributors. "Co-therapy." *Wikipedia, The Free Encyclopedia*. Accessed 2026. https://en.wikipedia.org/wiki/Co-therapy
- Roller, B., and Nelson, V. *The Art of Co-Therapy: How Therapists Work Together*. Guilford Press, New York, 1991. ISBN 9780898625578. https://www.wob.com/en-au/books/bill-roller/art-of-co-therapy/9780898625578
- Kotsis, S. V., and Chung, K. C. "Application of the 'See One, Do One, Teach One' concept in surgical training." *Plastic and Reconstructive Surgery* 131(5): 1194-1201, 2013. https://doi.org/10.1097/PRS.0b013e318287a0b3
- World Health Organization. "Mental disorders" (fact sheet, updated 11 September 2026). https://www.who.int/news-room/fact-sheets/detail/mental-disorders
- Russell, S., and Norvig, P. *Artificial Intelligence: A Modern Approach*, 4th edition. Pearson, 2020. https://aima.cs.berkeley.edu/
- Jurafsky, D., and Martin, J. H. *Speech and Language Processing* (3rd edition draft). Stanford University. https://web.stanford.edu/~jurafsky/slp3/

**My papers linked above (all published after this was written):**

- Adhikary, P. K., Srivastava, A., Kumar, S., Singh, S. M., Manuja, P., Gopinath, J. K., Krishnan, V., Gupta, S. K., Deb, K. S., and Chakraborty, T. "Exploring the Efficacy of Large Language Models in Summarizing Mental Health Counseling Sessions: Benchmark Study." *JMIR Mental Health* 11: e57306, July 2024. https://doi.org/10.2196/57306
- Adhikary, P. K., Singh, S., Singh, S., Sharma, P., Soni, P., Choudhary, R., et al. "Clinically Grounded AI-Scribing in Psychotherapy: Benchmarking LLMs Against Expert Documentation in the iCARE Framework." *medRxiv* 2025.06.25.25330252, 2025. https://doi.org/10.1101/2025.06.25.25330252
- Mandal, A., Adhikary, P. K., Arnaout, H., Gurevych, I., and Chakraborty, T. "A Comprehensive Review of Datasets for Clinical Mental Health AI Systems." arXiv:2508.09809, 2025. https://arxiv.org/abs/2508.09809
- Adhikary, P. K., Rawat, R., and Chakraborty, T. "coTherapist: A Behavior-Aligned Small Language Model Framework to Support Mental Healthcare Experts." *Proceedings of the ACM Web Conference 2026 (WWW '26)*, 9529-9540, 2026. https://doi.org/10.1145/3774904.3792988
- Gupta, S., Adhikary, P. K., Dave, B., Singh, S. M., Deroy, A., and Chakraborty, T. "InsightFlow: LLM-Driven Synthesis of Patient Narratives for Mental Health into Causal Models." arXiv:2604.12721, 2026. https://arxiv.org/abs/2604.12721
- Adhikary, P. K., Mukherjee, A., Deb, K. S., Singh, S., Singh, S. M., and Chakraborty, T. "Discourse-Guided Summarisation of Psychotherapy Dialogues via Graph-Fused Language Models." *IEEE Journal of Biomedical and Health Informatics*, 2026. https://doi.org/10.1109/JBHI.2026.3726138
