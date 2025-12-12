import React from 'react';
import { NavLink } from "react-router-dom";

//Layout imports
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

//Navbar imports
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

//Styles imports
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

let news = [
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

function addNews(d,i){
  return <>
    <li key={i}>
        <p style={{margin: '10px'}}>{d.text}</p>
        <p style={{margin: '10px'}}><a href={d.link} target='_' style={{textAlign: 'right'}}>{d.linktext}</a></p>
    </li>
  </>
}

function App() {
  return (
    <>
      <Navbar className='mx-auto' variant='dark' sticky='top' style={{"backgroundColor": '#c3aeff'}}>
        <Nav >
          <NavLink className='nav-link page-logo active' to="/"></NavLink>
          <NavLink className='nav-link active' to="/" ><h5 style={{marginTop: 10}}>Home</h5></NavLink>
          <NavLink className='nav-link' to="/publications" ><h5 style={{marginTop: 10}}>Publications</h5></NavLink>
          <NavLink className='nav-link' to='/cv'><h5 style={{marginTop: 10}}>CV</h5></NavLink>
        </Nav>
      </Navbar>
      <div className="App">
          <Container fluid className='mx-auto' style={{margin: '1rem 3rem 0 3rem'}}>
            <Row className="mx-auto">
              <Col xs={0} sm={0} md={0} lg={3} xl={3} xxl={3}></Col>
              <Col xs={12} sm={12} md={8} lg={4} xl={3} xxl={3} className='text-center mx-auto profile-pic'>
                <div className='cropped mx-auto'>
                  <img src={'/IMG_7839_Original.jpg'} className='profile' alt="Hamza Elhamdadi"></img>
                </div>
                <div className='bckgrnd cardbodytext mx-auto'>
                <h1>Hamza Elhamdadi</h1>
                </div>
              </Col>
              <Col xs={12} sm={12} md={12} lg={4} xl={4} xxl={4} style={{marginTop: '8px', color: '#7050a0'}} className='text-left mx-auto'>
                <h2 style={{fontSize: '20pt'}}>About Me</h2>
                <p style={{marginBottom: 10, fontSize: '14pt'}}>
                  I am a doctoral student in the <a style={{'margin': 0}} target='_' href='https://groups.cs.umass.edu/hci-vis/'> HCI-Vis Lab</a>&nbsp;
                  at the <a style={{'margin': 0}} target="_" href="https://www.umass.edu"> University of Massachusetts Amherst</a>. I joined UMass
                  in the Fall of 2021. I received my Master's and Bachelor's degrees from the Computer Science and Engineering
                  at the <a style={{'margin': 0}} target='_' href='https://usf.edu'>University of South Florida</a>.
                </p>
                <p style={{marginBottom: '2%', fontSize: '14pt'}}>
                  I am currently pursuing a Ph.D. under the advising of <a style={{'margin': 0}} target='_' href='https://cyxiong.com'>Dr. Cindy Xiong</a>.
                  My research interests are at the crossroads of Cognitive Psychology and Computer Science. Specifically, I am interested in how Perception interacts with 
                  Data Visualization. My recent published work considers how we can measure trust in Visual Data Communication by implementing existing tools from 
                  Social Sciences Research like Trust Games, Perceptual Fluency, and Belief Updating.
                </p>
              </Col>
              <Col className='bckgrnd cardbodytext news text-left mx-auto' style={{marginTop: '10px', marginBottom: '2%'}} xs={12} sm={12} md={8} lg={4} xl={4} xxl={4}>
                  <h4 style={{marginLeft: '10px'}}>Recent News</h4>
                  <ul className='table-list'>
                    {news.map(addNews)}
                  </ul>
              </Col>
            </Row>
          </Container>
      </div>
    </>
    
  );
}

export default App;
