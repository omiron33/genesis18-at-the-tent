# At the Tent (Genesis 18)

Built with the Ark engine: https://github.com/omiron33/ark-video-studio

A code-rendered lyric film of Genesis 18. At noon by the oak of Mambre, Abraam sees three visitors and runs to
meet them. He brings water, bread, butter and milk, and they eat under the tree. One of them promises that Sarrha
will have a son, and Sarrha laughs within the tent. Then the men look toward Sodom, and Abraam stands before the
Lord on the heights and asks for the city, from fifty righteous down to ten.

[Listen at TechnoChristianity](https://technochristianity.com/music/) · [More films on YouTube](https://www.youtube.com/@technochristianity)

## How it is made

71 short scenes cut on measured beats, in two places on one summer day: the camp at Mambre with its oak and open
tent, and a bare ridge above the plain of the Salt Sea at dusk and under the stars. No person is drawn. The dark
hooked staff is Abraam, the red cloth with the gold hem is Sarrha, the empty cradle is the son who is promised. The
three visitors are three pale staffs hung with white mantles, in soft white-gold light, shown as equal. The Lord
is light only. Abraam's prayer is counted in small clay lamps on a flat rock.

- `lib/world.js` (and `lib/world2.js`, the version 2 visitors): this film's places and actors: summer Mambre, the ridge and the far cities, the visitors,
  Sarrha's cloth, the meal, the balance and the lamps.
- `lib/core.js`: the material factory and the light. Each frame averages its sub-frames, and every sub-frame
  samples a point on the sun's disc and one direction of the open sky, so shadows and shade are soft.
- `lib/land.js`: the hill and the ridge. `lib/sky.js`: the hours. `lib/tree.js`: the oak, grown by space
  colonisation. `lib/cloth.js`: simulated cloth. `lib/props.js`, `lib/sets.js`, `lib/fire.js`: things, the camp,
  flame, smoke and the shaft of light.
- `scenes/sNN-*.js`: one picture each. `scenes/sNN-*.lyric.js`: its words, written by `tools/lyrics.py`.
- `tools/author.py` is the storyboard; `tools/plan.py` cuts it to the beat and writes `film.json`.
- `data/`: the sung words, force-aligned to the separated vocal by two models (they agree within 0.15 s on 663
  of 670 words; nobody has checked them by ear), and the measured beats (88 BPM). The recording does not sing the
  "what if twenty are found" exchange, so the words and the lamps follow what is sung.

## Rendering

Put the original 48 kHz stereo recording at `media/song.wav`. It is not in this repository. The scenes are
Three.js scenes for the engine's premium page: 1920 × 1080 at 60 fps, 16 sub-frames, CRF 12.

## License

The source code is released under the [MIT License](LICENSE). The song recording and the finished film are
separate media releases. The source-code license grants no rights to the recording, to its lyrics as a
recorded work, or to the rendered film.
