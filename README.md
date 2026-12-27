# किसान मासिक सलाह · Kisan Monthly Guide

A month-by-month horticulture guide for farmers, modelled on the 2026 wall calendar of **महात्मा गांधी उद्यानिकी एवं वानिकी विश्वविद्यालय, दुर्ग** (Mahatma Gandhi University of Horticulture and Forestry, Durg; [mguvv.ac.in](https://www.mguvv.ac.in)).

Every month features one item in each of the wall calendar's six areas: **फल** (fruits), **फूल** (flowers), **सब्जी** (vegetables), **मसाले** (spices), **वानिकी** (forestry) and **सरकारी योजनाएं** (government schemes). Each of the 72 items has practical Hindi guidance for farmers: what to do this month, how, and what to avoid.

## What the site does

**Currently the site shows only the प्राकृतिक कीटनाशक page** (served at hortiextension.mguvv.org). Every other address opens that page too. The months, categories and schemes are hidden, not deleted: set `ONLY_NATURAL = false` at the top of `public/app.js` to bring them back.

| Page | What it shows |
|---|---|
| Home (`/`) | 12 month tiles with that month's six featured items; the current month is highlighted. Category buttons open the year-long list for one category. |
| Month (`/#m-10`) | The six items for that month. Tap one to open it: a short intro, **✅ मुख्य काम** (main tasks), **📖 विस्तार से जानकारी** (details) and **💡 याद रखें**. Buttons: **🔊 सुनें** (read aloud with the browser's free Hindi voice), **📤 शेयर करें** (share on WhatsApp with a link back), a video player at the top when the item has a video, and the official portal for schemes. Below: the month's main farm work. |
| प्राकृतिक कीटनाशक (`/#natural`) | 10 natural pest and disease controls (नीमास्त्र, ब्रह्मास्त्र, अग्निअस्त्र, दशपर्णी अर्क, लहसुन-मिर्च घोल, नीम तेल, खट्टी छाछ, चिपचिपा ट्रैप, फल मक्खी ट्रैप, ट्राइकोडर्मा), each with ingredients, how to make and use it, and safety notes. |
| Category (`/#c-fruit`) | The same information for one category across all 12 months. |

Deep links open one script directly, e.g. `/#m-10-fruit` or `/#c-scheme-6`. The **🤖 AI सलाह** button opens [krishisakhi.com](https://krishisakhi.com), where the AI chat lives. The site is an installable PWA (📲 button) and works offline once opened.

The older calendar/AI-assistant API (`/api/events`, `/api/assistant`) is still in `server.js` but is no longer used by the page.

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
export AZURE_OPENAI_ENDPOINT=https://<your-resource>.openai.azure.com/
export AZURE_OPENAI_API_KEY=<key from Azure portal → your resource → Keys and Endpoint>
export AZURE_OPENAI_DEPLOYMENT=<your model deployment name, e.g. gpt-4o>
npm start
```

Open http://localhost:3000. The calendar, monthly advice and schemes work without Azure settings. Only Kisan Saathi needs them.

**Read-aloud (🔊 सुनें):** every reply has a listen button. It is free: it uses the phone's or browser's built-in voices (Web Speech API) and picks a Hindi voice when one is installed. Chrome and Edge include one; on Android, install the Hindi voice under Settings → Text-to-speech → Google. If no Hindi voice is found, the app tells the farmer how to add one.

The deployment must be a model that supports **structured outputs** (JSON schema), for example `gpt-4o` (2024-08-06 or later), `gpt-4o-mini`, `gpt-4.1` or `gpt-5`.

| Variable | Default | Purpose |
|---|---|---|
| `AZURE_OPENAI_ENDPOINT` | (none) | Azure OpenAI resource endpoint |
| `AZURE_OPENAI_API_KEY` | (none) | Azure OpenAI key |
| `AZURE_OPENAI_DEPLOYMENT` | (none) | Name of your model deployment |
| `OPENAI_API_VERSION` | `2024-10-21` | Azure OpenAI API version |
| `PORT` | `3000` | HTTP port |
| `DATA_FILE` | `data/events.json` | Where farmers' tasks are stored |

## Deploy to Google Cloud Run

The repo includes a `Dockerfile` and a `deploy.sh` script.

```bash
gcloud auth login
PROJECT_ID=your-project-id \
AZURE_OPENAI_ENDPOINT=https://<your-resource>.openai.azure.com/ \
AZURE_OPENAI_DEPLOYMENT=gpt-4o \
./deploy.sh
```

The script, which is safe to re-run:
1. enables Cloud Run, Cloud Build, Artifact Registry, Secret Manager and Cloud Storage;
2. creates a bucket `<project>-kisan-calendar-data` and mounts it at `/data`, so saved tasks survive restarts and redeploys;
3. stores your Azure OpenAI key in Secret Manager (asked for on the first run only) and passes it in as `AZURE_OPENAI_API_KEY`, with the endpoint and deployment as environment variables;
4. builds the image with Cloud Build and deploys the `kisan-ai-calendar` service to `asia-south1` (Mumbai), then prints the URL.

Override `REGION`, `SERVICE`, `BUCKET` or `SECRET` with environment variables if needed.

Things to know:
- **One shared calendar.** There are no user accounts yet: everyone who opens the URL sees and edits the same tasks. Fine for a demo or a single farm or office; per-farmer calendars need login or per-device storage.
- **One instance.** Tasks live in a single JSON file, so the service runs with `--max-instances 1`. That comfortably serves a demo or pilot; a larger rollout should move storage to Firestore.
- **Public AI endpoint.** The URL is public (`--allow-unauthenticated`), so anyone can use the assistant on your API key. Set a budget alert on the Azure OpenAI resource, or remove `--allow-unauthenticated` to restrict access.
- **Health check:** `GET /healthz`.

To try the container locally:

```bash
docker build -t kisan-ai-calendar .
docker run -p 8080:8080 \
  -e AZURE_OPENAI_ENDPOINT=https://<your-resource>.openai.azure.com/ \
  -e AZURE_OPENAI_API_KEY=... -e AZURE_OPENAI_DEPLOYMENT=gpt-4o \
  kisan-ai-calendar
```

Cloud Run serves over HTTPS, which the install button and offline mode need. On Android (Chrome) the **📲 ऐप इंस्टॉल करें** button installs the app directly; on iPhone it shows the Safari "Add to Home Screen" steps.

## Content to review before release

The farm knowledge lives in plain JSON under `knowledge/` so university staff can edit it without touching code:

- `knowledge/calendar-2026.json`: holidays, Hindu month names, podcast and category links.
  - **Holidays are a starter list.** October's entries are copied from the printed calendar; other months only have major holidays. Complete it from the official list.
  - **Hindu month names** are calculated and should be checked against the printed calendar.
  - **Podcast/QR links** all point to https://mguvv.ac.in/info/ for now. Replace them with the exact targets of the six QR codes.
- `knowledge/advisory.json`: month-by-month work for each category for the Chhattisgarh plains. Each month also has a `featured` crop per category (and a scheme id for सरकारी योजनाएं), shown on the banner for the selected category. This is general starter advice; MGUVV scientists should review it and add varieties, doses and local timings.
- `knowledge/schemes.json`: scheme names, short benefits and official portals.
- `knowledge/natural-pesticides.json`: the 10 natural pesticide scripts, each with `ingredients` (traditional recipes; check quantities before recording).
- `knowledge/monthly-guide.json`: the farmer information for each month and category, `months["1".."12"][category]` = `{ title, hook (intro), points[] (main tasks), script[] (details), closing (remember), shots[] (not shown), video? }`. Add `"video"` to an item to show a video player in its card (see Videos below). Reviewed in December 2026 (see `docs/content-review-2026-12.md`); final sign-off by university experts is still recommended.

The assistant receives this month's and next month's advice, upcoming holidays and the scheme list with every request, so edits there flow into its answers.

## How it works

- `server.js`: a small Node HTTP server (one dependency, the `openai` SDK's `AzureOpenAI` client) that serves the app, stores tasks and calls Azure OpenAI.
- `public/`: the frontend in plain HTML, CSS and JavaScript, with no build step.
- `public/manifest.webmanifest`, `public/sw.js`, `public/icons/`: the installable-app pieces. The service worker caches the app and the last-seen tasks and advice for offline use. Bump `VERSION` in `sw.js` when you change app files.
- For each chat message the server sends the model the date, the season's advice, upcoming holidays, the farmer's calendar and recent chat turns. The model replies in a fixed JSON format (structured outputs, strict JSON schema) with a message and a list of `create` / `update` / `delete` actions. The server validates and applies them and returns what changed, so the app can show and undo it.
- If Azure's content filter blocks a message, the farmer gets a polite "can't help with that" instead of an error.

### API

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/knowledge` | Holidays, Hindu months, monthly advice and schemes |
| `GET` | `/api/events` | List all tasks |
| `POST` | `/api/events` | Create a task |
| `PUT` | `/api/events/:id` | Update a task (partial fields allowed) |
| `DELETE` | `/api/events/:id` | Delete a task |
| `POST` | `/api/assistant` | `{ message, history?, now?, timezone?, language? }` → `{ reply, applied, events }` |

Task shape:

```json
{
  "id": "uuid",
  "title": "टमाटर: रोपाई",
  "start": "2026-11-01",
  "end": "2026-11-01",
  "allDay": true,
  "location": "खेत 1",
  "notes": "60x45 सेमी दूरी, शाम को रोपाई",
  "category": "vegetable"
}
```

Categories: `fruit`, `flower`, `vegetable`, `spice`, `forestry`, `scheme`, `personal`. Timed tasks use local `YYYY-MM-DDTHH:mm`; all-day tasks use `YYYY-MM-DD` with an inclusive end date.

## Videos

Videos live in the private Cloud Storage folder `gs://mguvv.org/calendervideos/`. To attach one, upload the `.mp4` there and set `"video": "<file name>.mp4"` on the item in `knowledge/natural-pesticides.json` (or `monthly-guide.json`), then redeploy. A full `https://` link also works. Upright phone videos are shown in a tall 9:16 player when the file name contains `9x16`.

The page plays `/videos/<file>`. The server answers with a redirect to a signed Cloud Storage link that expires after 6 hours, so the bucket stays private and the phone streams straight from Cloud Storage. Only files named in the knowledge data can be opened. `deploy.sh` gives the Cloud Run service account read access to the bucket (`VIDEO_BUCKET`, default `mguvv.org`) and permission to sign links. To serve from a public bucket or CDN instead, set `VIDEO_BASE_URL`.

The natural page has two groups: 🐛 प्राकृतिक कीटनाशक (`"group": "pest"`) and 🌱 प्राकृतिक खेती के तरीके (`"group": "farming"`: बीजामृत, जीवामृत, घनजीवामृत, पंचगव्य, वाफसा, मल्चिंग, सहफसली खेती).
