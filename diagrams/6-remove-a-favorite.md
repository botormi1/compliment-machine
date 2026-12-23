# What happens when you remove a favorite?

The favorites screen changes nothing itself: it tells `App.tsx` what you tapped, and gets a shorter list back.

```mermaid
flowchart TD
  tap(["You tap a heart in the list"])
  screen["<b>FavoritesScreen</b><br/>draws the list"]
  toggle["<b>toggleFavorite</b><br/>takes it out"]
  memory["<b>App remembers</b><br/>favorites"]
  device[("<b>Your device</b><br/>keeps the list")]

  tap --> screen
  screen -- "onRemove" --> toggle
  toggle --> memory
  toggle -- "saveList" --> device
  memory -- "shorter list" --> screen

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class tap you
  class screen,toggle,device step
  class memory memory
```

`onRemove` is just another name for `toggleFavorite`. `App.tsx` hands it to the favorites screen, so this is the same function as in [diagram 4](4-tap-the-heart.md).

In the code: `src/FavoritesScreen.tsx`, and `toggleFavorite` in `App.tsx`.

[Back to all diagrams](README.md)
