# What happens when you tap the heart?

One function does both jobs: it adds the compliment to your favorites, or takes it out if it is already there.

```mermaid
flowchart TD
  tap(["You tap the heart"])
  toggle["<b>toggleFavorite</b><br/>adds or takes out"]
  memory["<b>App remembers</b><br/>favorites"]
  device[("<b>Your device</b><br/>keeps the list")]
  draw["<b>ComplimentCard</b><br/>draws the heart"]

  tap --> toggle
  toggle --> memory
  toggle -- "saveList" --> device
  memory --> draw

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class tap you
  class toggle,draw,device step
  class memory memory
```

The heart changes at once: the app remembers it first and saves it at the same time. With new words it is more careful and waits for the device, as [diagram 3](3-add-your-own.md) shows.

In the code: `onHeartPress` in `src/ComplimentCard.tsx` tells `App.tsx` about the tap (it passes through `src/HomeScreen.tsx`), and `toggleFavorite` in `App.tsx` does the work.

[Back to all diagrams](README.md)
