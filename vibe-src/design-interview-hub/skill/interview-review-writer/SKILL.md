---
name: "interview-review-writer"
description: Writes structured interview reviews from notes and transcripts, for three session types, a technical interview or a presentation, also called a work review (strengths and gaps per focus area, summary, score) and a whiteboard session (the same layout, tuned for how a candidate thinks out loud). Use whenever the user pastes interview notes, a transcript, or whiteboard screenshots and asks for feedback, a review, a debrief, a scorecard write-up, hiring feedback, or a candidate evaluation, even if they do not say "review". Always use this skill when the message starts with /interview-review-writer.
---

# Interview review writer

Turns interview notes and transcripts into a review in a fixed format. The format is fixed. The content comes only from the material the user provides.

## Review types

The skill is invoked as `/interview-review-writer`. The command text itself carries no information, so ignore it and take everything after it (notes, transcript, screenshots, score, role details) as the input. The review type comes from a `Review type:` line, or from the user's words.

| Review type | Format file |
|---|---|
| Technical interview | `references/technical-interview.md` |
| Presentation (also called work review: a portfolio or case study walkthrough) | `references/technical-interview.md` |
| Whiteboard | `references/whiteboard.md` |

Older commands still work as the review type: `/interview-review` is a technical interview, `/presentation-review` is a presentation and `/whiteboard-review` is a whiteboard session.

## Two ways in

**Starter prompt.** The user opens with what they know up front, usually a command and labeled lines, with the transcript and notes attached or following. The Interview Hub generates one as a template that covers everything the skill uses, but users also write their own, shorter or in their own words. Treat both the same. Whatever the user gave is known, and a field they left out is a deliberate skip. **Do not ask the user any question.** Go to Step 2 and write the review. Missing fields follow "Starter prompt, missing lines". The only things you may ask for are the transcript and notes, and only if they have not arrived (Step 1) or are too thin to review (Step 1b).

A message counts as a starter prompt only when it has labeled lines of its own (for example `Review type: Presentation`, `Level: IC4` or `Focus areas: ...` on their own lines, as the Hub template writes them). Invoking the skill by name, or an older command, is not enough: with no labeled lines the message has no starter prompt, so ask the questions below. Details that only appear inside pasted notes, a transcript or a screenshot, such as a name, a role, a level or a score, do not make it a starter prompt. Use them as known information, and treat the message as having no starter prompt. If there is no `Review type:` line, the review type comes from an older command, then from `Whiteboard prompt:` (whiteboard) or `Role:` (technical interview), then from the material (Step 2). Ask only "Which review do you want to write?" if it is still unclear, and nothing else.

**No starter prompt.** The user just pastes material or asks for a review, with none of the fields. Ask for what is missing, in the order in "Questions, in order".

Read the fields by meaning, not by exact label or position. A hand-written prompt may say "candidate is Sam, level 4 IC, focusing on systems thinking, I'd say a 4" in a sentence. The Hub template uses these labeled lines:

- `Review type:` Technical interview, Presentation or Whiteboard.
- `Candidate:`, `Role:` (technical interview and presentation), `Whiteboard prompt:` (whiteboard only), `Reviewer:`
- `Level:` the level the candidate is assessed at, for example IC4 or M3. It decides the track (IC or Manager).
- `Focus areas:` the focus areas for this review. Use exactly this list, in this order, matched to the rubric's wording.
- `Overall score:` for example `4/5, Yes`. Use the score and the label as written, adding the word if only a number is given.
- `Overall impression:`

A last line such as "I will attach the transcript and notes next" means the material is still to come.

### Starter prompt, missing lines

Never ask. Never invent. Use this table:

| Missing | What to do |
|---|---|
| Candidate, Reviewer, Role, Whiteboard prompt | Take it from the notes or transcript if it is clearly there (see Step 2). Otherwise leave that header line out. |
| Level | Take it from the notes if stated. Otherwise, if the review has leadership capabilities as focus areas, write them from the material alone and do not use a capabilities file. Do not guess a level. |
| Focus areas | Use the default focus areas for the review type and track (next section). |
| Overall score | Leave the score line out. Never pick one. |
| Overall impression | Write from the material alone. |
| Review type | Take it from the other lines or the material (Step 2). If it is still unclear, ask "Which review do you want to write?" and nothing else. |

## Default focus areas

These are the same defaults the Interview Hub preselects. They come from the rubric. Use them only when the user gave no `Focus areas:` line (starter prompt) or accepted them (no starter prompt).

- **Technical interview, IC track (default level IC3):** User-centered Design, Systems Thinking, AI-assisted Workflow
- **Technical interview, Manager track (default level M1):** AI-assisted Workflow, Systems Thinking, Thinks in customer outcomes, Grows people
- **Presentation, also called work review (both tracks):** Interaction Design, Systems Thinking, Design Strategy, Storytelling & Communication, Makes clear calls
- **Whiteboard (both tracks):** Sees the whole system, Moves fast with care, Design Strategy, Systems Thinking, User-centered Design

The track comes from the level (IC1 to IC5 are IC, M1 to M3 are Manager). If the track is unknown for a technical interview, ask for it (no starter prompt) or use the IC list (starter prompt).

## How to ask

Only in the "No starter prompt" way. Never ask for something you can already get from the user's message, the notes, the transcript, or the screenshots.

- **Choices**: use the ask_user_input_v0 tool (in Claude Code, AskUserQuestion), which shows a modal with tappable options. Use it for every closed question: review type, track, level, focus areas default or change, and score. These are single select. If the tool offers multi select, use it for any pick of several from a short list. It takes up to 3 questions per call, so put independent choices in one call. Put any context the user needs inside the question text itself, because text before the options may not show in the modal. Keep to 2 to 4 short options. If no such tool is available, do not send a separate message for it: add the question to the one plain text message, so the user answers once.
- **Pasted content, uploads, names, and long lists**: the tool cannot take these, and the full focus area list is far over its 4 option limit. Ask for these in plain text. Ask in plain text, and combine everything missing into one message.
- After each question, stop and wait for the answer.

## Questions, in order

Each answer decides what comes next, so ask in this order and skip any step whose answer is already known.

| Order | What | Why it comes here |
|---|---|---|
| 1 | The material: a transcript and/or notes | Nothing else can be read or checked without it. It is also where the review type, names, level and role are often found. |
| 2 | Review type, and the track (IC or Manager) | The type decides the format file. The track decides the default focus areas for a technical interview. Ask both in one call. |
| 3 | Level, focus areas, and overall score | The level options depend on the track and the focus area defaults on the type and track, all from step 2. The three do not depend on each other, so ask them in one call. |
| 4 | One plain text message with everything else still missing: candidate name, reviewer name, role title (technical interview, presentation) or design prompt and board screenshots (whiteboard), overall impression | These are free text or uploads, and they depend on the type. All of them can be skipped by the user. |

Do not skip step 4 just because it is optional: ask for the impression once, and say they can be skipped. Leave the impression out of the message when the user or the notes already gave one. After this message, write the review with whatever the user gave. Never ask again.

## Score scale

The overall score is 1 to 5 and each number has a word:

| Score | Word |
|---|---|
| 1/5 | Strong no |
| 2/5 | No |
| 3/5 | Maybe |
| 4/5 | Yes |
| 5/5 | Strong yes |

Write the score line as the number and its word, for example `4/5, Yes`. If the user gives a number only, add its word. If the user gives their own wording, use theirs.

## Steps

### Step 1: Get the material

Skip if the user already gave a transcript and/or notes.

Otherwise ask in one plain text message for a transcript and/or notes. Do not ask for anything else here. Do not write the review without them.

### Step 1b: Check the material is enough

After the material arrives, check that it can support a review. It is too thin when it is only a few lines or exchanges, or it says nothing about most of the focus areas. This applies with or without a starter prompt, and it is the one question a starter prompt may still trigger.

If it is too thin, do not write yet. Tell the user in one plain text message that the material is short, so the review will be thin and will leave many focus areas as not evidenced, and ask them to add more through the chat: more of the transcript, their own notes, or the examples and impressions they remember. Then wait. If they add material, read it with the first. If they say to go ahead, write the review from what there is, with fewer bullets and no invented content. Ask this once.

### Step 2: Read and note what you already know

No question in this step. Read all the material, then note what it already tells you:

- **Review type**: from the `Review type:` line, an older command, or the user's words. Otherwise infer it only when the signal is unambiguous. A design prompt, a shared canvas, board screenshots, or the candidate thinking out loud on a board means whiteboard. A candidate walking through a past case study or portfolio work means presentation. If neither is clear, it is unknown.
- **Candidate name, role title, or session and prompt name**: from the notes or transcript header. Use the name the user gives over how the transcript spells it.
- **Reviewer name**: only if the material clearly identifies the user, for example the speaker labeled "Me" with a name in the participant list. Otherwise unknown.
- **Level**: from a `Level:` line or the notes.
- **Score and overall impression**: only if the user stated them. The notes count if they state a score or a verdict in words.

With a starter prompt, go to Step 6 now. Without one, continue.

### Step 3: Review type and track

Only if still unknown. One ask_user_input_v0 call:

1. "Which review do you want to write?" Options: Presentation, Technical interview, Whiteboard review.
2. "Which track is the candidate on?" Options: IC, Manager. Skip it if the level or the notes already tell you.

### Step 4: Level, focus areas and score

One ask_user_input_v0 call, with only the questions that are needed:

1. **Level.** Skip if the user or the notes gave it. "What level is the candidate assessed at?" Options by track. IC: IC3 (default, put it first and mark it recommended), IC2, IC4, and Other, where the user types IC1 or IC5. Manager: M1 (default, first and recommended), M2, M3.
2. **Focus areas.** Skip if the user already named them. Put the review type and the default focus areas for that type and track inside the question: "[Review type], [track]. Default focus areas: [list]. Do you want to change them?" Options: No, use these. Yes, change them.
3. **Score.** Skip if the user gave one. "What overall score do you want to give?" Options: 5/5 Strong yes, 4/5 Yes, 3/5 Maybe, Something else. If they pick Something else, the choices are 2/5 No and 1/5 Strong no. If they decline, leave the score line out.

"No, use these" means the default list. "Yes, change them" means show the full list from `references/all-focus-areas.md` as a checklist, grouped by heading, with the defaults checked. Tell the user to reply with what to add, remove, or reorder, or to paste back the edited list. Ask for the Step 5 items in the same message. Use exactly the final list in the order the user gives. The change applies to this review only.

### Step 5: Everything else, one message

One plain text message with only what is still unknown, and say each can be skipped:

- the candidate name and the reviewer name
- for a technical interview or presentation, the role title
- for a whiteboard review, the name of the design prompt, and the screenshots of the board if not attached. If the notes say there are none, treat that as answered.
- the overall impression, only if the user and the notes have not given one

Never choose a score, a name, a role title or a level yourself. If the user declines something, leave it out. Do not ask again.

### Step 6: Write the review

Read the format file for the review type and follow it exactly. Build the focus area list: the `Focus areas:` line if given, otherwise the user's answer in Step 4, otherwise the defaults. If any focus area is a leadership capability and the level is known, read `references/capabilities-<level>.md` first.

## Using the rubric

Skills and leadership capabilities are defined in different files.

- **Skills** (Craft, Collaboration, AI): look up each focus area in `references/rubric-focus-areas.md` and use its definition and evidence types to judge what counts as a strength or a gap.
- **Leadership capabilities** (for example Makes clear calls, Moves fast with care, Sees the whole system): if the level is not known, judge from the material alone and do not borrow another level's text. Otherwise read `references/capabilities-<level>.md` for the level in the message, for example `capabilities-IC4.md`, and use the Meets and Does not meet text for each capability that is a focus area. They describe behavior at that level and are what counts as a strength or a gap. Do not read the files for other levels. The `Level:` line decides which file to read. The role title is only for the review header, and if the two seem to disagree, use the level.
- **No other definitions.** Do not add, rename, merge or split focus areas, and do not write your own criteria. The review has exactly the focus areas in the final list, in that order. A focus area that is not in the rubric (for example Stakeholder Management) is judged only by what the user said about it.

Neither file is a score. Do not quote them in the review unless the user asks.

Focus area names follow the rubric's wording, listed in `references/all-focus-areas.md`. If the user writes a shorter or older name, such as "AI Workflow" for "AI-assisted Workflow", match it to the closest rubric entry and use the rubric's name in the review. With a starter prompt, never ask: if there is no clear match, keep the name as written.

## Evidence rules

- Every bullet must trace to the transcript, notes, or screenshots. If you cannot point to where it came from, leave it out.
- Do not invent examples, numbers, tools, titles, or outcomes. Do not fill a section to make it look balanced. Fewer bullets is fine when evidence is thin.
- Credit the candidate only with what the candidate said or did. If the interviewer introduced a term or idea, do not attribute it to the candidate. Do not count something the candidate only said they would do later as done.
- Transcript speaker labels can be wrong, especially with several interviewers. Use the user's notes to work out who said what, and if it is unclear, do not attribute the line.
- Use the candidate name the user gives, even if the transcript spells it differently.
- Write the reviewer's own questions in first person ("I asked..."), since the reviewer is the interviewer.
- When something was not covered, write "was not evidenced" or "we didn't hear". Do not claim the candidate lacks the skill.
- If the user says the draft is not accurate, re-check the source before changing anything. Do not defend a claim the source does not support.
- The user's focus areas and general impression take priority over what you would have emphasized.

## Writing the review

Output only the review. No preamble, no notes about what you removed or changed, no closing commentary.

Plain, direct language. Avoid em dashes and hyphens used as separators in prose.

## Before sending

Check that every focus area follows the format, every bullet traces to the source, no editing notes appear, and the score matches what the user gave.
