# Which file uses which?

An arrow means "uses". The map comes in two small parts, so it stays easy to read.

## Part 1: App.tsx, the center

`App.tsx` remembers and saves things, and chooses which screen you see.

```mermaid
flowchart LR
  app["<b>App.tsx</b><br/>the center"]
  words["<b>starterCompliments.ts</b><br/>the first kind words"]
  pick["<b>pickCompliment.ts</b><br/>chooses one"]
  storage["<b>storage.ts</b><br/>saves your lists"]
  loading["<b>LoadingScreen.tsx</b><br/>while words load"]
  home["<b>HomeScreen.tsx</b><br/>the first screen"]
  favorites["<b>FavoritesScreen.tsx</b><br/>the favorites list"]

  app --> words
  app --> pick
  app --> storage
  app --> loading
  app --> home
  app --> favorites

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class words,pick,storage,loading,home,favorites step
  class app memory
```

## Part 2: what the two main screens are made of

Both screens are built from the same small pieces, and only the home screen has Lori and the white card.

```mermaid
flowchart LR
  home["<b>HomeScreen.tsx</b><br/>the first screen"]
  favorites["<b>FavoritesScreen.tsx</b><br/>the favorites list"]
  lori["<b>Lori.tsx</b><br/>your small friend"]
  heart["<b>LoriHeart.tsx</b><br/>the heart she hugs"]
  card["<b>ComplimentCard.tsx</b><br/>the white card"]
  button["<b>PinkButton.tsx</b><br/>the pink button"]
  screen["<b>Screen.tsx</b><br/>pink background"]

  home --> lori
  lori --> heart
  home --> card
  home --> button
  home --> screen
  favorites --> button
  favorites --> screen

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class lori,heart,card,button,screen step
  class home,favorites memory
```

## Left out, to keep the drawings calm

- `HomeScreen.tsx` also borrows one number from `LoriHeart.tsx`: `HEART_TIME`, how long the heart is there.
- `index.ts` only starts `App.tsx`.
- `LoadingScreen.tsx` is made of `PinkButton.tsx` and `Screen.tsx` too. You rarely see it: only while your saved words are being opened, or when that fails.
- `removeRepeats.ts` is used by `App.tsx` to clean up words that were saved twice in the past. It is only temporary.
- `colors.ts` is used by `LoadingScreen.tsx` and every file in part 2, because they all draw something.

`index.ts` and `App.tsx` are in the main folder. All the others are in `src`.

[Back to all diagrams](README.md)
