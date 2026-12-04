# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Static build and GitHub Pages

The site is built as static files and published to GitHub Pages from `.github/workflows/pages.yml`.

```sh
bun install --frozen-lockfile
bun run build
```

The output is written to `dist/client/`, which contains `index.html`, `blog/index.html`, and `404.html`.

The `BASE_PATH` environment variable sets the URL prefix the site is served from. It defaults to `/`. The published project page is `https://moomalqureshi.github.io/personal-website/`, so the workflow builds with:

```sh
BASE_PATH=/personal-website/ bun run build
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
