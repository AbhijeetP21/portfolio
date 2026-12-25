# Summit · Portfolio redesign

The opening pairs a Utah-inspired mountain illustration with Abhijeet’s work at Paxel AI. A visitor can follow one sales question from database permissions to evaluation results before browsing the wider project list.

This is a design study for [AbhijeetP21/portfolio at eb36088](https://github.com/AbhijeetP21/portfolio/tree/eb3608896f0da4c1da4b52255547135064cc9efc). The running site does not import these files.

## Design decisions

- Lead with the current role. Keep the evaluation sample and accuracy caveat together in the case study.
- Move projects ahead of education. Let readers expand individual roles for implementation details.
- Use the sunset to introduce the landscape and the crescent moon to close it. Keep the hiker visible on small screens.

## Screenshots

Open a screenshot to inspect it at full resolution.

### Introduction

| Desktop · 1440 px | Mobile · 390 px |
| --- | --- |
| ![Introduction desktop](screenshots/desktop.png) | ![Introduction mobile](screenshots/mobile.png) |

### Paxel AI case study

| Desktop · 1440 px | Mobile · 390 px |
| --- | --- |
| ![Paxel AI case study desktop](screenshots/desktop-case.png) | ![Paxel AI case study mobile](screenshots/mobile-case.png) |

### Footer

| Desktop · 1440 px | Mobile · 390 px |
| --- | --- |
| ![Footer desktop](screenshots/desktop-footer.png) | ![Footer mobile](screenshots/mobile-footer.png) |

## Review before adopting

Check that the current employer, availability and evaluation results are still accurate. Compare the mobile hero with a tighter crop if the case study feels too far down the page.

## Run the concept locally

Use a separate worktree so your current checkout stays intact. Run these commands from the repository root with Python 3, Git, Node.js and npm installed. The patch contains the changed source files. The original artwork is in [assets](assets/).

```sh
git worktree add --detach ../portfolio-preview eb3608896f0da4c1da4b52255547135064cc9efc
python -c "import pathlib, subprocess; subprocess.run(['git', '-C', '../portfolio-preview', 'apply', str(pathlib.Path('redesign-considerations/source.patch').resolve())], check=True)"
python -c "import shutil; shutil.copytree('redesign-considerations/assets', '../portfolio-preview/public', dirs_exist_ok=True)"
cd ../portfolio-preview
npm ci
npm run dev
```

Open the localhost address printed by Next.js. Run `npm run build` to check the production build.
