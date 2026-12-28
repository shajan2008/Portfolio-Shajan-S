# Shajan S | Portfolio

A responsive portfolio that shows who I am, what I'm learning and the projects I've built. I'm a second-year college student looking for internship opportunities.

**Live site:** [portfolio-shajan-s.vercel.app](https://portfolio-shajan-s.vercel.app/)

## Sections

- **Home:** introduction and a link to my projects
- **About:** who I am and what I'm working on
- **Skills:** languages and tools
- **Projects:** selected work, starting with the On Duty Tracker
- **Contact:** email, GitHub and LinkedIn

## Built with

- React
- TypeScript
- Tailwind CSS

## Run it locally

You need [Node.js](https://nodejs.org) installed.

```bash
git clone https://github.com/shajan2008/Portfolio-Shajan-S.git
cd Portfolio-Shajan-S
npm install
npm run dev
```

Then open the local address shown in your terminal.

To create a production build:

```bash
npm run build
```

The portfolio is a static Vite site. On Vercel, use the Vite preset and publish `dist`. The theme switch follows the device preference initially and saves a visitor’s override in their browser.

## Project structure

```
├── public/
│   └── assets/
│       └── photo.jpg     # profile photo
├── src/
│   ├── App.tsx           # portfolio views
│   └── projects.json    # bundled project catalog
└── package.json
```

## Customizing

- Edit `skills` in `src/App.tsx` and update project cards in `src/projects.json`.
- Replace `public/assets/photo.jpg` to change the profile photo.
- Update the email, GitHub and LinkedIn links in the Contact section.

## Featured project

**On Duty Tracker:** a web app built for SRM Trichy that lets students submit OD requests for faculty review and approval. Built with React.js and Tailwind CSS.

## Contact

- Email: [shajan072008@gmail.com](mailto:shajan072008@gmail.com)
- GitHub: [github.com/shajan2008](https://github.com/shajan2008)
- LinkedIn: [linkedin.com/in/shajan-s-31424a3b4](https://www.linkedin.com/in/shajan-s-31424a3b4)
