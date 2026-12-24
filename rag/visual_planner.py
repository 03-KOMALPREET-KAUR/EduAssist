import json
import os

from dotenv import load_dotenv
from huggingface_hub import InferenceClient


load_dotenv()

HF_TOKEN = os.getenv("HF_TOKEN")

if not HF_TOKEN:
    raise ValueError("HF_TOKEN not found in .env file")


client = InferenceClient(
    provider="auto",
    api_key=HF_TOKEN,
    timeout=120,
)

MODEL_NAME = "meta-llama/Llama-4-Scout-17B-16E-Instruct"


ALLOWED_VISUAL_TYPES = {
    "concept_diagram",
    "process_diagram",
    "cycle_diagram",
    "comparison_diagram",
    "cause_effect",
    "classification",
    "system_diagram",
    "force_diagram",
    "net_force",
    "force_effects",
    "force_comparison",
    "pressure_area",
    "pressure_types",
    "ai_illustration",
    "none",
}


def _clean_json(text):
    text = (text or "").strip()

    if text.startswith("```"):
        text = text.replace("```json", "").replace("```", "").strip()

    start = text.find("{")
    end = text.rfind("}")

    if start >= 0 and end > start:
        text = text[start:end + 1]

    return json.loads(text)


def _normalise_element(element):
    if not isinstance(element, dict):
        return None

    element.setdefault("id", "element")
    element.setdefault("type", "object")
    element.setdefault("label", "")
    element.setdefault("value", None)
    element.setdefault("valueSource", None)
    element.setdefault("direction", None)
    element.setdefault("description", "")

    if element.get("direction") == "null":
        element["direction"] = None

    if element.get("value") is None:
        element["valueSource"] = None

    return element


def _normalise_plan(section_title, visual_plan):
    if not isinstance(visual_plan, dict):
        visual_plan = {}

    visual_plan.setdefault("title", section_title)
    visual_plan.setdefault("subtitle", "")
    visual_plan.setdefault("description", "")
    visual_plan.setdefault("elements", [])
    visual_plan.setdefault("connections", [])
    visual_plan.setdefault("steps", [])
    visual_plan.setdefault("importantObjects", [])
    visual_plan.setdefault("avoidObjects", [])

    clean_elements = []

    for element in visual_plan["elements"]:
        element = _normalise_element(element)

        if element:
            clean_elements.append(element)

    visual_plan["elements"] = clean_elements

    return visual_plan


def plan_visual(section_title, story, example, key_points):

    prompt = f"""
You are a visual-planning assistant for a Class 8 Science learning platform.

Your job is to design ONE useful educational visual for ONE textbook section.

The same planner will be used across many Science chapters.

SOURCE PRIORITY:
1. Lesson title
2. Key points
3. Example
4. Story

The story is supporting context only.

LESSON TITLE:
{section_title}

KEY POINTS:
{json.dumps(key_points, ensure_ascii=False)}

EXAMPLE:
{example}

STORY:
{story}


Choose exactly ONE visualType from:

{json.dumps(sorted(ALLOWED_VISUAL_TYPES), ensure_ascii=False)}


GENERAL VISUAL RULES:

concept_diagram
Use for explaining a scientific concept using objects, labels,
relationships and arrows.

process_diagram
Use when the idea happens through ordered steps.

cycle_diagram
Use for repeating natural or scientific cycles.

comparison_diagram
Use when two or more concepts need direct comparison.

cause_effect
Use when one scientific cause produces one or more effects.

classification
Use when a concept is divided into categories, groups or types.

system_diagram
Use when multiple connected parts work together as a system.

force_diagram
Use for push, pull, force direction or a simple force situation.

net_force
Use specifically for forces acting in the same direction,
opposite directions, equal opposite forces, or net force.

force_effects
Use for force changing motion, speed, direction or shape.

force_comparison
Use for contact and non-contact forces.

pressure_area
Use for pressure, force and surface area relationships.

pressure_types
Use for pressure in liquids, gases or atmosphere.

ai_illustration
Use only when a realistic or natural scene teaches the concept better
than a diagram.

none
Use only when a visual would not add meaningful educational value.


IMPORTANT:

Choose the visual type based on the actual section content.

Do NOT force every section into concept_diagram.

Prefer simple diagrams when they explain the idea clearly.

Do NOT create decorative visuals.

The visual must help a Class 8 student understand the lesson.


SOURCE GROUNDING:

NEVER invent textbook facts.

A simple illustrative numerical example is allowed when it helps
explain a mathematical or scientific relationship.

When a number comes directly from the supplied content:

"valueSource": "source"

When a number is created only as an example:

"valueSource": "illustrative"

When there is no numerical value:

"value": null
"valueSource": null

Illustrative values must be mathematically correct.

Never present an illustrative number as a textbook fact.


NEURODIVERGENT-FRIENDLY DESIGN:

- Keep the visual uncluttered.
- Use a small number of important objects.
- Use short labels.
- Prefer clear arrows and relationships.
- Avoid unnecessary decoration.
- Avoid too many colors or objects.
- Make the main relationship obvious.


ELEMENT RULES:

Each element must contain:

"id"
"type"
"label"
"value"
"valueSource"
"direction"
"description"

Allowed direction values:

"left"
"right"
"up"
"down"
null

Never write "null" as a string.

Connections must refer only to existing element IDs.


Return ONLY valid JSON in exactly this structure:

{{
  "visualType": "...",
  "visualPlan": {{
    "title": "...",
    "subtitle": "...",
    "description": "...",

    "elements": [
      {{
        "id": "unique-id",
        "type": "object",
        "label": "...",
        "value": null,
        "valueSource": null,
        "direction": null,
        "description": "..."
      }}
    ],

    "connections": [
      {{
        "from": "element-id",
        "to": "element-id",
        "label": "...",
        "direction": null
      }}
    ],

    "steps": [],

    "importantObjects": [],

    "avoidObjects": []
  }}
}}
"""

    response = client.chat.completions.create(
        model=MODEL_NAME,
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
        temperature=0.1,
        max_tokens=1600,
    )

    text = response.choices[0].message.content or ""

    try:
        result = _clean_json(text)
    except json.JSONDecodeError as e:
        raise ValueError(
            f"Llama returned invalid JSON: {text[:600]}"
        ) from e

    visual_type = result.get("visualType")

    if visual_type not in ALLOWED_VISUAL_TYPES:
        visual_type = "concept_diagram"

    visual_plan = _normalise_plan(
        section_title,
        result.get("visualPlan")
    )

    return {
        "visualType": visual_type,
        "visualPlan": visual_plan,
    }
