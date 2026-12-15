---
title: "How many people need a listener, and how many listeners does the world have?"
date: 2025-09-10
summary: "A walk through the WHO Mental Health Atlas 2024 and the treatment gap, turning per-lakh numbers into towns, queues and waiting rooms."
tags: [global mental health, care gap, WHO Mental Health Atlas, treatment gap, Lancet Commission, workforce]
published: true
---
# How many people need a listener, and how many listeners does the world have?

If everyone in the world who is struggling with their mind stood in one queue, how long would that queue be, and how many people would be standing at the counter?

That is the whole question here. (I promise there will be numbers. I also promise I will try very hard to make them feel like people, because a number like "13.5 per 1,00,000" has never made anyone cry, and it should.)

A year and a half back I wrote about [the coTherapist idea](?p=what-is-a-cotherapist): a helper who sits next to the therapist, the way a junior resident sits next to the consultant. This is what I set my mind to work on. Before we talk about building any helper, we need to know how badly help is needed. So today I am going into full counting mode. We will count the people who need care, count the people who give care, and look at the gap in between.

I use one term for therapists, psychiatrists, psychologists, counsellors, psychiatric nurses and social workers together: **mental healthcare experts (MHx)**. It is shorter, and honestly, I got tired of typing the full list.

## First, how many people need care?

On 2 September 2025 (last week), the World Health Organization (WHO) released two reports together: *World mental health today: latest data* and the *Mental Health Atlas 2024*. The headline was simple and heavy. [**More than 1 billion people are living with mental health disorders**](https://www.who.int/news/item/02-09-2025-over-a-billion-people-living-with-mental-health-conditions-services-require-urgent-scale-up).

Another way [*World mental health today*](https://www.who.int/publications/i/item/9789240113817) puts it: in 2021, **nearly one in seven people** in the world were living with a mental disorder.

One in seven. Think of a family WhatsApp group with fourteen members (every desi family has at least one, usually with an uncle who forwards good morning messages at 6 am). By this global average, two of those fourteen people may be living with a mental disorder right now. Maybe they have not told anyone. Maybe they do not have a word for it. Maybe they call it "tension" (a word I keep coming back to. Ever thought how a machine sees that word? I will talk about it someday.)

The same WHO release and report say a few more things worth a conversation:

- Mental health conditions are the **second biggest reason for long-term disability** in the world, according to the [WHO news release](https://www.who.int/news/item/02-09-2025-over-a-billion-people-living-with-mental-health-conditions-services-require-urgent-scale-up).
- **Almost half of mental disorders begin before the age of 18**, says [*World mental health today*](https://www.who.int/publications/i/item/9789240113817). (So the queue is full of young people, not just tired adults.)
- Suicide took an estimated **7,27,000 lives in 2021**.
- Depression and anxiety alone cost the global economy an estimated **US$ 1 trillion every year**.

As I'm a computer science person, when I see "1 billion" my brain wants to store it as an integer and move on. But it hits me that 7,27,000 is roughly the population of a small city like the one I come from. Imagine a whole city, every shop, every school, every tea stall, every cricket match in the lane, gone in one year. That is the suicide figure alone.

## Now, how many people give care?

This is where the Mental Health Atlas comes in. Every few years, WHO asks its member states to report how many mental health workers they have, how much they spend, what laws they have, and so on. The 2024 edition collected data from 144 countries. For the workforce question, 132 countries responded to the [Mental Health Atlas 2024](https://www.who.int/publications/i/item/9789240114487).

WHO counts per 1,00,000 people, which gives you numbers like 13.5. Half a worker is not a person, and I promised you people. So I will count per **10 lakh** (one million) people instead, which keeps everyone whole.

The global answer: a median of **135 specialised mental health workers per 10 lakh people**.

But "global median" hides a lot. Here is the same number split by World Bank income group, straight from Table 19 of the Atlas:

| Country income group | Specialised mental health workers for adults (median per 10 lakh people) | Psychiatrists (median per 10 lakh people) |
|---|---|---|
| Low-income (18 countries) | 11 | 1 |
| Lower-middle-income (35 countries) | 24 | 3 |
| Upper-middle-income (38 countries) | 193 | 17 |
| High-income (41 countries) | 672 | 70 |
| Global (132 countries) | 135 | 15 |

*Source: [WHO Mental Health Atlas 2024](https://www.who.int/publications/i/item/9789240114487), Tables 19 and 20, multiplied by ten so nobody is a fraction. The Atlas also has a nice bar chart of this (Figure 23) in the full report.*

If you prefer pictures, here is my very humble ASCII version (each `#` is roughly 20 workers per 10 lakh):

```
Low-income          | 11
Lower-middle-income |# 24
Upper-middle-income |########## 193
High-income         |################################## 672
```

(Yes, the low-income bar is not even one `#`. That is not a formatting bug. That is the finding.)

A few things jump out:

1. A high-income country has, at the median, about **60 times** more mental health workers per person than a low-income country.
2. In low-income countries there is a median of **one psychiatrist per 10 lakh people**. One. For a population the size of a big city.
3. The WHO report also says that **two-thirds of countries have just one psychiatrist to serve 2,00,000 or more people**.
4. Mental health nurses are the biggest group (43% of the specialised workforce), followed by psychologists (22%) and psychiatrists (16%), per the Atlas. So when we say "MHx", most of them are not psychiatrists. Keep that in mind when anyone says "just send them to a psychiatrist".

One honest note (because I would want someone to tell me this). These are medians of what countries reported, and the Atlas itself says the non-government sector is probably under-counted. Private practitioners, NGO counsellors and many others may be missing. So the real number might be a bit higher. But "a bit higher than 11 per 10 lakh" is still a very small number.

## Making the numbers feel human: a town of one lakh

Even per 10 lakh is a strange unit. Nobody lives "per 10 lakh". So let us build an imaginary town.

Imagine a town of **one lakh people** (1,00,000). It has a bus stand, three schools, a market that smells of fish in the morning and fried snacks in the evening, and one very confident uncle who knows everybody's business.

If this town has the global average burden, about **one in seven** people (roughly 14,000 people) is living with a mental disorder. (Real prevalence varies by country and by survey, so treat this as a thought experiment, not an estimate for any real town.)

Now give this town MHx according to the Atlas medians:

- If it is in a **low-income country**: about **1** specialised mental health worker for the whole town. And the town shares its psychiatrist with nine other towns like it.
- If it is in a **lower-middle-income country**: about **2 or 3** workers.
- If it is in a **high-income country**: about **67** workers.

Now let me do some back-of-the-envelope maths. These assumptions are mine and deliberately generous, so please do not quote them as research. Say one MHx sees 8 people a day, works 250 days a year, and does nothing else (no paperwork, no leave, no lunch, no life). That is 2,000 sessions a year per MHx.

- With **1** worker, the town gets about **2,000 sessions a year**. If 14,000 people each needed just **one** session, it would take about **seven years** to see everyone once. One session. Once.
- With **67** workers, the town gets about **1,34,000 sessions a year**, which is roughly **nine or ten sessions per person** in need each year.

Same suffering. Very different queue.

And I cheated in favour of the low-income town. In real life, an MHx does not spend the whole day in sessions. There are notes to write, forms to fill, reports to send and meetings to attend (I will write a whole rant about this paperwork monster, so I will not spoil it here). Every hour that goes to paperwork is an hour taken out of a queue that is already seven years long.

## The treatment gap: who is in the queue but never reaches the counter?

Researchers have a name for this difference between need and care: the **treatment gap**. In a well-known 2004 paper in the *Bulletin of the World Health Organization*, [Kohn and colleagues](https://pmc.ncbi.nlm.nih.gov/articles/PMC2623050) defined it as the proportion of people who need care but do not receive it. Looking across community studies, they found a median treatment gap of **32% for schizophrenia**, **56% for depression** and **78% for alcohol abuse and dependence**. Their summary line still holds twenty years later: the treatment gap is universally large, though it varies across regions.

I am adding a few newer numbers here, just to show what the situation is now. From [WHO's 2025 report](https://www.who.int/publications/i/item/9789240113817):

- **71% of people with psychosis do not receive mental health services.** Only 29% do.
- High-income countries report treating **71%** of people with psychotic disorders. Low-income countries, only **12%**.
- For depression, coverage is low everywhere. **Even in high-income countries, only about one third** of people with major depressive disorder receive mental health treatment (based on [Moitra and colleagues' analysis of 84 countries](https://doi.org/10.1371/journal.pmed.1003901)).

And then there is the word "adequate", which I use a lot nowadays. I took it from a paper I read much later (in 2026). Getting *some* care is not the same as getting *enough* care. A 2024 study in *The Lancet Psychiatry* by [Santomauro and colleagues](https://doi.org/10.1016/S2215-0366(24)00317-1) estimated "minimally adequate treatment" for depression in 204 countries and territories. Their bar was not high: about one month of medication plus four visits to a doctor, or eight sessions of psychotherapy. Even with that low bar, they estimated that in 2021 **only 9% of people with depression worldwide** received minimally adequate treatment. In high-income countries it was **27%**, and in parts of sub-Saharan Africa and Asia it fell **below 3%**, as the WHO report summarises.

Fewer than one in ten. Go back to the WhatsApp family group. If ten members had depression, less than one of them would get even the bare minimum of care.

Let me put this into a simple flow to make it easier to follow:

More than 1 billion people living with a mental disorder → Recognised as needing help → Reach a mental health service → Receive minimally adequate care (~9% for depression, globally)

Every arrow in that flow is a place where people fall out. Stigma, cost, distance, language, not knowing that what you feel has a name, a family that says "it will pass", and, very simply, no MHx within reach.

## Money talks (and it is mostly silent)

Why is the workforce so small? A big part of the answer is money.

The Mental Health Atlas 2024 found that the median government spending on mental health is **just 2% of the total health budget**, unchanged since 2017. And the per-person spending ranges from **up to US$ 65 per person in high-income countries to as little as 4 US cents in low-income countries**, as the [WHO release](https://www.who.int/news/item/02-09-2025-over-a-billion-people-living-with-mental-health-conditions-services-require-urgent-scale-up) puts it.

Four cents. At recent exchange rates that is roughly three or four rupees, per person, per year, for mental health. A cup of cutting chai costs more than that. (Try comparing that with your own monthly chai budget. It is a humbling moment for both you and the chai.)

The [*Lancet* Commission on global mental health and sustainable development](https://doi.org/10.1016/S0140-6736(18)31612-X), led by Vikram Patel and colleagues in 2018, put the other side of the bill: an estimated loss of **US$ 16 trillion to the global economy due to mental disorders between 2010 and 2030**, driven partly by the early age of onset and loss of productivity across life. So we are saving pennies on care and losing trillions on not caring. If this were a household budget, any Bengali [thakurma](https://en.wikipedia.org/wiki/Thakurmar_Jhuli) would have taken away the chequebook long ago.

## What did the Lancet Commission say we should do?

The Commission did not just count. It reframed the problem in a way I find very useful. Two of its ideas that we can implement:

1. **Mental health is a global public good, and "all countries can be thought of as developing countries in the context of mental health."** (I love this line. Even the country with 672 workers per 10 lakh still leaves two-thirds of people with depression untreated, by the WHO and Moitra numbers above. Nobody gets to feel smug.)
2. **Mental health problems exist on a continuum**, from mild, time-limited distress to chronic, progressive, severely disabling conditions. Not everyone needs a psychiatrist. Some people need a trained listener, some need a community, some need a specialist.

And among its recommendations, it explicitly asked us to embrace "the innovative use of trained non-specialist individuals and digital technologies" to deliver mental health interventions. That is, if we cannot produce MHx fast enough (and training a psychiatrist takes the better part of a decade, not a semester), we must find other hands to share the load, with training and supervision. That idea of other hands has a long history, maybe someday I will post a question: has a therapist ever really worked alone?

## So, can intelligent systems close the gap?

Here is where I have to be careful, because it is very tempting to write: "There are not enough MHx. Intelligent systems can talk. Problem solved. Please clap."

No.

There is a Bengali proverb that captures the temptation perfectly:

> **Nei mama-r cheye kana mama bhalo** (নেই মামার চেয়ে কানা মামা ভালো)
> *"A one-eyed uncle is better than no uncle at all."*

It means something is better than nothing. And when the queue is seven years long, the one-eyed uncle sounds very attractive. But in mental healthcare, a one-eyed uncle can walk you into a ditch with great confidence.

Intelligent systems can genuinely close *access* gaps, but **closing access is not the same as closing the quality gap**. The Santomauro study above says the same thing in numbers: the problem is not only "no care", it is also "not enough care". A chatbot that reaches a million people but gives them confident nonsense would make the access number look better and the quality number worse.

So my position is different. I do not think an intelligent system should be the uncle at all. I think it should be the helper who carries the uncle's bag, writes down what the doctor said, reminds him of the appointment and runs to call someone when things go wrong. Remember the back-of-the-envelope town: if the MHx we already have can spend fewer hours on notes and more hours with people, the queue gets a little shorter without pretending a machine is a therapist.

That is a smaller promise. I think it is also a more honest one.

## A note on medians, and on the people behind them

One more honest admission. Medians are useful, but they flatten. A country with 24 workers per 10 lakh might have 200 in its capital and nearly zero in its villages. A country with 672 might still have a six-month waiting list in one town. Income groups also hide regions: the [Atlas](https://www.who.int/publications/i/item/9789240114487) reports a median of **40** mental health workers per 10 lakh in WHO's South-East Asia Region, which includes India and Bangladesh, compared with **804** in the European Region.

I wanted to see that flattening with my own eyes, so (much later, in December 2026) I built a small thing: the [MHx Atlas](https://mhxatlas.netlify.app/). It takes the Central Rehabilitation Register of the Rehabilitation Council of India (RCI) and maps every registered professional by state and district against the projected population. It is a very small slice of MHx. It only sees four mental-health groups on that one register (clinical psychologists, rehabilitation psychologists, rehabilitation counsellors and rehabilitation social workers). Psychiatrists, psychiatric nurses, psychiatric social workers and the many counsellors who are on no register at all are not in it. A registration also tells you where someone signed up, not where they actually sit with clients. Still, here is what that slice says:

- India has about **9,556** active registrations across those four groups. For roughly 143 crore people, that is about **7 per 10 lakh**, or **one for every one and a half lakh people**. Clinical psychologists alone are about 5,000, which is **3 or 4 per 10 lakh**.
- **Delhi** has 1,092 of them, about **48 per 10 lakh** (one for every 20,000 people or so). **Bihar** has 69 for more than 13 crore people, which is **not even one per 10 lakh** (one for every 19 lakh). Same country, a gap of nearly **100 times**, which is bigger than the gap between low-income and high-income countries in the Atlas table above.
- Five states and union territories (Delhi, Maharashtra, Uttar Pradesh, Kerala and Haryana) hold **half** of everyone on this list.
- Only 5,980 of these registrations come with a district. Going by them, **327 of India's 763 districts** have nobody listed. (The real number should be somewhat lower, since the rest could be sitting anywhere.)

So go back to the town of one lakh. If it sits in Bihar, by this slice it does not even get one whole person. It shares one with eighteen other towns. My national medians were hiding a second, inner gap, and that one is closer to home.

So the numbers tell us *that* the gap is huge. They do not tell us what it feels like to be the person at the end of the queue, or the one MHx at the counter trying to serve a whole town. Both of those people matter to me. The first one pulls me towards home. The second one, the tired person at the counter, is the one I keep thinking about when I ask who cares for the carer. I will talk about both of them someday.

## Something to sit with

If your town had only one MHx for one lakh people, who would you want that person's time to go to, and what would you be willing to take off their desk so they could give it?

## Further reading

- World Health Organization. "Over a billion people living with mental health conditions: services require urgent scale-up." WHO news release, 2 September 2025. https://www.who.int/news/item/02-09-2025-over-a-billion-people-living-with-mental-health-conditions-services-require-urgent-scale-up
- World Health Organization. *World mental health today: latest data.* Geneva: WHO, 2025. ISBN 978-92-4-011381-7. https://www.who.int/publications/i/item/9789240113817
- World Health Organization. *Mental Health Atlas 2024.* Geneva: WHO, 2025. ISBN 978-92-4-011448-7 (see Tables 19 and 20, Figure 23). https://www.who.int/publications/i/item/9789240114487
- Adhikary PK. *MHx Atlas: Rehabilitation Workforce Atlas of India, by state and district* (an independent map of the RCI Central Rehabilitation Register against projected 2026 population; not an official RCI or Government of India project). December 2026. https://mhxatlas.netlify.app/
- Kohn R, Saxena S, Levav I, Saraceno B. "The treatment gap in mental health care." *Bulletin of the World Health Organization*, 82(11): 858-866, 2004. https://pmc.ncbi.nlm.nih.gov/articles/PMC2623050
- Moitra M, Santomauro D, Collins PY, Vos T, Whiteford H, Saxena S, et al. "The global gap in treatment coverage for major depressive disorder in 84 countries from 2000-2019: a systematic review and Bayesian meta-regression analysis." *PLOS Medicine*, 19(2): e1003901, 2022. https://doi.org/10.1371/journal.pmed.1003901
- Santomauro DF, Vos T, Whiteford HA, Chisholm D, Saxena S, Ferrari AJ. "Service coverage for major depressive disorder: estimated rates of minimally adequate treatment for 204 countries and territories in 2021." *The Lancet Psychiatry*, 11(12): 1012-1021, 2024. https://doi.org/10.1016/S2215-0366(24)00317-1
- Patel V, Saxena S, Lund C, Thornicroft G, et al. "The Lancet Commission on global mental health and sustainable development." *The Lancet*, 392(10157): 1553-1598, 2018. https://doi.org/10.1016/S0140-6736(18)31612-X
