# Where does the app run?

The installed app runs on your Galaxy all by itself. While we build new things, we try them out through the Mac.

```mermaid
flowchart TD
  code["<b>Your code</b><br/>on the Mac"]
  start["<b>npx expo start</b><br/>on the Mac"]
  builder["<b>Expo's builder</b><br/>on the internet"]
  browser["<b>Browser</b><br/>needs the Mac"]
  go["<b>Expo Go</b><br/>needs the Mac"]
  app["<b>Installed app</b><br/>needs no Mac"]

  code -- "to try it" --> start
  code -- "to install it" --> builder
  start --> browser
  start -- "over Wi-Fi" --> go
  builder -- "one file" --> app

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef main fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class code,start,builder,browser,go step
  class app main
```

Engineers call this a **deployment diagram**. It is for whoever starts, tests or installs the app.

It explains two things you may notice:

- **New code doesn't reach the installed app by itself.** Your app on the Galaxy stays as it was on the day it was built. To get something new into it, the builder has to make a new file, and you install that one over the old one.
- **Your words don't travel.** The browser, Expo Go and the installed app each keep their own words and favorites, so what you teach one of them doesn't show up in the others.

[Back to all diagrams](README.md)
