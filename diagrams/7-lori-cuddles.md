# How does Lori cuddle?

One clock starts when you make her happy, and Lori and her sun both follow that same clock.

```mermaid
flowchart TD
  cheer["<b>cheerLori</b><br/>makes her happy"]
  home["<b>HomeScreen</b><br/>remembers pats"]
  clock["<b>useCuddleClock</b><br/>starts from 0"]
  cuddle["<b>cuddle.ts</b><br/>who moves when"]
  lori["<b>Lori</b><br/>with face and heart"]
  sun["<b>Sun</b><br/>grows and glows"]

  cheer -- "pats + 1" --> home
  home --> clock
  clock -- "what time is it?" --> cuddle
  cuddle --> lori
  cuddle --> sun

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class cheer,cuddle,lori,sun step
  class home,clock memory
```

`cuddle.ts` works like sheet music. It has a list for each movement, such as "at this moment, the left ear is here". The clock says which moment it is, so everything stays together: her body, her feet, her face, her heart and her sun.

If you make her happy again before the cuddle is over, the clock starts from 0 again. That is why the home screen counts `pats`: a new number means a new cuddle.

The home screen also remembers `isHappy`. When the cuddle is over, a `useEffect` there makes her calm again, and the heart is taken away.

This is about the home screen. In the garden, the same kind of clock starts each time Lori answers you. On the favorites screen nothing starts it, so she and her sun stay calm.

Lori also breathes and blinks, wherever she sits, unless the phone asks for less motion. These two are not part of the cuddle: they have their own small clocks, in `src/useBreathing.ts` and `src/useBlinking.ts`.

In the code: `cheerLori` in `src/HomeScreen.tsx`, the clock in `src/useCuddleClock.ts`, and the lists in `src/cuddle.ts`. To change how they move, change the lists.

[Back to all diagrams](README.md)
