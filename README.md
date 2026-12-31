# Agent Capsule website

## Develop

```sh
pnpm install
pnpm dev
```

Open the home page in [Chinese](http://localhost:3000/) or [English](http://localhost:3000/en/).

Both homepages link to the [Chinese](https://github.com/agentcapsule/agent-capsule/blob/dev/docs/USAGE.zh-CN.md) and [English](https://github.com/agentcapsule/agent-capsule/blob/dev/docs/USAGE.md) guides in the main project repository.

## Preview the static export

```sh
pnpm build
python3 -m http.server --bind 127.0.0.1 --directory out 4173
```

The files in `out/` can be served by a static host. [Open the local preview](http://127.0.0.1:4173/).
