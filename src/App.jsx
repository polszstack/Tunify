import React, { useEffect, useRef, useState } from "react";

const SONGS = [
  { title: "I Want to Hold Your Hand", artist: "The Beatles", categories: ["pop", "rock", "60s"] },
  { title: "Respect", artist: "Aretha Franklin", categories: ["rnb", "classics", "pop", "60s"] },
  { title: "Purple Haze", artist: "Jimi Hendrix", categories: ["rock", "60s"] },
  { title: "All You Need Is Love", artist: "The Beatles", categories: ["pop", "rock", "60s"] },
  { title: "Light My Fire", artist: "The Doors", categories: ["rock", "60s"] },
  { title: "I Heard It Through the Grapevine", artist: "Marvin Gaye", categories: ["rnb", "pop", "60s"] },
  { title: "Oh! Darlin'", artist: "The Beatles", categories: ["rock", "pop", "60s"] },
  { title: "Crimson and Clover", artist: "Tommy James & the Shondells", categories: ["rock", "pop", "60s"] },
  { title: "We Are the Champions", artist: "Queen", categories: ["rock", "classics", "70s"] },
  { title: "Layla", artist: "Derek and the Dominos", categories: ["rock", "70s"] },
  { title: "Free Bird", artist: "Lynyrd Skynyrd", categories: ["rock", "70s"] },
  { title: "I Will Survive", artist: "Gloria Gaynor", categories: ["rnb", "dance", "70s"] },
  { title: "Knockin' on Heaven's Door", artist: "Guns N' Roses", categories: ["rock", "70s"] },
  { title: "Le Freak", artist: "Chic", categories: ["dance", "rnb", "70s"] },
  { title: "Lost in Love", artist: "Air Supply", categories: ["pop", "70s"] },
  { title: "Thriller", artist: "Michael Jackson", categories: ["pop", "rnb", "dance", "80s"] },
  { title: "Beat It", artist: "Michael Jackson", categories: ["pop", "rock", "80s"] },
  { title: "I Wanna Dance with Somebody", artist: "Whitney Houston", categories: ["pop", "rnb", "dance", "80s"] },
  { title: "Girls Just Want to Have Fun", artist: "Cyndi Lauper", categories: ["pop", "dance", "80s"] },
  { title: "Livin' on a Prayer", artist: "Bon Jovi", categories: ["rock", "pop", "80s"] },
  { title: "Purple Rain", artist: "Prince", categories: ["rnb", "pop", "rock", "80s"] },
  { title: "When Doves Cry", artist: "Prince", categories: ["rnb", "pop", "80s"] },
  { title: "Sweet Child o' Mine", artist: "Guns N' Roses", categories: ["rock", "80s"] },
  { title: "Nothing's Gonna Stop Us Now", artist: "Starship", categories: ["rock", "pop", "80s"] },
  { title: "I Will Always Love You", artist: "Whitney Houston", categories: ["rnb", "pop", "soundtracks", "90s"] },
  { title: "I Want It That Way", artist: "Backstreet Boys", categories: ["pop", "rnb", "90s"] },
  { title: "Wannabe", artist: "Spice Girls", categories: ["pop", "dance", "90s"] },
  { title: "Gangsta's Paradise", artist: "Coolio", categories: ["rnb", "pop", "90s"] },
  { title: "Killing Me Softly", artist: "Fugees", categories: ["rnb", "pop", "90s"] },
  { title: "Nothing Compares 2 U", artist: "Sinéad O'Connor", categories: ["pop", "rock", "90s"] },
  { title: "Closing Time", artist: "Semisonic", categories: ["rock", "pop", "90s"] },
  { title: "How You Remind Me", artist: "Nickelback", categories: ["rock", "pop", "2000s"] },
  { title: "Yellow", artist: "Coldplay", categories: ["rock", "pop", "2000s"] },
  { title: "Hanging by a Moment", artist: "Lifehouse", categories: ["rock", "pop", "2000s"] },
  { title: "Hips Don't Lie", artist: "Shakira", categories: ["pop", "dance", "rnb", "2000s"] },
  { title: "Whenever, Wherever", artist: "Shakira", categories: ["pop", "dance", "2000s"] },
  { title: "Beautiful", artist: "Christina Aguilera", categories: ["pop", "rnb", "2000s"] },
  { title: "Since U Been Gone", artist: "Kelly Clarkson", categories: ["pop", "rock", "2000s"] },
  { title: "Because of You", artist: "Kelly Clarkson", categories: ["pop", "rnb", "2000s"] },
  { title: "Numb", artist: "Linkin Park", categories: ["rock", "2000s"] },
  { title: "Bring Me to Life", artist: "Evanescence", categories: ["rock", "2000s"] },
  { title: "Can't Get You out of My Head", artist: "Kylie Minogue", categories: ["pop", "dance", "2000s"] },
  { title: "Heaven", artist: "Bryan Adams", categories: ["rock", "pop", "2000s"] },
  { title: "Counting Stars", artist: "OneRepublic", categories: ["pop", "rock", "2010s"] },
  { title: "Take Me to Church", artist: "Hozier", categories: ["rock", "indie", "2010s"] },
  { title: "Someone You Loved", artist: "Lewis Capaldi", categories: ["pop", "2010s"] },
  { title: "Perfect", artist: "Ed Sheeran", categories: ["pop", "rnb", "2010s"] },
  { title: "Senorita", artist: "Shawn Mendes", categories: ["pop", "rnb", "2010s"] },
  { title: "Old Town Road", artist: "Lil Nas X", categories: ["pop", "rnb", "2010s"] },
  { title: "Despacito", artist: "Luis Fonsi", categories: ["pop", "dance", "2010s"] },
  { title: "Thinking Out Loud", artist: "Ed Sheeran", categories: ["pop", "rnb", "2010s"] },
  { title: "Cheap Thrills", artist: "Sia", categories: ["pop", "dance", "2010s"] },
  { title: "Roar", artist: "Katy Perry", categories: ["pop", "2010s"] },
  { title: "All of Me", artist: "John Legend", categories: ["rnb", "pop", "2010s"] },
  { title: "That's What I Like", artist: "Bruno Mars", categories: ["rnb", "pop", "2010s"] },
  { title: "Stay", artist: "Rihanna", categories: ["rnb", "pop", "2010s"] },
  { title: "We Found Love", artist: "Rihanna", categories: ["pop", "dance", "2010s"] },
  { title: "Dance Monkey", artist: "Tones And I", categories: ["pop", "indie", "2010s"] },
  { title: "Watermelon Sugar", artist: "Harry Styles", categories: ["pop", "rock", "2020s"] },
  { title: "Heat Waves", artist: "Glass Animals", categories: ["indie", "pop", "2020s"] },
  { title: "Stay", artist: "The Kid LAROI", categories: ["pop", "rnb", "2020s"] },
  { title: "Save Your Tears", artist: "The Weeknd", categories: ["pop", "rnb", "2020s"] },
  { title: "Anti-Hero", artist: "Taylor Swift", categories: ["pop", "2020s"] },
  { title: "Bad Habit", artist: "Steve Lacy", categories: ["rnb", "pop", "2020s"] },
  { title: "Espresso", artist: "Sabrina Carpenter", categories: ["pop", "dance", "2020s"] },
  { title: "APT.", artist: "ROSÉ", categories: ["pop", "rock", "2020s"] },
  { title: "Die With A Smile", artist: "Lady Gaga", categories: ["pop", "rnb", "2020s"] },
  { title: "Seven", artist: "Jungkook", categories: ["pop", "rnb", "2020s"] },
  { title: "Dynamite", artist: "BTS", categories: ["pop", "dance", "2020s"] },
  { title: "Butter", artist: "BTS", categories: ["pop", "dance", "2020s"] },
  { title: "Blinding Lights", artist: "The Weeknd", categories: ["pop", "dance", "2010s"] },
  { title: "Bad Guy", artist: "Billie Eilish", categories: ["pop", "rnb", "2010s"] },
  { title: "Shape of You", artist: "Ed Sheeran", categories: ["pop", "dance", "2010s"] },
  { title: "Take On Me", artist: "a-ha", categories: ["pop", "80s"] },
  { title: "Dancing Queen", artist: "ABBA", categories: ["pop", "dance", "70s"] },
  { title: "A Thousand Years", artist: "Christina Perri", categories: ["pop", "soundtracks", "2010s"] },
  { title: "Viva La Vida", artist: "Coldplay", categories: ["pop", "rock", "2000s"] },
  { title: "Rolling in the Deep", artist: "Adele", categories: ["pop", "rnb", "2010s"] },
  { title: "Can't Help Falling in Love", artist: "Elvis Presley", categories: ["classics", "pop", "60s"] },
  { title: "Sweet Dreams (Are Made of This)", artist: "Eurythmics", categories: ["pop", "dance", "80s"] },
  { title: "Billie Jean", artist: "Michael Jackson", categories: ["pop", "rnb", "80s"] },
  { title: "Somewhere Only We Know", artist: "Keane", categories: ["rock", "indie", "2000s"] },
  { title: "Wonderwall", artist: "Oasis", categories: ["rock", "indie", "90s"] },
  { title: "Hallelujah", artist: "Leonard Cohen", categories: ["classics", "rock", "80s"] },
  { title: "Levitating", artist: "Dua Lipa", categories: ["pop", "dance", "2020s"] },
  { title: "Hotel California", artist: "Eagles", categories: ["rock", "classics", "70s"] },
  { title: "Hey Jude", artist: "The Beatles", categories: ["classics", "pop", "60s"] },
  { title: "Stand By Me", artist: "Ben E. King", categories: ["classics", "rnb", "60s"] },
  { title: "Bohemian Rhapsody", artist: "Queen", categories: ["classics", "rock", "70s"] },
  { title: "Dreams", artist: "Fleetwood Mac", categories: ["rock", "indie", "70s"] },
  { title: "Stayin' Alive", artist: "Bee Gees", categories: ["dance", "classics", "70s"] },
  { title: "Every Breath You Take", artist: "The Police", categories: ["pop", "rock", "80s"] },
  { title: "Africa", artist: "Toto", categories: ["pop", "rock", "80s"] },
  { title: "Like a Prayer", artist: "Madonna", categories: ["pop", "dance", "80s"] },
  { title: "Smells Like Teen Spirit", artist: "Nirvana", categories: ["rock", "indie", "90s"] },
  { title: "...Baby One More Time", artist: "Britney Spears", categories: ["pop", "dance", "90s"] },
  { title: "My Heart Will Go On", artist: "Celine Dion", categories: ["pop", "soundtracks", "90s"] },
  { title: "No Scrubs", artist: "TLC", categories: ["pop", "rnb", "90s"] },
  { title: "The Scientist", artist: "Coldplay", categories: ["rock", "indie", "2000s"] },
  { title: "Mr. Brightside", artist: "The Killers", categories: ["rock", "indie", "2000s"] },
  { title: "Crazy in Love", artist: "Beyonce", categories: ["pop", "rnb", "2000s"] },
  { title: "Umbrella", artist: "Rihanna", categories: ["pop", "rnb", "2000s"] },
  { title: "Radioactive", artist: "Imagine Dragons", categories: ["rock", "pop", "2010s"] },
  { title: "Get Lucky", artist: "Daft Punk", categories: ["pop", "dance", "2010s"] },
  { title: "Uptown Funk", artist: "Mark Ronson", categories: ["pop", "dance", "2010s"] },
  { title: "Shake It Off", artist: "Taylor Swift", categories: ["pop", "dance", "2010s"] },
  { title: "Let It Go", artist: "Idina Menzel", categories: ["pop", "soundtracks", "2010s"] },
  { title: "Happy", artist: "Pharrell Williams", categories: ["pop", "dance", "soundtracks", "2010s"] },
  { title: "Don't Start Now", artist: "Dua Lipa", categories: ["pop", "dance", "2010s"] },
  { title: "As It Was", artist: "Harry Styles", categories: ["pop", "dance", "2020s"] },
  { title: "drivers license", artist: "Olivia Rodrigo", categories: ["pop", "2020s"] },
  { title: "Flowers", artist: "Miley Cyrus", categories: ["pop", "dance", "2020s"] },
  { title: "good 4 u", artist: "Olivia Rodrigo", categories: ["pop", "rock", "2020s"] },
  { title: "Birds of a Feather", artist: "Billie Eilish", categories: ["pop", "2020s"] },
  { title: "Huling El Bimbo", artist: "Eraserheads", categories: ["opm", "rock", "indie", "90s"] },
  { title: "With a Smile", artist: "Eraserheads", categories: ["opm", "pop", "rock", "90s"] },
  { title: "214", artist: "Rivermaya", categories: ["opm", "rock", "90s"] },
  { title: "Tadhana", artist: "Up Dharma Down", categories: ["opm", "pop", "indie", "2010s"] },
  { title: "Buwan", artist: "Juan Karlos", categories: ["opm", "rock", "2010s"] },
  { title: "Kathang Isip", artist: "Ben&Ben", categories: ["opm", "pop", "indie", "2010s"] },
  { title: "Mundo", artist: "IV of Spades", categories: ["opm", "pop", "indie", "2010s"] },
  { title: "Raining in Manila", artist: "Lola Amour", categories: ["opm", "pop", "2020s"] },
  { title: "Pasilyo", artist: "SunKissed Lola", categories: ["opm", "pop", "2020s"] },
  { title: "The Day You Said Goodnight", artist: "Hale", categories: ["opm", "pop", "rock", "2000s"] },
  { title: "Migraine", artist: "Moonstar88", categories: ["opm", "rock", "2000s"] },
  { title: "Beer", artist: "Itchyworms", categories: ["opm", "rock", "2000s"] },
  { title: "Anak", artist: "Freddie Aguilar", categories: ["opm", "classics", "70s"] },
  { title: "Forevermore", artist: "Side A", categories: ["opm", "pop", "90s"] },
  { title: "Sana Maulit Muli", artist: "Gary Valenciano", categories: ["opm", "pop", "90s"] },
  { title: "Kisapmata", artist: "Rivermaya", categories: ["opm", "rock", "90s"] },
  { title: "Elesi", artist: "Rivermaya", categories: ["opm", "rock", "indie", "90s"] },
  { title: "Balisong", artist: "Rivermaya", categories: ["opm", "rock", "90s"] },
  { title: "You'll Be Safe Here", artist: "Rico Blanco", categories: ["opm", "pop", "rock", "2000s"] },
  { title: "Narda", artist: "Kamikazee", categories: ["opm", "rock", "2000s"] },
  { title: "Torete", artist: "Moonstar88", categories: ["opm", "pop", "rock", "2000s"] },
  { title: "Sundo", artist: "Imago", categories: ["opm", "rock", "indie", "2000s"] },
  { title: "Akap", artist: "Imago", categories: ["opm", "pop", "indie", "2000s"] },
  { title: "Jopay", artist: "Mayonnaise", categories: ["opm", "rock", "2000s"] },
  { title: "Harana", artist: "Parokya ni Edgar", categories: ["opm", "pop", "90s"] },
  { title: "Your Song", artist: "Parokya ni Edgar", categories: ["opm", "pop", "90s"] },
  { title: "Gitara", artist: "Parokya ni Edgar", categories: ["opm", "pop", "rock", "90s"] },
  { title: "Pare Ko", artist: "Eraserheads", categories: ["opm", "rock", "90s"] },
  { title: "Magasin", artist: "Eraserheads", categories: ["opm", "rock", "90s"] },
  { title: "Alapaap", artist: "Eraserheads", categories: ["opm", "rock", "90s"] },
  { title: "Ligaya", artist: "Eraserheads", categories: ["opm", "pop", "rock", "90s"] },
  { title: "Burnout", artist: "Sugarfree", categories: ["opm", "rock", "indie", "2000s"] },
  { title: "Mariposa", artist: "Sugarfree", categories: ["opm", "rock", "indie", "2000s"] },
  { title: "Araw-Araw", artist: "Ben&Ben", categories: ["opm", "pop", "indie", "2010s"] },
  { title: "Maybe The Night", artist: "Ben&Ben", categories: ["opm", "pop", "2010s"] },
  { title: "Leaves", artist: "Ben&Ben", categories: ["opm", "pop", "indie", "2010s"] },
  { title: "Dumaloy", artist: "SUD", categories: ["opm", "pop", "indie", "2020s"] },
  { title: "Ikaw at Ako", artist: "Johnoy Danao", categories: ["opm", "pop", "indie", "2010s"] },
  { title: "Di Na Muli", artist: "Itchyworms", categories: ["opm", "rock", "2010s"] },
  { title: "Akin Ka Na Lang", artist: "Itchyworms", categories: ["opm", "rock", "2000s"] },
  { title: "Halik", artist: "Aegis", categories: ["opm", "pop", "90s"] },
  { title: "Basang-Basa sa Ulan", artist: "Aegis", categories: ["opm", "pop", "90s"] },
  { title: "Tingin", artist: "Cup of Joe", categories: ["opm", "pop", "2020s"] },
  { title: "Estranghero", artist: "Cup of Joe", categories: ["opm", "pop", "2020s"] },
  { title: "Multo", artist: "Cup of Joe", categories: ["opm", "pop", "2020s"] },
  { title: "Pasensya Na", artist: "Cueshe", categories: ["opm", "pop", "rock", "2000s"] },
  { title: "Stay", artist: "Cueshe", categories: ["opm", "pop", "rock", "2000s"] },
  { title: "Gento", artist: "SB19", categories: ["opm", "pop", "2020s"] },
  { title: "Mapa", artist: "SB19", categories: ["opm", "pop", "2020s"] },
  { title: "Hanggang Sa Huli", artist: "SB19", categories: ["opm", "pop", "2010s"] },
  { title: "Pantropiko", artist: "BINI", categories: ["opm", "pop", "2020s"] },
  { title: "Salamin, Salamin", artist: "BINI", categories: ["opm", "pop", "2020s"] },
  { title: "Lagi", artist: "BINI", categories: ["opm", "pop", "2020s"] },
  { title: "No Ordinary Love", artist: "Sade", categories: ["rnb", "90s"] },
  { title: "If I Ain't Got You", artist: "Alicia Keys", categories: ["rnb", "pop", "2000s"] },
  { title: "Fallin'", artist: "Alicia Keys", categories: ["rnb", "pop", "2000s"] },
  { title: "Un-Break My Heart", artist: "Toni Braxton", categories: ["rnb", "pop", "90s"] },
  { title: "Say My Name", artist: "Destiny's Child", categories: ["rnb", "pop", "dance", "90s"] },
  { title: "End of the Road", artist: "Boyz II Men", categories: ["rnb", "pop", "90s"] },
  { title: "Adorn", artist: "Miguel", categories: ["rnb", "pop", "2010s"] },
  { title: "No One", artist: "Alicia Keys", categories: ["rnb", "pop", "2000s"] },
  { title: "I Want You Back", artist: "Jackson 5", categories: ["rnb", "pop", "dance", "classics", "60s"] },
  { title: "Let's Get It On", artist: "Marvin Gaye", categories: ["rnb", "classics", "70s"] },
  { title: "Kiss of Life", artist: "Sade", categories: ["rnb", "pop", "90s"] },
  { title: "Can We Talk", artist: "Tevin Campbell", categories: ["rnb", "pop", "90s"] },
  { title: "Waterfalls", artist: "TLC", categories: ["rnb", "pop", "90s"] },
  { title: "If You Had My Love", artist: "Jennifer Lopez", categories: ["rnb", "pop", "dance", "90s"] },
  { title: "My Boo", artist: "Usher", categories: ["rnb", "pop", "2000s"] },
  { title: "Dilemma", artist: "Nelly", categories: ["rnb", "pop", "2000s"] },
  { title: "Pumped Up Kicks", artist: "Foster the People", categories: ["indie", "rock", "pop", "2010s"] },
  { title: "Riptide", artist: "Vance Joy", categories: ["indie", "pop", "2010s"] },
  { title: "Ho Hey", artist: "The Lumineers", categories: ["indie", "pop", "2010s"] },
  { title: "Little Talks", artist: "Of Monsters and Men", categories: ["indie", "pop", "2010s"] },
  { title: "Sweater Weather", artist: "The Neighbourhood", categories: ["indie", "pop", "2010s"] },
  { title: "Somebody That I Used to Know", artist: "Gotye", categories: ["indie", "pop", "2010s"] },
  { title: "Electric Feel", artist: "MGMT", categories: ["indie", "rock", "2000s"] },
  { title: "Take Me Out", artist: "Franz Ferdinand", categories: ["indie", "rock", "2000s"] },
  { title: "Dog Days Are Over", artist: "Florence + The Machine", categories: ["indie", "rock", "2000s"] },
  { title: "Stolen Dance", artist: "Milky Chance", categories: ["indie", "pop", "2010s"] },
  { title: "Home", artist: "Edward Sharpe & The Magnetic Zeros", categories: ["indie", "pop", "2000s"] },
  { title: "1901", artist: "Phoenix", categories: ["indie", "rock", "2000s"] },
  { title: "City of Stars", artist: "Ryan Gosling", categories: ["soundtracks", "pop", "2010s"] },
  { title: "Can You Feel the Love Tonight", artist: "Elton John", categories: ["soundtracks", "pop", "90s"] },
  { title: "Circle of Life", artist: "Elton John", categories: ["soundtracks", "pop", "90s"] },
  { title: "How Far I'll Go", artist: "Auli'i Cravalho", categories: ["soundtracks", "pop", "2010s"] },
  { title: "You're Welcome", artist: "Dwayne Johnson", categories: ["soundtracks", "pop", "2010s"] },
  { title: "Never Enough", artist: "Loren Allred", categories: ["soundtracks", "pop", "2010s"] },
  { title: "Rewrite the Stars", artist: "Zac Efron", categories: ["soundtracks", "pop", "2010s"] },
  { title: "Speechless", artist: "Naomi Scott", categories: ["soundtracks", "pop", "2010s"] },
  { title: "Eye of the Tiger", artist: "Survivor", categories: ["soundtracks", "rock", "80s"] },
  { title: "Don't You (Forget About Me)", artist: "Simple Minds", categories: ["soundtracks", "pop", "80s"] },
  { title: "Footloose", artist: "Kenny Loggins", categories: ["soundtracks", "pop", "dance", "80s"] },
  { title: "Take My Breath Away", artist: "Berlin", categories: ["soundtracks", "pop", "80s"] },
  { title: "Imagine", artist: "John Lennon", categories: ["classics", "pop", "70s"] },
  { title: "Lean on Me", artist: "Bill Withers", categories: ["classics", "rnb", "70s"] },
  { title: "What a Wonderful World", artist: "Louis Armstrong", categories: ["classics", "60s"] },
  { title: "My Girl", artist: "The Temptations", categories: ["classics", "rnb", "60s"] },
  { title: "At Last", artist: "Etta James", categories: ["classics", "rnb", "60s"] },
  { title: "Can't Take My Eyes Off You", artist: "Frankie Valli", categories: ["classics", "pop", "60s"] },
  { title: "The Way You Look Tonight", artist: "Frank Sinatra", categories: ["classics", "60s"] },
  { title: "Unchained Melody", artist: "The Righteous Brothers", categories: ["classics", "soundtracks", "60s"] },
  { title: "Ain't No Mountain High Enough", artist: "Marvin Gaye", categories: ["classics", "rnb", "pop", "60s"] },
  { title: "Yesterday", artist: "The Beatles", categories: ["classics", "pop", "60s"] },
  { title: "Rhythm Is a Dancer", artist: "Snap!", categories: ["dance", "pop", "90s"] },
  { title: "What Is Love", artist: "Haddaway", categories: ["dance", "pop", "90s"] },
  { title: "Around the World", artist: "Daft Punk", categories: ["dance", "90s"] },
  { title: "The Rhythm of the Night", artist: "Corona", categories: ["dance", "pop", "90s"] },
  { title: "Toxic", artist: "Britney Spears", categories: ["dance", "pop", "2000s"] },
  { title: "Hung Up", artist: "Madonna", categories: ["dance", "pop", "2000s"] },
  { title: "Rather Be", artist: "Clean Bandit", categories: ["dance", "pop", "2010s"] },
  { title: "Wake Me Up", artist: "Avicii", categories: ["dance", "pop", "2010s"] },
  { title: "One More Time", artist: "Daft Punk", categories: ["dance", "pop", "2000s"] },
  { title: "Party Rock Anthem", artist: "LMFAO", categories: ["dance", "pop", "2010s"] },
  { title: "Don't You Worry Child", artist: "Swedish House Mafia", categories: ["dance", "pop", "2010s"] },
  { title: "Complicated", artist: "Avril Lavigne", categories: ["pop", "rock", "2000s"] },
  { title: "Use Somebody", artist: "Kings of Leon", categories: ["rock", "pop", "2000s"] },
  { title: "Mr. Jones", artist: "Counting Crows", categories: ["rock", "pop", "90s"] },
  { title: "Hey Ya!", artist: "OutKast", categories: ["pop", "dance", "rnb", "2000s"] },
  { title: "Everybody (Backstreet's Back)", artist: "Backstreet Boys", categories: ["pop", "dance", "90s"] },
  { title: "Natutulog Ba Ang Diyos", artist: "Gary Valenciano", categories: ["opm"] },
  { title: "Ayoko Na Sana", artist: "Ariel Rivera", categories: ["opm"] },
  { title: "Ako Ang Nasawi, Ako Ang Nagwagi", artist: "Dulce", categories: ["opm"] },
  { title: "Kastilyong Buhangin", artist: "Dulce", categories: ["opm"] },
  { title: "Paano", artist: "Dulce", categories: ["opm"] },
  { title: "Dito Ba?", artist: "Kuh Ledesma", categories: ["opm"] },
  { title: "Matud Nila", artist: "Pilita Corrales", categories: ["opm"] },
  { title: "Ikaw Ang Lahat Sa Akin", artist: "Martin Nievera", categories: ["opm"] },
  { title: "Ngayon at Kailanman", artist: "Basil Valdez", categories: ["opm"] },
  { title: "Kung Ako'y Iiwan Mo", artist: "Basil Valdez", categories: ["opm"] },
  { title: "Sana Kahit Minsan", artist: "Lani Misalucha", categories: ["opm"] },
  { title: "Kailangan Ko'y Ikaw", artist: "Regine Velasquez", categories: ["opm"] },
  { title: "Pagdating Ng Panahon", artist: "Aiza Seguerra", categories: ["opm"] },
  { title: "Kahit Konting Pagtingin", artist: "Ric Segreto", categories: ["opm"] },
  { title: "Maging Sino Ka Man", artist: "Rey Valera", categories: ["opm"] },
  { title: "Iisa Pa Lamang", artist: "Marco Sison", categories: ["opm"] },
  { title: "Kapantay Ay Langit", artist: "Janno Gibbs", categories: ["opm"] },
  { title: "Tuloy Pa Rin", artist: "Neocolours", categories: ["opm"] },
  { title: "Pagbigyang Muli", artist: "Erik Santos", categories: ["opm"] },
  { title: "Ipagpatawad Mo", artist: "VST & Company", categories: ["opm"] },
  { title: "Nandito Ako", artist: "Nyoy Volante", categories: ["opm"] },
  { title: "Mahal Ko O Mahal Ako", artist: "KZ Tandingan", categories: ["opm"] },
  { title: "Hanggang Sa Dulo Ng Walang Hanggan", artist: "Eddie Peregrina", categories: ["opm"] },
  { title: "Kumusta Ka", artist: "Rey Valera", categories: ["opm"] },
  { title: "Balatkayo", artist: "Anthony Castelo", categories: ["opm"] },
  { title: "Nanghihinayang", artist: "Jeremiah", categories: ["opm"] },
  { title: "Kung Ako Na Lang Sana", artist: "Bituin Escalante", categories: ["opm"] },
  { title: "Dahil Mahal Na Mahal Kita", artist: "Roselle Nava", categories: ["opm"] },
  { title: "Ibigay Mo Na", artist: "Jessa Zaragoza", categories: ["opm"] },
  { title: "Para Lang Sa'Yo", artist: "Aiza Seguerra", categories: ["opm"] },
  { title: "Muntik Na Kitang Minahal", artist: "The Company", categories: ["opm"] },
  { title: "Minsan Pa", artist: "The Company", categories: ["opm"] },
  { title: "Dahil Tanging Ikaw", artist: "Jaya", categories: ["opm"] },
  { title: "Wala Na Bang Pag-Ibig", artist: "Jaya", categories: ["opm"] },
  { title: "Huwag Mo Nang Itanong", artist: "Eraserheads", categories: ["opm"] },
  { title: "Tuwing Umuulan At Kapiling Ka", artist: "Eraserheads", categories: ["opm"] },
  { title: "Antukin", artist: "Rico Blanco", categories: ["opm"] },
  { title: "Liwanag Sa Dilim", artist: "Rivermaya", categories: ["opm"] },
  { title: "Sige", artist: "6CycleMind", categories: ["opm"] },
  { title: "Spoliarium", artist: "Eraserheads", categories: ["opm"] },
  { title: "Magbalik", artist: "Callalily", categories: ["opm"] },
  { title: "Sandalan", artist: "6CycleMind", categories: ["opm"] },
  { title: "Nobela", artist: "Join The Club", categories: ["opm"] },
  { title: "Ulan", artist: "Cueshe", categories: ["opm"] },
  { title: "Minsan", artist: "Eraserheads", categories: ["opm"] },
  { title: "Overdrive", artist: "Eraserheads", categories: ["opm"] },
  { title: "Upside Down", artist: "6CycleMind", categories: ["opm"] },
  { title: "Gusto Ko Lamang Sa Buhay", artist: "Itchyworms", categories: ["opm"] },
  { title: "Maselang Bahaghari", artist: "Eraserheads", categories: ["opm"] },
  { title: "Huwag Na Huwag Mong Sasabihin", artist: "Kitchie Nadal", categories: ["opm"] },
  { title: "Imahe", artist: "Magnus Haven", categories: ["opm"] },
  { title: "Hindi Tayo Pwede", artist: "The Juans", categories: ["opm"] },
  { title: "Pano", artist: "Zack Tabudlo", categories: ["opm"] },
  { title: "Dilaw", artist: "Maki", categories: ["opm", "pop", "2020s"] },
  { title: "Saan?", artist: "Maki", categories: ["opm", "pop", "2020s"] },
  { title: "Pagsamo", artist: "Arthur Nery", categories: ["opm", "rnb", "2020s"] },
  { title: "Isa Lang", artist: "Arthur Nery", categories: ["opm", "rnb", "2020s"] },
  { title: "Take All the Love", artist: "Arthur Nery", categories: ["opm", "rnb", "2020s"] },
  { title: "Paraluman", artist: "Adie", categories: ["opm", "pop", "2020s"] },
  { title: "Mahika", artist: "Adie feat. Janine Berdin", categories: ["opm", "pop", "2020s"] },
  { title: "Uhaw", artist: "Dilaw", categories: ["opm", "rock", "2020s"] },
  { title: "Tahanan", artist: "Adie", categories: ["opm", "pop", "2020s"] },
  { title: "Sa Bawat Sandali", artist: "Amiel Sol", categories: ["opm", "pop", "2020s"] },
  { title: "Sining", artist: "Dionela feat. Jay R", categories: ["opm", "rnb", "2020s"] },
  { title: "Marilag", artist: "Dionela", categories: ["opm", "rnb", "2020s"] },
  { title: "Palagi", artist: "TJ Monterde", categories: ["opm", "pop", "2020s"] },
  { title: "Binibini", artist: "Zack Tabudlo", categories: ["opm", "pop", "2020s"] },
  { title: "Habang Buhay", artist: "Zack Tabudlo", categories: ["opm", "pop", "2020s"] },
  { title: "Para Sa Streets", artist: "Hev Abi", categories: ["opm", "rnb", "2020s"] },
  { title: "Mahal Pa Rin Kita", artist: "Hev Abi", categories: ["opm", "rnb", "2020s"] },
  { title: "Pahinga", artist: "Al James", categories: ["opm", "rnb", "2020s"] },
  { title: "Byahe", artist: "John Roa", categories: ["opm", "pop", "2020s"] },
  { title: "Magkabilang Mundo", artist: "Jireh Lim", categories: ["opm", "pop", "2020s"] },
  { title: "Celine", artist: "Arthur Miguel", categories: ["opm", "pop", "2020s"] },
  { title: "LDR", artist: "Shoti", categories: ["opm", "pop", "2020s"] },
  { title: "Maharani", artist: "Alamat", categories: ["opm", "pop", "2020s"] },
  { title: "Sandigan", artist: "Alamat", categories: ["opm", "pop", "2020s"] },
  { title: "Gusto Nang Umuwi", artist: "Belle Mariano", categories: ["opm", "pop", "2020s"] },
  { title: "Dam", artist: "SB19", categories: ["opm", "pop", "2020s"] },
  { title: "Sana", artist: "I Belong to the Zoo", categories: ["opm", "indie", "2010s"] },
  { title: "Tahanan", artist: "Munimuni", categories: ["opm", "indie", "2010s"] },
  { title: "Tagpuan", artist: "Moira Dela Torre", categories: ["opm", "pop", "2010s"] },
  { title: "Malaya", artist: "Moira Dela Torre", categories: ["opm", "pop", "2010s"] },
  { title: "Paubaya", artist: "Moira Dela Torre", categories: ["opm", "pop", "2020s"] },
  { title: "Sinta", artist: "Rob Deniel", categories: ["opm", "pop", "2020s"] },
  { title: "RomCom", artist: "Rob Deniel", categories: ["opm", "pop", "2020s"] },
  { title: "Namumula", artist: "Maki", categories: ["opm", "pop", "2020s"] },
  { title: "Bughaw", artist: "Maki", categories: ["opm", "pop", "2020s"] },
  { title: "Kailan", artist: "Maki", categories: ["opm", "pop", "2020s"] },
  { title: "Dito Sa'Kin", artist: "Adie", categories: ["opm", "pop", "2020s"] },
  { title: "Tara", artist: "Adie", categories: ["opm", "pop", "2020s"] },
  { title: "Higa", artist: "Arthur Nery", categories: ["opm", "rnb", "2020s"] },
  { title: "Segundo Segundo", artist: "Arthur Nery", categories: ["opm", "rnb", "2020s"] },
  { title: "Fake Love", artist: "Arthur Nery", categories: ["opm", "rnb", "2020s"] },
  { title: "1942", artist: "Dionela", categories: ["opm", "rnb", "2020s"] },
  { title: "Oks Lang", artist: "Dionela", categories: ["opm", "rnb", "2020s"] },
  { title: "Ikaw Ang Gabi", artist: "Amiel Sol", categories: ["opm", "pop", "2020s"] },
  { title: "Buwang", artist: "Amiel Sol", categories: ["opm", "pop", "2020s"] },
  { title: "Ere", artist: "Juan Karlos", categories: ["opm", "rock", "2020s"] },
  { title: "Sampung Mga Daliri", artist: "Juan Karlos", categories: ["opm", "pop", "2020s"] },
  { title: "Misteryoso", artist: "Cup of Joe", categories: ["opm", "pop", "2020s"] },
  { title: "Silly", artist: "Cup of Joe", categories: ["opm", "pop", "2020s"] },
  { title: "Cherry on Top", artist: "BINI", categories: ["opm", "pop", "2020s"] },
  { title: "Karera", artist: "BINI", categories: ["opm", "pop", "2020s"] },
  { title: "Kapit Lang", artist: "BINI", categories: ["opm", "pop", "2020s"] },
  { title: "I Feel Good", artist: "BINI", categories: ["opm", "pop", "2020s"] },
  { title: "Na Na Na", artist: "BINI", categories: ["opm", "pop", "2020s"] },
  { title: "Born to Win", artist: "BINI", categories: ["opm", "pop", "2020s"] },
  { title: "WYAT", artist: "SB19", categories: ["opm", "pop", "2020s"] },
  { title: "Bazinga", artist: "SB19", categories: ["opm", "pop", "2020s"] },
  { title: "Moonlight", artist: "SB19", categories: ["opm", "pop", "2020s"] },
  { title: "What?", artist: "SB19", categories: ["opm", "pop", "2020s"] },
  { title: "GO UP", artist: "SB19", categories: ["opm", "pop", "2010s"] },
  { title: "Pagtingin", artist: "Ben&Ben", categories: ["opm", "pop", "indie", "2010s"] },
  { title: "Sa Susunod na Habang Buhay", artist: "Ben&Ben", categories: ["opm", "pop", "indie", "2020s"] },
  { title: "Paninindigan Kita", artist: "Ben&Ben", categories: ["opm", "pop", "2020s"] },
  { title: "Doors", artist: "Ben&Ben", categories: ["opm", "pop", "2020s"] },
  { title: "Ilaw Sa Daan", artist: "IV of Spades", categories: ["opm", "pop", "indie", "2020s"] },
  { title: "Come Inside of My Heart", artist: "IV of Spades", categories: ["opm", "pop", "indie", "2010s"] },
  { title: "Take That Man", artist: "IV of Spades", categories: ["opm", "pop", "indie", "2010s"] },
  { title: "Baraero", artist: "Rob Deniel", categories: ["opm", "pop", "2020s"] },
  { title: "Nasa", artist: "Hev Abi", categories: ["opm", "rnb", "2020s"] },
  { title: "Alak Sayo", artist: "Hev Abi", categories: ["opm", "rnb", "2020s"] },
  { title: "Lil Kasalanan", artist: "Hev Abi", categories: ["opm", "rnb", "2020s"] },
  { title: "Alam Mo Ba", artist: "Hev Abi", categories: ["opm", "rnb", "2020s"] },
  { title: "Rapstar", artist: "Flow G", categories: ["opm", "rnb", "2020s"] },
  { title: "Atin-Atin Lang", artist: "Shanti Dope feat. Flow G", categories: ["opm", "rnb", "2020s"] },
  { title: "Amatz", artist: "Shanti Dope", categories: ["opm", "rnb", "2010s"] },
  { title: "Nadarang", artist: "Skusta Clee", categories: ["opm", "rnb", "2010s"] },
  { title: "Zebbiana", artist: "Skusta Clee", categories: ["opm", "rnb", "2010s"] },
  { title: "Dance with You", artist: "Skusta Clee feat. Yuri Dope", categories: ["opm", "rnb", "2020s"] },
  { title: "Pahina", artist: "Al James", categories: ["opm", "rnb", "2020s"] },
  { title: "Pa-Umaga", artist: "Al James", categories: ["opm", "rnb", "2020s"] },
  { title: "Sikat Na Si Daddy", artist: "Al James", categories: ["opm", "rnb", "2020s"] },
  { title: "Ikot", artist: "Over October", categories: ["opm", "indie", "2020s"] },
  { title: "Sandal", artist: "Over October", categories: ["opm", "indie", "2020s"] },
  { title: "Mundo Ko", artist: "Over October", categories: ["opm", "indie", "2020s"] },
  { title: "Ika'y Ilig", artist: "The Juans", categories: ["opm", "pop", "2020s"] },
  { title: "Itutulog Na Lang", artist: "TJ Monterde", categories: ["opm", "pop", "2020s"] },
  { title: "Kahit Anong Sabihin Mo", artist: "TJ Monterde", categories: ["opm", "pop", "2020s"] },
  { title: "Muli", artist: "Ace Banzuelo", categories: ["opm", "indie", "2020s"] },
  { title: "Dumaan Ka Lang", artist: "Ace Banzuelo", categories: ["opm", "indie", "2020s"] },
  { title: "Fallen", artist: "Lola Amour", categories: ["opm", "pop", "2020s"] },
  { title: "Gabriela", artist: "KATSEYE", categories: ["pop", "dance", "2020s"] },
  { title: "Miles Away", artist: "Ofenbach", categories: ["dance", "pop", "2020s"] },
  { title: "No Stress", artist: "Aya Nakamura", categories: ["pop", "rnb", "2020s"] },
  { title: "The First Time", artist: "Damiano David", categories: ["pop", "rock", "2020s"] },
  { title: "Shining Light", artist: "Aime Simone", categories: ["indie", "pop", "2020s"] },
  { title: "Better Off (Alone, Pt. III)", artist: "Alan Walker", categories: ["dance", "pop", "2020s"] },
  { title: "The Drum", artist: "Alan Walker", categories: ["dance", "pop", "2020s"] },
  { title: "Lovesick", artist: "Alan Walker", categories: ["dance", "pop", "2020s"] },
  { title: "Sweet Dreams", artist: "Alan Walker", categories: ["dance", "pop", "2020s"] },
  { title: "Queen of Kings", artist: "Alessandra", categories: ["pop", "dance", "2020s"] },
  { title: "All By Myself", artist: "Alok", categories: ["dance", "pop", "2020s"] },
  { title: "Deep Down", artist: "Alok", categories: ["dance", "pop", "2020s"] },
  { title: "Deep In Your Love", artist: "Alok", categories: ["dance", "pop", "2020s"] },
  { title: "Stuck with U", artist: "Ariana Grande", categories: ["pop", "rnb", "2020s"] },
  { title: "Your Love (9PM)", artist: "ATB", categories: ["dance", "pop", "2020s"] },
  { title: "My Head & My Heart", artist: "Ava Max", categories: ["pop", "dance", "2020s"] },
  { title: "Kings & Queens", artist: "Ava Max", categories: ["pop", "dance", "2020s"] },
  { title: "Sweet but Psycho", artist: "Ava Max", categories: ["pop", "dance", "2020s"] },
  { title: "Who's Laughing Now", artist: "Ava Max", categories: ["pop", "dance", "2020s"] },
  { title: "Mrs. Robinson", artist: "Simon & Garfunkel", categories: ["pop", "rock", "soundtracks", "60s"] },
  { title: "(Sittin' On) the Dock of the Bay", artist: "Otis Redding", categories: ["rnb", "classics", "60s"] },
  { title: "Paint It, Black", artist: "The Rolling Stones", categories: ["rock", "60s"] },
  { title: "Happy Together", artist: "The Turtles", categories: ["pop", "rock", "60s"] },
  { title: "Be My Baby", artist: "The Ronettes", categories: ["pop", "rnb", "60s"] },
  { title: "I Started A Joke", artist: "Bee Gees", categories: ["pop", "rock", "60s"] },
  { title: "Bad Moon Rising", artist: "Creedence Clearwater Revival", categories: ["rock", "60s"] },
  { title: "The Wanderer", artist: "Dion", categories: ["rock", "pop", "60s"] },
  { title: "Fortunate Son", artist: "Creedence Clearwater Revival", categories: ["rock", "60s"] },
  { title: "Runaround Sue", artist: "Dion", categories: ["rock", "pop", "60s"] },
  { title: "California Dreamin'", artist: "The Mamas & The Papas", categories: ["pop", "rock", "60s"] },
  { title: "Sympathy For The Devil", artist: "The Rolling Stones", categories: ["rock", "60s"] },
  { title: "You Can't Hurry Love", artist: "The Supremes", categories: ["rnb", "pop", "60s"] },
  { title: "I'm a Believer", artist: "The Monkees", categories: ["pop", "rock", "60s"] },
  { title: "Going Up The Country", artist: "Canned Heat", categories: ["rock", "60s"] },
  { title: "I Can't Help Myself", artist: "Four Tops", categories: ["rnb", "pop", "60s"] },
  { title: "Chain of Fools", artist: "Aretha Franklin", categories: ["rnb", "pop", "60s"] },
  { title: "Good Vibrations", artist: "The Beach Boys", categories: ["pop", "rock", "60s"] },
  { title: "My Way", artist: "Frank Sinatra", categories: ["classics", "pop", "60s"] },
  { title: "You Never Can Tell", artist: "Chuck Berry", categories: ["rock", "pop", "60s"] },
  { title: "Space Oddity", artist: "David Bowie", categories: ["rock", "pop", "60s"] },
  { title: "For What It's Worth", artist: "Buffalo Springfield", categories: ["rock", "indie", "60s"] },
  { title: "Walk on By", artist: "Dionne Warwick", categories: ["rnb", "pop", "60s"] },
  { title: "Raindrops Keep Fallin' On My Head", artist: "B. J. Thomas", categories: ["pop", "soundtracks", "60s"] },
  { title: "A Sunday Kind Of Love", artist: "Etta James", categories: ["rnb", "classics", "60s"] },
  { title: "Mr. Tambourine Man", artist: "Bob Dylan", categories: ["rock", "pop", "60s"] },
  { title: "Reach Out I'll Be There", artist: "Four Tops", categories: ["rnb", "pop", "60s"] },
  { title: "Like a Rolling Stone", artist: "Bob Dylan", categories: ["rock", "classics", "60s"] },
  { title: "Come Together", artist: "The Beatles", categories: ["rock", "pop", "60s"] },
  { title: "Sunny", artist: "Bobby Hebb", categories: ["rnb", "pop", "60s"] },
  { title: "Twist And Shout", artist: "The Beatles", categories: ["rock", "pop", "60s"] },
  { title: "Knock on Wood", artist: "Eddie Floyd", categories: ["rnb", "60s"] },
  { title: "The Sound of Silence", artist: "Simon & Garfunkel", categories: ["rock", "pop", "60s"] },
  { title: "Moon River", artist: "Andy Williams", categories: ["classics", "soundtracks", "60s"] },
  { title: "In the Ghetto", artist: "Elvis Presley", categories: ["classics", "pop", "60s"] },
  { title: "Wichita Lineman", artist: "Glen Campbell", categories: ["pop", "rock", "60s"] },
  { title: "Here Comes The Sun", artist: "The Beatles", categories: ["rock", "pop", "60s"] },
  { title: "(I Can't Get No) Satisfaction", artist: "The Rolling Stones", categories: ["rock", "60s"] },
  { title: "Green Onions", artist: "Booker T. & the M.G.'s", categories: ["rnb", "classics", "60s"] },
  { title: "Runaway", artist: "Del Shannon", categories: ["rock", "pop", "60s"] },
  { title: "Spirit In The Sky", artist: "Norman Greenbaum", categories: ["rock", "pop", "60s"] },
  { title: "Hit the Road Jack", artist: "Ray Charles", categories: ["rnb", "pop", "60s"] },
  { title: "Think", artist: "Aretha Franklin", categories: ["rnb", "pop", "60s"] },
  { title: "White Room", artist: "Cream", categories: ["rock", "60s"] },
  { title: "Jolene", artist: "Dolly Parton", categories: ["pop", "classics", "70s"] },
  { title: "Knockin' On Heaven's Door", artist: "Bob Dylan", categories: ["rock", "classics", "70s"] },
  { title: "Don't Stop 'Til You Get Enough", artist: "Michael Jackson", categories: ["pop", "rnb", "dance", "70s"] },
  { title: "Hold the Line", artist: "Toto", categories: ["rock", "pop", "70s"] },
  { title: "Yes Sir, I Can Boogie", artist: "Baccara", categories: ["dance", "pop", "70s"] },
  { title: "September", artist: "Earth, Wind & Fire", categories: ["pop", "rnb", "dance", "70s"] },
  { title: "Mr. Blue Sky", artist: "Electric Light Orchestra", categories: ["rock", "pop", "70s"] },
  { title: "Vienna", artist: "Billy Joel", categories: ["pop", "rock", "70s"] },
  { title: "Don't Stop Me Now", artist: "Queen", categories: ["rock", "pop", "70s"] },
  { title: "More Than a Feeling", artist: "Boston", categories: ["rock", "70s"] },
  { title: "Rich Girl", artist: "Daryl Hall & John Oates", categories: ["pop", "rnb", "70s"] },
  { title: "Carry on Wayward Son", artist: "Kansas", categories: ["rock", "70s"] },
  { title: "Badlands", artist: "Bruce Springsteen", categories: ["rock", "70s"] },
  { title: "Daddy Cool", artist: "Boney M.", categories: ["dance", "pop", "70s"] },
  { title: "Because the Night", artist: "Patti Smith", categories: ["rock", "70s"] },
  { title: "Somebody To Love", artist: "Queen", categories: ["rock", "pop", "70s"] },
  { title: "Rock with You", artist: "Michael Jackson", categories: ["rnb", "pop", "dance", "70s"] },
  { title: "I Can See Clearly Now", artist: "Johnny Nash", categories: ["rnb", "pop", "70s"] },
  { title: "Come and Get Your Love", artist: "Redbone", categories: ["rock", "pop", "70s"] },
  { title: "Sweet Home Alabama", artist: "Lynyrd Skynyrd", categories: ["rock", "70s"] },
  { title: "Piano Man", artist: "Billy Joel", categories: ["pop", "classics", "70s"] },
  { title: "Crazy Little Thing Called Love", artist: "Queen", categories: ["rock", "pop", "70s"] },
  { title: "Dust in the Wind", artist: "Kansas", categories: ["rock", "70s"] },
  { title: "Ain't No Sunshine", artist: "Bill Withers", categories: ["rnb", "classics", "70s"] },
  { title: "Highway to Hell", artist: "AC/DC", categories: ["rock", "70s"] },
  { title: "Hooked On A Feeling", artist: "Blue Swede", categories: ["rock", "pop", "70s"] },
  { title: "Rasputin", artist: "Boney M.", categories: ["dance", "pop", "70s"] },
  { title: "Killer Queen", artist: "Queen", categories: ["rock", "pop", "70s"] },
  { title: "Reasons", artist: "Earth, Wind & Fire", categories: ["rnb", "pop", "70s"] },
  { title: "(Don't Fear) The Reaper", artist: "Blue Oyster Cult", categories: ["rock", "70s"] },
  { title: "Rocket Man", artist: "Elton John", categories: ["pop", "rock", "70s"] },
  { title: "Have You Ever Seen The Rain", artist: "Creedence Clearwater Revival", categories: ["rock", "70s"] },
  { title: "London Calling", artist: "The Clash", categories: ["rock", "indie", "70s"] },
  { title: "Play That Funky Music", artist: "Wild Cherry", categories: ["dance", "rnb", "70s"] },
  { title: "Lovely Day", artist: "Bill Withers", categories: ["rnb", "pop", "70s"] },
  { title: "You're My Best Friend", artist: "Queen", categories: ["rock", "pop", "70s"] },
  { title: "Lola", artist: "The Kinks", categories: ["rock", "pop", "70s"] },
  { title: "Wish You Were Here", artist: "Pink Floyd", categories: ["rock", "70s"] },
  { title: "Born to Run", artist: "Bruce Springsteen", categories: ["rock", "70s"] },
  { title: "T.N.T.", artist: "AC/DC", categories: ["rock", "70s"] },
  { title: "Go Your Own Way", artist: "Fleetwood Mac", categories: ["rock", "pop", "70s"] },
  { title: "Black Betty", artist: "Ram Jam", categories: ["rock", "70s"] },
  { title: "Superstition", artist: "Stevie Wonder", categories: ["rnb", "pop", "dance", "70s"] },
  { title: "Let's Stay Together", artist: "Al Green", categories: ["rnb", "pop", "70s"] },
  { title: "Bridge Over Troubled Water", artist: "Simon & Garfunkel", categories: ["pop", "classics", "70s"] },
  { title: "Dream On", artist: "Aerosmith", categories: ["rock", "70s"] },
  { title: "Barracuda", artist: "Heart", categories: ["rock", "70s"] },
  { title: "The Boxer", artist: "Simon & Garfunkel", categories: ["rock", "pop", "70s"] },
  { title: "American Pie", artist: "Don McLean", categories: ["rock", "pop", "70s"] },
  { title: "Gimme! Gimme! Gimme!", artist: "ABBA", categories: ["dance", "pop", "70s"] },
  { title: "How Deep Is Your Love", artist: "Bee Gees", categories: ["rnb", "pop", "70s"] },
  { title: "Me and Bobby McGee", artist: "Janis Joplin", categories: ["rock", "70s"] },
  { title: "Me and Julio Down by the Schoolyard", artist: "Paul Simon", categories: ["rock", "pop", "70s"] },
  { title: "Don't Go Breaking My Heart", artist: "Elton John", categories: ["pop", "70s"] },
  { title: "It's Too Late", artist: "Carole King", categories: ["pop", "rnb", "70s"] },
  { title: "YMCA", artist: "Village People", categories: ["dance", "pop", "70s"] },
  { title: "Seasons in the Sun", artist: "Terry Jacks", categories: ["pop", "70s"] },
  { title: "Roxanne", artist: "The Police", categories: ["rock", "pop", "70s"] },
  { title: "Careless Whisper", artist: "George Michael", categories: ["pop", "rnb", "80s"] },
  { title: "True", artist: "Spandau Ballet", categories: ["pop", "rnb", "80s"] },
  { title: "I Want to Know What Love Is", artist: "Foreigner", categories: ["rock", "pop", "80s"] },
  { title: "Sexual Healing", artist: "Marvin Gaye", categories: ["rnb", "pop", "80s"] },
  { title: "Broken Wings", artist: "Mr. Mister", categories: ["rock", "pop", "80s"] },
  { title: "The Lady In Red", artist: "Chris de Burgh", categories: ["pop", "80s"] },
  { title: "Build", artist: "The Housemartins", categories: ["rock", "indie", "80s"] },
  { title: "Don't Stop Believin'", artist: "Journey", categories: ["rock", "pop", "80s"] },
  { title: "Total Eclipse of the Heart", artist: "Bonnie Tyler", categories: ["rock", "pop", "80s"] },
  { title: "Shake You Down", artist: "Gregory Abbott", categories: ["rnb", "pop", "80s"] },
  { title: "Eternal Flame", artist: "The Bangles", categories: ["pop", "rock", "80s"] },
  { title: "Don't Dream It's Over", artist: "Crowded House", categories: ["rock", "pop", "80s"] },
  { title: "True Colors", artist: "Cyndi Lauper", categories: ["pop", "80s"] },
  { title: "Time After Time", artist: "Cyndi Lauper", categories: ["pop", "80s"] },
  { title: "Forever Young", artist: "Alphaville", categories: ["pop", "dance", "80s"] },
  { title: "I'll Be Over You", artist: "Toto", categories: ["rock", "pop", "80s"] },
  { title: "Say You, Say Me", artist: "Lionel Richie", categories: ["rnb", "pop", "soundtracks", "80s"] },
  { title: "Slave To Love", artist: "Bryan Ferry", categories: ["rock", "pop", "80s"] },
  { title: "Stay on These Roads", artist: "a-ha", categories: ["pop", "rock", "80s"] },
  { title: "Hazard", artist: "Richard Marx", categories: ["rock", "pop", "80s"] },
  { title: "Why", artist: "Annie Lennox", categories: ["pop", "rock", "80s"] },
  { title: "Waiting for a Girl like You", artist: "Foreigner", categories: ["rock", "pop", "80s"] },
  { title: "Woman In Love", artist: "Barbra Streisand", categories: ["pop", "80s"] },
  { title: "Miracle of Love", artist: "Eurythmics", categories: ["pop", "rnb", "80s"] },
  { title: "Bitter Sweet Symphony", artist: "The Verve", categories: ["rock", "indie", "90s"] },
  { title: "Don't Speak", artist: "No Doubt", categories: ["pop", "rock", "90s"] },
  { title: "Zombie", artist: "The Cranberries", categories: ["rock", "indie", "90s"] },
  { title: "Losing My Religion", artist: "R.E.M.", categories: ["rock", "indie", "90s"] },
  { title: "Crazy", artist: "Aerosmith", categories: ["rock", "90s"] },
  { title: "I Don't Want to Miss a Thing", artist: "Aerosmith", categories: ["rock", "pop", "soundtracks", "90s"] },
  { title: "Nothing Else Matters", artist: "Metallica", categories: ["rock", "90s"] },
  { title: "Always", artist: "Bon Jovi", categories: ["rock", "pop", "90s"] },
  { title: "Song 2", artist: "Blur", categories: ["rock", "indie", "90s"] },
  { title: "Creep", artist: "Radiohead", categories: ["rock", "indie", "90s"] },
  { title: "Tubthumping", artist: "Chumbawamba", categories: ["rock", "pop", "90s"] },
  { title: "Jeremy", artist: "Pearl Jam", categories: ["rock", "indie", "90s"] },
  { title: "Bed Of Roses", artist: "Bon Jovi", categories: ["rock", "90s"] },
  { title: "Thunderstruck", artist: "AC/DC", categories: ["rock", "90s"] },
  { title: "Alive", artist: "Pearl Jam", categories: ["rock", "indie", "90s"] },
  { title: "All Star", artist: "Smash Mouth", categories: ["rock", "pop", "90s"] },
  { title: "Karma Police", artist: "Radiohead", categories: ["rock", "indie", "90s"] },
  { title: "Black", artist: "Pearl Jam", categories: ["rock", "indie", "90s"] },
  { title: "Say It Ain't So", artist: "Weezer", categories: ["rock", "indie", "90s"] },
  { title: "The Drugs Don't Work", artist: "The Verve", categories: ["rock", "indie", "90s"] },
  { title: "November Rain", artist: "Guns N' Roses", categories: ["rock", "90s"] },
  { title: "Everybody Hurts", artist: "R.E.M.", categories: ["rock", "indie", "90s"] },
  { title: "Wind Of Change", artist: "Scorpions", categories: ["rock", "90s"] },
  { title: "Can't Stop Lovin' You", artist: "Van Halen", categories: ["rock", "90s"] },
  { title: "Lemon Tree", artist: "Fools Garden", categories: ["rock", "pop", "90s"] },
  { title: "Enter Sandman", artist: "Metallica", categories: ["rock", "90s"] },
  { title: "Torn", artist: "Natalie Imbruglia", categories: ["pop", "rock", "90s"] },
  { title: "Black Hole Sun", artist: "Soundgarden", categories: ["rock", "indie", "90s"] },
  { title: "Spoonman", artist: "Soundgarden", categories: ["rock", "indie", "90s"] },
  { title: "Outshined", artist: "Soundgarden", categories: ["rock", "indie", "90s"] },
  { title: "Harvest Moon", artist: "Neil Young", categories: ["rock", "indie", "90s"] },
  { title: "Girls & Boys", artist: "Blur", categories: ["rock", "indie", "dance", "90s"] },
  { title: "Parklife", artist: "Blur", categories: ["rock", "indie", "90s"] },
  { title: "Beetlebum", artist: "Blur", categories: ["rock", "indie", "90s"] },
  { title: "Country House", artist: "Blur", categories: ["rock", "indie", "90s"] },
  { title: "There's No Other Way", artist: "Blur", categories: ["rock", "indie", "90s"] },
  { title: "Just a Girl", artist: "No Doubt", categories: ["rock", "pop", "90s"] },
  { title: "Common People", artist: "Pulp", categories: ["rock", "indie", "90s"] },
  { title: "Alright", artist: "Supergrass", categories: ["rock", "indie", "90s"] },
  { title: "Coffee & TV", artist: "Blur", categories: ["rock", "indie", "90s"] },
  { title: "Lucky Man", artist: "The Verve", categories: ["rock", "indie", "90s"] },
  { title: "Digging In The Dirt", artist: "Peter Gabriel", categories: ["rock", "pop", "90s"] },
  { title: "I Wish It Would Rain Down", artist: "Phil Collins", categories: ["rock", "pop", "90s"] },
  { title: "Tender", artist: "Blur", categories: ["rock", "indie", "90s"] },
  { title: "Big Empty", artist: "Stone Temple Pilots", categories: ["rock", "indie", "90s"] },
  { title: "There's Nothing Holdin' Me Back", artist: "Shawn Mendes", categories: ["pop", "2010s"] },
  { title: "Cooler Than Me", artist: "Mike Posner", categories: ["pop", "2010s"] },
  { title: "Don't Let Me Down", artist: "The Chainsmokers", categories: ["pop", "2010s"] },
  { title: "Closer", artist: "The Chainsmokers", categories: ["pop", "2010s"] },
  { title: "On My Mind", artist: "Ellie Goulding", categories: ["pop", "2010s"] },
  { title: "Don't", artist: "Ed Sheeran", categories: ["pop", "2010s"] },
  { title: "I Know What You Did Last Summer", artist: "Shawn Mendes", categories: ["pop", "2010s"] },
  { title: "Never Forget You", artist: "Zara Larsson", categories: ["pop", "2010s"] },
  { title: "Symphony", artist: "Clean Bandit", categories: ["pop", "2010s"] },
  { title: "Love The Way You Lie", artist: "Eminem", categories: ["pop", "2010s"] },
  { title: "Stressed Out", artist: "Twenty One Pilots", categories: ["rock", "indie", "2010s"] },
  { title: "Ride", artist: "Twenty One Pilots", categories: ["rock", "indie", "2010s"] },
  { title: "Nevermind", artist: "Dennis Lloyd", categories: ["pop", "2010s"] },
  { title: "Cry Me a River", artist: "Justin Timberlake", categories: ["rnb", "pop", "2010s"] },
  { title: "Mirrors", artist: "Justin Timberlake", categories: ["rnb", "pop", "2010s"] },
  { title: "I Feel It Coming", artist: "The Weeknd", categories: ["rnb", "pop", "2010s"] },
  { title: "Pray For Me", artist: "The Weeknd", categories: ["rnb", "pop", "2010s"] },
  { title: "Earned It", artist: "The Weeknd", categories: ["rnb", "pop", "2010s"] },
  { title: "Love Me Harder", artist: "Ariana Grande", categories: ["rnb", "pop", "2010s"] },
  { title: "One Last Time", artist: "Ariana Grande", categories: ["pop", "2010s"] },
  { title: "Domino", artist: "Jessie J", categories: ["pop", "2010s"] },
  { title: "Unforgettable", artist: "French Montana", categories: ["rnb", "pop", "2010s"] },
  { title: "Still Falling For You", artist: "Ellie Goulding", categories: ["pop", "2010s"] },
  { title: "Better Now", artist: "Post Malone", categories: ["rnb", "pop", "2010s"] },
  { title: "Outside", artist: "Calvin Harris", categories: ["dance", "pop", "2010s"] },
  { title: "I Need Your Love", artist: "Calvin Harris", categories: ["dance", "pop", "2010s"] },
  { title: "Burn", artist: "Ellie Goulding", categories: ["dance", "pop", "2010s"] },
  { title: "Love Me Like You Do", artist: "Ellie Goulding", categories: ["pop", "soundtracks", "2010s"] },
  { title: "Dark Horse", artist: "Katy Perry", categories: ["pop", "2010s"] },
  { title: "Wide Awake", artist: "Katy Perry", categories: ["pop", "2010s"] },
  { title: "Cruel Summer", artist: "Taylor Swift", categories: ["pop", "2010s"] },
  { title: "Blank Space", artist: "Taylor Swift", categories: ["pop", "2010s"] },
  { title: "Wildest Dreams", artist: "Taylor Swift", categories: ["pop", "2010s"] },
  { title: "You Need To Calm Down", artist: "Taylor Swift", categories: ["pop", "2010s"] },
  { title: "Greedy", artist: "Ariana Grande", categories: ["pop", "rnb", "2010s"] },
  { title: "Into You", artist: "Ariana Grande", categories: ["pop", "rnb", "2010s"] },
  { title: "No Tears Left to Cry", artist: "Ariana Grande", categories: ["pop", "2010s"] },
  { title: "Dangerous", artist: "David Guetta", categories: ["dance", "pop", "2010s"] },
  { title: "Flames", artist: "David Guetta", categories: ["dance", "pop", "2010s"] },
  { title: "Titanium", artist: "David Guetta", categories: ["dance", "pop", "2010s"] },
  { title: "Here", artist: "Alessia Cara", categories: ["pop", "2010s"] },
  { title: "Dusk Till Dawn", artist: "Zayn", categories: ["pop", "rnb", "2010s"] },
  { title: "Can’t Hold Us", artist: "Macklemore & Ryan Lewis", categories: ["pop", "hiphop", "2010s"] },
  { title: "Thrift Shop", artist: "Macklemore & Ryan Lewis", categories: ["pop", "hiphop", "2010s"] },
  { title: "Royals", artist: "Lorde", categories: ["pop", "indie", "2010s"] },
  { title: "Team", artist: "Lorde", categories: ["pop", "indie", "2010s"] },
  { title: "Poker Face", artist: "Lady Gaga", categories: ["pop", "dance", "2010s"] },
  { title: "Just the Way You Are", artist: "Bruno Mars", categories: ["pop", "rnb", "2010s"] },
  { title: "Treasure", artist: "Bruno Mars", categories: ["pop", "rnb", "2010s"] },
  { title: "Locked Out of Heaven", artist: "Bruno Mars", categories: ["pop", "rnb", "2010s"] },
  { title: "Nangangamba", artist: "Zack Tabudlo", categories: ["opm"] },
  { title: "Sila", artist: "SUD", categories: ["opm"] },
  { title: "Distance", artist: "Moira Dela Torre", categories: ["opm"] },
  { title: "Di Ka Mahirap Mahalin", artist: "Silent Sanctuary", categories: ["opm"] },
  { title: "Araw Gabi", artist: "Aiza Seguerra", categories: ["opm"] },
  { title: "Kahit Maputi Na Ang Buhok Ko", artist: "Basil Valdez", categories: ["opm"] },
  { title: "Shadow of the Day", artist: "Linkin Park", categories: ["rock", "2000s"] },
  { title: "Snow (Hey Oh)", artist: "Red Hot Chili Peppers", categories: ["rock", "2000s"] },
  { title: "All The Things She Said", artist: "t.A.T.u.", categories: ["pop", "dance", "2000s"] },
  { title: "Apologize", artist: "OneRepublic", categories: ["pop", "2000s"] },
  { title: "Teenage Dirtbag", artist: "Wheatus", categories: ["pop", "rock", "2000s"] },
  { title: "She Will Be Loved", artist: "Maroon 5", categories: ["pop", "2000s"] },
  { title: "The Man Who Can't Be Moved", artist: "The Script", categories: ["pop", "rock", "2000s"] },
  { title: "White Flag", artist: "Dido", categories: ["pop", "2000s"] },
  { title: "I Don't Want to Be", artist: "Gavin DeGraw", categories: ["pop", "rock", "2000s"] },
  { title: "Chasing Cars", artist: "Snow Patrol", categories: ["rock", "indie", "2000s"] },
  { title: "Wherever You Will Go", artist: "The Calling", categories: ["pop", "rock", "2000s"] },
  { title: "Wake Me up When September Ends", artist: "Green Day", categories: ["rock", "2000s"] },
  { title: "Starlight", artist: "Muse", categories: ["rock", "2000s"] },
  { title: "A Thousand Miles", artist: "Vanessa Carlton", categories: ["pop", "2000s"] },
  { title: "Fix You", artist: "Coldplay", categories: ["pop", "rock", "2000s"] },
  { title: "Welcome to My Life", artist: "Simple Plan", categories: ["pop", "rock", "2000s"] },
  { title: "Let Me Love You", artist: "Mario", categories: ["rnb", "pop", "2000s"] },
  { title: "More Than A Woman", artist: "Aaliyah", categories: ["rnb", "pop", "2000s"] },
  { title: "Maneater", artist: "Nelly Furtado", categories: ["pop", "dance", "2000s"] },
  { title: "Me & U", artist: "Cassie", categories: ["rnb", "pop", "2000s"] },
  { title: "So Sick", artist: "Ne-Yo", categories: ["rnb", "pop", "2000s"] },
  { title: "Irreplaceable", artist: "Beyonce", categories: ["rnb", "pop", "2000s"] },
  { title: "Independent Women, Pt. 1", artist: "Destiny's Child", categories: ["rnb", "pop", "2000s"] },
  { title: "Family Affair", artist: "Mary J. Blige", categories: ["rnb", "pop", "2000s"] },
  { title: "Promiscuous", artist: "Nelly Furtado", categories: ["rnb", "pop", "dance", "2000s"] },
  { title: "Miss Independent", artist: "Ne-Yo", categories: ["rnb", "pop", "2000s"] },
  { title: "We Belong Together", artist: "Mariah Carey", categories: ["rnb", "pop", "2000s"] },
  { title: "Thong Song", artist: "Sisqo", categories: ["rnb", "pop", "2000s"] },
  { title: "Gimme That", artist: "Chris Brown", categories: ["rnb", "pop", "2000s"] },
  { title: "Like a Boy", artist: "Ciara", categories: ["rnb", "pop", "dance", "2000s"] },
  { title: "Survivor", artist: "Destiny's Child", categories: ["rnb", "pop", "2000s"] },
  { title: "Hate To Say I Told You So", artist: "The Hives", categories: ["rock", "indie", "2000s"] },
  { title: "Supermassive Black Hole", artist: "Muse", categories: ["rock", "2000s"] },
  { title: "In the End", artist: "Linkin Park", categories: ["rock", "2000s"] },
  { title: "Boulevard of Broken Dreams", artist: "Green Day", categories: ["rock", "2000s"] },
  { title: "Sk8er Boi", artist: "Avril Lavigne", categories: ["pop", "rock", "2000s"] },
  { title: "Seven Nation Army", artist: "The White Stripes", categories: ["rock", "2000s"] },
  { title: "Times Like These", artist: "Foo Fighters", categories: ["rock", "2000s"] },
  { title: "Someday", artist: "Nickelback", categories: ["rock", "2000s"] },
  { title: "Blurry", artist: "Puddle Of Mudd", categories: ["rock", "2000s"] },
  { title: "Lonely Day", artist: "System of A Down", categories: ["rock", "2000s"] },
  { title: "Dani California", artist: "Red Hot Chili Peppers", categories: ["rock", "2000s"] },
  { title: "Chop Suey!", artist: "System of A Down", categories: ["rock", "2000s"] },
  { title: "Kryptonite", artist: "3 Doors Down", categories: ["rock", "2000s"] },
  { title: "Like a Stone", artist: "Audioslave", categories: ["rock", "2000s"] },
  { title: "The Middle", artist: "Jimmy Eat World", categories: ["rock", "2000s"] },
  { title: "Brown Eyed Girl", artist: "Van Morrison", categories: ["rock", "pop", "60s"] },
  { title: "These Boots Are Made for Walkin'", artist: "Nancy Sinatra", categories: ["pop", "60s"] },
  { title: "In My Life", artist: "The Beatles", categories: ["rock", "pop", "60s"] },
  { title: "Son of a Preacher Man", artist: "Dusty Springfield", categories: ["rnb", "pop", "60s"] },

  { title: "Starman", artist: "David Bowie", categories: ["rock", "pop", "70s"] },
  { title: "Your Song", artist: "Elton John", categories: ["pop", "rnb", "70s"] },
  { title: "Tiny Dancer", artist: "Elton John", categories: ["pop", "rock", "70s"] },
  { title: "Don't Stop", artist: "Fleetwood Mac", categories: ["rock", "pop", "70s"] },
  { title: "We Are Family", artist: "Sister Sledge", categories: ["rnb", "dance", "70s"] },
  { title: "Car Wash", artist: "Rose Royce", categories: ["rnb", "dance", "70s"] },
  { title: "The Chain", artist: "Fleetwood Mac", categories: ["rock", "70s"] },

  { title: "Under Pressure", artist: "Queen", categories: ["rock", "pop", "80s"] },
  { title: "With or Without You", artist: "U2", categories: ["rock", "80s"] },
  { title: "Modern Love", artist: "David Bowie", categories: ["rock", "pop", "80s"] },
  { title: "Just Like Heaven", artist: "The Cure", categories: ["rock", "indie", "80s"] },
  { title: "Don't You Want Me", artist: "The Human League", categories: ["pop", "dance", "80s"] },
  { title: "West End Girls", artist: "Pet Shop Boys", categories: ["pop", "dance", "80s"] },
  { title: "Maneater", artist: "Hall & Oates", categories: ["pop", "rnb", "80s"] },
  { title: "Jack & Diane", artist: "John Mellencamp", categories: ["rock", "pop", "80s"] },
  { title: "Running Up That Hill", artist: "Kate Bush", categories: ["pop", "rock", "80s"] },
  { title: "Everybody Wants to Rule the World", artist: "Tears for Fears", categories: ["pop", "rock", "80s"] },
  { title: "Against All Odds", artist: "Phil Collins", categories: ["pop", "soundtracks", "80s"] },
  { title: "Wake Me Up Before You Go-Go", artist: "Wham!", categories: ["pop", "dance", "80s"] },
  { title: "I Wanna Know What Love Is", artist: "Foreigner", categories: ["rock", "pop", "80s"] },

  { title: "No Diggity", artist: "Blackstreet", categories: ["rnb", "pop", "90s"] },
  { title: "The Sign", artist: "Ace of Base", categories: ["pop", "dance", "90s"] },
  { title: "Kiss from a Rose", artist: "Seal", categories: ["rnb", "pop", "soundtracks", "90s"] },
  { title: "Iris", artist: "The Goo Goo Dolls", categories: ["rock", "pop", "90s"] },
  { title: "Vogue", artist: "Madonna", categories: ["pop", "dance", "90s"] },
  { title: "Black Velvet", artist: "Alannah Myles", categories: ["rock", "pop", "90s"] },
  { title: "You Oughta Know", artist: "Alanis Morissette", categories: ["rock", "pop", "90s"] },
  { title: "Ray of Light", artist: "Madonna", categories: ["pop", "dance", "90s"] },
  { title: "One", artist: "U2", categories: ["rock", "pop", "90s"] },
  { title: "Breathe", artist: "Faith Hill", categories: ["pop", "rnb", "90s"] },
  { title: "The Boy Is Mine", artist: "Brandy", categories: ["rnb", "pop", "90s"] },
  { title: "Around the World", artist: "Red Hot Chili Peppers", categories: ["rock", "dance", "90s"] },

  { title: "Yeah!", artist: "Usher", categories: ["rnb", "pop", "dance", "2000s"] },
  { title: "American Idiot", artist: "Green Day", categories: ["rock", "pop", "2000s"] },
  { title: "Welcome to the Black Parade", artist: "My Chemical Romance", categories: ["rock", "indie", "2000s"] },
  { title: "Last Nite", artist: "The Strokes", categories: ["rock", "indie", "2000s"] },
  { title: "Stacy's Mom", artist: "Fountains of Wayne", categories: ["rock", "pop", "2000s"] },
  { title: "The Reason", artist: "Hoobastank", categories: ["rock", "pop", "2000s"] },
  { title: "Gold Digger", artist: "Kanye West", categories: ["rnb", "pop", "2000s"] },
  { title: "Where Is the Love?", artist: "The Black Eyed Peas", categories: ["pop", "rnb", "2000s"] },
  { title: "Big Girls Don't Cry", artist: "Fergie", categories: ["pop", "rnb", "2000s"] },

  { title: "Pompeii", artist: "Bastille", categories: ["indie", "pop", "rock", "2010s"] },
  { title: "Human", artist: "The Killers", categories: ["rock", "indie", "2010s"] },
  { title: "Hotline Bling", artist: "Drake", categories: ["rnb", "pop", "2010s"] },
  { title: "Can't Feel My Face", artist: "The Weeknd", categories: ["rnb", "pop", "dance", "2010s"] },
  { title: "Sorry", artist: "Justin Bieber", categories: ["pop", "dance", "rnb", "2010s"] },
  { title: "Work", artist: "Rihanna", categories: ["pop", "rnb", "dance", "2010s"] },
  { title: "24K Magic", artist: "Bruno Mars", categories: ["pop", "rnb", "dance", "2010s"] },
  { title: "Havana", artist: "Camila Cabello", categories: ["pop", "dance", "2010s"] },
  { title: "Shallow", artist: "Lady Gaga", categories: ["pop", "rock", "soundtracks", "2010s"] },
  { title: "XO", artist: "Beyonce", categories: ["pop", "rnb", "2010s"] },
  { title: "Safe and Sound", artist: "Capital Cities", categories: ["pop", "indie", "dance", "2010s"] },

  { title: "Snooze", artist: "SZA", categories: ["rnb", "pop", "2020s"] },
  { title: "Fortnight", artist: "Taylor Swift", categories: ["pop", "rnb", "2020s"] },
  { title: "Golden Hour", artist: "JVKE", categories: ["pop", "indie", "2020s"] },
  { title: "Paint the Town Red", artist: "Doja Cat", categories: ["pop", "rnb", "2020s"] },
  { title: "Vampire", artist: "Olivia Rodrigo", categories: ["pop", "rock", "2020s"] },
  { title: "Lil Boo Thang", artist: "Paul Russell", categories: ["pop", "rnb", "dance", "2020s"] },
  { title: "I Had Some Help", artist: "Post Malone", categories: ["pop", "2020s"] },
  { title: "Beautiful Things", artist: "Benson Boone", categories: ["pop", "rock", "2020s"] },
  { title: "TEXAS HOLD 'EM", artist: "Beyonce", categories: ["pop", "rnb", "2020s"] },
  { title: "Fast Car", artist: "Luke Combs", categories: ["pop", "2020s"] },
  { title: "greedy", artist: "Tate McRae", categories: ["pop", "dance", "2020s"] },
  { title: "Calm Down", artist: "Rema", categories: ["pop", "rnb", "dance", "2020s"] },
  { title: "Please Please Please", artist: "Sabrina Carpenter", categories: ["pop", "2020s"] },
].map((song) => (
  song.categories.includes("opm") ? { ...song, categories: ["opm"] } : song
));

const CATEGORIES = [
  { id: "pop", label: "Pop", group: "genre" },
  { id: "rock", label: "Rock", group: "genre" },
  { id: "opm", label: "OPM", group: "genre" },
  { id: "rnb", label: "R&B / Soul", group: "genre" },
  { id: "dance", label: "Dance", group: "genre" },
  { id: "indie", label: "Indie", group: "genre" },
  { id: "soundtracks", label: "Soundtracks", group: "genre" },
  { id: "classics", label: "Classics", group: "genre" },
  { id: "60s", label: "60s", group: "decade" },
  { id: "70s", label: "70s", group: "decade" },
  { id: "80s", label: "80s", group: "decade" },
  { id: "90s", label: "90s", group: "decade" },
  { id: "2000s", label: "2000s", group: "decade" },
  { id: "2010s", label: "2010s", group: "decade" },
  { id: "2020s", label: "2020s", group: "decade" },
];

const ROUND_SECONDS = 30;
const ROUND_POINTS = 100;
const NEXT_SONG_COUNTDOWN = 3;
const MIX_SONG_LIMIT = 15;
const PLAY_HISTORY_KEY = "tunify-play-history-v1";

function Icon({ name, size = 20, className = "" }) {
  const paths = {
    note: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>,
    play: <path d="m8 5 12 7-12 7V5Z" fill="currentColor" stroke="none" />,
    pause: <><path d="M8 5h3v14H8z" fill="currentColor" stroke="none" /><path d="M15 5h3v14h-3z" fill="currentColor" stroke="none" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    refresh: <><path d="M20 7v5h-5" /><path d="M4 17v-5h5" /><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2" /></>,
    volume: <><path d="m11 5-6 4H2v6h3l6 4V5Z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M19 5a10 10 0 0 1 0 14" /></>,
    headphones: <><path d="M3 14v-3a9 9 0 0 1 18 0v3" /><path d="M5 14h2v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2ZM19 14h-2v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2Z" /></>,
    sparkles: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    github: <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.3c.1-1-.3-1.8-.8-2.3 2.7-.3 5.6-1.3 5.6-6A4.7 4.7 0 0 0 18.5 7a4.3 4.3 0 0 0-.1-3.4S17.4 3.3 15 4.9a11.6 11.6 0 0 0-6 0C6.6 3.3 5.6 3.6 5.6 3.6A4.3 4.3 0 0 0 5.5 7a4.7 4.7 0 0 0-1.3 3.4c0 4.7 2.9 5.7 5.6 6-.5.5-.9 1.3-.8 2.3V22" />,
    linkedin: <><path d="M5 9H2v12h3V9ZM3.5 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM9 21V9h3v2c1-3 8-3 8 3v7h-3v-6c0-3-5-3-5 0v6H9Z" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 7 9-7" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function getLeadArtist(artist) {
  return artist.split(/\s+(?:feat(?:uring)?\.?|ft\.?)\s+/i)[0].trim();
}

function searchDeezerJsonp(searchText) {
  return new Promise((resolve, reject) => {
    const callbackName = `tunifyDeezer${Date.now()}${Math.random().toString(36).slice(2)}`;
    const script = document.createElement("script");
    const timeoutId = window.setTimeout(() => {
      cleanup();
      reject(new Error("Deezer could not be reached. Please try again."));
    }, 10000);

    function cleanup() {
      window.clearTimeout(timeoutId);
      delete window[callbackName];
      script.remove();
    }

    window[callbackName] = (result) => {
      cleanup();
      resolve(result);
    };
    script.onerror = () => {
      cleanup();
      reject(new Error("Deezer could not be reached. Please try again."));
    };
    script.src = `https://api.deezer.com/search?q=${encodeURIComponent(searchText)}&output=jsonp&callback=${callbackName}`;
    document.head.appendChild(script);
  });
}

function getSongId(song) {
  return `${normalize(song.title)}::${normalize(song.artist)}`;
}

function readPlayHistory() {
  const emptyHistory = { playedSongIds: [], firstSongByCategory: {} };
  try {
    const savedHistory = window.localStorage.getItem(PLAY_HISTORY_KEY);
    if (!savedHistory) return { data: emptyHistory, error: "" };

    const parsedHistory = JSON.parse(savedHistory);
    const validHistory = parsedHistory &&
      Array.isArray(parsedHistory.playedSongIds) &&
      parsedHistory.playedSongIds.every((songId) => typeof songId === "string") &&
      parsedHistory.firstSongByCategory &&
      typeof parsedHistory.firstSongByCategory === "object" &&
      !Array.isArray(parsedHistory.firstSongByCategory) &&
      Object.values(parsedHistory.firstSongByCategory).every((songId) => typeof songId === "string");

    if (!validHistory) {
      return {
        data: emptyHistory,
        error: "Saved song history was invalid, so this run may include songs you've heard before.",
      };
    }

    return {
      data: {
        playedSongIds: [...new Set(parsedHistory.playedSongIds)],
        firstSongByCategory: parsedHistory.firstSongByCategory,
      },
      error: "",
    };
  } catch {
    return {
      data: emptyHistory,
      error: "Played-song history couldn't be read, so this run may include songs you've heard before.",
    };
  }
}

function shuffleSongs(songs) {
  const shuffled = [...songs];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function getScoreMessage(score, maxScore) {
  const performance = maxScore ? score / maxScore : 0;
  if (performance >= 0.75) return "Incredible ears — you absolutely crushed this mix!";
  if (performance >= 0.4) return "Amazing run — your music knowledge is on point!";
  if (score > 0) return "Great job — you've got a good ear for music!";
  return "You finished the mix! Try another one and build your score.";
}

function App() {
  const [initialPlayHistory] = useState(readPlayHistory);
  const [historyWarning, setHistoryWarning] = useState(initialPlayHistory.error);
  const [playerName, setPlayerName] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("idle");
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [remaining, setRemaining] = useState(ROUND_SECONDS);
  const [mixSongCount, setMixSongCount] = useState(0);
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  const [track, setTrack] = useState(null);
  const [error, setError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [clueRevealed, setClueRevealed] = useState(false);
  const [nextCountdown, setNextCountdown] = useState(null);
  const audioRef = useRef(null);
  const usedSongsRef = useRef([]);
  const playHistoryRef = useRef(initialPlayHistory.data);
  const runQueueRef = useRef([]);
  const firstSongRef = useRef(null);
  const requestIdRef = useRef(0);

  const selectedCategory = CATEGORIES.find((item) => item.id === category);
  const categoryLabel = category === "all" ? "All songs" : selectedCategory?.label || "All songs";
  const categorySongCount = category === "all"
    ? SONGS.length
    : SONGS.filter((song) => song.categories.includes(category)).length;
  const isActive = status === "playing";

  useEffect(() => {
    if (!isActive || !track) return undefined;
    const timer = window.setInterval(() => {
      setRemaining((time) => Math.max(0, time - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isActive, track]);

  useEffect(() => {
    if (!isActive || !track || remaining !== 0) return;
    setStatus("missed");
    setFeedback("Time's up! Here's the answer.");
    setStreak(0);
    setNextCountdown(NEXT_SONG_COUNTDOWN);
  }, [isActive, remaining, track]);

  useEffect(() => {
    if (nextCountdown === null || (status !== "won" && status !== "missed")) return undefined;
    const timer = window.setTimeout(() => {
      if (nextCountdown === 1) {
        setNextCountdown(null);
        startRound();
      } else {
        setNextCountdown(nextCountdown - 1);
      }
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [nextCountdown, status]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (status === "playing" && track) {
      audio.currentTime = 0;
      setProgress(0);
      audio.play().catch(() => {
        setError("Auto-play was blocked. Press play to start the preview.");
      });
      return;
    }
    audio.pause();
    setIsPlaying(false);
    if (!track) {
      audio.currentTime = 0;
      setProgress(0);
    }
  }, [status, track]);

  function chooseSong() {
    const categorySongs = SONGS.filter((song) => category === "all" || song.categories.includes(category));
    if (runQueueRef.current.length === 0) {
      const playedSongIds = new Set(playHistoryRef.current.playedSongIds);
      const unplayedSongs = categorySongs.filter((song) => !playedSongIds.has(getSongId(song)));
      const previouslyPlayedSongs = categorySongs.filter((song) => playedSongIds.has(getSongId(song)));
      runQueueRef.current = [
        ...shuffleSongs(unplayedSongs),
        ...shuffleSongs(previouslyPlayedSongs),
      ].slice(0, Math.min(MIX_SONG_LIMIT, categorySongs.length));
      const previousFirstSongId = playHistoryRef.current.firstSongByCategory[category];
      if (runQueueRef.current.length > 1 && getSongId(runQueueRef.current[0]) === previousFirstSongId) {
        const differentFirstIndex = runQueueRef.current.findIndex((song) => getSongId(song) !== previousFirstSongId);
        [runQueueRef.current[0], runQueueRef.current[differentFirstIndex]] = [
          runQueueRef.current[differentFirstIndex],
          runQueueRef.current[0],
        ];
      }
    }
    return runQueueRef.current.find((song) => !usedSongsRef.current.includes(getSongId(song))) || null;
  }

  function savePlayHistory() {
    try {
      window.localStorage.setItem(PLAY_HISTORY_KEY, JSON.stringify(playHistoryRef.current));
      setHistoryWarning("");
    } catch {
      setHistoryWarning("Played-song history couldn't be saved. Songs may repeat if you restart Tunify.");
    }
  }

  function rememberPlayedSong(song) {
    const songId = getSongId(song);
    if (!playHistoryRef.current.playedSongIds.includes(songId)) {
      playHistoryRef.current.playedSongIds = [...playHistoryRef.current.playedSongIds, songId];
    }
    if (!firstSongRef.current) {
      firstSongRef.current = songId;
      playHistoryRef.current.firstSongByCategory[category] = songId;
    }
    savePlayHistory();
  }

  async function startRound() {
    const song = chooseSong();
    if (!song) {
      setMixSongCount(round);
      setTrack(null);
      setGuess("");
      setFeedback("");
      setError("");
      setClueRevealed(false);
      setRemaining(0);
      setStatus("complete");
      return;
    }

    const requestId = ++requestIdRef.current;
    setMixSongCount(runQueueRef.current.length);
    usedSongsRef.current = [...usedSongsRef.current, getSongId(song)];
    setStatus("loading");
    setGuess("");
    setFeedback("");
    setClueRevealed(false);
    setNextCountdown(null);
    setTrack(null);
    setError("");
    setRemaining(ROUND_SECONDS);

    try {
      const searchText = `${song.title} ${song.artist}`;
      const result = await searchDeezerJsonp(searchText);
      const candidates = result.data || [];
      const playable = candidates.filter((item) => item.preview);
      if (playable.length === 0) {
        if (requestId !== requestIdRef.current) return;
        return startRound();
      }

      const matchingTitles = playable.filter((item) => normalize(item.title).includes(normalize(song.title)));
      const selected = matchingTitles.find((item) => {
        const resultArtist = normalize(item.artist?.name || "");
        const answerArtist = normalize(getLeadArtist(song.artist));
        return Boolean(
          resultArtist &&
          answerArtist &&
          (resultArtist.includes(answerArtist) || answerArtist.includes(resultArtist)),
        );
      });
      if (!selected) {
        if (requestId !== requestIdRef.current) return;
        return startRound();
      }
      if (requestId !== requestIdRef.current) return;
      rememberPlayedSong(song);
      setRound((value) => value + 1);
      setTrack({
        preview: selected.preview,
        cover: selected.album?.cover_medium || selected.album?.cover || "",
        answer: song,
      });
      setStatus("playing");
    } catch (requestError) {
      if (requestId !== requestIdRef.current) return;
      setStatus("error");
      setError(requestError.message || "Couldn't load a song. Please try again.");
    }
  }

  async function toggleAudio() {
    if (!audioRef.current || !track) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }
    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setError("Audio playback was blocked. Press play to try again.");
    }
  }

  function submitGuess(event) {
    event.preventDefault();
    if (!track || !guess.trim() || !isActive) return;
    if (normalize(guess) === normalize(track.answer.title)) {
      const earned = ROUND_POINTS + remaining * 2;
      setScore((value) => value + earned);
      setStreak((value) => {
        const nextStreak = value + 1;
        setBestStreak((best) => Math.max(best, nextStreak));
        return nextStreak;
      });
      setStatus("won");
      setFeedback(`That's it! +${earned} points`);
      setNextCountdown(NEXT_SONG_COUNTDOWN);
    } else {
      setFeedback("Not quite. Give it another listen!");
    }
  }

  function skipRound() {
    if (!track) return;
    setStatus("missed");
    setFeedback("Skipped. Here's the answer.");
    setStreak(0);
    setNextCountdown(NEXT_SONG_COUNTDOWN);
  }

  function resetGame() {
    requestIdRef.current += 1;
    if (audioRef.current) audioRef.current.pause();
    usedSongsRef.current = [];
    runQueueRef.current = [];
    firstSongRef.current = null;
    setRound(0);
    setMixSongCount(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setTrack(null);
    setGuess("");
    setFeedback("");
    setClueRevealed(false);
    setNextCountdown(null);
    setError("");
    setRemaining(ROUND_SECONDS);
    setStatus("idle");
  }

  const canPlay = Boolean(track && isActive);
  const secondsLabel = `0:${String(remaining).padStart(2, "0")}`;

  return (
    <>
      <div className="tape-backdrop" aria-hidden="true">
        <img src={`${import.meta.env.BASE_URL}images/vintage-cassette-radio.jpg`} alt="" />
        <span className="tape-backdrop-sticker">SIDE A</span>
        <span className="tape-backdrop-caption">TUNIFY ARCHIVE / 001</span>
      </div>
      <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={(event) => event.preventDefault()} aria-label="Tunify home">
          <span className="brand-mark"><Icon name="note" size={21} /></span>
          <span>tunify<span className="brand-period">.</span></span>
        </a>
        <div className="topbar-right">
          <span className="topbar-caption"><span className="live-dot" /> THE DAILY MIX</span>
          <button className="reset-button" type="button" onClick={resetGame} aria-label="Reset game">
            <Icon name="refresh" size={17} />
          </button>
        </div>
      </header>

      <section className="intro">
        <div className="eyebrow"><Icon name="sparkles" size={15} /> THE MUSIC GUESSING GAME</div>
        <h1>Hear it.<br /><span>Name it.</span></h1>
        <p>Every song has a story. Can you recognize yours from just a tune?</p>
        <div className="intro-meta">
          <span><Icon name="headphones" size={16} /> 30-second previews</span>
          <span className="meta-divider" />
          <span>No artist names. Just your ears.</span>
        </div>
      </section>
      {historyWarning && <div className="inline-error" role="status">{historyWarning}</div>}

      {status === "idle" ? (
        <section className="setup-layout" aria-label="Set up your game">
          <div className="setup-copy">
            <span className="section-kicker">YOUR GAME, YOUR RULES</span>
            <h2>Make it your <span>mix.</span></h2>
            <p>Choose your music mix and tell us what to call you. Your first mystery tune is just one click away.</p>
            <div className="setup-benefit"><Icon name="headphones" size={17} /> Each game has up to 15 songs</div>
            <div className="setup-benefit"><Icon name="sparkles" size={17} /> First-letter clues when you need a nudge</div>
          </div>
          <form
            className="setup-card"
            onSubmit={(event) => {
              event.preventDefault();
              const name = playerName.trim();
              if (!name) return;
              setPlayerName(name);
              startRound();
            }}
          >
            <label className="section-kicker" htmlFor="player-name">WHAT SHOULD WE CALL YOU?</label>
            <input
              id="player-name"
              className="player-name-input"
              type="text"
              placeholder="Your name"
              value={playerName}
              onChange={(event) => setPlayerName(event.target.value)}
              maxLength={24}
              autoComplete="off"
              required
            />
            <div className="setup-category-heading">
              <span className="section-kicker">CHOOSE YOUR MIX</span>
              <span className="setup-helper-note">Up to 15 songs per game</span>
            </div>
            <button
              type="button"
              className={`category-option all-songs-option ${category === "all" ? "selected" : ""}`}
              onClick={() => {
                setCategory("all");
                usedSongsRef.current = [];
                runQueueRef.current = [];
                firstSongRef.current = null;
              }}
              aria-pressed={category === "all"}
            >
              <span>All songs</span>
              <small>{SONGS.length}</small>
            </button>
            {["genre", "decade"].map((group) => (
              <div className="category-group" key={group}>
                <span className="category-group-title">{group === "genre" ? "GENRES" : "DECADES"}</span>
                <div className="category-options">
                  {CATEGORIES.filter((item) => item.group === group).map((item) => {
                    const count = SONGS.filter((song) => song.categories.includes(item.id)).length;
                    return (
                      <button
                        type="button"
                        className={`category-option ${category === item.id ? "selected" : ""}`}
                        key={item.id}
                        onClick={() => {
                          setCategory(item.id);
                          usedSongsRef.current = [];
                          runQueueRef.current = [];
                          firstSongRef.current = null;
                        }}
                        aria-pressed={category === item.id}
                      >
                        <span>{item.label}</span>
                        <small>{count}</small>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <button className="start-game-button" type="submit" disabled={!playerName.trim()}>
              Start listening <Icon name="arrow" size={18} />
            </button>
            <span className="setup-footnote">Played songs are remembered on this device — no account needed.</span>
          </form>
        </section>
      ) : (
      <section className="game-layout" aria-label="Tunify game">
        <div className="game-main">
          <div className="section-heading">
            <div>
              <span className="section-kicker">YOUR ROUND</span>
              <h2>{status === "complete" ? "Mix complete" : `Round ${round}`}</h2>
            </div>
            <div className="round-count"><span>{String(round).padStart(2, "0")}</span><span className="round-slash">/</span> {mixSongCount || Math.min(MIX_SONG_LIMIT, categorySongCount)}</div>
          </div>

          <div className={`player-card ${status === "won" ? "player-card-won" : ""}`}>
            <div className="player-topline">
              <span className="playing-label">
                <span className="equalizer" aria-hidden="true"><i /><i /><i /><i /></span>
                {status === "complete" ? "MIX COMPLETE" : status === "idle" ? "YOUR LISTENING ROOM" : status === "loading" ? "FINDING YOUR TUNE" : "MYSTERY TRACK"}
              </span>
              <span className="timer-pill" data-urgent={remaining <= 8 && isActive}>
                <span className="timer-dot" /> {secondsLabel}
              </span>
            </div>

            <div className="artwork-wrap">
              <div className="artwork-glow" />
              <div className={`artwork ${track?.cover ? "has-cover" : ""}`}>
                {track?.cover ? (
                  <img src={track.cover} alt="" />
                ) : (
                  <div className="artwork-placeholder">
                    <div className="artwork-ring ring-one" />
                    <div className="artwork-ring ring-two" />
                    <div className="artwork-note"><Icon name="note" size={39} /></div>
                    <span className="artwork-orbit orbit-one" />
                    <span className="artwork-orbit orbit-two" />
                  </div>
                )}
                {status === "loading" && <div className="artwork-loading"><span /></div>}
                {status === "idle" && <div className="artwork-lock">?</div>}
                {(status === "won" || status === "missed") && <div className="artwork-overlay"><Icon name={status === "won" ? "check" : "note"} size={25} /></div>}
              </div>
              <span className="artwork-caption">TUNIFY ORIGINALS <span>✦</span></span>
            </div>

            <div className="track-info">
              <div className="track-title">
                {status === "complete" && (
                  <div className="completion-message">
                    <span className="section-kicker">MIX COMPLETE</span>
                    <h3>Congratulations, {playerName}!</h3>
                    <p>{getScoreMessage(score, mixSongCount * (ROUND_POINTS + ROUND_SECONDS * 2))}</p>
                    <div className="final-score">
                      <span>FINAL SCORE</span>
                      <strong>{score.toLocaleString()} <small>points</small></strong>
                    </div>
                  </div>
                )}
                {status === "idle" && <><h3>The next tune is yours</h3><p>Press play and trust your instincts.</p></>}
                {status === "loading" && <><h3>Setting the scene...</h3><p>Finding a tune just for you.</p></>}
                {isActive && <><h3>What song is this?</h3><p>Listen close. The artist stays a mystery.</p></>}
                {(status === "won" || status === "missed") && track && (
                  <><h3>{track.answer.title}</h3><p>{track.answer.artist}<span className="answer-separator"> · </span>you got the tune</p></>
                )}
                {status === "error" && <><h3>We lost the beat</h3><p>{error}</p></>}
              </div>
              {status !== "complete" && (
                <div className="cover-tag">
                  <span /> ORIGINAL VOCALS
                </div>
              )}
            </div>

            <div className="audio-progress">
              <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
              <div className="progress-time"><span>{isPlaying ? "PLAYING" : track ? "PREVIEW" : "READY"}</span><span>0:30</span></div>
            </div>

            <audio
              ref={audioRef}
              src={track?.preview || undefined}
              onTimeUpdate={(event) => {
                const duration = event.currentTarget.duration || 30;
                setProgress((event.currentTarget.currentTime / duration) * 100);
              }}
              onEnded={() => setIsPlaying(false)}
              onPause={() => setIsPlaying(false)}
              onPlay={() => setIsPlaying(true)}
              onError={() => setError("This preview couldn't be played. Try another round.")}
            />
            <div className="player-controls">
              <span className="volume-icon"><Icon name="volume" size={18} /></span>
              <button
                className="play-button"
                type="button"
                onClick={toggleAudio}
                disabled={!canPlay}
                aria-label={isPlaying ? "Pause preview" : "Play preview"}
              >
                <Icon name={isPlaying ? "pause" : "play"} size={21} />
              </button>
              <span className="control-hint">{status === "idle" ? "START A ROUND TO LISTEN" : isPlaying ? "TAP TO PAUSE" : "TAP TO LISTEN"}</span>
              <span className="audio-duration"><Icon name="headphones" size={16} /> 0:30</span>
            </div>
          </div>

          {error && status !== "error" && <div className="inline-error"><Icon name="close" size={15} /> {error}</div>}

          <div className="guess-area">
            <form className="guess-form" onSubmit={submitGuess}>
              <label className="sr-only" htmlFor="song-guess">Your song guess</label>
              <input
                id="song-guess"
                type="text"
                placeholder="Type your guess..."
                value={guess}
                onChange={(event) => setGuess(event.target.value)}
                disabled={!isActive}
                autoComplete="off"
              />
              <button className="guess-button" type="submit" disabled={!isActive || !guess.trim()}>
                Guess it <Icon name="arrow" size={17} />
              </button>
            </form>
            <div className="guess-foot">
              <span className={feedback.startsWith("That's it") ? "feedback-success" : "feedback"}>
                {feedback || (status === "complete" ? "No repeats — you've reached the end of this mix!" : isActive ? "Psst... song title only, no artist needed." : "Your answer is waiting in the wings.")}
              </span>
              {isActive && (
                <div className="round-actions">
                  <button
                    className="clue-button"
                    type="button"
                    onClick={() => setClueRevealed(true)}
                    disabled={clueRevealed}
                  >
                    <Icon name="sparkles" size={14} />
                    {clueRevealed ? `Starts with “${track.answer.title[0]}”` : "Reveal clue"}
                  </button>
                  <button className="skip-button" type="button" onClick={skipRound}>Skip song</button>
                </div>
              )}
              {status === "error" && <button className="skip-button" type="button" onClick={startRound}>Try another <Icon name="refresh" size={14} /></button>}
              {(status === "won" || status === "missed") && (
                <span className="next-countdown" aria-live="polite">
                  Next song in <strong>{nextCountdown ?? NEXT_SONG_COUNTDOWN}</strong>…
                </span>
              )}
              {status === "complete" && <button className="next-button" type="button" onClick={resetGame}>Choose another mix <Icon name="arrow" size={15} /></button>}
            </div>
          </div>
        </div>

        <aside className="game-sidebar">
          <div className="player-tag">
            <div><span>PLAYING AS</span><strong>{playerName}</strong></div>
            <div><span>YOUR MIX</span><strong>{categoryLabel}</strong></div>
          </div>
          <section className="stats-panel">
            <span className="section-kicker">YOUR SESSION</span>
            <div className="stat-row"><span>Score</span><strong>{score.toLocaleString()}<small> pts</small></strong></div>
            <div className="stat-divider" />
            <div className="stat-row"><span>Current streak</span><strong className="streak-value">{streak}<small> {streak === 1 ? "song" : "songs"}</small></strong></div>
            <div className="stat-divider" />
            <div className="stat-row"><span>Best streak</span><strong>{bestStreak}<small> {bestStreak === 1 ? "song" : "songs"}</small></strong></div>
          </section>

          <div className="tip-card">
            <span className="tip-icon"><Icon name="headphones" size={18} /></span>
            <div><strong>Pro tip</strong><p>Focus on the melody, not the voice. The rhythm might give it away.</p></div>
          </div>
        </aside>
      </section>
      )}

      <section className="developers-section" aria-labelledby="developer-title">
        <div className="developer-heading">
          <span className="section-kicker">BEHIND THE MIX</span>
          <h2 id="developer-title">Built by a developer</h2>
        </div>
        <article className="developer-card">
          <img
            className="developer-photo"
            src={`${import.meta.env.BASE_URL}images/john-paul-corre.jpg`}
            alt="John Paul Corre"
          />
          <div className="developer-copy">
            <span className="developer-status"><span /> Available for opportunities</span>
            <h3>John Paul Corre</h3>
            <p>Full-stack developer based in Manila, Philippines. Building thoughtful web experiences with PHP, Vue, TypeScript, Python, and MySQL.</p>
            <div className="developer-links">
              <a href="https://github.com/polszstack" target="_blank" rel="noopener noreferrer" aria-label="John Paul Corre on GitHub"><Icon name="github" size={17} /> GitHub</a>
              <a href="https://www.linkedin.com/in/john-paul-daiz-corre-504006398/" target="_blank" rel="noopener noreferrer" aria-label="John Paul Corre on LinkedIn"><Icon name="linkedin" size={17} /> LinkedIn</a>
              <a href="mailto:jvanpablo455@gmail.com" aria-label="Email John Paul Corre"><Icon name="mail" size={17} /> Email</a>
            </div>
          </div>
        </article>
      </section>

      <footer className="footer">
        <span>MADE FOR MUSIC LOVERS <span className="footer-heart">♥</span></span>
        <span className="footer-brand"><Icon name="note" size={14} /> TUNIFY</span>
        <span>ONE TUNE AT A TIME</span>
      </footer>
      </main>
    </>
  );
}

export default App;
