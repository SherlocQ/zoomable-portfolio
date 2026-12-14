"""Generate the parts of the skill that come straight from the sample data, so they cannot drift.

Writes into skill/interview-review-writer/references/:
  capabilities-<LEVEL>.md   one file per level: what meeting and not meeting each leadership capability looks like
  rubric-focus-areas.md     definitions and evidence types for every skill
  all-focus-areas.md        only the block between the generated markers
"""
import json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
REF = ROOT / "skill" / "interview-review-writer" / "references"
skills = json.load(open(ROOT / "data" / "skills.json"))
caps = json.load(open(ROOT / "data" / "capabilities.json"))
levels = json.load(open(ROOT / "data" / "levels.json"))["levels"]

for f in REF.glob("capabilities-*.md"): f.unlink()
for l in levels:
    out = [f"# Leadership capabilities at {l['id']} ({l['title']})", "",
           "Generated from the rubric data by scripts/build_skill.py. Do not edit by hand.", "",
           "Each entry says what meeting and not meeting the level looks like for one leadership capability. "
           "Use them to decide what counts as a strength or a gap for a capability that is a focus area. "
           "They describe behavior at this level, not a score. Do not quote them in the review unless the user asks.", ""]
    if l.get("note"): out += [f"This level is marked in the rubric as: {l['note']}.", ""]
    for c in caps:
        v = c["levels"][l["id"]]
        out += [f"**{c['name']}** ({c['value']})", f"Meets: {v['meets']}", f"Does not meet: {v['doesNotMeet']}", ""]
    (REF / f"capabilities-{l['id']}.md").write_text("\n".join(out).rstrip() + "\n")

heads = {"Craft": "Craft", "Collaboration": "Collaboration", "AI": "AI"}
out = ["# Rubric focus areas", "",
       "Definitions and evidence types for the skills. Use them to decide what counts as a strength or a gap for a focus area. "
       "They describe the skill, not a score. Do not quote them in the review unless the user asks. "
       "Leadership capabilities are not here: they are defined for each level in `capabilities-<level>.md`.", ""]
for cat, h in heads.items():
    out += [f"## {h}", ""]
    for s in skills:
        if s["category"] == cat:
            out += [f"**{s['name']}**: {s['definition']} Evidence: {s['artifacts'][0].lower() + s['artifacts'][1:]}", ""]
(REF / "rubric-focus-areas.md").write_text("\n".join(out).rstrip() + "\n")

groups = {}
for s in skills: groups.setdefault(s["category"], []).append(s["name"])
block = ["<!-- generated:names (scripts/build_skill.py) -->",
         "**Craft**", ", ".join(groups["Craft"]), "",
         "**Collaboration**", ", ".join(groups["Collaboration"]), "",
         "**AI**", ", ".join(groups["AI"]), "",
         "**Leadership capabilities** (defined for each level in `capabilities-<level>.md`)", ", ".join(c["name"] for c in caps), "",
         "<!-- /generated:names -->"]
p = REF / "all-focus-areas.md"; t = p.read_text()
pat = re.compile(r"<!-- generated:names.*?<!-- /generated:names -->", re.S)
assert pat.search(t), "markers missing in all-focus-areas.md"
p.write_text(pat.sub(lambda m: "\n".join(block), t))
print(f"capabilities-*.md x{len(levels)}, {len(skills)} skills, {len(caps)} capabilities")
