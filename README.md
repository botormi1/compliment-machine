# Compliment Machine

A small, warm app for your phone and your browser. Lori is a little soft friend who lives in it: pat her, press the pink button or shake your phone, and she gives you a kind word.

You can keep your favorites and teach her your own kind words. Everything you save stays on your device.

<p align="center">
  <img src="docs/showcase.gif" width="280" alt="Lori blinks, hugs a heart, learns a new kind word and keeps it with the favorites">
</p>

![Three screens of the app side by side: the home screen with Lori and a compliment, the favorites hanging as hearts on a string, and the garden where Lori learns new kind words](docs/screens.png)

## Start it

You need [Node](https://nodejs.org) on your computer, and the app [Expo Go](https://expo.dev/go) on your phone.

The first time, install what the app needs:

```bash
npm install
```

Then start it:

```bash
npx expo start
```

- **In the browser:** press `w` in the Terminal.
- **On your phone:** scan the QR code. Your phone and your computer must be on the same Wi-Fi.

In Expo Go, shaking the phone may open Expo's own menu instead.

To run the tests:

```bash
npm test
```

## Start reading here

1. [App.tsx](App.tsx): the whole app starts here. It remembers and saves things, and chooses the screen.
2. [src/HomeScreen.tsx](src/HomeScreen.tsx): the first screen you see.
3. [src/Lori.tsx](src/Lori.tsx): how Lori is drawn. There is no picture of her, only boxes with round corners.
4. [src/cuddle.ts](src/cuddle.ts): how she moves when you pat her. This is the fun one: change a number, save, and see what happens.

## How it fits together

There are small drawings of how the app works in [diagrams](diagrams/README.md).

## Built with

[Expo](https://expo.dev), React Native, TypeScript and the round font Nunito.
