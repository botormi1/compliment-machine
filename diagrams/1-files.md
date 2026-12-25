# Which file uses which?

An arrow means "uses". The map comes in three small parts, so it stays easy to read.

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
  teach["<b>TeachScreen.tsx</b><br/>add your own words"]

  app --> words
  app --> pick
  app --> storage
  app --> loading
  app --> home
  app --> favorites
  app --> teach

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class words,pick,storage,loading,home,favorites,teach step
  class app memory
```

## Part 2: what every screen has

Every screen is built from the same two pieces.

```mermaid
flowchart LR
  every["<b>Every screen</b><br/>all four of them"]
  button["<b>PinkButton.tsx</b><br/>the pink button"]
  screen["<b>Screen.tsx</b><br/>pink background"]

  every --> button
  every --> screen

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class button,screen step
  class every memory
```

The four screens are `HomeScreen.tsx`, `FavoritesScreen.tsx`, `TeachScreen.tsx` and `LoadingScreen.tsx`. You rarely see the last one: only while your saved words are being opened, or when that fails.

## Part 3: what only the home screen has

This is where Lori lives, with everything around her.

```mermaid
flowchart LR
  home["<b>HomeScreen.tsx</b><br/>the first screen"]
  sun["<b>Sun.tsx</b><br/>warm, behind Lori"]
  lori["<b>Lori.tsx</b><br/>your small friend"]
  heart["<b>LoriHeart.tsx</b><br/>the heart she hugs"]
  blanket["<b>Blanket.tsx</b><br/>white and cozy"]
  card["<b>ComplimentCard.tsx</b><br/>the compliment"]

  home --> sun
  home --> lori
  lori --> heart
  home --> blanket
  home --> card

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class sun,lori,heart,blanket,card step
  class home memory
```

## Left out, to keep the drawings calm

- `index.ts` only starts `App.tsx`.
- `colors.ts` is used by every file that draws something, so by all the files in parts 2 and 3.
- `HomeScreen.tsx` also borrows one number from `LoriHeart.tsx`: `HEART_TIME`, how long the heart is there.
- `removeRepeats.ts` is used by `App.tsx` to clean up words that were saved twice in the past. It is only temporary.

`index.ts` and `App.tsx` are in the main folder. All the others are in `src`.

[Back to all diagrams](README.md)
