---
title: "Interview Practice — SQT Training Prototype"
summary: "A mock job interview as a Teams-style video call. Fleurette O'Ryan reacts to every answer, and a rules-based coach checks typed answers for the STAR method, with no AI at runtime."
year: 2026
cover: ../../assets/projects/sqt-interview-practice/00-cover.jpg
coverAlt: "The interview call: Fleurette O'Ryan smiling in the video tile with an impression meter reading 62%, and the meeting chat showing a Coach's STAR check of 4 out of 4, with the recognised parts of the learner's answer highlighted."
role: "Designer and developer (Multimedia Content Developer, SQT Training)"
engine: "HTML, CSS and JavaScript (single file, SCORM 1.2 and 2004)"
platforms: ["Web"]
status: "prototype"
playUrl: "/play/sqt-interview-practice"
playLabel: "Play the prototype (SQT colleagues, password needed)"
tags: ["Serious game", "E-learning", "Branching dialogue", "Interview skills", "Web"]
featured: false
order: -3
draft: false
added: 2026-12-06T11:21:01.000Z
gallery:
  - src: ../../assets/projects/sqt-interview-practice/01-briefing.jpg
    alt: "The candidate briefing sheet from Coffee Ark for a Quality Coordinator role: the interviewer, format, length and pass mark, a description of the role, what the interviewer is looking for, and the six questions to come."
    caption: "The briefing: a candidate pack for a Quality Coordinator role at Coffee Ark, a fictional coffee roaster."
  - src: ../../assets/projects/sqt-interview-practice/02-first-question.jpg
    alt: "Question 1 of 6: Fleurette asks the learner to tell her about themselves, and five possible replies are listed, from a strong professional summary to talking about pets and the gym."
    caption: "Choice questions: every reply takes the conversation somewhere different."
  - src: ../../assets/projects/sqt-interview-practice/03-unconvinced.jpg
    alt: "After an off-topic answer about growing up in Leeds and having two dogs, the meter drops to 'Unconvinced' and a Coach's note explains to use Present, Past, Future instead."
    caption: "An off-topic answer drops her impression, and the coach explains why."
  - src: ../../assets/projects/sqt-interview-practice/04-star-check.jpg
    alt: "The Coach's STAR check after a typed answer: Situation, Task, Action and Result all ticked, the answer with the recognised phrases highlighted, and a list of what worked."
    caption: "Typed answers get a STAR check that highlights what the coach recognised."
  - src: ../../assets/projects/sqt-interview-practice/05-impressed.jpg
    alt: "The meter shows 'Impressed' after the learner explains what they know about Coffee Ark, and Fleurette says they've done their homework."
    caption: "Research pays off: Fleurette is impressed when the learner knows about Coffee Ark."
  - src: ../../assets/projects/sqt-interview-practice/06-weakness.jpg
    alt: "After the learner says they don't have any weaknesses, Fleurette replies that everyone has something they're working on, and a Coach's note warns that it comes across as arrogant."
    caption: "The classic \"I don't have any weaknesses\" gets called out."
  - src: ../../assets/projects/sqt-interview-practice/07-results.jpg
    alt: "The results screen: 84%, invited back for a second interview, with a question-by-question breakdown showing the points gained or lost on each answer and the coach's comment."
    caption: "Results: an overall score and a question-by-question breakdown."
---

## What it is

An interview practice prototype I've been developing at SQT Training. The learner joins a
Teams-style video call with Fleurette O'Ryan, Operations Manager at Coffee Ark (a fictional
coffee roaster), and interviews for a Quality Coordinator role. It takes about 15 minutes, over
six questions.

## How it plays

- **Two kinds of question:** some are choices, where each reply takes the conversation
  somewhere different. Others are answered in the learner's own words, typed or spoken.
- **A rules-based coach, not AI:** typed answers are checked for structure (Situation, Task,
  Action and Result) and substance: stub answers, buzzwords, hypotheticals, aggression,
  clashing numbers and bad outcomes.
- **A responsive interviewer:** follow-up questions, reactions and callbacks echo the learner's
  own words back. Fleurette's face changes with her reaction across ten expressions, and an
  impression meter shows how it's going.
- **Scoring:** 70% or more earns a second interview. A weak typed example caps the score just
  under the pass mark, and leaving the call early never passes.
- **Built for trainers:** all the content lives in data tables, so trainers can edit the
  questions and reactions without touching the engine.
- **LMS-ready:** one self-contained HTML file with SCORM 1.2 and 2004 support. Nothing is
  recorded, and it does nothing extra when there's no LMS.

## Status

A prototype, tested locally. It hasn't been uploaded to SQT's LMS yet. The playable version
is password-protected for SQT colleagues.

## Credits

- Fleurette's ten expression portraits are AI-generated placeholders for the prototype. If SQT
  goes ahead with it, I'll model her in Blender.
- Developed with Claude (Anthropic's AI) as a coding assistant.
- The optional Mic button uses the browser's own speech recognition (Chrome and Edge).
