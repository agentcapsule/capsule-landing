# Agent Capsule website

## Develop

```sh
pnpm install
pnpm dev
```

Open the home page in [Chinese](http://localhost:3000/) or [English](http://localhost:3000/en/).

## Preview the static export

```sh
pnpm build
python3 -m http.server --bind 127.0.0.1 --directory out 4173
```

[Open the local preview](http://127.0.0.1:4173/). Python’s built-in server plays the demo from the start. To test seeking or resuming after a language switch, serve `out/` on a static host that supports HTTP byte-range requests.
