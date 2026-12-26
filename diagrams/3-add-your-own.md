# What happens when you teach the app your own words?

The app checks your words, saves them if they are new, and then Lori tells you how it went.

```mermaid
flowchart TD
  tap(["You tap Plant it"])
  teach["<b>TeachScreen</b><br/>remembers draft"]
  add["<b>addCompliment</b><br/>does the work"]
  check["<b>checkWords</b><br/>are they new?"]
  device[("<b>Your device</b><br/>keeps the list")]
  own["<b>App remembers</b><br/>ownCompliments"]
  garden["<b>Garden</b><br/>Lori answers"]

  tap --> teach
  teach -- "onAdd" --> add
  add -- "answer" --> teach
  teach -- "loriSays" --> garden
  add --> check
  add -- "only if new" --> device
  device -- "when saved" --> own

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef memory fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class tap you
  class add,check,device,garden step
  class teach,own memory
```

There are three answers, and Lori has a sentence for each:

- `new`: your words are saved, and a new flower grows while the garden has room.
- `known`: the app has them already. Big and small letters count as the same, so "you are kind" is not new when "You are kind" is there.
- `failed`: the device could not save them. They stay in the text box, so you can try again.

The app first waits until your device has saved the words, and only then remembers them. So Lori never says thank you for words that are lost.

`draft` is the text in the box while you are still typing. Only the teach screen needs it, so the teach screen remembers it. You stay on this screen until you tap Back. On the home screen, the card then shows the words you taught last.

In the code: `plant` in `src/TeachScreen.tsx`, `addCompliment` in `App.tsx`, `src/checkWords.ts`, and `saveList` in `src/storage.ts`.

[Back to all diagrams](README.md)
