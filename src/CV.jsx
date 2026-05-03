import Header from './Header.jsx';

import { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

//style imports
import './App.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
).toString();

function CV(){
    const [numPages, setNumPages] = useState();
    const [width, setWidth] = useState(window.innerWidth)

    useEffect( 
        () => window.addEventListener('resize', () => setWidth(window.innerWidth))
    );

    return (
        <>
            <Header />
            <main style={{maxInlineSize: 0.8*width, margin: 'auto'}}>
                <Document file='CV.pdf' onLoadSuccess={({numPages}) => setNumPages(numPages)}>
                    {Array.from(new Array(numPages), (_, index) => {
                        return <Page
                                    key={`page_${index + 1}`} 
                                    pageNumber={index + 1}
                                    width={0.8*width} />
                    })}
                </Document>
            </main>
            
        </>
    )
}

export default CV;