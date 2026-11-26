# How this film was made

This film followed the default song film procedure (the Genesis 16 process, version 3), written in the Ark engine
at `docs/SONG_FILM_PROCEDURE.md`, with the Three.js sampled-light technique first used for Genesis 17.

The same: the song and lyrics from the approved take; forced alignment by two models on the separated vocal; a
storyboard before any animation, in which every shot is an object doing something on a sung word; kit motion and
simulated cloth; stills with words; quarter-size motion clips of every scene; the three-critic panel and one fix
round (`docs/CRITIC.md`); picture renders on one render machine through its queue; words and the join on the other
machine; then one fix pass on the finished film (version 2).

What differed, and why:

- **The words.** The recording does not sing the "what if twenty are found" exchange, so the aligned words and the
  lamps (50, 45, 40, 30, 10) follow what is sung.
- **Two places.** Mambre at noon, and a ridge above the plain of the Salt Sea at dusk and night (`setWorld('ridge')`).
- **Version 2** changes the visitors only (`lib/world2.js`): a gold knob on each pale staff so the white mantles
  read as pilgrims' mantles and not as candles, and the knead scene without its flour stream.

The four theme mockups were skipped.
