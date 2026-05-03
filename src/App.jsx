

import Header from './Header.jsx';

import './App.css';

let news = [
  {
    "text": "I'm an Assistant Professor at Stonehill College",
    "link": "https://www.stonehill.edu/faculty-staff-directory/expert-details/hamza-m-elhamdadi/",
    "linktext": "Visit my Stonehill Website!"
  },
  {
    "text": "Poster accepted to VIS 2023",
    "link": "/visposter2024.pdf",
    "linktext": "Click Here to View the Poster!"
  },
  {
    "text": "Paper accepted to IEEE VIS and TVCG 2023",
    "link": "https://arxiv.org/pdf/2309.16915.pdf",
    "linktext": "Click Here to Read the Paper!"
  },
  {
    "text": "Paper accepted to VIS BELIV Workshop 2022",
    "link": "https://arxiv.org/pdf/2209.14276.pdf",
    "linktext": "Click Here to Read the Paper!"
  },
  {
    "text": "Paper accepted to VIS TREX Workshop 2022",
    "link": "https://arxiv.org/pdf/2209.14340.pdf",
    "linktext": "Click Here to Read the Paper!"
  },
  {
    "text": "Honorable Mention Poster at VIS 2022",
    "link": "/visposter2022.pdf",
    "linktext": "Click Here to View the Poster!"
  },
  {
    "text": "Paper accepted to IEEE Vis 2021 and TVCG",
    "link": "https://www.youtube.com/watch?v=buqJx0w5PiQ",
    "linktext": "Watch my IEEE Vis Presentation here!"
  }
]

function addNews({text, link, linktext},i){
  return <li key={i}>
        <p style={{margin: '10px'}}>{text}</p>
        <p style={{margin: '10px'}}><a href={link} target='_' style={{textAlign: 'right'}}>{linktext}</a></p>
    </li>;
}

function App() {
  return (
    <>
      <Header />
      
      <main className='three-column'>
        <section className='headshot'>
          <img src={'/headshot.jpg'} alt="Hamza Elhamdadi" />
          <p>Hamza Elhamdadi</p>
        </section>
        <section>
          <h1>About Me</h1>
          <p>
            I am an Assistant Professor of Computer Science at <a target='_blank' href='https://stonehill.edu'> Stonehill College</a>.
            I received my Ph.D. in Computer Science from the <a target="_blank" href="https://www.umass.edu"> University of Massachusetts Amherst</a> in September 2025. 
            I completed my Master's and Bachelor's degrees in Computer Science at the <a style={{'margin': 0}} target='_' href='https://usf.edu'>University of South Florida</a>.
          </p>
          <p>
            My research interests include developing and evaluating methods for understanding, measuring, and calibrating trust in data visualizations. 
            Specifically, I am interested in understanding the relationship between visualization style and design choices, individual experiences and beliefs, and judgments of trustworthiness.
            I am also interested in exploring the use of topological data analysis for the purpose of efficiently training machine learning models for classification in applied contexts.
          </p>
        </section>
        <section className='card news'>
          <h2>Recent News</h2>
          <ul>
            {news.map(addNews)}
          </ul>
        </section>
      </main>    
    </>
  );
}

export default App;
