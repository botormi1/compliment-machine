# Which file uses which?

An arrow means "uses". The map comes in four small parts, so it stays easy to read.

## Part 1: App.tsx, the center

`App.tsx` remembers and saves things, and chooses which screen you see.

```mermaid
flowchart LR
  app["<b>App.tsx</b><br/>the center"]
  words["<b>starterCompliments.ts</b><br/>the first kind words"]
  pick["<b>pickCompliment.ts</b><br/>chooses one"]
  storage["<b>storage.ts</b><br/>saves your lists"]
  loading["<b>LoadingScreen.tsx</b><br/>while things load"]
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

Every screen is built from the same three pieces.

```mermaid
flowchart LR
  every["<b>Every screen</b><br/>all four of them"]
  button["<b>PinkButton.tsx</b><br/>the pink button"]
  screen["<b>Screen.tsx</b><br/>pink background"]
  letters["<b>fonts.ts</b><br/>the round letters"]

  every --> button
  every --> screen
  every --> letters

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class button,screen,letters step
  class every memory
```

The four screens are `HomeScreen.tsx`, `FavoritesScreen.tsx`, `TeachScreen.tsx` and `LoadingScreen.tsx`. You rarely see the last one: only while your saved words and the round letters are being opened, or when opening your words fails.

## Part 3: what only the home screen has

This is where Lori lives, with everything around her.

```mermaid
flowchart LR
  home["<b>HomeScreen.tsx</b><br/>the first screen"]
  sun["<b>Sun.tsx</b><br/>glows with Lori"]
  lori["<b>Lori.tsx</b><br/>your small friend"]
  blanket["<b>Blanket.tsx</b><br/>white and cozy"]
  card["<b>ComplimentCard.tsx</b><br/>the compliment"]
  clock["<b>useCuddleClock.ts</b><br/>the cuddle clock"]

  home --> clock
  home --> sun
  home --> lori
  home --> blanket
  home --> card

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class clock,sun,lori,blanket,card step
  class home memory
```

## Part 4: what Lori is made of

Lori has a face and a heart in their own files, and all three look up how to move in `cuddle.ts`.

```mermaid
flowchart LR
  lori["<b>Lori.tsx</b><br/>body, ears, arms, feet"]
  face["<b>LoriFace.tsx</b><br/>eyes, cheeks, smile"]
  heart["<b>LoriHeart.tsx</b><br/>the heart she hugs"]
  cuddle["<b>cuddle.ts</b><br/>how she moves"]

  lori --> face
  lori --> heart
  lori --> cuddle
  face --> cuddle
  heart --> cuddle

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class face,heart,cuddle step
  class lori memory
```

## Left out, to keep the drawings calm

- `index.ts` only starts `App.tsx`.
- `colors.ts` is used by every file that draws something, so by all the files in parts 2, 3 and 4 except `fonts.ts`, `cuddle.ts` and `useCuddleClock.ts`.
- `fonts.ts` is used in three more places: `App.tsx` waits for the letters when the app opens, and `PinkButton.tsx` and `ComplimentCard.tsx` write with them.
- `Sun.tsx` looks up how to move in `cuddle.ts` too. `HomeScreen.tsx` and `useCuddleClock.ts` only borrow one number from it: `CUDDLE_TIME`, how long the cuddle takes.
- `removeRepeats.ts` is used by `App.tsx` to clean up words that were saved twice in the past. It is only temporary.

`index.ts` and `App.tsx` are in the main folder. All the others are in `src`.

[Back to all diagrams](README.md)
