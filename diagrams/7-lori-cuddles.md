# How does Lori cuddle?

One clock starts when you make her happy, and every part of her follows that same clock.

```mermaid
flowchart TD
  cheer["<b>cheerLori</b><br/>makes her happy"]
  home["<b>HomeScreen</b><br/>remembers pats"]
  clock["<b>The clock in Lori</b><br/>starts from 0"]
  cuddle["<b>cuddle.ts</b><br/>who moves when"]
  body["<b>Lori</b><br/>body, ears, arms, feet"]
  face["<b>LoriFace</b><br/>eyes, cheeks, smile"]
  heart["<b>LoriHeart</b><br/>beats, floats away"]

  cheer -- "pats + 1" --> home
  home --> clock
  clock -- "what time is it?" --> cuddle
  cuddle --> body
  cuddle --> face
  cuddle --> heart

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class cheer,cuddle,body,face,heart step
  class home,clock memory
```

`cuddle.ts` works like sheet music. It has a list for each movement, such as "at this moment, the left ear is here". The clock says which moment it is, so all the parts stay together.

If you make her happy again before the cuddle is over, the clock starts from 0 again. That is why the home screen counts `pats`: a new number means a new cuddle.

The home screen also remembers `isHappy`. When the cuddle is over, a `useEffect` there makes her calm again, and the heart is taken away.

In the code: `cheerLori` in `src/HomeScreen.tsx`, `clock` in `src/Lori.tsx`, and the lists in `src/cuddle.ts`. To change how she moves, change the lists.

[Back to all diagrams](README.md)
