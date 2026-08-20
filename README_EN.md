# A Tian's Desktop One-Person Company

[简体中文](README.md) · English

An interactive desktop pet where four tiny AI coworkers live on your screen, perform small random actions, and close the office when you decide to call it a day.

![Desktop One-Person Company in action](docs/screenshots/desktop-company.png)

## What it does

- Runs in a transparent, borderless, always-on-top Electron window.
- Randomly tidies cards, reminds you to rest, and celebrates finished work.
- Lets you click a coworker to trigger an action immediately.
- Plays a complete seven-second closing animation only when you click “Close for Today”.
- Allows pointer events to pass through empty areas so it does not block the apps below.

It never reads, moves, or deletes real files. All filenames and tasks shown in the scene are fictional demo content.

## Run

```bash
npm install
npm run demo
```

Press the space bar or click the action button to trigger a random movement.

## Browser preview

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/company.html`.

## Copy into an Agent

```text
Clone https://github.com/atian-create/desktop-pet-replica, read the README, install the dependencies, and launch the demo. Do not read or modify any real files on my computer.
```

## Package

```bash
npm run pack:mac
npm run pack:win
```

## License

[MIT](LICENSE)
