# Which file uses which?

An arrow means "uses". The map comes in five small parts, so it stays easy to read.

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

## Part 3: where Lori sits

Lori sits on the home screen and on the favorites screen, with the same things around her.

```mermaid
flowchart LR
  both["<b>Home and favorites</b><br/>the screens with Lori"]
  clock["<b>useCuddleClock.ts</b><br/>the cuddle clock"]
  sun["<b>Sun.tsx</b><br/>glows with Lori"]
  lori["<b>Lori.tsx</b><br/>your small friend"]
  blanket["<b>Blanket.tsx</b><br/>white and cozy"]

  both --> clock
  both --> sun
  both --> lori
  both --> blanket

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class clock,sun,lori,blanket step
  class both memory
```

The two screens are `HomeScreen.tsx` and `FavoritesScreen.tsx`. You can pat Lori only on the home screen. On the favorites screen she just sits and watches.

## Part 4: what only one screen has

The home screen shows a compliment, and the favorites screen has the string with hearts.

```mermaid
flowchart LR
  home["<b>HomeScreen.tsx</b><br/>the first screen"]
  card["<b>ComplimentCard.tsx</b><br/>the compliment"]
  favorites["<b>FavoritesScreen.tsx</b><br/>the favorites list"]
  string["<b>HeartString.tsx</b><br/>string with hearts"]
  places["<b>heartPlaces.ts</b><br/>where hearts hang"]
  shape["<b>HeartShape.tsx</b><br/>draws one heart"]

  home --> card
  favorites --> string
  string --> places
  string --> shape
  favorites --> shape

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class card,string,places,shape step
  class home,favorites memory
```

## Part 5: what Lori is made of

Lori has a face and a heart in their own files, and all three look up how to move in `cuddle.ts`.

```mermaid
flowchart LR
  lori["<b>Lori.tsx</b><br/>body, ears, arms, feet"]
  face["<b>LoriFace.tsx</b><br/>eyes, cheeks, smile"]
  heart["<b>LoriHeart.tsx</b><br/>the heart she hugs"]
  cuddle["<b>cuddle.ts</b><br/>how she moves"]
  shape["<b>HeartShape.tsx</b><br/>draws one heart"]

  lori --> face
  lori --> heart
  lori --> cuddle
  face --> cuddle
  heart --> cuddle
  heart --> shape

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class face,heart,cuddle,shape step
  class lori memory
```

`HeartShape.tsx` is the same file as in part 4. The heart Lori hugs, the hearts on the string and the hearts in the list have one shape, so you only change it in one place.

## Left out, to keep the drawings calm

- `index.ts` only starts `App.tsx`.
- `colors.ts` is used by every file that draws something, so by all the files in parts 2 to 5 except `fonts.ts`, `cuddle.ts`, `useCuddleClock.ts`, `heartPlaces.ts` and `HeartShape.tsx`. `HeartShape.tsx` is told its color by the file that uses it.
- `fonts.ts` is used in three more places: `App.tsx` waits for the letters when the app opens, and `PinkButton.tsx` and `ComplimentCard.tsx` write with them.
- `Sun.tsx` looks up how to move in `cuddle.ts` too. `HomeScreen.tsx` and `useCuddleClock.ts` only borrow one number from it: `CUDDLE_TIME`, how long the cuddle takes.
- `removeRepeats.ts` is used by `App.tsx` to clean up words that were saved twice in the past. It is only temporary.

`index.ts` and `App.tsx` are in the main folder. All the others are in `src`.

[Back to all diagrams](README.md)
