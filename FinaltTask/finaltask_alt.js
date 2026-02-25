
//Create a variable with type array of object to save song lists with song details
const songList = [
  // { title: "Get Lucky", artist: ["Daft Punk", "Pharrell Williams", "Nile Rodgers"], genre: ["Electronic", "Funk", "Disco"], duration: "4:09" },
  // { title: "Lose Yourself to Dance", artist: ["Daft Punk", "Pharrell Williams"], genre: ["Electronic", "Funk", "Dance"], duration: "5:53" },
  // { title: "Starboy", artist: ["The Weeknd", "Daft Punk"], genre: ["R&B", "Electronic", "Pop"], duration: "3:50" },
  // { title: "I Feel It Coming", artist: ["The Weeknd", "Daft Punk"], genre: ["R&B", "Electronic", "Pop"], duration: "4:29" },
  // { title: "Love Me Harder", artist: ["Ariana Grande", "The Weeknd"], genre: ["Pop", "R&B", "Synthpop"], duration: "3:56" },
  // { title: "Die For You (Remix)", artist: ["The Weeknd", "Ariana Grande"], genre: ["R&B", "Pop"], duration: "3:52" },
  // { title: "Rain On Me", artist: ["Lady Gaga", "Ariana Grande"], genre: ["Pop", "Dance", "Electronic"], duration: "3:02" },
  // { title: "Just Dance", artist: ["Lady Gaga", "Colby O'Donis"], genre: ["Pop", "Electronic", "Dance"], duration: "4:02" },
  // { title: "Uptown Funk", artist: ["Mark Ronson", "Bruno Mars"], genre: ["Funk", "Pop"], duration: "4:30" },
  // { title: "Please Me", artist: ["Bruno Mars", "Cardi B"], genre: ["R&B", "Hip Hop", "Pop"], duration: "3:20" },
  // { title: "Uptown Funk", artist: ["Mark Ronson", "Bruno Mars"], genre: ["Funk", "Pop"], duration: "4:30" },
  // { title: "Despacito", artist: ["Luis Fonsi", "Daddy Yankee"], genre: ["Reggaeton", "Latin Pop"], duration: "3:48" },
  // { title: "Blinding Lights", artist: ["The Weeknd"], genre: ["Synthpop", "R&B"], duration: "3:20" },
  // { title: "Save Your Tears (Remix)", artist: ["The Weeknd", "Ariana Grande"], genre: ["Synthpop", "Pop"], duration: "3:11" },
  // { title: "Industry Baby", artist: ["Lil Nas X", "Jack Harlow"], genre: ["Hip Hop", "Pop Rap"], duration: "3:32" },
  // { title: "Smells Like Teen Spirit", artist: ["Nirvana"], genre: ["Grunge", "Alternative Rock"], duration: "5:01" },
  // { title: "Numb / Encore", artist: ["Linkin Park", "JAY-Z"], genre: ["Nu Metal", "Hip Hop"], duration: "3:25" },


  // //trial safe
  // 1. Data Normal (Pembanding)
  { title: "Normal Track", artist: ["Good Boy"], genre: ["Pop"], duration: "3:30" },

  // 2. Lupa Pakai Array! (Artis dan Genre dimasukkan sebagai String biasa)
  { title: "Lupa Kurung Siku", artist: "Eminem", genre: "Hip Hop", duration: "4:00" },

  // 3. Data Kosong Sama Sekali (Undefined / Null)
  { title: "Lagu Misterius" }, // Tanpa artist, tanpa genre, tanpa duration

  // 4. Durasi Salah Tipe (Pakai Number, bukan String)
  { title: "Typo Durasi", artist: ["The Weeknd"], genre: ["R&B"], duration: 250 },

  // 5. Data Rusak Parah (Bukan Object, malah String nyasar)
  "Ini bukan lagu, ini teks nyasar dari database",

  // 6. Object Kosong Melompong
  {}
];

//trial safe function (optional)
function isSongValid(song) {
  return (
    song && 
    typeof song === 'object' &&           //must be an object
    typeof song.title === 'string' &&     //must have title as string
    Array.isArray(song.artist) &&         //must have artist as array
    Array.isArray(song.genre) &&          //must have genre as array
    typeof song.duration === 'string' &&  //duration must be string
    /^\d+:\d+$/.test(song.duration) // duration must be in format "mm:ss"
  );
}

//Create a function to group song based on artists
function groupByArtist(songs) {
  return songs.reduce((group, song) => {

    //trial safe (optional)
    if (!isSongValid(song)) {
      return group;
    }
    
    song.artist.forEach(singleArtist => {
      if (!group[singleArtist]) {
        group[singleArtist] = [];
      }
      
      let isDuplicate = group[singleArtist].some(
        existingSong => existingSong.title === song.title
      );
      
      if (!isDuplicate) {
        group[singleArtist].push(song);
      }
    });
    return group;
  }, {});
}

//Create a function to group song based on genre
function groupByGenre(songs) {
  return songs.reduce((group, song) => {
    
    //trial safe (optional)
    if (!isSongValid(song)) {
      return group;
    }

    song.genre.forEach(singleGenre => {
      if (!group[singleGenre]) {
        group[singleGenre] = [];
      }
      
      let isDuplicate = group[singleGenre].some(existingSong => existingSong.title === song.title);
      
      if (!isDuplicate) {
        group[singleGenre].push(song);
      }
    });
    return group;
  }, {});
}

// Time Conversion Functions
function timeToSeconds(timeString) {
  
  let parts = timeString.split(':'); 
  let minutes = parseInt(parts[0]) || 0;
  let seconds = parseInt(parts[1]) || 0;
  return (minutes * 60) + seconds;
}

function secondsToTime(totalSeconds) {
  let minutes = Math.floor(totalSeconds / 60);
  let seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Create a function to group song to play song less than 1 hour with random artists & genres
function grouprandomplaylist(songs) {
  const MAX_DURATION_SECONDS = 3600;
  let currentTotalSeconds = 0;
  let playlist = [];

  let shuffledSongs = [...songs].sort(() => Math.random() - 0.5);

  for (let song of shuffledSongs) {

    //trial safe (optional)
    if (!isSongValid(song)) {
      continue; 
    }

    let songDurationInSeconds = timeToSeconds(song.duration);

    if ((currentTotalSeconds + songDurationInSeconds) < MAX_DURATION_SECONDS) {
      playlist.push(song);
      currentTotalSeconds += songDurationInSeconds;
    }

  }

  return {
    totalSongs: playlist.length,
    totalDuration: secondsToTime(currentTotalSeconds),
    songs: playlist
  };
}

//test run

// console.log("\nSongs grouped by artist:");
// console.dir(groupByArtist(songList), { depth: null, colors: true });

// console.log("\nSongs grouped by genre:");
// console.dir(groupByGenre(songList), { depth: null, colors: true });

console.log("\nRandom playlist (< 1 hour):");
console.dir(grouprandomplaylist(songList), { depth: null, colors: true });
