# Which parts are there, and what is each one's job?

Every group has one job, and the arrows say what they hand to each other.

```mermaid
flowchart TD
  app["<b>App</b><br/>remembers, decides"]
  screens["<b>Screens</b><br/>show, report taps"]
  parts["<b>Lori, card, button</b><br/>draw one thing each"]
  pick["<b>Small rules</b><br/>pick, check words"]
  storage["<b>storage</b><br/>saves and loads"]
  device[("<b>Your device</b>")]

  app -- "what to show" --> screens
  screens -- "what you tapped" --> app
  screens --> parts
  app -- "all the words" --> pick
  app -- "a list" --> storage
  storage --> device

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef main fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class screens,parts,pick,storage,device step
  class app main
```

Engineers call this a **component diagram**. It is for people who change the code.

The rule it shows: only `App.tsx` changes the saved lists, and only `storage.ts` touches the device. So if something is saved wrongly, those are the two files to look in first.

The small rules are `pickCompliment.ts`, which chooses a compliment, and `checkWords.ts`, which finds out if words are new.

[Back to all diagrams](README.md)
