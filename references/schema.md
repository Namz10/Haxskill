# `hackathon.json` data guide

`hackathon.json` is the structured source of truth for event facts and team-provided planning details. Use valid JSON. Keep unknown values as `null`, empty arrays, or an explicit `status: "unknown"`; never fill gaps with guesses. Record the page URL supporting each extracted event requirement when practical. `HACKATHON_PLAN.md` is the human-readable view and plan, not a competing source of event facts.

## Top-level fields

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `schema_version` | string | yes | This file format version, currently `1.0`. |
| `event` | object | yes | Name, canonical URL, platform, and extraction timestamp. |
| `rounds` | array | yes | Every known round, in chronological order. Include deadlines, timezone, deliverables, and status. |
| `sponsor_requirements` | array | yes | Required sponsor products, integration expectations, evidence/source, and whether mandatory. |
| `judging_criteria` | array | yes | Criteria, weights when stated, and source. |
| `submission` | object | yes | Repository, demo, social, and form requirements. Unknown requirements must remain visibly unknown. |
| `team` | object | yes | Team members, roles, availability, demo machine/recorder, and voiceover plan. Team details may be unknown or omitted until provided. |
| `planning` | object | yes | Active round and planning assumptions/buffers. Milestones live in `HACKATHON_PLAN.md`. |

## Field conventions

- Dates use ISO 8601. Include an explicit timezone or UTC offset whenever the event page provides one; retain the source's original wording in `deadline_source_text` if conversion could be ambiguous.
- `source_url` identifies the page supporting an event fact. For facts supplied by the team, use `source_url: null` and `source_type: "team"`.
- Use `status` values `"verified"`, `"team_provided"`, `"assumption"`, or `"unknown"` where a fact's certainty could affect a decision.
- Use `null` for an unknown scalar, and `[]` for a list whose values are not yet known. Do not use invented sample values in live event files.
- Include all rounds the event describes, not just the immediate target. The active round in `planning.active_round_id` identifies the next deadline to plan around.
- A friction buffer is reserved time before a deadline for integration, internet, tooling, or hardware problems. It is a planning recommendation, not an event rule.
- Demo machine, recorder, and voiceover are separate coordination details. The team may choose the same person for multiple roles, but the skill must not assume or assign that.

## Suggested object shape

```json
{
  "schema_version": "1.0",
  "event": {
    "name": null,
    "url": null,
    "platform": null,
    "extracted_at": null,
    "status": "unknown"
  },
  "rounds": [
    {
      "id": "round-1",
      "name": null,
      "deadline": null,
      "deadline_timezone": null,
      "deadline_source_text": null,
      "deliverables": [],
      "status": "unknown",
      "source_url": null
    }
  ],
  "sponsor_requirements": [
    {
      "product": null,
      "requirement": null,
      "mandatory": null,
      "source_url": null,
      "status": "unknown"
    }
  ],
  "judging_criteria": [
    {
      "criterion": null,
      "weight": null,
      "source_url": null,
      "status": "unknown"
    }
  ],
  "submission": {
    "repository": {"requirements": [], "source_url": null, "status": "unknown"},
    "demo": {
      "max_duration_seconds": null,
      "required_topics": [],
      "requirements": [],
      "source_url": null,
      "status": "unknown"
    },
    "social_posts": [
      {"platform": null, "handles": [], "hashtags": [], "requirements": [], "source_url": null, "status": "unknown"}
    ],
    "form_questions": [],
    "other_requirements": []
  },
  "team": {
    "members": [],
    "availability": null,
    "demo_machine_owner": null,
    "demo_recorder": null,
    "voiceover_plan": null,
    "status": "unknown"
  },
  "planning": {
    "active_round_id": null,
    "friction_buffer_days": null,
    "buffer_reasons": ["integration", "internet", "tooling", "hardware"],
    "assumptions": []
  }
}
```

This is a field guide, not a rigid requirement to create placeholder records. Keep arrays empty when no requirement is known; keep `null` values until the user or an authoritative source supplies them.
