const seriesData = [
  {
    name: "Vincenzo",
    genre: "Comedy, Law, Crime, Drama",
    rating: 8.9,
    image: "images/vincenzo.jpg",
    available: "Netflix, Google Play",
    comingSoon: false,
  },
  {
    name: "True Beauty",
    genre: "Romance, Comedy, Drama",
    rating: 8.1,
    image: "./images/truebeauty.jpeg",
    available: "Netflix, Viki",
    comingSoon: false,
  },
  {
    name: "Crash Landing On You",
    genre: "Romance, Drama",
    rating: 8.7,
    image: "./images/cloy.jpeg",
    available: "Netflix",
    comingSoon: false,
  },
  {
    name: "Squid Game",
    genre: "Thriller, Drama",
    rating: 8.0,
    image: "./images/squidgame.jpeg",
    available: "Netflix",
    comingSoon: false,
  },
  {
    name: "Marry My Husband",
    genre: "Romance, Fantasy, Drama",
    rating: 8.2,
    image: "./images/marrymyhusband.webp",
    available: "Amazon Prime",
    comingSoon: false,
  },
  {
    name: "Spring Fever",
    genre: "Romance, Drama",
    rating: 7.8,
    image: "./images/springfever.jpeg" ,
    available: "Netflix",
    comingSoon: false,
  },
  {
    name: "Twinkling Watermelon",
    genre: "Fantasy, Romance, Youth",
    rating: 8.5,
    image: "./images/twinklingwatermelon.webp",
    available: "Viki",
    comingSoon: false,
  },
  {
    name: "Lovely Runner",
    genre: "Romance, Fantasy",
    rating: 8.6,
    image: "./images/lovelyrunner.webp",
    available: "Viki",
    comingSoon: false,
  },
  {
    name: "Doom At Your Service",
    genre: "Fantasy, Romance",
    rating: 8.0,
    image: "./images/doomatyourservice.jpeg",
    available: "Netflix",
    comingSoon: false,
  },
  {
    name: "Love in Contract",
    genre: "Romance, Comedy",
    rating: 7.9,
    image: "./images/loveincontract.webp",
    available: "Viki",
    comingSoon: false,
  },
  {
    name: "Heirs",
    genre: "Romance, Drama",
    rating: 7.5,
    image: "./images/heirs.jpeg",
    available: "Netflix",
    comingSoon: false,
  },
  {
    name: "Boys Over Flowers",
    genre: "Romance, Drama",
    rating: 7.7,
    image: "./images/boysoverflower.webp" ,
    available: "Netflix",
    comingSoon: false,
  },
  {
    name: "My Lovely Liar",
    genre: "Romance, Mystery",
    rating: 8.1,
    image: "./images/mylovelyliar.webp",
    available: "Viki",
    comingSoon: false,
  },
  {
    name: "Can This Love Be Translated",
    genre: "Romance, Drama",
    rating: 8.0,
    image: "./images/canthislovebetranslated.webp",
    available: "Netflix",
    comingSoon: true,
  },
  {
    name: "Extraordinary You",
    genre: "Fantasy, Romance",
    rating: 8.2,
    image:"./images/extraordinaryyou.webp",
    available: "Netflix",
    comingSoon: true,
  }
];


function App(){
    return <div className="container">
        <Header />
        <SeriesList />
        <Footer />

    </div>
}



function Header(){
    return <header className="header">
        <h1>Web Series Hub</h1>
    </header>
}

function SeriesList(){
    return <div className="series-list">
        {seriesData.map((series) => <SeriesCard series={series} key={series.name} />)}
    </div>
}

function SeriesCard({series}){
    return <div className="series-card">
        <img src={series.image} alt={series.name} />
        <h3>{series.name}</h3>
        <p>{series.genre}</p>
        <p className="available">{series.available}</p>
        <span>{series.comingSoon ? <span>COMING SOON</span> : series.rating}</span>
    </div>
}

function Footer(){
    return <footer>
        New Series added every week
    </footer>
}

export default App;