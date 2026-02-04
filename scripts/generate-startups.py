import json
import random
from pathlib import Path


def slugify(text: str) -> str:
    return (
        text.lower()
        .strip()
        .replace("&", "and")
        .replace(" ", "-")
        .replace("--", "-")
    )


def main():
    random.seed(108)

    sectors = [
        "Fintech",
        "SaaS",
        "E-commerce",
        "Healthtech",
        "AI",
        "Edtech",
        "Cybersecurity",
        "Climate",
        "Biotech",
        "Logistics",
        "Proptech",
        "Consumer",
        "DevTools",
        "Gaming",
        "Energy",
        "Agritech",
        "Mobility",
        "Media",
        "Insurtech",
        "Retail",
    ]

    hqs = [
        "San Francisco",
        "New York",
        "Bangalore",
        "London",
        "Berlin",
        "Toronto",
        "Singapore",
        "Sydney",
        "Austin",
        "Seattle",
        "Boston",
        "Tel Aviv",
        "Paris",
        "Tokyo",
        "Dubai",
        "Mumbai",
        "Delhi",
        "Hyderabad",
        "Pune",
        "Chennai",
    ]

    adjectives = [
        "Nova",
        "Apex",
        "Vertex",
        "Nimbus",
        "Quantum",
        "Lumen",
        "Orbit",
        "Pulse",
        "Atlas",
        "Echo",
        "Summit",
        "Forge",
        "Spark",
        "Venture",
        "Harbor",
        "Canopy",
        "Signal",
        "Prism",
        "Cobalt",
        "Fathom",
        "Cipher",
        "Drift",
        "Glide",
        "Horizon",
        "Keystone",
        "Lucid",
        "Magnet",
        "North",
        "Origin",
        "Beacon",
    ]

    nouns = [
        "Labs",
        "Works",
        "Systems",
        "Cloud",
        "Markets",
        "Health",
        "AI",
        "Logistics",
        "Secure",
        "Commerce",
        "Data",
        "Capital",
        "Energy",
        "Studio",
        "Analytics",
        "Networks",
        "Mobility",
        "Platform",
        "Stack",
        "Flow",
        "Pulse",
        "Ledger",
        "Vertex",
        "Field",
    ]

    suffixes = ["", " Labs", " Technologies", " Holdings", " Global", " Ventures"]

    entries = []
    used_names = set()

    for i in range(1, 201):
        base = f"{random.choice(adjectives)} {random.choice(nouns)}"
        name = base + random.choice(suffixes)
        if name in used_names:
            name = f"{name} {i}"
        used_names.add(name)

        slug = f"startup-{i:03d}"
        sector = random.choice(sectors)
        hq = random.choice(hqs)

        if random.random() < 0.15:
            funding_b = random.choice([1.0, 1.2, 1.5, 1.8, 2.1, 2.4, 2.8, 3.2, 3.8])
            funding = int(funding_b * 1000)
            funding_display = f"${funding_b:.1f}B"
        else:
            funding = random.choice(
                [12, 18, 25, 40, 55, 75, 90, 120, 150, 180, 220, 260, 320, 400, 520, 650, 820]
            )
            funding_display = f"${funding}M"

        logo_bg = random.choice(
            ["0b1b3a", "1e3a8a", "0f172a", "2563eb", "1d4ed8", "1f2937", "3b82f6", "0ea5e9"]
        )
        initials = "".join([part[0] for part in name.replace("AI", "Ai").split()][:2]).upper()
        logo_url = f"https://placehold.co/96x96/{logo_bg}/ffffff.png?text={initials}"

        entries.append(
            {
                "id": slug,
                "name": name,
                "logoUrl": logo_url,
                "sector": sector,
                "funding": funding,
                "fundingDisplay": funding_display,
                "hq": hq,
                "website": f"https://{slugify(slug)}.example",
            }
        )

    output_path = Path(__file__).resolve().parents[1] / "data" / "startups.json"
    output_path.write_text(json.dumps(entries, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
