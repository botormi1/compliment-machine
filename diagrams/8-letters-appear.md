# How do the letters appear one by one?

The compliment card counts how far the typing is, and draws itself again each time the number grows.

```mermaid
flowchart TD
  start(["A new compliment"])
  card["<b>ComplimentCard</b><br/>remembers typed"]
  effect["<b>useEffect</b><br/>waits a blink"]

  start -- "new card, typed = 0" --> card
  card -- "letters still missing?" --> effect
  effect -- "typed + 1" --> card

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class start you
  class effect step
  class card memory
```

Follow the loop with your finger: each round makes a little more of the text visible, and it stops when every letter is there. Only the card needs this number, so the card remembers it.

It works like [diagram 7](7-lori-calms-down.md): a `useEffect` waits a moment and then changes something the app remembers.

In the code: `typed` and the `useEffect` in `src/ComplimentCard.tsx`.

[Back to all diagrams](README.md)
