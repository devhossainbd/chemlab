# My Chemical Lab AI Assistant: Architecture

## Stack and responsibilities
| Layer | Choice | Responsibility |
|---|---|---|
| Client | Expo (React Native, TypeScript, Expo Router) | One codebase for Android, iOS, Web |
| Auth / data | Firebase Auth + Firestore | Users, roles (custom claims), inventory, transactions, logs |
| Files | Cloud Storage | Original files, versions, exports (private by default) |
| Processing API | Python FastAPI (Cloud Run) | PDF/DOCX/XLSX/PPTX extraction, OCR, chunking, embeddings |
| Search | Firestore vector search (semantic) + keyword index chosen in Milestone 4 | Exact CAS/product match and meaning-based retrieval |
| AI | Gemini API, called only from FastAPI | RAG answers with citations, command parsing. The key is never in the app |

Rules: stock is always computed from verified `stock_transactions`; AI-proposed database changes
create an `ai_actions` preview that a user must confirm; every write adds an `activity_logs` entry.

## Folder structure
```
app/                     Expo Router routes only (thin)
  _layout.tsx            ThemeProvider + status bar
  (app)/_layout.tsx      Responsive shell (sidebar / rail / bottom nav)
  (app)/index.tsx        Dashboard
  (app)/[section].tsx    Placeholder for sections not built yet
src/
  theme/                 tokens + ThemeProvider (light/dark/system)
  hooks/                 useLayout (mobile / tablet / desktop)
  constants/nav.ts       Single source for the 13 sections
  components/            Shell, Sidebar, BottomNav, Screen, Card, StatTile, EmptyState, Button
  features/<name>/       Screen + logic per feature (dashboard now; inventory, documents later)
  services/              (Milestone 2+) firebase, storage, api clients
  types/                 (Milestone 2+) shared TypeScript models
functions/ or api/       (Milestone 4+) FastAPI service
```

## Milestones
1 Shell + dashboard (this) | 2 Firebase, auth, roles | 3 Uploads and library | 4 Processing and search
5 AI assistant (RAG) | 6 Inventory | 7 Calculators | 8 Lab and color records | 9 Reports | 10 Testing, GitHub, deploy, EAS
