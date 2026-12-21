# TeeTalkEnglish Christmas Storytelling

A mobile-friendly English-learning site with a four-part *A Christmas Carol* course and a final oral-presentation project. Each story lesson includes vocabulary, pronunciation, flashcards, comprehension checks, retelling prompts and presentation-planning notes.

The original project contained one Little Fox video reference but no playlist URL. The four lessons use the verified four-part *A Christmas Carol* video series from Rosie & Theo Storytime; each lesson links to its individual YouTube video.

Each lesson has its own shareable URL using its lesson slug (for example, `#carol-1`). Use **Copy link** on a lesson card or **Copy lesson link** while studying a lesson to share it directly with a student.

To run locally, serve this folder with a static web server, for example:

```powershell
python -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.