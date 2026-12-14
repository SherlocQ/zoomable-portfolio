"""Writes data/whiteboard.json for the public version of the hub. All prompts and text are invented."""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent

wb = {
    "name": "Whiteboard session",
    "assessing": ["How they frame the problem", "How they think with you", "How they react to new information"],
    "setup": {
        "before": [
            {"id": "tools", "text": "Make a fresh copy of the board template ten minutes before the start."},
            {"id": "join", "text": "Test your mic and screen share, then open the board in a second window."},
            {"id": "prompt", "text": "Whoever opens the room drops this prompt card onto the board.", "dynamic": "prompt"},
            {"id": "admit", "text": "Send the candidate the board link in the call chat."},
        ],
        "submit": [
            {"id": "scorecard", "text": "Write your notes up the same day, while the board is still fresh."},
            {"id": "sr", "text": "Attach a screenshot of the final board to your feedback."},
        ],
    },
    "script": {
        "stages": [
            {"id": "stage", "title": "Warm up", "start": 0, "end": 5,
             "say": ["Think of me as a teammate for the next hour, not an examiner.",
                     "Sketch messy. I'd rather see ten rough boxes than one perfect screen.",
                     "Ask me anything about the situation. Some answers I'll keep to myself on purpose.",
                     "If I poke at an idea, I'm curious, not saying it's wrong."],
             "notes": ["Read the prompt card out loud together.",
                       "Let the silence sit if they want to think. Do not fill it.",
                       "Note the first three questions they ask. They say a lot."]},
            {"id": "design", "title": "Build it together", "start": 5, "end": 40, "say": [],
             "notes": ["Hand over a hidden fact only when they ask for something close to it.",
                       "Around the halfway mark, add one new constraint and watch how they adapt.",
                       "If the board is still empty at 12 minutes, ask them to draw the first screen the user sees."]},
            {"id": "debrief", "title": "Step back", "start": 40, "end": 50,
             "say": ["Let's stop drawing here. If you had another week, what would you do first?"],
             "notes": ["Ask what they would cut, not only what they would add.",
                       "Save the last two minutes for their questions."]},
        ],
        "note": "Every prompt uses the same 5 / 35 / 10 split.",
    },
    "tips": {
        "prompting": ["Answer questions with facts from the prompt card, not with your own opinions on the design.",
                      "One curveball per session is enough. More turns it into a stress test."],
        "timeManagement": ["Keep a visible clock on your side, not theirs.",
                           "Call time at 10 minutes left, once."],
        "lookingFor": ["Do they pick a user before they pick a layout?", "Do they say their assumptions out loud?",
                       "Do they use your input or talk past it?", "Do they change course when the curveball lands?",
                       "Can someone else follow the board afterwards?"],
    },
    "commonProbes": [
        "Whose bad day are we fixing?",
        "What is the very first thing this person sees?",
        "Which of these boxes is a guess?",
        "What would make you throw this whole idea away?",
        "Where does this break when there are a thousand of them?",
        "What does the person do the moment after this screen?",
        "Who is left out by this version?",
        "What is the cheapest way to find out if you are right?",
        "Which part would you show to an engineer first?",
        "What did you decide not to design?",
    ],
    "defaultPrompt": "clinic-waitlist",
    "session": {
        "minutes": 50,
        "remindAtRemaining": [
            {"left": 38, "title": "12 min in", "text": "If nothing is on the board yet, ask for the first screen the user sees."},
            {"left": 25, "title": "Halfway", "text": "Good moment for the curveball."},
            {"left": 10, "title": "10 min left", "text": "Stop drawing and step back."},
            {"left": 2, "title": "2 min left", "text": "Hand over to the candidate for their questions."},
        ],
    },
    "prompts": [
        {
            "id": "clinic-waitlist", "title": "Clinic Waitlist", "short": "Clinic Waitlist",
            "fullTitle": "Whiteboard prompt: Clinic Waitlist", "type": "Service design",
            "description": "A group of 40 walk in clinics wants patients to stop sitting for hours in crowded waiting rooms. Patients should be able to join a waitlist from their phone and show up when it is nearly their turn.\nDesign for two people: Maya, a parent with a sick child who wants to know how long she will wait, and Leo, the front desk coordinator running the queue on a busy Monday morning.\nThink about:\n- Joining remotely or at the desk\n- Wait estimates that shift during the day\n- Urgent cases that must jump the line\n- People who never show up\n\nI run operations for the clinics. Ask me anything about how they work.",
            "hidden": [
                "About 30% of patients arrive without joining the waitlist first.",
                "Front desk staff use a shared tablet, often with gloves on.",
                "Wait estimates are regularly off by 20 minutes or more.",
                "Some patients do not have a smartphone.",
                "Clinics must see urgent cases first by law.",
            ],
            "usesCommonProbes": True,
        },
        {
            "id": "parking-notice", "title": "Garage Closure Notice", "short": "Garage Notice",
            "fullTitle": "Whiteboard prompt: Garage Closure Notice", "type": "Content design",
            "description": "An office parking app is closing one of its garages for three weeks of repairs, starting next Monday. About 600 employees park there every day.\nDesign how the app tells people, before and during the closure, what is changing and what they should do instead.",
            "descriptionNote": "Ask for real words on the board, not lorem ipsum.",
            "lookFor": ["Opens with the action the reader has to take.",
                        "Plans several moments: the week before, Monday morning, and at the gate.",
                        "Uses dates, places and verbs instead of vague reassurance.",
                        "Has a plan for the person who ignored every message."],
            "stallProbes": [
                {"when": "Stuck on who it is for",
                 "ask": ["Picture someone pulling up to the closed gate at 8:55. What do they need?",
                         "Who gets hurt most if the message is missed?",
                         "What is the one sentence everyone must read?"]},
                {"when": "Stuck on where it shows up",
                 "ask": ["Would you rather hear about this on Friday or on Monday?",
                         "Is the app the only place to say this?",
                         "What is printed on the gate itself?"]},
            ],
        },
        {
            "id": "ai-meeting-recap", "title": "AI Meeting Recap", "short": "AI Recap",
            "fullTitle": "Whiteboard prompt: AI Meeting Recap", "type": "AI product design",
            "targetLevel": "IC4", "focus": "Designing with AI output, editing and sharing",
            "description": "A video call tool writes a recap after every meeting: a summary, decisions and action items with owners.\nPriya ran a 45 minute planning call with six people. The recap is ready, but it assigned one action item to the wrong person and missed a decision made in the last two minutes.\n\nYour task\nDesign what Priya sees after the call, how she fixes the recap, and how it reaches the others.",
            "timing": [
                {"minutes": "5", "text": "Read the prompt together and take questions."},
                {"minutes": "35", "text": "Design together, with one curveball at the halfway mark: two attendees have already forwarded the unedited recap."},
                {"minutes": "10", "text": "Step back and talk through trade-offs."},
            ],
            "timingNote": "If the board is empty at 12 minutes, ask them to draw the moment the recap first appears.",
            "setup": [
                "Paste a short sample recap on the board so nobody has to invent meeting content.",
                "Make clear the AI quality is fixed. The question is what the product does around it.",
            ],
            "stallProbes": [
                {"when": "They are not sure where to start",
                 "ask": ["When does Priya first notice something is wrong?",
                         "What would she do today without this feature?",
                         "Draw the recap as it arrives, then mark what is wrong with it."]},
            ],
            "lookFor": [
                "Editing first: is fixing the recap faster than rewriting it by hand?",
                "Source in reach: can Priya jump from a line to the moment in the call it came from?",
                "Sharing control: does anything go out before the organizer has looked at it?",
                "Changes travel: when she fixes an owner, does the right person find out?",
            ],
            "whyItMatters": "Most AI features are judged by what happens after the output is wrong. This prompt shows whether a designer plans for that moment or only for the happy path.",
            "topTier": [
                "Asks early who can see the recap and when.",
                "Lets Priya correct an owner or decision inline, with the transcript moment one click away.",
                "Holds sharing until the organizer approves, with a sensible default for busy people.",
                "Handles the curveball by notifying only the people whose items changed.",
            ],
            "redFlags": [
                "Treats the recap as always right and designs only the reading view.",
                "Fixes errors by regenerating the whole recap.",
                "Sends everything to everyone automatically.",
                "Spends the session on the visual style of the summary card.",
            ],
            "debrief": [
                "What if the recap was wrong about something sensitive, like a person's performance?",
                "How would this work for a meeting with 200 people?",
                "Which of your ideas needs the AI to be better than it is today?",
                "What would you measure after launch?",
            ],
            "debriefNote": "Ask why, not what: the board already shows what.",
            "calibration": {
                "intro": "There is no reference layout. Judge the session on two questions: is fixing the recap faster than redoing it, and does anything wrong reach other people without the organizer knowing? Agree on these before several interviewers use the prompt.",
                "scoreWell": ["A chat style \"fix this recap\" flow, if it shows the source and keeps the organizer in control of sharing.",
                              "A review step before sharing, if it is quick enough that busy people will use it."],
                "scorePoorly": ["Any design where a wrong owner can reach the team before the organizer sees it."],
                "tiebreak": "When interviewers disagree, go back to Priya: after this design, how long does it take her to fix the wrong owner, and who finds out?",
            },
        },
    ],
}

(ROOT / "data" / "whiteboard.json").write_text(json.dumps(wb, indent=1, ensure_ascii=False) + "\n")
print("whiteboard.json:", len(wb["prompts"]), "prompts")
