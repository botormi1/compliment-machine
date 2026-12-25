# Where does the app run?

The code lives on your Mac, and Expo sends it to the browser and to your Galaxy.

```mermaid
flowchart TD
  code["<b>Your code</b><br/>on the Mac"]
  expo["<b>npx expo start</b><br/>on the Mac"]
  browser["<b>Browser</b><br/>on the Mac"]
  phone["<b>Expo Go</b><br/>on the Galaxy"]
  mem1[("<b>Browser storage</b>")]
  mem2[("<b>Galaxy storage</b>")]

  code --> expo
  expo -- "web app" --> browser
  expo -- "over Wi-Fi" --> phone
  browser --> mem1
  phone --> mem2

  classDef you fill:#FFFFFF,stroke:#E0708F,color:#5A2A3A
  classDef step fill:#FCE8ED,stroke:#E0708F,color:#5A2A3A
  classDef main fill:#F4B6C6,stroke:#E0708F,stroke-width:2px,color:#5A2A3A
  class code,browser,phone,mem1,mem2 step
  class expo main
```

Engineers call this a **deployment diagram**. It is for whoever starts, tests or installs the app.

It explains two things you may have noticed. The app in Expo Go needs your Mac to be on. And words you add in the browser don't show up on the Galaxy, because each one has its own storage.

When the app is installed on the Galaxy, this drawing changes: it won't need the Mac any more.

[Back to all diagrams](README.md)
