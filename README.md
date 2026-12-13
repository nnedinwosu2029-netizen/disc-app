# Front Row

**Get closer to your crowd.** Front Row is a web app that helps Northwestern students find friends and concert buddies through shared music taste.

## The Problem

Making friends at a large, diverse campus is hard, and most of the people you meet won't share your interests. Music is a quick way to find common ground. Front Row recommends students who share your top artists, so a conversation can start from something you both already love.

## The Idea

- Students make a profile and see recommended classmates ranked by shared top artists.
- Each recommendation shows a specific shared artist, so you can see why you were matched.
- Students save the profiles they want to connect with.
- When two students save each other, Contact and a Concert Match feature (nearby shows) unlock.

## What's Built So Far
This version is the **Browse page**, built in React:

- **`NavBar`** component with the Front Row header and navigation.
- **`Card`** component that displays a student's name, major, year, and a shared artist.
- **Save feature** using `useState`: clicking the heart saves or unsaves a student. Saved students are tracked as an array of ids.
- **`useEffect`** logs the saved list whenever it changes.
- A **Recommended for You** section and an **All Students** section.
- A filter sidebar (layout only; filtering isn't connected yet).

Student data is currently hardcoded sample data, and saved hearts reset when the page refreshes.

## Planned

- Routing between pages (login, sign up, saved profiles, my profile, nearby concerts)
- A backend API and database for accounts and profiles
- Working filters by year, genre, and artist
- Spotify integration for top artists and Ticketmaster for nearby concerts
- Mutual-save logic that unlocks Contact and Concert Match
- Deployment

## Tech Stack

React, JavaScript, Vite, CSS

## Run It Locally

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal (usually http://localhost:5173).

## Design

The wireframes were designed in Figma [https://www.figma.com/proto/tZVqPLLrZ3lUKBBD3425bE/First-Row?node-id=0-1&t=w2zgc4gQPkgFjopP-1].

## About

Built as part of the DISC Fall Workshop Series.
