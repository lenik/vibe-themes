/**
 * Color understanding per catalog family (meaning + light/dark craft).
 * Used by generate-docs / generate-index / composites.
 * Product-line tips, roles, do/don't, mood images live nowhere — color only.
 */

/** @typedef {{
 *   meaning: string,
 *   light?: string|null,
 *   dark?: string|null,
 *   note?: string|null,
 *   schemes: { light: boolean, dark: boolean },
 * }} ThemeDesignLanguage */

/** @type {Record<string, ThemeDesignLanguage>} */
export const DESIGN_LANGUAGE = {
  "Innocent": {
    "meaning": "Innocent — pure, gentle, unassuming. A blush-and-lavender color language that stays soft without becoming washed-out; intimacy without loudness.",
    "light": "Innocent is a blush-and-lavender morning kept deliberately quiet: near-white grounds carry the faintest pink wash, like paper held up to a rose-tinted window, and body text settles into a muted purple-gray instead of black. Selection, focus and actions arrive as dusty rose and periwinkle (hues roughly 280–340°), airy enough to feel like breath on glass. Designing with it means letting content be the loudest thing on the surface and keeping decorative chrome softer than what it frames; refuse saturated punch, hard black outlines, and any sweetness that tips into candy. It is cooler and more weightless than Maiden's stationery warmth, and has none of Moe-Girl's confectionery.",
    "dark": "Innocent after dusk is a lavender twilight: a soft purple-dusk shell that is never neutral gray, lilac-mist text, a dusty-rose cursor, and a periwinkle glow that hovers rather than blazes. It is the same unassuming purity as the daylight theme, left in a quiet room with the lamp turned low. Lean into hush—tonal steps between surfaces stay small and glows read like breath, not neon; refuse true-black voids and stark white text that would break the spell. It is cooler and softer than Dark Maiden's ink-and-vellum warmth: a night that sleeps rather than writes.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Maiden": {
    "meaning": "Maiden — young woman; also the romantic, delicate sense of “maidenly.” Stationery warmth: soft paper surfaces with readable ink.",
    "light": "Maiden is stationery warmth made into a theme: a warm shell pink—low-saturation red at high lightness—like the paper of a letter, with deep rose-red body text standing on it as ink and golden-yellow highlights as gilt edging. Muted olive-green marks add a vintage, pressed-leaf note, so the palette feels kept in a drawer rather than bought off a shelf. Lean into a tender surface with strong, readable ink: the paper may be soft but the writing must never be faint. Refuse candy brightness and cold neutrals; it is warmer and more literate than Innocent's lavender breath, and carries none of Lolita's lace-and-doll ornament.",
    "dark": "Maiden at night is ink and wax by lamplight: aged vellum umber for the shadow, iron-gall rose ink for the text, honey-gold highlights like a candle on a seal, and dried sage for muted marks. It is literary, restrained and pre-modern—a femininity of diaries and sealed letters rather than of glamour. Lean into brown-warm darkness with low-key, amber-tinted contrast; refuse neon, cold blue-blacks, and anything glossy. Against Dark Innocent it is warmer and more inked; against Lesbian's terracotta night it is more bookish, more paper than skin.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "LGBTQ": {
    "meaning": "Colors from the Gilbert Baker rainbow pride flag as accents — celebratory without painting the whole UI in stripes.",
    "light": "LGBTQ borrows the Gilbert Baker rainbow flag as a set of accents rather than a banner: the shell is a neutral cool gray that lets every stripe be read as its own clear hue. Red lands as emphasis, orange and yellow as highlights, green on strings, blue on intervals, violet on actions, and cyan as glow—each saturated enough to celebrate, each given its own territory. Lean into one stripe at a time and let the gray hold the pause between them; refuse painting whole surfaces in stripes, gradients that smear the flag into mud, or pastel dilution that mutes the pride. Its neutral is deliberately impartial, so the color itself is the voice.",
    "dark": "LGBTQ by night is a rain-slick parade: a deep storm-indigo shell against which the flag's stripes glow like wet neon on asphalt. The darkness is a stage, not a mute—red, orange, yellow, green, blue, violet and cyan keep their full spectral identity and gain a halo from the depth around them. Lean into luminous contrast and let glows bleed slightly; refuse gray-washed pastels, and refuse a black so dead that the colors look pasted on rather than lit. Celebration here needs darkness as its backdrop.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Lesbian": {
    "meaning": "An inward color language — warmth and closeness of love between women; tender, not fragile.",
    "light": "Lesbian is dusk on a shared balcony: a warm peach shell, sunset-orange intervals, blush-pink glow, and deep rose-magenta carrying keywords and the cursor. It is an inward palette of warmth and closeness—tender but never fragile, because the magenta gives it spine. Lean into peach-to-rose gradation, hues sitting near each other like people close on a bench; refuse cold gray structure and sharp contrasting hues that break the closeness. It is warmer and more bodily than Maiden's paper-and-ink rose, and less polished than Lady's champagne glam.",
    "dark": "After sunset the same warmth becomes skin: terracotta umber for the shadow, ember orange and blush pink resting on cocoa depth. It is bodily and quietly confident, glowing like the afterheat of a long day rather than like a lamp. Lean into low, warm luminosity and soft hue shifts between orange and pink; refuse blue-black chill and sharp neon accents. It is distinct from Maiden's literary rose—less vellum and ink, more flesh and clay—and quieter than Lady's after-hours glam.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Lady": {
    "meaning": "Lady — polished soft glam: champagne blush, lipstick coral, orchid mist. Intimate evening elegance — quieter than Gal’s sun-kissed shout.",
    "light": "Lady is polished soft glam in the hour before an evening out: a champagne-blush shell, lipstick coral on actions, orchid on intervals, and gold glow on quotes. Everything is finished, like a made-up face under a warm bulb, yet intimate rather than showy. Lean into refined warm-pink neutrals with exactly one coral statement at a time; refuse sun-kissed shout, matte beige blandness, and candy sweetness. It is quieter than Gal's high-sugar energy, more adult than Moe-Girl, and more public-facing than Lesbian's balcony.",
    "dark": "Lady after dark is night-out glam: a wine-dusk shell, bright coral lipstick on the cursor, orchid mist glowing like neon seen through a window, and a champagne glow at the edges. It is confident after-hours warmth—the room is dim but the person in it is lit. Lean into deep wine-plum grounds that make coral and orchid feel luminous; refuse dead black, flat grays, and glitter-bright overload. Next to Gal's hot-cherry beach evening it is more composed; next to Lesbian's cocoa night it is more styled and polished.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Gal": {
    "meaning": "Gal (Sweet Gyaru) — high-energy sweet & spicy vibe: vibrant strawberry pink, milky beige, honey glow. A high-contrast palette radiating a fashionable, sun-kissed sisterly spirit that is sugary yet fiercely confident.",
    "light": "Gal is Sweet Gyaru in full sun: a milky-beige linen shell, popping strawberry-pink actions, honey-apricot intervals, and sun-kissed gold quotes. It is a high-contrast, sweet-and-spicy palette—sugary yet fiercely confident, fashionable and head-turning. Lean into bold pink against warm cream and let the honey tones add golden-hour glow; refuse timid pastel haze and gray restraint. It is louder and more sun-tanned than Lady's evening elegance, and more assertive than Moe-Girl's soft candy.",
    "dark": "Gal after dusk is sunset-beach glam: a deep chocolate-tan shell, a blinding hot-cherry cursor, soft coral-blush mist, and a champagne glow. The hyper-vibrant sisterly warmth does not dim—it simply moves from daylight to the end of golden hour. Lean into saturation held against dark brown, keeping the cherry hot and the coral soft; refuse cool shadows and subdued grown-up muting. It is hotter and more tanned than Lady's wine-dusk, and far more extroverted than Lesbian's cocoa quiet.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Tomboy": {
    "meaning": "Tomboy — sporty casual confidence: denim blue, khaki olive, construction-orange accents. Little pink; practical energy.",
    "light": "Tomboy is a practical, sporty daylight: a denim-washed shell, indigo action blue, khaki meadow intervals, and safety-orange quotes. It smells of locker rooms and field grass rather than perfume—worn cotton, canvas, hi-vis tape. Lean into utilitarian blocks of honest mid-tone blue and green, with a single bright orange for signal; refuse pastel softness and pink sentiment. It is the least ornamental of the personas—close to Rugged's earth in its khaki, but cooler, bluer and more athletic.",
    "dark": "Tomboy at night is the practice field under floodlights: a slate-denim shell, electric indigo cursor, olive turf intervals, and flare orange. The athletic energy persists after dark, brighter and more charged now that the ground has gone quiet. Lean into slate and indigo depth with orange as the one warm spark; refuse velvet plush, rosy glow, and mood-lit softness. It is cooler and more kinetic than Rugged's caramel night, and more practical than Agent's steel.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Gym-Bro": {
    "meaning": "Gym Bro (Morning Lifter) — sunny disciplined athletic spirit: protein white, dawn mint, sunrise apricot-orange. Pure morning-workout vitality — clean, jacked, and alert.",
    "light": "Gym-Bro is the Morning Lifter's daylight: a protein-white shell, vibrant mint-green actions, and dawn-gold intervals, clean and alert like fresh air after a finished set. It is clarity with disciplined vitality—nothing sticky, nothing muddy. Lean into bright cool-and-warm contrast, mint supplying energy and gold supplying sunrise; refuse murky mid-tones and heavy luxury browns. Where Tycoon is amber wealth, this is sunrise health.",
    "dark": "Gym-Bro before sunrise is a misty deep-blue shell broken by a blinding sunrise vitality-orange cursor, with heather-gray intervals between. It is muscular energy waking with the first light—cold dawn and hot orange meeting on the horizon. Lean into the contrast between cool deep blue and the single hot orange; refuse muddy brown glow, wine-dark warmth, and sleepy pastels. It is more dawn-alert than Agent's midnight steel, and more kinetic than Tycoon's amber luxury.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Femboy": {
    "meaning": "Femboy — soft daily “pure desire” look: absolute-territory white-stockings palette. Core: pure white, beige, light gray; soft black or blush-pink accents. Oversized white sweater energy — lazy, clean, quietly tempting.",
    "light": "Femboy is the quiet pure-desire look of white stockings and an oversized sweater: a near-white and beige shell, soft charcoal text, blush-pink actions, and mist-gray intervals. It is a vast white-silk field where pink and black appear only as restrained accents—lazy, clean, quietly tempting. Lean into negative space, tonal whites, and a single soft touch of pink; refuse saturated candy, loud pink, and anything glossy or heavy. It is cleaner and paler than Moe-Girl, and less ornamented than Lolita.",
    "dark": "Femboy after the lights go down is the same white-silk language in a nightroom: a soft-black shell, ivory text, a blush cursor, and cool-gray intervals. The pink glow stays gentle, like a screen's reflection on bedding rather than a neon sign. Lean into soft black rather than true black, ivory rather than stark white, and let blush appear sparingly; refuse hot pink, chroma-bright glow, and thick layered chrome. It is softer and sparser than Lolita's velvet night.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Moe-Girl": {
    "meaning": "Moe Girl — anime-moe soft cuteness: candy pastel pink, mint, and sky. Rounder and sweeter than Lady glam; softer than Gal’s sun-kissed shout.",
    "light": "Moe-Girl is anime-moe softness: a cotton-candy pink shell, soft rose text, bubblegum actions, mint-sky intervals, and lemon glow on quotes. It is kawaii pastel—round and sweet, with enough cool mint and sky to keep the sugar from cloying—and it never touches neon. Lean into tender, low-contrast pastels where the soft rose still reads; refuse sharp saturation, metallic gloss, and adult glamour. It is sweeter and rounder than Lady, and softer than Gal.",
    "dark": "Moe-Girl at twilight is a mauve-night shell with a pastel-pink cursor, mint glow on intervals, and a soft lemon spark. The cuteness is kept for dim rooms—a nightlight, a plush toy, a screen glow. Lean into dusty mauve depth that lets pastels still read as pastels; refuse black voids, harsh contrast, and slick neon. It is cuter and softer than Lady's wine-dusk glam, and sweeter than Dark Innocent's lavender hush.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Tycoon": {
    "meaning": "Tycoon — dark black & amber luxury: charcoal shell, amber gold accents, bronze warmth. Mature high-roller energy.",
    "light": "Tycoon is dark amber luxury turned to office daylight: a warm paper shell, amber-gold actions, bronze intervals, and charcoal text. It is the ledger book and the brass pen—mature high-roller energy kept dignified. Lean into warm ivory with metallic warmth, heavy charcoal ink, and restrained gold; refuse pastel, pink, and chrome-cold blues. The gold here is bullion, not glitter—a contrast to Agent's cool steel and Heir's oxblood.",
    "dark": "Tycoon proper is a near-black shell lit by an amber-gold cursor and bronze ember accents, like a cigar tip and a whisky glass in a penthouse at night. It is mature, high-stakes and quietly opulent. Lean into black, amber and bronze with plenty of empty space; refuse cool blue, candy color, and multi-hue rainbows. It is more metallic and monetary than Rugged's earthen caramel, and warmer than Agent's steel.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Rugged": {
    "meaning": "Rugged — warm earth & amber glow: caramel, rust, khaki sand. Sunlit skin, sweat, outdoor heat.",
    "light": "Rugged is warm earth and amber glow: a sand-khaki shell, sunset-orange actions, caramel text, and rust accents—sunlit skin, sweat, outdoor heat. Everything feels sun-baked and hand-worn. Lean into dusty warmth, with orange as hot dust at the horizon; refuse cool pastel, clinical white, and chrome. It is more earthen than Tomboy's denim and less gilded than Tycoon.",
    "dark": "Rugged by night is a caramel dark: a deep earth shell, a sunset-glow cursor, and rust heat. Like a campfire's embers on packed dirt, the warmth lingers after the sun is gone. Lean into brown-black with glowing orange and rust, soft and ashy; refuse cold steel, neon, and glossy purple. It is more earthy and ember-warm than Tycoon's polished amber, and less cool than Tomboy's night field.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Agent": {
    "meaning": "Agent — cool slate & industrial steel: midnight navy, cold steel, chrome. Controlled elite calm.",
    "light": "Agent is cool slate and industrial steel in daylight: a cool-gray shell, steel-blue actions, navy text, and chrome borders. It is controlled elite calm—a briefing room, not a lobby. Lean into disciplined cool grays, with steel blue as the one voice and chrome as a hairline; refuse warm sentiment, pastels, and ornament. It is colder and more composed than Tycoon, and more formal than Tomboy.",
    "dark": "Agent after hours is a midnight-navy shell with a steel-blue cursor and silver-chrome trim. It is quiet, precise and operational, lit like instrument panels. Lean into navy depth, cold highlights, and thin silver; refuse warm candlelight, glam colors, and humid glow. It is sharper and colder than Heir's walnut night.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Heir": {
    "meaning": "Heir — oxblood & deep forest: walnut wood, burgundy leather, forest green. Old-money depth.",
    "light": "Heir is old-money depth in daylight: a warm cream shell, oxblood actions, forest-green intervals, and walnut text. Wood paneling, burgundy leather, library air—inherited rather than bought. Lean into dark, saturated reds and greens against cream, treating them as heavy fabric rather than bright signal; refuse neon, pastel, and chrome. It is more settled than Tycoon's gold, and warmer and more traditional than Agent.",
    "dark": "Heir by night is a walnut night: a deep wood shell, oxblood cursor, and forest hush. It is a study after dinner, lamplight absorbed by wood and leather. Lean into dark browns, wine reds, and mossy greens low in luminance; refuse glaring accents, chrome, and synthetic neon. It is quieter and woodier than Tycoon's amber, and warmer than Agent's navy.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Lolita": {
    "meaning": "Lolita — lace cream & rose: ribbon black, blush pink, pearl. Sweet rococo doll energy.",
    "light": "Lolita is lace cream and rose: a blush-cream shell, rose actions, soft mauve intervals, and ribbon-dark text. It is a rococo doll—ruffles, ribbons, porcelain. Lean into ornate sweetness softened by ribbon-dark ink for legibility; refuse sporty, industrial, and flat minimalism. It is more ornate and formal than Moe-Girl, and sweeter and more theatrical than Maiden.",
    "dark": "Lolita by night is velvet: a deep rose-black shell, blush cursor, pearl text, and lace-mauve hush. It is a doll's parlor after the guests have gone, velvet-lined and softly lustrous. Lean into plush rose-blacks and pearl; refuse neutral blacks, harsh neon, and flat gray. It is heavier and more theatrical than Femboy's soft-black nightroom.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "MS-DOS": {
    "meaning": "Microsoft DOS — classic 1980s–90s PC text mode. Nostalgic terminal energy; light DOS EDIT daylight and dark IBM blue shell.",
    "light": "MS-DOS EDIT daylight is the 1990s office seen through a sixteen-color window: a bright VGA-white field, true black ink, and chroma that arrives only as hard-edged IBM blue bars. CGA cyan sits in the intervals like a low-resolution tint, and one flat yellow stands in for every highlight — each hue a whole, unblended stop with no halftone between it and its neighbor. The craft is severity: white that is truly white, black that is truly black, and a blue that is exactly the blue of a QBASIC frame. Designers should lean into saturated flat blocks and abrupt hue steps, and refuse pastel softening, translucency, and any gradient that would betray the palette's hardware.",
    "dark": "MS-DOS night is the full-screen IBM blue of a DIR listing: a saturated, unapologetic royal-blue ground under white foreground text, with yellow strings, green actions, and muted cyan for the quiet words. It is the sixteen-color palette in its native habitat — each hue a pure, discrete stop glowing against the blue as if lit from behind a phosphor mask. The feeling is AUTOEXEC.BAT at midnight: loud but orderly, bright-on-blue rather than bright-on-black. Designers should treat the blue as a true field color and keep yellow, green, and cyan distinct; they should refuse to muddy the blue toward navy-gray or soften the accents into blended tints.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Matrix-II": {
    "meaning": "Reference to The Matrix (1999) — neon green on near-black; cyberpunk terminal best in a dim room.",
    "dark": "Matrix-II night is falling code in a dim room: panels of green-tinted near-black around hue 135°, so even the blackest surface carries a trace of the glow it will receive. Neon green is the one true color — in text, in the cursor, in active states that seem to emit rather than reflect — while grid lines and borders drop to subdued greens that read like the afterimage of rain on glass. Nothing warm is invited; depth is built from luminance steps inside a single hue, the way phosphor blooms and fades. Designers should lean into green-on-green gradation and glow that feels radiated, and refuse white text, rainbow accents, and any gray that is truly neutral.",
    "note": null,
    "schemes": {
      "light": false,
      "dark": true
    }
  },
  "Resident-Evil": {
    "meaning": "Resident Evil — Spencer Mansion survival horror: herb green, blood red, typewriter amber. Dark-only.",
    "dark": "Resident-Evil night is the Spencer Mansion after the lights fail: a green-black shell the color of old wallpaper in shadow, with pale CRT-gray text that reads as if off a failing monitor. Blood red arrives sparingly and wet, herb green marks the quiet intervals as the one living thing in a place of dread, and typewriter amber glows like a save-room lamp in a dark corridor. The palette is a survival ration — few colors, each deliberately scarce and heavy with threat. Designers should lean into murk, low luminance, and the shock of a single red, and refuse cheerful saturation and the clean neutral black of generic dark themes.",
    "note": null,
    "schemes": {
      "light": false,
      "dark": true
    }
  },
  "Windows-95": {
    "meaning": "Windows 95 — teal desktop, navy selection, silver chrome. Classic mid-90s PC chrome in light and dark.",
    "light": "Windows 95 daylight is the bevelled silver-gray of 1995: flat chrome-gray panels edged by a crisp white highlight on one side and dark-gray shadow on the other, with a navy selection blue that stamps through the gray like a rubber seal. Teal — the famous desktop color — appears as the deep ground and the active accent, a blue-green that is neither warm nor cool. Text is plain black on gray with no tint anywhere, so the whole scheme feels engineered rather than styled. Designers should lean into gray, navy, and teal and the two-tone logic of the bevel, and refuse pastel fills, gradients, and blue-tinted grays.",
    "dark": "Windows 95 after hours deepens the desktop without leaving the decade: a dark marine teal-navy shell, silver chrome panels that stay silver so the bevel still reads, and navy selection bars that keep their institutional weight. A tooltip yellow supplies the only warm note and lands like a pencil mark on a blueprint. It is still the same period palette — few hues, flat fills, no glow — merely dimmed. Designers should lean into silver against teal-navy and a single flat yellow, and refuse neon, soft glow, and the modern charcoal that would erase the period.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "OSX": {
    "meaning": "OSX — early Aqua / platinum Mac: soft gray daylight and Graphite night, aqua blue actions.",
    "light": "OSX Aqua daylight is platinum gray at its most luminous: a cool-white-to-silver shell with frosted, pinstriped panel layering, soft graphite text, and an aqua blue that looks glossy and faintly candied, like a water drop lit from above. Surfaces feel translucent and glassy; blue concentrates into pill-shaped highlights while gray carries everything else. The tone is clean, friendly, and slightly liquid. Designers should lean into gentle vertical luminance gradients, pale platinum, and one confident aqua, and refuse flat matte fills and competing accent hues.",
    "dark": "OSX Graphite night is the pro-machine counterpart: a charcoal shell with brushed-metal depth, frosted panels that keep a hint of translucency, and pale platinum text that stays soft rather than white. Aqua blue persists as backlight through glass instead of candy gloss, glowing quietly against the smoke. The overall sensation is cool, hushed, and polished, with gray values separated by tiny steps. Designers should lean into smoky glass layering and a single luminous blue, and refuse pure black, harsh white, and warm tints.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "X-Files": {
    "meaning": "The X-Files — FBI basement files, fluorescent bureaucracy, and night woods. Institutional paper by day; forest CRT by night.",
    "light": "X-Files daylight is the FBI basement under fluorescent tubes: manila-folder cream for the ground, institutional gray-green for text, a dull forest green at the cursor, and an amber highlighter stripe drawn through quoted passages. Every color looks aged by filing cabinets and cheap lighting — slightly sallow, slightly cold, never fresh. Paper warmth set against bureaucratic green gives the sense of evidence handled many times by many hands. Designers should lean into yellowed paper, muted greens, and a single amber marker, and refuse bright white and vivid greens that would make the files look new.",
    "dark": "X-Files night is the pine road and the monitor in a darkened office: a forest green-black shell, pale CRT phosphor text, and an unearthly green cursor that suggests something non-human is watching. A flashlight amber cuts through the trees as one warm beam, and classified red appears only like stamp ink or a warning. Colors feel cold, damp, and faintly radioactive, with green carrying the uncanny. Designers should lean into green-black depth and isolated beams of amber, and refuse blue-black clichés and evenly spread accents.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Yesterday": {
    "meaning": "Only Yesterday (Omohide Poro Poro, 1991) — Studio Ghibli memory of rural Yamagata: safflower, rice gold, countryside green. Light-only.",
    "light": "Yesterday is a remembered summer in rural Yamagata, painted as a Ghibli background: a sun-washed cream ground like paper left out on a porch, warm brown text like pencil on that paper, safflower red as a deliberate dab of memory, meadow teal-green for shaded grass, and rice-field gold in the highlights. Every color is a little faded, as if decades of sun had been at it — no neon, no deep black, no cold white. The whole scheme is gentle, nostalgic, and warm all the way down. Designers should lean into soft chroma, brown in place of black, and a safflower accent used like a seal, and refuse high saturation and crisp neutral contrast.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": false
    }
  },
  "Morandi": {
    "meaning": "Named after Giorgio Morandi — dusty, muted, harmonious grays. Gallery-quiet painterly vibe; saturation stays deliberately low.",
    "light": "Morandi daylight is a gallery wall at late morning: a warm greige window of ground, blue-gray text that never reaches black, and accents of desaturated teal and dusty rose that read like bottles on a studio table. Nothing is neon and nothing is pure — every hue has been ground with gray until it hums at low volume. Borders are soft, and contrast is restrained but still plainly legible. Designers should lean into near-neutral harmony, tonal closeness, and chalky pigment, and refuse saturation, pure white, and sharp complementary pops.",
    "dark": "Morandi at closing is the studio after the visitors leave: shadows turn umber and ochre, text is chalk-dust cool gray, and dusty teal and faded sage glow faintly like bottles at the edge of lamplight. It is the same restrained pigment logic, now under low north light, with values kept close so the whole surface feels hushed. Saturation stays deliberately low, and contrast whispers rather than declares. Designers should lean into tonal intimacy and pigment-gray warmth, and refuse glowing neons, pure black, and any accent that raises its voice.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Aroma": {
    "meaning": "Aroma — warm clay-and-cream botanical practice (Ibvjahst Botanica): terracotta oil bottles, linen daylight, evening resin. Soft, grounded, scent-forward.",
    "light": "Aroma by morning is the apothecary shelf just opened: warm cream like unbleached linen, near-ink umber for text, terracotta clay in the color of oil bottles, a caramel glow where light catches resin, and botanical sage in the intervals. Everything is earthen and low in saturation but never dull — the warmth comes from clay and cream rather than from any pigment shouting. It smells, visually, of dried leaves and warm ceramic. Designers should lean into clay, linen, and sage as one family of natural materials, and refuse purple neon, cold white, and synthetic brightness.",
    "dark": "Aroma by evening is the diffuser lit in a quiet room: resin umber shadow, linen-cream text, a caramel glow on the cursor and accents, and sage fading to a hush in the intervals. It is the same clay warmth as the morning shelf, now drawn into low light so that every surface reads as amber-brown rather than black. Color is slow here — gradual, oil-soft, never glossy. Designers should lean into warm umber depth and caramel as a lamp rather than a signal, and refuse cool grays, neon, and any contrast that wakes the room.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Ballet": {
    "meaning": "Ballet — elegant stage craft: ivory tulle, restrained rose, champagne spotlight, barre wood. Rehearsal daylight and black-velvet curtain night — refined, never candy pink.",
    "light": "Ballet rehearsal daylight is a studio lit by tall windows: an ivory ground like layered tulle, soft rose as a restrained blush, a champagne glow where the light catches a ribbon, barre-wood brown in the intervals, and warm-gray ribbon text that is gentle but never faint. The rose is deliberately small and dusty, so the scheme reads as poise rather than sweetness — elegance with no candy wash over the surface. Designers should lean into ivory, champagne, and wood as quiet neutrals with a single rose accent, and refuse bubblegum pink, heavy blush fills, and hard white.",
    "dark": "Ballet curtain call is the black-velvet stage in the moment of applause: a velvet-black shell that absorbs light, soft rose at the cursor like a ribbon in the footlights, champagne as the footlight itself, wood-brown whispers in the intervals, and ivory tulle for text. The mood is composed and high — dark but never heavy, warm at the edges. Colors seem to glow from below, as if lit by the stage lip. Designers should lean into velvet depth with a single rose and champagne warmth, and refuse cold blue-blacks, neon pinks, and flat gray.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Perfume": {
    "meaning": "Perfume — airy flacon glass: pearl mist shell, rosewater heart, sage top note, amber base. Light vanity air; night glass without heavy plum.",
    "light": "Perfume daylight is vanity-table air through glass: a pearl-mist ground that feels translucent, soft rosewater at the heart note, sage green as a clean top note in the intervals, a pale amber glow like a collar of liquid at the base, and cool ink for text so everything stays clear. The scheme is layered the way a scent is — light on top, warmth underneath — with every hue thin enough to see through. It avoids heavy purple, staying airy and slightly cool. Designers should lean into translucency, thin washes, and a gentle top-heart-base progression of tint, and refuse plum density, saturated lavender, and opaque pastel.",
    "dark": "Perfume night is the boutique after closing: cool ink-glass for the shell, a rosewater mist at the cursor, sage hush in the intervals, an amber collar glow at the neck of each bottle, and pale vapor for text. The glass is deep but clear — more like looking through a bottle at a lamp than into a wine-dark room — so the scent's layering survives in the dark. The mood is quiet, refined, and slightly cool. Designers should lean into glassy depth with small warm amber lights, and refuse dense plum, heavy mauve, and anything that clouds the vapor.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Makeup": {
    "meaning": "Makeup / 彩妆 — powder compact, lipstick bullet, highlighter sheen. Soft studio light and glam mirror night.",
    "light": "Makeup powder-room daylight is a compact opened under soft studio light: a cream ground like pressed powder, lipstick coral as the confident center, blush peach in the intervals, highlighter champagne as the sheen on the cheekbone, and soft charcoal like eyeliner for text. Every hue is cosmetic — sheer, creamy, buildable — with warmth that flatters rather than shouts. The scheme feels finished, as if blended with a brush. Designers should lean into cream, coral, and peach with one champagne sheen, and refuse flat primary red, cold white, and anything that looks like paint rather than product.",
    "dark": "Makeup mirror night is the dressing-room glass after the bulbs warm up: a deep berry shell, a hot lipstick pink-red at the cursor, peach mist in the intervals, and champagne highlighter catching the light on edges. Color feels glamorous and lit from the front — saturated at the lips, softened toward the shadows — with berry depth that is wine-rich but not black. The mood is bold, confident, and polished for the evening. Designers should lean into berry depth with one hot lipstick note and champagne glints, and refuse cold gray, muddy brown, and any neon that loses the cosmetic sheen.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Grape": {
    "meaning": "Grape / 葡萄 — dusty purple bloom, vine leaf, pale green muscat. Vineyard haze (light only).",
    "light": "Grape is vineyard haze at midday: a pale muscat-green ground that feels dusted rather than painted, dusty purple like the bloom on a ripe skin, vine-leaf green in the intervals, bloom-silver borders that look like a thumbprint on fruit, and a juice-violet glow where light passes through. The purple is a veil of powder over green, never a saturated field, so the scheme stays fresh and slightly misty. Designers should lean into green-purple relationship with silver bloom as a soft edge, and refuse electric violet, heavy plum, and opaque lavender fills.",
    "dark": null,
    "note": null,
    "schemes": {
      "light": true,
      "dark": false
    }
  },
  "Tomato": {
    "meaning": "Tomato / 番茄 — ripe red fruit, sun-warm vine, pale seed gel. Kitchen daylight (light only).",
    "light": "Tomato is a kitchen cut in daylight: a warm cream ground like a scrubbed board, ripe-tomato red as the saturated heart, vine green in the intervals as fresh stems, a seed-gel yellow glow like the translucent pulp, and earth-brown text like soil on the root. The red is ripe and juicy rather than alarm-bell, held in check by creamy neutrals and the green of the plant. The overall feel is sun-warm, edible, and honest. Designers should lean into red-green fruit-and-vine balance with cream as breathing room, and refuse neon red, cold white, and glossy plastic brightness.",
    "dark": null,
    "note": null,
    "schemes": {
      "light": true,
      "dark": false
    }
  },
  "Liaozhai": {
    "meaning": "聊斋 / Liaozhai (Strange Tales from a Chinese Studio) — moonlit ink, cinnabar seal, jade fox-fire. Dark-only.",
    "dark": "Liaozhai night is moonlit ink wash on a scholar's desk: a near-black indigo ground the color of ink diluted by night, pale paper-toned text like lamp-lit rice paper, a fox-fire jade glow at the cursor that seems to float above the surface, and cinnabar red as blood and seal-paste at the edges. The palette is spare and supernatural — cold jade and warm cinnabar set against the deep of ink, with nothing in between to explain them. It feels like a tale whispered after midnight. Designers should lean into ink-depth indigo, a single eerie green, and sparing cinnabar, and refuse bright neutrals, rainbow variety, and warm daylight tones.",
    "note": null,
    "schemes": {
      "light": false,
      "dark": true
    }
  },
  "Thrones": {
    "meaning": "权力的游戏 / Game of Thrones — Night’s Watch ice, Lannister crimson and gold. Dark-only.",
    "dark": "Thrones night is the Wall in the dark of winter: a Night's Watch black shell, ice-blue text that reads like frost on a screen, blood-crimson at the cursor like a banner against snow, and Lannister gold glowing as the only warmth in the cold. The palette is heraldic — black, ice, crimson, gold — each hue bearing the weight of a house, with no soft intermediate to dilute their rivalry. The overall chill is severe, regal, and slightly menacing. Designers should lean into black and ice as the cold field with crimson and gold as sparse, high-status heat, and refuse pastel, green, and any color that smells of summer.",
    "note": null,
    "schemes": {
      "light": false,
      "dark": true
    }
  },
  "January": {
    "meaning": "January — Japan: Oshogatsu New Year — snow hush, vermilion shrine gates, kadomatsu pine, celebratory gold.",
    "light": "The first morning of the Japanese year, when snow-paper light fills a freshly swept house and nothing has yet been spoiled by the day. The ground is the warm white of washi and new snow, and text is set in pine-ink, a green-black closer to sumi on a nengajo card than to pure black. Vermilion, the red of torii gates and shrine fences, is spent sparingly on actions and the cursor, like a single seal pressed on white paper. Kadomatsu pine green moves quietly through intervals and strings, and New-Year gold, borrowed from mizuhiki cord and osechi lacquer, glows only at selections and quotes. Celebration is held in restraint: ceremony, not noise.",
    "dark": "Night after hatsumode, when the crowd has gone home and shrine lanterns burn low over blue snow-shadow. The shell is deep indigo with a trace of snow-cold in it, and text is the pale gray-white of breath on frozen air. Vermilion survives as lantern and gate glowing out of the dark, carried by the cursor and primary actions, while pine green hushes down into intervals and comments. Gold appears only as ember, the last sparks of an offering fire or the lacquered rim of a sake cup, small and warm and far apart.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "February": {
    "meaning": "February — China: Spring Festival — cinnabar couplets, gold foil, lantern amber, midnight ink courtyards.",
    "light": "Daylight on Spring Festival eve in a northern courtyard: red paper couplets fresh on the doorposts, ink barely dry on cream xuan, steam rising from the kitchen. The ground is couplet-cream, a warm paper that has caught a little of the red beside it, and body text is dense ink. Cinnabar (zhusha), a mineral red with some depth to it rather than fire-engine brightness, carries actions the way a seal carries authority. Lantern amber warms highlights and selections, and the green of courtyard cypress and glazed roof tile cools the intervals so the reds never overheat. Gold foil is a spark on quotes and glow, never a field.",
    "dark": "New Year's night in the courtyard once the lanterns are lit: deep ink walls, a blue-black sky, cinnabar lanterns glowing as the cursor and the warm centers of the interface. The shell is lacquer-dark with a faint warm-brown undertone, and text is pale paper rather than white. Gold foil shimmers along borders and keywords like firecracker light caught on couplet edges, while courtyard green sinks into shadow as comments and quiet intervals. Everything bright should feel lit from within, paper over flame, not backlit glass.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "March": {
    "meaning": "March — India: Holi — gulal pinks, turmeric yellow, indigo splash, fresh leaf greens of spring color-play.",
    "light": "Holi morning, when the street is still clean and the colors are about to be thrown: white cotton, powder-bright air, bowls of gulal waiting at the doorway. The ground is chalk-bright with a warm dust in it, and turmeric yellow gives actions their sunlit authority. Gulal magenta-pink glows in highlights and selections, indigo (neel) cools intervals and keywords, and the fresh leaf green of early spring runs through strings and confirmations. These are powder pigments, saturated but slightly chalky and matte, never glossy neon, so the color-play reads as dye on cloth.",
    "dark": "The evening after the colors have settled, when faces are stained and the lane glows with the last bonfire and a few lamps. The shell is deep indigo, like cloth after a night in the vat, and text is washed-cotton cream. Turmeric and gulal remain as luminous remnants, smudges of gold and pink on the cursor, selections and active tokens, while leaf green fades into dim intervals. The joy lies in how color survives into darkness as stain and ember rather than flat party lighting.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "April": {
    "meaning": "April — Korea: Cherry blossom spring — soft pink petals, celadon mist, rain-washed sky, quiet ink.",
    "light": "A Korean April when cherry petals loosen over stone walls and the air is pearl-gray with spring rain. The ground is blossom-blush on warm hanji-like paper, text is quiet ink, and petal pink lives in actions and selections without sweetening the whole page. Celadon, that gray-green of glaze seen through water, runs through intervals and strings, and rain-washed sky blue lifts the highlights. Everything is diluted, as pigment on wet paper: soft at the edges and still perfectly legible.",
    "dark": "Hanami at night, petals drifting through lantern light under a fine spring rain. The shell is cool ink-blue with a damp slate undertone, text is as pale as wet paper, and the cursor is a single petal-pink glow. Celadon hushes into intervals like glaze beneath water, and soft sky-blue accents stand for the last light left on the rain. The cool dark keeps pink from turning sugary; it reads as blossom opening in cold air.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "May": {
    "meaning": "May — Netherlands: Tulip season / Koningsdag — canal blue, tulip magenta, royal orange, field green.",
    "light": "Tulip season along a Dutch canal, with Koningsdag orange spilling across bridges and boats. The ground is canal-bright, a washed North Sea light on cool white, with ink-blue text. Tulip magenta carries actions like a bulb-field row seen at the horizon, and royal orange glows in highlights and quotes. Polder field green runs through intervals and strings, the flat wet green after rain. The colors arrive in bands, as the fields do, bold and disciplined rather than blended.",
    "dark": "Evening along the canal, when water doubles every window and tulip color gives way to festival lights. The shell is deep slate-blue, the gray-blue of North Sea dusk, with pale linen text. Magenta and orange become reflected lamplight, cursor and selection pulsing like bunting on dark water, while field green sinks into dim bank-side intervals. Brightness is spent in small warm reflections rather than broad fields.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "June": {
    "meaning": "June — Sweden: Midsommar — birch green, wildflower yellow, lake blue, linen white of the long northern day.",
    "light": "Midsommar's endless day: linen tablecloths, birch trunks, wildflower crowns, and a lake like polished tin. The ground is linen white with the faintest cream, text is a cool lake-gray, and lake blue gives actions their clarity. Birch green, pale and slightly yellow, runs through intervals, while wildflower yellow (buttercup, cloudberry bloom) glows in highlights and quotes. The whole palette feels washed by outdoor light, high and open, with nothing dense in it.",
    "dark": "The white night: the sun just under the horizon, a sky that never fully darkens, deep lake-navy mirroring a pale glow. The shell is violet-tinged navy dusk, text is soft birch-white, and birch green gathers as mist at the margins. Wildflower gold is still awake in the cursor and keywords, because in this night nothing is ever fully put out. Contrast stays gentle and twilight-lit, never pitch black.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "July": {
    "meaning": "July — Greece: Island summer — Aegean blue, whitewashed walls, olive leaf, sun-bleached stone and gold.",
    "light": "An island noon: whitewashed walls that hurt the eyes, blue shutters, a sea so saturated it looks painted. The ground is whitewash with a touch of lime-warm gray, and text is deep sea-ink. Aegean blue, deeper and more mineral than sky blue, carries actions. Silvered olive-leaf green runs through intervals, and sun-bleached stone with gold glows in highlights like light on a dry hillside. Blue and white are the structure; olive and gold are the warmth.",
    "dark": "Island night over a blue-black sea, lamps strung along the quay and whitewash turning pale blue under the moon. The shell is deep sea, text is whitewash-pale, and olive and gold settle onto it as lamplight reflected on water. The cursor is a small gold harbor light, and olive recedes into dry-hill shadow. The mood balances salt-cold darkness against hospitable gold.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "August": {
    "meaning": "August — Italy: Ferragosto — terracotta roofs, olive groves, Adriatic blue, sun-warmed limestone.",
    "light": "Ferragosto at midday, when the village shutters and the sun bakes the roofs. The ground is limestone cream, sun-warmed and slightly dusty, with deep umber-gray text. Terracotta from roof tiles and flowerpots carries actions, olive-grove gray-green fills intervals and strings, and Adriatic blue appears only as an accent, like sea glimpsed at the end of a street. Everything is baked and matte, fresco rather than gloss.",
    "dark": "Ferragosto night, the piazza still warm from the day and tables set out under strings of bulbs. The shell is terracotta-warm umber shadow, like sun-warmed stone after sundown, with pale plaster text. Olive depth sits in the intervals, and Adriatic glow appears in the cursor and accents as the sea beyond the rooftops. Warm and cool stay in contact, so the dark feels inhabited rather than austere.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "September": {
    "meaning": "September — Vietnam: Mid-Autumn Festival — lantern red, moon-cake gold, lotus pink, indigo night sky.",
    "light": "A Vietnamese Mid-Autumn afternoon, with star lanterns being hung and mooncakes boxed. The ground is moon-cream, a warm paper tone, and text is deep indigo-brown. Lantern red gives actions their ceremony, lotus pink glows in highlights and selections, and indigo in the intervals hints at the sky to come. Moon-cake gold is saved for small, precious notes.",
    "dark": "The festival night itself: indigo sky, a full moon, lantern light trembling on water. The shell is deep night-indigo and text is moon-pale. Lantern red and moon-cake gold are the only bright edges, held by the cursor, the active selection and a few keywords, while everything else is submerged. It should feel like a procession of paper lights crossing the dark, rare and warm.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "October": {
    "meaning": "October — Germany: Oktoberfest / autumn harvest — amber beer, hops green, pretzel wood-brown, Bavarian blue.",
    "light": "An Oktoberfest and harvest afternoon: long wooden tables, white-and-blue Bavarian cloth, beer lit gold in the glass. The ground is harvest-cream, like a tablecloth in autumn sun, with warm wood-dark text. Amber carries actions the way beer carries light, hops green fills intervals and strings, and Bavarian lozenge blue gives a crisp, cool edge. Warmth lives in brown and amber, coolness in that one confident blue.",
    "dark": "Festzelt night: lamps and timbered rafters, a deep wood-brown shell like oiled beams, and pale cream text. Amber foam glow lights the cursor and selection, giving the interface a warm center, while hops green and Bavarian blue stay as trim at the edges. This is crowd warmth, not neon. The dark is cozy, with the brown holding steady behind the glow.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "November": {
    "meaning": "November — Canada: Maple autumn / Remembrance — maple crimson, frost gray, evergreen, cream snow-light.",
    "light": "Late autumn in Canada: first snow dusting the fallen maple leaves, a cold bright sky, the quiet of Remembrance Day. The ground is snow-cream cooled slightly toward blue, and text is frost-gray. Maple crimson, deep and a little brown rather than flat red, sets actions and emphasis. Evergreen fills the intervals, and crimson against evergreen and snow reads like a forest edge in November.",
    "dark": "November dusk in the pine woods: spruce shadow, the last maple ember on the ground, a cold sky closing. The shell is pine-black with a blue-gray chill, text is frost-pale, and the cursor is a single maple ember. Evergreen sits deep and low, and crimson stays warm but rare. The mood is quiet and reflective, with warmth rationed.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "December": {
    "meaning": "December — Norway: Jul / polar night — deep night blue, aurora green, candle gold, fresh snow.",
    "light": "Jul in Norway: fresh snow, candles in the windows, the brief blue noon of polar winter. The ground is snow-bright with a cool blue cast, and text is deep night-blue. Candle gold lifts actions like a lit window seen across snow. Aurora green, pale and slightly cold, tints the intervals, and polar blue accents round out the palette. It is clean and spare, and the warmth is always small.",
    "dark": "Polar night: a deep night-blue sky and the aurora drifting green over a snow-lit fjord. The shell is blue-black, text is pale snow, and aurora green runs through intervals and glow. Candle gold is the rare warmth, held by the cursor and a few keywords like candles in far windows. Cold is the ground; warmth is the event.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Brasil": {
    "meaning": "Brasil — lush daylight and canopy night: rainforest greens, beach gold, Atlantic blue, carnival red. Not a flag theme — landscape and festival craft.",
    "light": "Brazil by daylight: rainforest canopy, Atlantic beach sand, and the saturated heat of a tropical afternoon. The ground is a pale sun-bleached shell like beach sand or plaster on a shaded porch, with text in deep bark-green brown. Several rainforest greens (leaf, moss, jungle) carry actions and structure, beach gold lights the highlights, and Atlantic blue edges keep the horizon in view. Carnival is remembered as accent color rather than ground. This is landscape and festival craft, not an emblem.",
    "dark": "Canopy night, insects loud, a green-black shadow thick with leaves and a distant samba somewhere beyond. The shell is deep green-black, and text is pale leaf-light. Carnival red appears as costume and ember in the cursor and keywords, while gold and Atlantic blue are the bright edges, like sequins and water catching a streetlight. The dark is lush and humid, never gray.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Canada": {
    "meaning": "Canada — snow, maple autumn crimson, lake-and-pine blue-green. Long winter dark with brief warm accents.",
    "light": "Canada as snow country: a white winter shell, an autumn maple still burning at the edge, a lake and pine shore beyond. The ground is snow white cooled slightly toward blue, and text is charcoal with a pine undertone. Maple crimson carries actions like a single tree in a gray-green forest, while lake-and-pine blue-green fills intervals and strings. The land is mostly quiet and color is brief, which should make it feel precious.",
    "dark": "Forest night in the north: pine shadow, black-green and still, a lake holding the last cold sky. The shell is deep spruce-dark, text is frost-pale, and the cursor is a maple ember. Lake blue gives a cold glimmer in keywords and intervals. It is a long winter dark with brief warm accents.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "China": {
    "meaning": "China — xuan paper, sumi ink, flower-blue (花青), cinnabar (朱砂). Classical painting materials, not modern neon.",
    "light": "The classical painter's table: xuan paper cream, sumi ink in graded grays, flower-blue (huaqing) wash and cinnabar seal-red. The ground is the warm cream of aged xuan, text is sumi gray with real depth, and flower-blue, a vegetable indigo, softens into intervals and strings like distant mountains. Cinnabar is a mineral red used the way a seal is used, small, deliberate and final, on actions. These are painting materials rather than modern neon, with space left unpainted as part of the composition.",
    "dark": "A night landscape painted on dark silk: deep ink blue-black, indigo mist in the valleys, and pale paper-toned text like moonlit rock. Cinnabar returns as lantern light in a distant pavilion, the cursor and key actions, glowing from within the ink. Flower-blue deepens into mist that lies between layers of the interface. Quiet scrolls, quiet lights.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "German": {
    "meaning": "German — mist gray, oak amber, forest green, Bauhaus-red gravity. Craft in daylight; Black Forest at night.",
    "light": "A German craft atelier in morning mist: gray fog on the river, oak workbenches, a forest at the window. The ground is mist-gray with a clean cool cast, text is graphite, and oak amber warms selections and highlights like varnished wood. Forest green carries actions and structure with the sobriety of good engineering. A trace of Bauhaus red is held back as a point of gravity, never a flood. The craft is precision and honest material.",
    "dark": "Black Forest at night: green-black shadow under spruce, oak warmth glowing through a cabin window, a cold sky above. The shell is deep forest-black with a green undertone, text is pale mist. Oak amber glows in selections and the cursor, and a single Bauhaus-red accent gives gravity to the most important action. Disciplined, dense and quiet.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "India": {
    "meaning": "India — turmeric gold, henna rust, marigold saffron on cream. Spice and ritual dye in sun; monsoon indigo at night.",
    "light": "A spice market and dye yard in full sun: turmeric gold, henna rust, marigold saffron heaped on cream cotton. The ground is warm cream like unbleached cloth, with text in deep henna-brown. Turmeric gold and marigold saffron carry actions and highlights as piles of spice would, while henna rust deepens keywords and borders, the red-brown of hand-painted designs. Colors are ritual dyes rather than pastels, saturated yet earthy, with powder and petal softness.",
    "dark": "Monsoon night: rain on tiled roofs, deep indigo sky, oil lamps glowing in doorways. The shell is indigo like cloth from the dye vat, with text in pale cotton cream. Turmeric and marigold glow as lamp-flame in the cursor and selections, while henna depth sits in the shadows and comments. The warmth is lit from within, a ritual lamp against wet dark.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Italy": {
    "meaning": "Italy — terracotta and olive on marble-warm white with coastal azure. Mediterranean craft, not fashion neon.",
    "light": "A Mediterranean piazza in clear light: marble-warm white, terracotta roofs, olive terraces, and a sliver of coastal azure beyond. The ground is warm marble white, text is soft umber, and terracotta carries actions with the weight of fired clay. Olive green runs through intervals and strings in a hushed, gray-leaf tone, while coastal azure appears as accent, the sea at the end of a street. This is stone and craft, not fashion neon, with warmth coming from the materials themselves.",
    "dark": "Coastal dusk: terracotta walls holding the last heat, olive groves going silver-black, azure lingering in the sky over the water. The shell is warm stone-dark with brown undertone, text is pale plaster. Terracotta embers in the cursor and actions, olive depth sits in the intervals, and azure highlights glow like water at the edge. A warm night, lived-in and unhurried.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Japan": {
    "meaning": "Japan — washi, sumi, ai indigo, beni shrine red, moss and pale sakura. Lacquer evening for dark.",
    "light": "A tatami room in even daylight: washi screens, a scroll of sumi, a bowl of ai-dyed cloth, a shrine gate glimpsed through the garden. The ground is warm washi, text is sumi gray, and ai indigo deepens intervals and keywords like a fabric that has been dipped many times. Beni shrine red is a single bright note on actions, small and exact. Moss green and pale sakura wash soften the edges so the whole feels quiet, balanced and unhurried, with empty space (ma) as part of the design.",
    "dark": "A lacquer evening: urushi-black shell with a faint red-brown warmth, a lantern glowing beni red, a moss garden turning deep green in the shadows. Text is pale washi. The cursor and key actions glow lantern-red as if from a paper lamp, moss green hushes into comments, and ai shadow gathers at the edges. Everything is glossy-deep and quiet, like lacquerware in lamplight.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Russia": {
    "meaning": "Russia — gilt gold, liturgical red, birch white, slate blue over snow. Winter twilight keeps gilt and red luminous.",
    "light": "Winter daylight over a Russian town: gilded domes, liturgical red banners, birch trunks white against slate-blue snow shadow. The ground is birch white with a cool paper tone, text is slate, and gilt gold lights highlights and quotes as church leaf does in low sun. Liturgical red carries actions with a deep, slightly brown weight, not a flat red. Slate blue holds intervals and the long shadows on snow. The effect is heavy, ceremonial and restrained.",
    "dark": "Winter twilight, the sky going deep slate-violet and lamps coming on in snow-heavy streets. The shell is deep slate, text is birch-pale, and gilt and liturgical red glow as luminous accents, the cursor and key actions like candles inside a dark church. Birch white keeps a cold edge. Gold and red are rare enough to feel sacred.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Taiwan": {
    "meaning": "Taiwan — mountain-fog gray-blue, tea-hill green, temple-pillar red, Pacific teal.",
    "light": "Taiwan's mountain air: fog moving across tea terraces, the green of hill plantations, temple pillars red at the end of a lane, and the Pacific teal beyond. The ground is gray-blue mountain-fog, text is deep slate, and tea-hill green runs through intervals and strings like terraces on a slope. Temple-pillar red carries actions with the warmth of painted wood, and Pacific teal accents cool the highlights. The mood is humid, layered and gentle.",
    "dark": "Highland night: a misty blue-gray darkness, tea-green shadow on the slopes, a temple lantern glowing red down the lane. The shell is deep fog-blue, text is pale mist. Temple red appears in the cursor and key actions as lantern light, and coast teal edges suggest the distant sea. Quiet and damp, with warmth showing through the mist.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Thai": {
    "meaning": "Thai — warm stucco cream, saffron robe, lotus pink, jade, gold-leaf. Temple night for dark.",
    "light": "A Thai temple in morning sun: warm stucco-cream walls, monks in saffron robes, lotus pink offered at the altar, jade-green roof tiles, gold leaf pressed onto Buddha and spire. The ground is warm stucco cream, text a dark teak brown, saffron carries actions the way robes carry the eye. Lotus pink glows at highlights, jade cools the intervals, and gold leaf is a fine, deliberate accent. It is vivid but devotional, with color as offering.",
    "dark": "Temple night: lacquer-dark halls, saffron glowing in lamp flame, lotus pink in offered flowers, gold leaf gleaming from shadow. The shell is deep lacquer-black with warm brown, text is pale incense-smoke cream. Saffron shapes the cursor and actions, lotus pink softens selections, and gold on shadow edges the keywords. Reverent, warm and still.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "UK": {
    "meaning": "UK — fog gray, slate, library leather, muted rose. Rainy evening keeps leather warmth and rose in lamplight.",
    "light": "A British afternoon in fog and rain: gray light on slate roofs, a library of leather spines, a muted rose in the garden below. The ground is fog-gray with a cool paper tone, text is deep slate, and library-leather brown warms highlights and borders. Muted rose is a restrained accent for actions, English in its reserve, and slate blue-gray fills intervals. There is no gloss here, only the soft, damp light of a country that likes understatement.",
    "dark": "A rainy evening with the lamp lit: slate depth outside the window, leather-brown warmth within, a rose glowing faintly on the lampshade. The shell is deep slate with a damp blue-gray undertone, text is pale paper. Leather warmth sits in the selections and comments, while rose lamplight is held by the cursor and actions. It is a cozy interior against rain.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Ukraine": {
    "meaning": "Ukraine — open azure and ripe gold — field meets summer sky. Evening field keeps wheat shimmer.",
    "light": "A wheat field under a summer sky: open azure above, ripe gold below, and a thin line of horizon between them. The ground is a warm pale field-cream, text is deep earth-brown, and azure gives actions their clean open clarity. Ripe wheat gold warms highlights and quotes, and the green of field margins sits in the intervals. This is plain, generous landscape color, the sky meeting the grain.",
    "dark": "An evening field: the sky going indigo, wheat still shimmering in the last light, stars beginning. The shell is indigo-dark, text is pale linen. Wheat gold glimmers in the cursor and selections like grain catching the final light, and azure accents linger at the horizon. It is peaceful and wide, with warmth held low.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "USA": {
    "meaning": "USA — prairie sky blue, wheat-field amber, barn red, worn denim. Prairie dusk for dark.",
    "light": "The American prairie at midday: a huge sky blue over wheat-field amber, a barn red against the horizon, a pair of worn denim jeans on a fence. The ground is open sky-washed cream, text is dark denim-ink, and prairie sky blue carries actions with plain, wide-open clarity. Wheat amber warms highlights and quotes, and barn red is a weathered, slightly brown accent used for emphasis. The palette is practical and spacious, with honest wear in it.",
    "dark": "Prairie dusk: the horizon burning amber low over a denim-navy sky, the barn a dark red shape against it. The shell is deep denim-navy, text is pale dust. Barn-red ember sits in the cursor and key actions, and amber horizon glow runs through selections and highlights. The dark is wide and quiet, with all the warmth gathered at the edge of the world.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Viet": {
    "meaning": "Viet — rice-paper cream, lacquer red, bamboo green, river blue-gray. Lantern dusk on delta water.",
    "light": "The Mekong delta by day: rice-paper cream walls, lacquer red on altar and bowl, bamboo groves, a river the blue-gray of wet slate. The ground is warm rice-paper cream, text is dark river-brown, and lacquer red, a deep, glossy red with some brown in it, carries actions. Bamboo green runs through intervals and strings, and river blue-gray cools the borders. The craft is lacquer, paper and water, soft and humid.",
    "dark": "Lantern dusk on delta water: indigo-dark river, lacquer red lanterns doubling in the current, bamboo green going black at the bank. The shell is deep delta indigo, text is pale rice-paper. Lacquer red and warm lantern gold glow in the cursor and selections, mirrored faintly on the water, while bamboo green hushes into comments. Soft light on dark water.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "France": {
    "meaning": "France — limestone cream, slate-blue, vineyard burgundy, Atlantic blue-green. Café stone by day; Atlantic night.",
    "light": "A French provincial street at café hour: pale limestone walls, slate-blue shutters, vineyard burgundy in a glass, the Atlantic's blue-green at the end of the road. The ground is limestone cream, text is slate-blue and softly gray, and vineyard burgundy gives actions the depth of wine. Atlantic blue-green accents cool the highlights and intervals. It is a palette of stone, wine and sea, refined and unforced.",
    "dark": "Atlantic night: deep slate-blue shell, the limestone gone pale in lamplight, a glass of burgundy on a zinc bar. Text is limestone-pale. Burgundy ember carries the cursor and actions, and cool blue accents recall water beyond the harbor wall. Dark, composed and a little melancholy.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Mexico": {
    "meaning": "Mexico — adobe cream, earthen brown, chile-red, agave green under highland light.",
    "light": "Highland Mexico under strong light: adobe-cream walls, earthen brown pots, chiles drying red, agave green on the hillside. The ground is adobe cream, text is earthen brown, and chile red carries actions with fire and warmth. Agave green, a cool gray-blue green, sits in intervals and strings as relief against the heat. Colors are clay, fruit and plant, saturated by sun rather than by synthetics.",
    "dark": "Desert night: warm umber shell like baked clay after sunset, cream text, stars thick above the highland. Chile ember glows in the cursor and key actions, and agave green glows softly against the dark clay in intervals. The warmth is held in earth and fire, with cool green as quiet relief.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Korea": {
    "meaning": "Korea — hanji cream, ink-gray, dancheong red, celadon green. Night porcelain for dark.",
    "light": "A Korean hanok courtyard in morning light: hanji paper doors, ink-gray roof tiles, dancheong painted eaves in red and green, a celadon vase on the shelf. The ground is warm hanji cream, text is ink-gray, and dancheong red (painted red, slightly warm) carries actions. Celadon green, a gray jade glaze, fills intervals and strings with a soft translucent calm. Color is paint on timber and glaze on clay, balanced and exact.",
    "dark": "Night porcelain: deep ink shell like the dark of a hanok at night, paper-pale text like light through a door screen. Dancheong ember glows in the cursor and key actions, like painted eaves caught by a lantern, and celadon mist gathers in accents and intervals. The glaze quality gives the dark a depth that seems to shine from within.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Arab": {
    "meaning": "Arab — desert-sand cream, copper-umber, indigo, copper lantern. Souk daylight; indigo night.",
    "light": "A souk in the morning: desert-sand cream walls, copper pots in the light, indigo-dyed cloth hung in an arcade. The ground is warm sand-cream, text is copper-umber, and copper carries actions with a soft metal glow. Indigo gives intervals and keywords a cool depth, like cloth hung in shade. The palette follows the geometry of the craft: material, warmth and shade in balance.",
    "dark": "Indigo night in the desert city: a deep indigo shell, sand-pale text, copper lanterns glowing in the alleys. Copper lantern light carries the cursor and actions, and cool blue accents recall tilework in moonlight. The dark is rich, warm at its centers and cool at its edges.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Indonesia": {
    "meaning": "Indonesia — batik cream, clove brown, tropical green, warm spice red. Canopy night for dark.",
    "light": "A Javanese courtyard in tropical light: batik cream cloth, clove-brown wood, banana-leaf green, spice red from a market sack. The ground is batik cream, text is clove brown, and warm spice red carries actions. Tropical green fills intervals and strings, a wet, deep leaf green rather than a pale one. The patterning of wax resist and dye gives the whole scheme a layered, hand-made warmth.",
    "dark": "Canopy night in the islands: a deep jungle shell, cream text like batik under a lamp, the dark thick with leaf and humidity. Spice-red ember glows in the cursor and key actions, and tropical green glows softly in accents and intervals. It is warm, humid and densely layered.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Turkey": {
    "meaning": "Turkey — Anatolian cream, Bosphorus slate, Iznik blue, carmine. Bosphorus night for dark.",
    "light": "An Anatolian morning above the Bosphorus: cream limestone, slate water, Iznik tile blue, and carmine from a carpet or a pomegranate. The ground is Anatolian cream, text is Bosphorus slate, and Iznik blue (a cobalt-turquoise) accents highlights and intervals with the clarity of glaze. Carmine carries actions with a rich, slightly cool red. The palette is tile, wool and water, formal and warm.",
    "dark": "Bosphorus night: a deep blue-slate shell, lights from the far shore reflecting on black water, text pale as moonlit stone. Carmine ember glows in the cursor and actions like a lamp in a window, and Iznik glow gathers in accents. The cool dark gives the red a jewel-like depth.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Greece": {
    "meaning": "Greece — marble white, Aegean blue, olive green. Aegean night for dark.",
    "light": "A Greek hill village in noon sun: marble-white steps, Aegean blue doors, olive trees silvering in the wind. The ground is marble white, text is deep sea-ink, and Aegean blue carries actions with a clear, mineral depth. Olive green, gray and soft, accents intervals and strings. White, blue and leaf-green are the whole structure, reduced to the essentials of light on stone.",
    "dark": "Aegean night: a deep sea shell, marble-pale text like moonlit steps, the olive grove black on the slope. Olive and blue glow in the cursor and selections as lamplight on water. The dark is cool at the edges and clear at the center.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Philippines": {
    "meaning": "Philippines — mango cream, sea blue, warm coral, bamboo green. Island night for dark.",
    "light": "A tropical island morning: mango-cream sand and shell, a sea blue clear to the floor, warm coral at the water's edge, bamboo green in the groves. The ground is mango cream, text is deep sea-ink, and warm coral carries actions. Sea blue accents cool highlights and intervals, and bamboo green runs through strings. It is a bright, hospitable color scheme from sun, shell and water.",
    "dark": "Island night: a deep sea-dark shell, mango-pale text, the sky full of stars and a bonfire on the sand. Coral ember glows in the cursor and key actions like fire on the beach, and cool sea tones sit in the margins. The dark is warm and soft, never harsh.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  },
  "Mangosteen": {
    "meaning": "Mangosteen / 山竹 — deep purple rind, snow-white flesh, soft pink-red arils. Daylight fruit cut (light only).",
    "light": "Mangosteen is the fruit cut open in daylight: a snow-white flesh ground that feels cool and juicy, rind purple as the deep saturated anchor, soft pink-red aril tones in the intervals, a pearl glow like the sheen on segments, and a cool purple-brown for text that echoes the skin. Contrast is the story — deep purple against near-white — but softened by pink so it never turns harsh. The scheme is refined, tropical, and delicate. Designers should lean into the white-and-purple pairing with pink as the soft bridge, and refuse neon magenta, gray-lilac washes, and a white that goes stark.",
    "dark": null,
    "note": null,
    "schemes": {
      "light": true,
      "dark": false
    }
  },
  "Knit": {
    "meaning": "Knit / 针织手作 — wool yarn, wooden needles, heather stitch. Soft studio daylight and lamp-lit yarn night.",
    "light": "Knit daylight is a craft table by the window: an oatmeal-wool ground with the faint tooth of fiber, yarn-terracotta as the warm working color, heather-sage in the intervals like flecked stitches, needle-wood glow as pale honey, and soft charcoal text like dark wool rather than ink. Colors are matte, textured, and slightly mottled — never glossy, never pure. The palette feels handmade, with warmth that comes from natural fiber and wood. Designers should lean into oatmeal, terracotta, and heather as a family of yarns, and refuse glossy brights, stark white, and hard black.",
    "dark": "Knit night is yarn under a reading lamp: a deep charcoal-wool shell that holds its texture in shadow, soft yarn-coral at the cursor as a skein catching lamplight, heather mist in the intervals, and warm wood glow like a pair of needles on the arm of a chair. The dark is cozy rather than cold, and the coral stays soft so the whole surface feels hand-spun. It is the same handmade warmth, tucked into evening. Designers should lean into woolly charcoal with coral and wood-warm light, and refuse sleek black, neon, and any cold gray that dissolves the fiber.",
    "note": null,
    "schemes": {
      "light": true,
      "dark": true
    }
  }
};
