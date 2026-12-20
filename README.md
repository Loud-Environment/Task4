# Task4

This task is simple, but has two parts (if you decide to do the seconds part, please, submit one combined solution together, not two separately; think of the part 2 as "optional" whatever that means).

Use your stack to implement a simple one-player game as a Web application, which is accessible without registration and authentication. Use a CSS framework (any), make the application look like a game.

The application should open with the default 3 moves configuration: Rock/Paper/Scissors.

The player can change the number and titles of moves in the separate "settings" view (either a separate page or dialog). It's necessary to support arbitrary odd number of moves greater or equal to 3. By default, when user adds moves, they have to get randomly generated "nice" names ("Osiris", "Fire", or "Borg" are nice enough, but "undefined" or "Untitled move 1" are not).

The rules "what beats what" are defined by the order in the settings. User can reorder move by drag-n-drop. The idea is that wins relation (or loses relation) is nontransitive.

There is no need to implement statistics, save any state or anything like this.

User selects a move, than computer shows it's own move as well as the game result — win, lose or draw. User should be able to check that computer plays fair and doesn't change its move after user selection (using HMAC).

The second part is for AI lovers: implement a AI help bot that will answer user questions written in natural language like "What move wins against Osiris?", "Does Paper beat Rock?", "What is bets possible strategy?" or something like this.
How to submit the solution
Send to p.lebedev@itransition.com:
Full name.
Link to source code in the public repository.
Link to the deployed project (you can use any hosting you find suitable — azure, amazon, render, somee, vercel, netlify, anything).
Recorded video with the demonstration of the app functionality (no voiceover).

The deadline for this task is 23.12.26.
