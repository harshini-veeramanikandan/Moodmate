
const moodData = {
  happy: {
    movies: [
      { title: "The Intouchables", year: 2011, rating: 8.5, lang: "French", poster: "intouch.png", imdb: "https://www.imdb.com/title/tt1675434/" },
      { title: "Paddington 2", year: 2017, rating: 7.8, lang: "English", poster: "pad.jpg", imdb: "https://www.imdb.com/title/tt4468740/" },
      { title: "Singin’ in the Rain", year: 1952, rating: 8.3, lang: "English", poster: "si.jpg", imdb: "https://www.imdb.com/title/tt0045152/" },
      { title: "Zootopia", year: 2016, rating: 8.0, lang: "English", poster: "zoo.jpg", imdb: "https://www.imdb.com/title/tt2948356/" },
      { title: "The Lego Movie", year: 2014, rating: 7.7, lang: "English", poster: "leg.jpg", imdb: "https://www.imdb.com/title/tt1490017/" },
      { title: "Forrest Gump", year: 1994, rating: 8.8, lang: "English", poster: "for.jpg", imdb: "https://www.imdb.com/title/tt0109830/" },
      { title: "Inside Out", year: 2015, rating: 8.1, lang: "English", poster: "in.jpg", imdb: "https://www.imdb.com/title/tt2096673/" },
      { title: "La La Land", year: 2016, rating: 8.0, lang: "English", poster: "lala.jpg", imdb: "https://www.imdb.com/title/tt3783958/" },
      { title: "Amélie", year: 2001, rating: 8.3, lang: "French", poster: "am.gif", imdb: "https://www.imdb.com/title/tt0211915/" },
      { title: "School of Rock", year: 2003, rating: 7.2, lang: "English", poster: "sch.jpg", imdb: "https://www.imdb.com/title/tt0332379/" }
    ],
    music: [
      { title: "Happy", artist: "Pharrell Williams", year: 2013, cover: "hap.jpg", link: "https://open.spotify.com/track/60nZcImufyMA1MKQ6HaKUR" },
      { title: "Walking on Sunshine", artist: "Katrina & The Waves", year: 1983, cover: "walk.jpg", link: "https://open.spotify.com/track/3u1S1Yy0yCk3H4kI7rX2xO" },
      { title: "Good Vibrations", artist: "The Beach Boys", year: 1966, cover: "good.jpg", link: "https://open.spotify.com/track/2oFqH2VwQmJSdTtW2sYqoS" },
      { title: "Shake It Off", artist: "Taylor Swift", year: 2014, cover: "shak.jpg", link: "https://open.spotify.com/track/5mQWip7QhO8K8tg9RvJpTx" },
      { title: "Uptown Funk", artist: "Bruno Mars", year: 2014, cover: "up.jpg", link: "https://open.spotify.com/track/3Www3QeOt8I1YxF2h0bZ2z" },
      { title: "Can’t Stop the Feeling", artist: "Justin Timberlake", year: 2016, cover: "cant.jpg", link: "https://open.spotify.com/track/1BwqgcE4DgP21b9Gx9Xq5v" },
      { title: "Best Day of My Life", artist: "American Authors", year: 2013, cover: "best.jpg", link: "https://open.spotify.com/track/3R0aVf6x3Wg7bYbGgW5o9u" },
      { title: "Lovely Day", artist: "Bill Withers", year: 1977, cover: "love.jpg", link: "https://open.spotify.com/track/4K81X9YQJEPcKSq8g23L5C" },
      { title: "I Gotta Feeling", artist: "Black Eyed Peas", year: 2009, cover: "i.jpg", link: "https://open.spotify.com/track/5kO8kQzvFqZ0gFzK5uYq9H" },
      { title: "Don’t Stop Me Now", artist: "Queen", year: 1978, cover: "dont.jpg", link: "https://open.spotify.com/track/2B3lqG2yQd4y8lSWXSPoTi" }
    ]
  },
  sad: {
    movies: [
      { title: "Manchester by the Sea", year: 2016, rating: 7.8, lang: "English", poster: "man.jpg", imdb: "https://www.imdb.com/title/tt4034228/" },
      { title: "The Pursuit of Happyness", year: 2006, rating: 8.0, lang: "English", poster: "pur.jpg", imdb: "https://www.imdb.com/title/tt0454921/" },
      { title: "Schindler’s List", year: 1993, rating: 9.0, lang: "English", poster: "sch.jpg", imdb: "https://www.imdb.com/title/tt0108052/" },
      { title: "Blue Valentine", year: 2010, rating: 7.3, lang: "English", poster: "blue.jpg", imdb: "https://www.imdb.com/title/tt1120985/" },
      { title: "Requiem for a Dream", year: 2000, rating: 8.3, lang: "English", poster: "req.jpg", imdb: "https://www.imdb.com/title/tt0180093/" },
      { title: "Atonement", year: 2007, rating: 7.8, lang: "English", poster: "at.jpg", imdb: "https://www.imdb.com/title/tt0783233/" },
      { title: "The Fault in Our Stars", year: 2014, rating: 7.7, lang: "English", poster: "fau.jpg", imdb: "https://www.imdb.com/title/tt2582846/" },
      { title: "Her", year: 2013, rating: 8.0, lang: "English", poster: "her.jpg", imdb: "https://www.imdb.com/title/tt1798709/" },
      { title: "Grave of the Fireflies", year: 1988, rating: 8.5, lang: "Japanese", poster: "grave.jpg", imdb: "https://www.imdb.com/title/tt0095327/" },
      { title: "Brokeback Mountain", year: 2005, rating: 7.7, lang: "English", poster: "broke.jpg", imdb: "https://www.imdb.com/title/tt0388795/" }
    ],
    music: [
      { title: "Someone Like You", artist: "Adele", year: 2011, cover: "some.jpg", link: "https://open.spotify.com/track/1v1oIWf2f7hL6kZzazvX8d" },
      { title: "Fix You", artist: "Coldplay", year: 2005, cover: "fix.jpg", link: "https://open.spotify.com/track/7lvv0Q4Kl9A7r2GzGkBqfX" },
      { title: "Yesterday", artist: "The Beatles", year: 1965, cover: "yest.jpg", link: "https://open.spotify.com/track/3BQHpFgAp4l80e1XwYqMxp" },
      { title: "Everybody Hurts", artist: "R.E.M.", year: 1992, cover: "every.jpg", link: "https://open.spotify.com/track/5CgJFdqO9QnZz3iQHfKZqJ" },
      { title: "Skinny Love", artist: "Bon Iver", year: 2008, cover: "skinny.jpg", link: "https://open.spotify.com/track/0SuLAslEMFZwBBlZWqFO0C" },
      { title: "Creep", artist: "Radiohead", year: 1992, cover: "creep.png", link: "https://open.spotify.com/track/70LcF31zb1H0PyJo26ePpp" },
      { title: "Nothing Compares 2 U", artist: "Sinéad O’Connor", year: 1990, cover: "nothing.jpg", link: "https://open.spotify.com/track/0gnbMG0Gjadf2fGQ8zZr0a" },
      { title: "The Night We Met", artist: "Lord Huron", year: 2015, cover: "night.jpg", link: "https://open.spotify.com/track/2Z8WuEywRWYTKe1NybPQEW" },
      { title: "Tears in Heaven", artist: "Eric Clapton", year: 1992, cover: "tears.jpg", link: "https://open.spotify.com/track/1pLwC3MmJZ2tDqCk41sJLW" },
      { title: "Say Something", artist: "A Great Big World", year: 2013, cover: "say.jpg", link: "https://open.spotify.com/track/4TlIOT9As6lxYvNb6yOmZb" }
    ]
  },
  romantic: {
    movies: [
      { title: "The Notebook", year: 2004, rating: 7.8, lang: "English", poster: "not.jpg", imdb: "https://www.imdb.com/title/tt0332280/" },
      { title: "Pride and Prejudice", year: 2005, rating: 7.8, lang: "English", poster: "pri.jpg", imdb: "https://www.imdb.com/title/tt0414387/" },
      { title: "Titanic", year: 1997, rating: 7.8, lang: "English", poster: "tit.jpg", imdb: "https://www.imdb.com/title/tt0120338/" },
      { title: "Before Sunrise", year: 1995, rating: 8.1, lang: "English", poster: "bef.jpg", imdb: "https://www.imdb.com/title/tt0112471/" },
      { title: "Romeo + Juliet", year: 1996, rating: 6.8, lang: "English", poster: "ro.jpg", imdb: "https://www.imdb.com/title/tt0117509/" },
      { title: "Silver Linings Playbook", year: 2012, rating: 7.7, lang: "English", poster: "sil.jpg", imdb: "https://www.imdb.com/title/tt1045658/" },
      { title: "500 Days of Summer", year: 2009, rating: 7.7, lang: "English", poster: "500.jpg", imdb: "https://www.imdb.com/title/tt1022603/" },
      { title: "Notting Hill", year: 1999, rating: 7.2, lang: "English", poster: "not.jpg", imdb: "https://www.imdb.com/title/tt0125439/" },
      { title: "Crazy Rich Asians", year: 2018, rating: 6.9, lang: "English", poster: "crazy.jpg", imdb: "https://www.imdb.com/title/tt3104988/" },
      { title: "Eternal Sunshine of the Spotless Mind", year: 2004, rating: 8.3, lang: "English", poster: "et.jpg", imdb: "https://www.imdb.com/title/tt0338013/" }
    ],
    music: [
      { title: "Perfect", artist: "Ed Sheeran", year: 2017, cover: "per.jpg", link: "https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v" },
      { title: "All of Me", artist: "John Legend", year: 2013, cover: "all.jpg", link: "https://open.spotify.com/track/0GhKfWQbxbFgZufC0tBlwO" },
      { title: "Unchained Melody", artist: "The Righteous Brothers", year: 1965, cover: "unc.jpg", link: "https://open.spotify.com/track/1kJt7P7eYsYvwfQ4DwZ0pQ" },
      { title: "Endless Love", artist: "Diana Ross & Lionel Richie", year: 1981, cover: "end.jpg", link: "https://open.spotify.com/track/5nvuE0tPhwF9CkVYQqVQ5b" },
      { title: "Thinking Out Loud", artist: "Ed Sheeran", year: 2014, cover: "think.jpg", link: "https://open.spotify.com/track/34gCuhDGsG4bRPIf9bb02f" },
      { title: "At Last", artist: "Etta James", year: 1960, cover: "atlast.jpg", link: "https://open.spotify.com/track/1fXsY8K1iKsFcfoTmya4A9" },
      { title: "Make You Feel My Love", artist: "Adele", year: 2008, cover: "make.jpg", link: "https://open.spotify.com/track/4cG7HUWYv8Z1xY4XGf8oLW" },
      { title: "I Will Always Love You", artist: "Whitney Houston", year: 1992, cover: "iwill.jpg", link: "https://open.spotify.com/track/3y7HrbO8lQjvlVvQPwC9cQ" },
      { title: "Just the Way You Are", artist: "Bruno Mars", year: 2010, cover: "just.jpg", link: "https://open.spotify.com/track/3w3y8KPTfNeOKPiqUTakBh" },
      { title: "My Heart Will Go On", artist: "Celine Dion", year: 1997, cover: "myheart.jpg", link: "https://open.spotify.com/track/7o2CTH4ctstm8TNelqjb51" }
    ]
  },
  adventurous: {
    movies: [
      { title: "Indiana Jones: Raiders of the Lost Ark", year: 1981, rating: 8.4, lang: "English", poster: "indy.jpg", imdb: "https://www.imdb.com/title/tt0082971/" },
      { title: "Mad Max: Fury Road", year: 2015, rating: 8.1, lang: "English", poster: "madmax.jpg", imdb: "https://www.imdb.com/title/tt1392190/" },
      { title: "The Lord of the Rings: The Fellowship of the Ring", year: 2001, rating: 8.8, lang: "English", poster: "lotr1.jpg", imdb: "https://www.imdb.com/title/tt0120737/" },
      { title: "Jurassic Park", year: 1993, rating: 8.2, lang: "English", poster: "jurassic.jpg", imdb: "https://www.imdb.com/title/tt0107290/" },
      { title: "Pirates of the Caribbean: The Curse of the Black Pearl", year: 2003, rating: 8.1, lang: "English", poster: "pirates.jpg", imdb: "https://www.imdb.com/title/tt0325980/" },
      { title: "Interstellar", year: 2014, rating: 8.7, lang: "English", poster: "interstellar.jpg", imdb: "https://www.imdb.com/title/tt0816692/" },
      { title: "Into the Wild", year: 2007, rating: 8.1, lang: "English", poster: "wild.jpg", imdb: "https://www.imdb.com/title/tt0758758/" },
      { title: "Avatar", year: 2009, rating: 7.9, lang: "English", poster: "avatar.jpg", imdb: "https://www.imdb.com/title/tt0499549/" },
      { title: "The Revenant", year: 2015, rating: 8.0, lang: "English", poster: "revenant.jpg", imdb: "https://www.imdb.com/title/tt1663202/" },
      { title: "The Hobbit: An Unexpected Journey", year: 2012, rating: 7.8, lang: "English", poster: "hobbit.jpg", imdb: "https://www.imdb.com/title/tt0903624/" }
    ],
    music: [
      { title: "Adventure of a Lifetime", artist: "Coldplay", year: 2015, cover: "adventure.jpg", link: "https://open.spotify.com/track/69uxyAqqPIsUyTO8txoP2M" },
      { title: "On Top of the World", artist: "Imagine Dragons", year: 2012, cover: "top.jpg", link: "https://open.spotify.com/track/6KuXbG3eG8QW6yZqX2ZrOZ" },
      { title: "Eye of the Tiger", artist: "Survivor", year: 1982, cover: "eye.jpg", link: "https://open.spotify.com/track/2KH16WveTQWT6KOG9Rg6e2" },
      { title: "Born to Be Wild", artist: "Steppenwolf", year: 1968, cover: "born.jpg", link: "https://open.spotify.com/track/1c2hJswqWmYxJ6Jz8wK5pP" },
      { title: "Hall of Fame", artist: "The Script", year: 2012, cover: "hall.jpg", link: "https://open.spotify.com/track/0sC4D6mOZz6k2WvZP5zj3S" },
      { title: "Thunder", artist: "Imagine Dragons", year: 2017, cover: "thunder.jpg", link: "https://open.spotify.com/track/57bgtoPSgt236HzfBOd8kj" },
      { title: "Believer", artist: "Imagine Dragons", year: 2017, cover: "believer.jpg", link: "https://open.spotify.com/track/0pqnGHJpmpxLKifKRmU6WP" },
      { title: "A Sky Full of Stars", artist: "Coldplay", year: 2014, cover: "sky.jpg", link: "https://open.spotify.com/track/0FDzzruyVECATHXKHFs9eJ" },
      { title: "Can't Hold Us", artist: "Macklemore & Ryan Lewis", year: 2011, cover: "hold.jpg", link: "https://open.spotify.com/track/3bidbhpOYeV4knp8AIu8Xn" },
      { title: "Remember the Name", artist: "Fort Minor", year: 2005, cover: "remember.jpg", link: "https://open.spotify.com/track/5ka2ajep9OAvU5Sgduhiex" }
    ]
  },

  relaxed: {
    movies: [
      { title: "The Secret Life of Walter Mitty", year: 2013, rating: 7.3, lang: "English", poster: "walter.jpg", imdb: "https://www.imdb.com/title/tt0359950/" },
      { title: "Eat Pray Love", year: 2010, rating: 5.8, lang: "English", poster: "eat.jpg", imdb: "https://www.imdb.com/title/tt0879870/" },
      { title: "Julie & Julia", year: 2009, rating: 7.0, lang: "English", poster: "julie.jpg", imdb: "https://www.imdb.com/title/tt1135503/" },
      { title: "Chef", year: 2014, rating: 7.3, lang: "English", poster: "chef.jpg", imdb: "https://www.imdb.com/title/tt2883512/" },
      { title: "Midnight in Paris", year: 2011, rating: 7.7, lang: "English", poster: "mid.jpg", imdb: "https://www.imdb.com/title/tt1605783/" },
      { title: "Before Sunset", year: 2004, rating: 8.1, lang: "English", poster: "sunset.jpg", imdb: "https://www.imdb.com/title/tt0381681/" },
      { title: "Call Me by Your Name", year: 2017, rating: 7.8, lang: "English", poster: "callme.jpg", imdb: "https://www.imdb.com/title/tt5726616/" },
      { title: "Little Miss Sunshine", year: 2006, rating: 7.8, lang: "English", poster: "little.jpg", imdb: "https://www.imdb.com/title/tt0449059/" },
      { title: "The Grand Budapest Hotel", year: 2014, rating: 8.1, lang: "English", poster: "grand.jpg", imdb: "https://www.imdb.com/title/tt2278388/" },
      { title: "Lost in Translation", year: 2003, rating: 7.7, lang: "English", poster: "lost.jpg", imdb: "https://www.imdb.com/title/tt0335266/" }
    ],
    music: [
      { title: "Weightless", artist: "Marconi Union", year: 2011, cover: "weight.jpg", link: "https://open.spotify.com/track/6kkwzB6hXLIONkEk9JciA6" },
      { title: "Sunset Lover", artist: "Petit Biscuit", year: 2015, cover: "sunset.jpg", link: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b" },
      { title: "Bloom", artist: "The Paper Kites", year: 2013, cover: "bloom.jpg", link: "https://open.spotify.com/track/5XwZ6eVg5L7X3VwE9DgO8T" },
      { title: "Holocene", artist: "Bon Iver", year: 2011, cover: "holo.jpg", link: "https://open.spotify.com/track/35KiiILklyeRkzF3u8aH1S" },
      { title: "River Flows in You", artist: "Yiruma", year: 2001, cover: "river.jpg", link: "https://open.spotify.com/track/3XVBdLihbNbxUwZosxcGuJ" },
      { title: "Better Together", artist: "Jack Johnson", year: 2005, cover: "better.jpg", link: "https://open.spotify.com/track/2p7mGmF1qzM7n0YgVh2g0M" },
      { title: "Ocean Eyes", artist: "Billie Eilish", year: 2016, cover: "ocean.jpg", link: "https://open.spotify.com/track/7hDVYcQq6MxkdJGweuCtl9" },
      { title: "Budapest", artist: "George Ezra", year: 2014, cover: "budapest.jpg", link: "https://open.spotify.com/track/1KxwZYyzWNyZSRyErj2ojT" },
      { title: "Gravity", artist: "John Mayer", year: 2006, cover: "gravity.jpg", link: "https://open.spotify.com/track/5imShWWzwqfAJ9gXFpGAQh" },
      { title: "Banana Pancakes", artist: "Jack Johnson", year: 2005, cover: "banana.jpg", link: "https://open.spotify.com/track/451GvHwY99NKV4zdKPRWmv" }
    ]
  },

  scared: {
    movies: [
      { title: "The Conjuring", year: 2013, rating: 7.5, lang: "English", poster: "conj.jpg", imdb: "https://www.imdb.com/title/tt1457767/" },
      { title: "Hereditary", year: 2018, rating: 7.3, lang: "English", poster: "hered.jpg", imdb: "https://www.imdb.com/title/tt7784604/" },
      { title: "The Exorcist", year: 1973, rating: 8.1, lang: "English", poster: "exorcist.jpg", imdb: "https://www.imdb.com/title/tt0070047/" },
      { title: "Get Out", year: 2017, rating: 7.7, lang: "English", poster: "getout.jpg", imdb: "https://www.imdb.com/title/tt5052448/" },
      { title: "A Quiet Place", year: 2018, rating: 7.5, lang: "English", poster: "quiet.jpg", imdb: "https://www.imdb.com/title/tt6644200/" },
      { title: "The Babadook", year: 2014, rating: 6.8, lang: "English", poster: "baba.jpg", imdb: "https://www.imdb.com/title/tt2321549/" },
      { title: "It", year: 2017, rating: 7.3, lang: "English", poster: "it.jpg", imdb: "https://www.imdb.com/title/tt1396484/" },
      { title: "The Shining", year: 1980, rating: 8.4, lang: "English", poster: "shine.jpg", imdb: "https://www.imdb.com/title/tt0081505/" },
      { title: "Insidious", year: 2010, rating: 6.8, lang: "English", poster: "insi.jpg", imdb: "https://www.imdb.com/title/tt1591095/" },
      { title: "The Ring", year: 2002, rating: 7.1, lang: "English", poster: "ring.jpg", imdb: "https://www.imdb.com/title/tt0298130/" }
    ],
    music: [
      { title: "Thriller", artist: "Michael Jackson", year: 1982, cover: "thriller.jpg", link: "https://open.spotify.com/track/2LlQb7UojhZf8Z9a3tFqM4" },
      { title: "Disturbia", artist: "Rihanna", year: 2008, cover: "disturbia.jpg", link: "https://open.spotify.com/track/2d8JP84HNLKhmd6IYOoupQ" },
      { title: "bury a friend", artist: "Billie Eilish", year: 2019, cover: "bury.jpg", link: "https://open.spotify.com/track/4SSnFejRGlZikf02HLewEF" },
      { title: "Somebody’s Watching Me", artist: "Rockwell", year: 1984, cover: "watching.jpg", link: "https://open.spotify.com/track/7nQ3VhJ4eF5QpDHK8u2b1P" },
      { title: "Psycho Killer", artist: "Talking Heads", year: 1977, cover: "psycho.jpg", link: "https://open.spotify.com/track/2yT8RsCarJA6F3H1Y4i1T5" },
      { title: "Highway to Hell", artist: "AC/DC", year: 1979, cover: "hell.jpg", link: "https://open.spotify.com/track/2zYzyRzz6pRmhPzyfMEC8s" },
      { title: "Black Sabbath", artist: "Black Sabbath", year: 1970, cover: "black.jpg", link: "https://open.spotify.com/track/3X0FqkEoIY3o6PqF0wz6xE" },
      { title: "Demons", artist: "Imagine Dragons", year: 2012, cover: "demons.jpg", link: "https://open.spotify.com/track/5qaEfEh1AtSdrdrByCP7qR" },
      { title: "Monster", artist: "Kanye West", year: 2010, cover: "monster.jpg", link: "https://open.spotify.com/track/6M0JpxZP3a9o2b4G8JHh3W" },
      { title: "Heads Will Roll", artist: "Yeah Yeah Yeahs", year: 2009, cover: "heads.jpg", link: "https://open.spotify.com/track/3VZp6hLkG0pXhR1xP6E8WQ" }
    ]
  }

};