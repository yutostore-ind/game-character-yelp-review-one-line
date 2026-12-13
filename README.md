# Your Game Character's One-Line Yelp Review

![make.fun bounty](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.svg)
![rank](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/yutostore-ind/game-character-yelp-review-one-line/rank.svg)
![reward](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/yutostore-ind/game-character-yelp-review-one-line/reward.svg)

An entry for the Make.fun bounty
[Your Game Character's One-Line Yelp Review of How You Play](https://make.fun/c/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153).

`main.ts` writes a single line, no more than 199 characters, to
`/output/entry.txt`: a Yelp-style verdict from a game character on the
player holding the controller. It writes with no trailing newline, reads
the file back, and checks the bytes match before it exits.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Node.js 22 or newer, using its native TypeScript type stripping.

## License

MIT. See [LICENSE](LICENSE).
