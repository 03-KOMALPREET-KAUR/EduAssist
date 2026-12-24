import os
from pathlib import Path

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

MODEL_NAME = "black-forest-labs/FLUX.1-schnell"


def build_educational_prompt(image_prompt):
    """
    Convert a simple section image prompt into a controlled
    educational image-generation prompt.

    This function is deterministic and does not call another AI model.
    """

    concept = image_prompt.strip()
    lower = concept.lower()

    topic_rules = []

    # -------------------------------
    # SPORTS
    # -------------------------------
    if any(word in lower for word in [
        "football",
        "soccer",
        "hockey",
        "cricket",
        "basketball",
        "tennis",
        "sports"
    ]):
        topic_rules.append("""
SPORTS RULES:
- Clearly show the exact sport mentioned in the concept.
- Show the exact action described in the concept.
- If a person is kicking, the foot must clearly interact with the ball.
- If hockey is mentioned, use a hockey stick and a small hockey ball.
- If cricket is described as stopping or catching a ball, show a fielder
  using hands and do not show the person as a batsman.
- Do not replace one sport with another.
- Do not add unrelated sports equipment.
- Use motion lines only when they help show movement.
""")

    # -------------------------------
    # PLANTS / BIOLOGY
    # -------------------------------
    if any(word in lower for word in [
        "plant",
        "photosynthesis",
        "leaf",
        "root",
        "chlorophyll",
        "seed",
        "crop",
        "flower"
    ]):
        topic_rules.append("""
PLANT AND BIOLOGY RULES:
- Show the biological structure or process named in the concept.
- Make roots, stems, leaves, flowers, or other named structures visually clear.
- Show relationships between biological parts only when implied by the concept.
- Do not add biological facts that are not stated or clearly implied.
- Keep the biological subject large and easy to identify.
""")

    # -------------------------------
    # HUMAN BODY / ANATOMY
    # -------------------------------
    if any(word in lower for word in [
        "human body",
        "body",
        "heart",
        "brain",
        "lung",
        "blood",
        "bone",
        "muscle",
        "organ",
        "anatomy",
        "digestive",
        "respiratory"
    ]):
        topic_rules.append("""
HUMAN BODY RULES:
- Show the exact body part or process named in the concept.
- Use a simple educational anatomical illustration.
- Make the relevant structure visually prominent.
- Avoid unnecessary organs or structures unless they are required to explain
  the concept.
- Do not invent anatomical relationships.
""")

    # -------------------------------
    # FORCE / MOTION / PHYSICS
    # -------------------------------
    if any(word in lower for word in [
        "force",
        "motion",
        "movement",
        "pressure",
        "friction",
        "gravity",
        "push",
        "pull",
        "speed",
        "energy"
    ]):
        topic_rules.append("""
PHYSICS RULES:
- Clearly show the object experiencing the physical action.
- Make push, pull, movement, stopping, direction change, pressure, or contact
  visually obvious when mentioned.
- Use arrows or motion lines only when they improve understanding.
- Do not add formulas unless the concept explicitly requires one.
- Do not add unrelated physical phenomena.
""")

    # -------------------------------
    # CHEMISTRY
    # -------------------------------
    if any(word in lower for word in [
        "atom",
        "molecule",
        "chemical",
        "reaction",
        "acid",
        "base",
        "element",
        "compound",
        "mixture",
        "solution"
    ]):
        topic_rules.append("""
CHEMISTRY RULES:
- Show the exact chemical concept described.
- Use simple educational representations of particles, substances, or
  laboratory processes when appropriate.
- Keep symbols and structures accurate.
- Do not invent chemical substances or reactions.
- Avoid unnecessary laboratory equipment.
""")

    # -------------------------------
    # MACHINES / TECHNOLOGY
    # -------------------------------
    if any(word in lower for word in [
        "machine",
        "lever",
        "pulley",
        "wheel",
        "gear",
        "motor",
        "circuit",
        "electric",
        "battery",
        "computer"
    ]):
        topic_rules.append("""
MACHINE AND TECHNOLOGY RULES:
- Show the exact machine, component, or mechanism named.
- Make the important parts and their interaction visually clear.
- Show movement or connections only when implied by the concept.
- Do not add unrelated mechanical or electronic components.
""")

    # -------------------------------
    # EXPERIMENTS / LAB
    # -------------------------------
    if any(word in lower for word in [
        "experiment",
        "laboratory",
        "test tube",
        "beaker",
        "apparatus",
        "experimenting"
    ]):
        topic_rules.append("""
EXPERIMENT RULES:
- Show the exact apparatus and action described.
- Keep the setup simple and educational.
- Make the sequence or relationship between materials clear.
- Do not invent experimental results.
- Do not add unnecessary equipment.
""")

    # -------------------------------
    # PROCESS / SEQUENCE
    # -------------------------------
    if any(word in lower for word in [
        "process",
        "steps",
        "cycle",
        "stage",
        "flow",
        "how"
    ]):
        topic_rules.append("""
PROCESS RULES:
- Show the stages or sequence clearly when the concept describes a process.
- Use arrows only when they clarify order or direction.
- Keep each stage visually distinct.
- Do not add extra stages that are not present in the concept.
""")

    specific_rules = "\n".join(topic_rules)

    if not specific_rules:
        specific_rules = """
GENERAL RULES:
- Focus directly on the exact subject described.
- Make the main object, action, or relationship visually obvious.
- Do not introduce unrelated concepts.
"""

    return f"""
Create ONE clear educational illustration for a Class 8 Science
learning platform.

CORE CONCEPT:
{concept}

GENERAL VISUAL REQUIREMENTS:
- Accurately represent the CORE CONCEPT.
- Make the main subject large and easy to identify.
- Make the important action, object, process, or relationship obvious.
- Use a clean educational textbook illustration style.
- Use simple, friendly, age-appropriate drawings.
- Use a simple white or very light background.
- Keep the composition uncluttered.
- Keep all important elements inside the image frame.
- Use soft, clear colors or clean line art.
- Suitable for neurodivergent learners.
- The image must communicate the concept without requiring explanatory text.

{specific_rules}

STRICT CONTENT RULES:
- Show EXACTLY the examples or objects stated in the CORE CONCEPT.
- Do not replace an example with a similar-looking example.
- Do not invent scientific facts.
- Do not add unrelated objects, people, activities, or equipment.
- Do not add a title.
- Do not add labels.
- Do not add paragraphs.
- Do not add decorative text.
- Do not add a watermark.
- Do not use photorealism.
- Do not create a poster when a simple illustration is sufficient.

The final image should function as a visual explanation of the
CORE CONCEPT for a Class 8 student.
"""


def generate_section_image(image_prompt, output_path):

    prompt = build_educational_prompt(image_prompt)

    print("Generating educational image with Hugging Face...")

    image = client.text_to_image(
        prompt=prompt,
        model=MODEL_NAME,
    )

    output_path = Path(output_path)
    output_path.parent.mkdir(parents=True, exist_ok=True)

    image.save(
        output_path,
        format="JPEG",
        quality=90,
    )

    print(f"Image saved: {output_path}")

    return str(output_path)