import React, { useEffect, useRef, useState } from "react";

const SONGS = [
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
  { title: "Titanium", artist: "David Guetta", categories: ["dance", "pop", "2010s"] },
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
    setRound((value) => value + 1);
    setGuess("");
    setFeedback("");
    setClueRevealed(false);
    setNextCountdown(null);
    setTrack(null);
    setError("");
    setRemaining(ROUND_SECONDS);

    try {
      const searchText = `${song.title} ${song.artist}`;
      const query = encodeURIComponent(searchText);
      const response = await fetch(`/api/deezer/search?q=${query}`);
      if (!response.ok) throw new Error("Deezer couldn't be reached. Please try again.");
      const result = await response.json();
      const candidates = result.data || [];
      const playable = candidates.filter((item) => item.preview);
      if (playable.length === 0) {
        throw new Error("No preview is available for this song right now. Try another round.");
      }

      const matchingTitles = playable.filter((item) => normalize(item.title).includes(normalize(song.title)));
      const selected = matchingTitles.find((item) => {
        const resultArtist = normalize(item.artist?.name || "");
        const answerArtist = normalize(song.artist);
        return Boolean(
          resultArtist &&
          answerArtist &&
          (resultArtist.includes(answerArtist) || answerArtist.includes(resultArtist)),
        );
      });
      if (!selected) {
        throw new Error("Couldn't find a preview of the original recording. Try another round.");
      }
      if (requestId !== requestIdRef.current) return;
      rememberPlayedSong(song);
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
        <img src="/images/vintage-cassette-radio.jpg" alt="" />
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
