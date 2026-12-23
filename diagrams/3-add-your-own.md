# What happens when you add your own compliment?

Your words go to two places: the app remembers them now, and the device keeps them for next time.

```mermaid
flowchart TD
  tap(["You tap Add it"])
  home["<b>HomeScreen</b><br/>remembers draft"]
  add["<b>addCompliment</b><br/>adds your words"]
  memory["<b>App remembers</b><br/>ownCompliments,<br/>compliment"]
  device[("<b>Your device</b><br/>keeps the list")]
  draw["<b>ComplimentCard</b><br/>types your words"]

  tap --> home
  home -- "onAddCompliment" --> add
  add --> memory
  add -- "saveList" --> device
  memory --> draw

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class tap you
  class add,draw,device step
  class home,memory memory
```

`draft` is the text in the box while you are still typing. Only the home screen needs it, so the home screen remembers it.

Your words then appear letter by letter, with the loop in [diagram 8](8-letters-appear.md). When the text box is empty, the button is faded and nothing is added.

In the code: `addDraft` in `src/HomeScreen.tsx`, `addCompliment` in `App.tsx`, and `saveList` in `src/storage.ts`.

[Back to all diagrams](README.md)
