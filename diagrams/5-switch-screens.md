# How do you get to the favorites and back?

The app remembers one word, `screen`, and that word decides which screen you see.

```mermaid
flowchart TD
  home["<b>Home screen</b><br/>screen = home"]
  favorites["<b>Favorites screen</b><br/>screen = favorites"]

  home -- "tap My favorites" --> favorites
  favorites -- "tap Back" --> home

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class home,favorites step
```

In the code: `setScreen` and `if (screen === 'favorites')` in `App.tsx`. The taps arrive there as `onOpenFavorites` from `src/HomeScreen.tsx` and `onBack` from `src/FavoritesScreen.tsx`. While your saved words are still being opened, `App.tsx` shows `src/LoadingScreen.tsx` instead.

[Back to all diagrams](README.md)
