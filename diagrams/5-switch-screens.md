# How do you get from screen to screen?

The app remembers one word, `screen`, and that word decides which screen you see.

```mermaid
flowchart TD
  home["<b>Home screen</b><br/>screen = home"]
  favorites["<b>Favorites screen</b><br/>screen = favorites"]
  teach["<b>Teach screen</b><br/>screen = teach"]

  home -- "Our favorites" --> favorites
  favorites -- "Back" --> home
  home -- "Teach kind words" --> teach
  teach -- "Back" --> home

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class home,favorites,teach step
```

The words on the arrows are what you tap. Every way leads back to the home screen.

On the Galaxy, swiping back does the same as tapping Back. On the home screen it closes the app, as in other apps. That is the job of `src/usePhoneBack.ts`.

In the code: `setScreen` and the two `if (screen === ...)` in `App.tsx`. While your saved words and the round letters are still being opened, `App.tsx` shows `src/LoadingScreen.tsx` instead.

[Back to all diagrams](README.md)
