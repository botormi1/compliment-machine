# What happens when you add your own compliment?

The app always shows your words on the card, but it only saves them when they are new.

```mermaid
flowchart TD
  tap(["You tap Add it"])
  teach["<b>TeachScreen</b><br/>remembers draft"]
  add["<b>addCompliment</b><br/>are they new?"]
  shown["<b>App remembers</b><br/>compliment, screen"]
  own["<b>App remembers</b><br/>ownCompliments"]
  device[("<b>Your device</b><br/>keeps the list")]
  card["<b>ComplimentCard</b><br/>types your words"]

  tap --> teach
  teach -- "onAdd" --> add
  add -- "always" --> shown
  add -- "only if new" --> own
  add -- "only if new" --> device
  shown --> card

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class tap you
  class add,card,device step
  class teach,shown,own memory
```

`draft` is the text in the box while you are still typing. Only the teach screen needs it, so the teach screen remembers it.

The app knows the first kind words and all of your own. Big and small letters count as the same, so "you are kind" is not new when "You are kind" is already there. Then the card shows the saved one.

`screen` changes back to the home screen, because the card is there. Your words appear letter by letter, with the loop in [diagram 8](8-letters-appear.md). When the text box is empty, the button is faded and nothing happens.

In the code: `addDraft` in `src/TeachScreen.tsx`, `addCompliment` in `App.tsx`, and `saveList` in `src/storage.ts`.

[Back to all diagrams](README.md)
