# How does Lori calm down again?

The home screen makes Lori happy, waits until her heart is gone, and then makes her calm.

```mermaid
flowchart TD
  cheer["<b>cheerLori</b><br/>makes her happy"]
  home["<b>HomeScreen</b><br/>remembers isHappy"]
  lori["<b>Lori</b><br/>happy or calm"]
  effect["<b>useEffect</b><br/>waits for the heart"]

  cheer --> home
  home -- "isHappy" --> lori
  home -- "happy?" --> effect
  effect -- "calm again" --> home

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class cheer,lori,effect step
  class home memory
```

Lori remembers nothing herself. The home screen tells her whether she is happy, and she draws the face that fits.

The heart pops up, stays for a hug, then floats away. If you pat Lori or tap the button again before that, a new heart starts from the beginning. `pats` counts this, so the app can tell a new pat from the old one.

In the code: `cheerLori` and the `useEffect` in `src/HomeScreen.tsx`, the two faces in `src/Lori.tsx`, and the heart and its times in `src/LoriHeart.tsx`.

[Back to all diagrams](README.md)
