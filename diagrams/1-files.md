# Which file uses which?

An arrow means "uses". The map comes in six small parts, so it stays easy to read.

## Part 1: App.tsx and its screens

`App.tsx` is the center: it chooses which screen you see. Every screen is built from the same three pieces.

```mermaid
flowchart LR
  app["<b>App.tsx</b><br/>the center"]
  subgraph four["The four screens"]
    home["<b>HomeScreen.tsx</b><br/>the first screen"]
    favorites["<b>FavoritesScreen.tsx</b><br/>the favorites list"]
    teach["<b>TeachScreen.tsx</b><br/>your own words"]
    loading["<b>LoadingScreen.tsx</b><br/>while things load"]
  end
  button["<b>PinkButton.tsx</b><br/>the pink button"]
  screen["<b>Screen.tsx</b><br/>pink background"]
  letters["<b>fonts.ts</b><br/>the round letters"]

  app --> four
  four --> button
  four --> screen
  four --> letters

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class home,favorites,teach,loading,button,screen,letters step
  class app memory
  style four fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
```

You rarely see the loading screen: only while your saved words and the round letters are being opened, or when opening your words fails.

## Part 2: App.tsx and its helpers

`App.tsx` also remembers and saves things. These files help it, and you never see them on the screen.

```mermaid
flowchart LR
  app["<b>App.tsx</b><br/>the center"]
  words["<b>starterCompliments.ts</b><br/>the first kind words"]
  pick["<b>pickCompliment.ts</b><br/>chooses one"]
  check["<b>checkWords.ts</b><br/>are words new?"]
  storage["<b>storage.ts</b><br/>saves your lists"]
  back["<b>usePhoneBack.ts</b><br/>swipe to go back"]

  app --> words
  app --> pick
  app --> check
  app --> storage
  app --> back

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class words,pick,check,storage,back step
  class app memory
```

## Part 3: where Lori sits

Lori sits in three places, and the same four files come along each time.

```mermaid
flowchart LR
  three["<b>Lori's places</b><br/>three files"]
  clock["<b>useCuddleClock.ts</b><br/>the cuddle clock"]
  sun["<b>Sun.tsx</b><br/>glows with Lori"]
  lori["<b>Lori.tsx</b><br/>your small friend"]
  less["<b>useLessMotion.ts</b><br/>may things move?"]

  three --> clock
  three --> sun
  three --> lori
  three --> less

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class clock,sun,lori,less step
  class three memory
```

The three files are `HomeScreen.tsx`, `FavoritesScreen.tsx` and `Garden.tsx`, which is the lower half of the teach screen. You can pat Lori only on the home screen. In the garden she cuddles when she answers you, and with your favorites she just sits and watches.

Some people get dizzy from things that move, and phones have a setting for that. `useLessMotion.ts` asks for it, and then Lori and her sun keep still.

## Part 4: home and favorites

Both screens have the white blanket. The rest belongs to only one of them.

```mermaid
flowchart LR
  home["<b>HomeScreen.tsx</b><br/>the first screen"]
  favorites["<b>FavoritesScreen.tsx</b><br/>the favorites list"]
  card["<b>ComplimentCard.tsx</b><br/>the compliment"]
  blanket["<b>Blanket.tsx</b><br/>white and cozy"]
  string["<b>HeartString.tsx</b><br/>hangs the hearts"]
  places["<b>heartPlaces.ts</b><br/>works out places"]
  shape["<b>HeartShape.tsx</b><br/>draws one heart"]
  shake["<b>useShake.ts</b><br/>feels a shake"]

  home --> shake
  home --> card
  home --> blanket
  favorites --> blanket
  favorites --> string
  string --> places
  string --> shape
  favorites --> shape

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class shake,card,blanket,string,places,shape step
  class home,favorites memory
```

## Part 5: the little garden

The teach screen has a garden, with one flower for each of your own compliments. It has room for six.

```mermaid
flowchart LR
  teach["<b>TeachScreen.tsx</b><br/>your own words"]
  garden["<b>Garden.tsx</b><br/>hill, flowers, Lori"]
  bubble["<b>SpeechBubble.tsx</b><br/>what Lori says"]
  flower["<b>Flower.tsx</b><br/>grows when new"]
  places["<b>heartPlaces.ts</b><br/>works out places"]
  shape["<b>HeartShape.tsx</b><br/>draws one heart"]

  teach --> garden
  garden --> bubble
  garden --> flower
  garden --> places
  flower --> shape

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class garden,bubble,flower,places,shape step
  class teach memory
```

## Part 6: what Lori is made of

Lori has a face and a heart in their own files, and all three look up how to cuddle in `cuddle.ts`.

```mermaid
flowchart LR
  lori["<b>Lori.tsx</b><br/>body, ears, arms, feet"]
  face["<b>LoriFace.tsx</b><br/>eyes, cheeks, smile"]
  heart["<b>LoriHeart.tsx</b><br/>the heart she hugs"]
  cuddle["<b>cuddle.ts</b><br/>how she cuddles"]
  breathing["<b>useBreathing.ts</b><br/>she breathes"]
  blinking["<b>useBlinking.ts</b><br/>she blinks"]
  shape["<b>HeartShape.tsx</b><br/>draws one heart"]

  lori --> breathing
  lori --> face
  face --> blinking
  lori --> heart
  lori --> cuddle
  face --> cuddle
  heart --> cuddle
  heart --> shape

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class face,heart,cuddle,shape,breathing,blinking step
  class lori memory
```

`HeartShape.tsx` is the same file as in parts 4 and 5. The heart Lori hugs, the hearts with your favorites and the flowers all have one shape, so you only change it in one place.

## Left out, to keep the drawings calm

- `index.ts` only starts `App.tsx`.
- `colors.ts` is used by every file that draws something. Only `HeartShape.tsx` doesn't need it, because it is told its color by the file that uses it.
- `fonts.ts` is used in a few more places: `App.tsx` waits for the letters when the app opens, and `PinkButton.tsx`, `ComplimentCard.tsx` and `SpeechBubble.tsx` write with them.
- Some files only borrow one number from another: `TeachScreen.tsx` from `Blanket.tsx`, and `Garden.tsx` from `HeartShape.tsx`.
- `Sun.tsx` looks up how to move in `cuddle.ts` too. `HomeScreen.tsx` and `useCuddleClock.ts` only borrow one number from it: `CUDDLE_TIME`, how long the cuddle takes.
- `phoneAnimates.ts` is used by `useBreathing.ts` and `useBlinking.ts`. It lets the phone do these small movements by itself, so they stay smooth.
- `removeRepeats.ts` is used by `App.tsx` to clean up words that were saved twice in the past. It is only temporary.

`index.ts` and `App.tsx` are in the main folder. All the others are in `src`.

[Back to all diagrams](README.md)
