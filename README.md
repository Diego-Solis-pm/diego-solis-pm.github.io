# Professional Story Site

Simple personal website template to present:

- your professional story
- projects/things you have created
- LinkedIn highlights
- LinkedIn posts

## Run locally

Open `index.html` directly in your browser, or run a quick local server:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

## Edit your content

Update data inside `script.js`:

- `profile` for name, bio, LinkedIn URL
- `story` for career journey
- `projects` for your creations
- `linkedinHighlights` for profile data
- `posts` for your LinkedIn posts

## About LinkedIn data

LinkedIn does not provide easy public automatic access for all profile/post content. The simplest approach is:

1. copy your profile details manually into `script.js`
2. add post links and summaries manually

If you want, the next step can be adding a small script that imports posts from a CSV export.
