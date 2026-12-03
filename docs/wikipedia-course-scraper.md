# Wikipedia course research scraper

This command-line tool discovers a topic on Wikipedia, collects a bounded set of related main-namespace articles, and saves attributed research files for Tendril course authors.

It is deliberately a **research collector**, not a lesson publisher. Imported prose must be checked for accuracy, rewritten into original teaching explanations where appropriate, and reviewed against the recorded licence before it is used in a course.

## Requirements

- Node.js 20 or newer
- Network access to the public Wikipedia / MediaWiki APIs
- A descriptive `WIKIPEDIA_USER_AGENT` environment variable identifying the project and a contact route

## Run

```bash
WIKIPEDIA_USER_AGENT="Tendril course research (contact: you@example.com)" npm run wikipedia:scrape -- "JavaScript" --pages=20 --depth=2
```

Windows PowerShell:

```powershell
$env:WIKIPEDIA_USER_AGENT = "Tendril course research (contact: you@example.com)"
npm run wikipedia:scrape -- "JavaScript" --pages=20 --depth=2
```

Options:

| Option | Default | Allowed range | Meaning |
| --- | ---: | ---: | --- |
| `--pages` | 12 | 1–50 | Maximum number of articles in the bundle |
| `--depth` | 1 | 0–2 | How many hops of related Wikipedia links to follow |
| `--delay` | 1500 | 1000–30000 ms | Minimum delay between article requests |
| `--output` | `data/wikipedia-course-research` | path | Output directory |

The scraper retries temporary API failures and HTTP 429 responses, respects `Retry-After` when provided, filters out Wikipedia namespace links, and writes a manifest of successful and failed article fetches.

## Output

- One JSON file per article, including section text, source URL, revision ID, timestamp, licence, attribution, and review status.
- `manifest.json` with the collected sources and failures.
- `course-outline.md` listing article titles and source links for course planning.

## Tests

```bash
node --check scripts/scrape-wikipedia-course.js
npm run test:wikipedia-scraper
```

## Important limitations

- Wikipedia is a general encyclopedia, not a complete programming curriculum. It will not reliably produce sequenced lessons, exercises, projects, or assessments.
- The output is not inserted into Tendril's production database and is never published automatically.
- Do not scrape around access controls, rate limits, or site terms. This tool only uses public MediaWiki APIs and applies conservative request delays.
- Preserve attribution, revision/source information, and licence terms. Do not treat an article's presence on Wikipedia as permission to republish material from its cited external sources.
