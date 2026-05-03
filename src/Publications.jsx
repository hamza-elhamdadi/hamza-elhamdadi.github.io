

// import Card from 'react-bootstrap/Card'

import Header from './Header.jsx';

//Styles imports
import './App.css';

import cards from './publications.json';

function createCard({key, name, img, alt, authors, abstract, venue, href, tagClass, tag}){
    return (
        <a className='wrapper-link' href={href} target='_blank'  key={key}>
            <article className='card project'>
                <div className='project-header'>
                    <h2>{name}</h2>
                    <p>{authors}</p>
                </div>
                <div className='project-image'>
                    <img className='teaser-image' src={img} alt={alt} />
                </div>
                <div>
                    
                    <h2>Abstract:</h2>
                    <p>{abstract.slice(0,150)}... Read More</p>
                    <h2>Venue:</h2>
                    <p>{venue}</p>
                    <p className={'tags ' + tagClass}>{tag}</p>
                </div>
            </article>
        </a>
    );
    
}

function Publications(){
    return (
        <>
            <Header />
            <div className='wrapper'>
                <main className='project-grid'>
                    {cards.map(createCard)}
                </main>
            </div>
            
        </>
    )
}

export default Publications;