# Chupa Rustam

A Hinglish party word game for 3 to 12 players. Everyone gets the same word, except the chor. Give clues, argue, vote and catch the thief.

## Game modes

- **Alag word**: the chor gets a similar word and does not know it.
- **Andha chor**: the chor knows the role but gets no word.
- **Alag sawaal**: everyone answers a question, and the chor gets a different one.

Optional extras: twist cards, Joker, Jasoos and more than one chor.

## Ways to play

- **One phone**: pass it around and pull the card up to see your word.
- **Online**: create a room and share the 4 letter code. Phones connect through [PeerJS](https://peerjs.com), so the host's phone must stay open. Rooms have text chat and optional voice chat.

The moon button on the home screen switches to dark mode.

## Install on a phone

Open the [live game](https://tusharsharu.github.io/Chupa-Rustam/) and choose **Add to Home Screen** in the browser menu.

## Run locally

```sh
python3 -m http.server 8000 --directory site
```

Then open http://localhost:8000. There is no build step.

## Code

- `site/css`: styles
- `site/js/words.js`: word packs, questions, twist cards and saza
- `site/js`: game logic, screens, online rooms and chat
