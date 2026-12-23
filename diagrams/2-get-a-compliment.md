# What happens when you ask for a compliment?

You can pat Lori or tap the pink button: both do exactly the same, because both call `cheerLori`.

```mermaid
flowchart TD
  pat(["You pat Lori"])
  tap(["You tap the button"])
  cheer["<b>cheerLori</b><br/>does both things"]
  home["<b>HomeScreen</b><br/>remembers isHappy"]
  app["<b>App remembers</b><br/>compliment"]
  lori["<b>Lori</b><br/>hugs a heart"]
  card["<b>ComplimentCard</b><br/>types it"]

  pat --> cheer
  tap --> cheer
  cheer -- "Lori is happy" --> home
  cheer -- "a new one, please" --> app
  home --> lori
  app --> card

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class pat,tap you
  class cheer,lori,card step
  class home,app memory
```

Two drawings zoom in on the last row: [how Lori calms down again](7-lori-calms-down.md) and [how the letters appear](8-letters-appear.md).

In the code: `cheerLori` in `src/HomeScreen.tsx`. It asks `App.tsx` through `onNewCompliment`, and there `showCompliment` picks one with `src/pickCompliment.ts`.

[Back to all diagrams](README.md)
