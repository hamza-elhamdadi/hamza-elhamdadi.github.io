import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import Publications from "./Publications.jsx";
import CV from './CV.jsx';

import { HashRouter, Route, Routes } from "react-router-dom";

const rootElement = ReactDOM.createRoot(document.getElementById("root"));
rootElement.render(
  <HashRouter>
    <Routes>
    <Route exact path="/" element={<App/>} />
    <Route path="/publications" element={<Publications/>} />
    <Route path='/cv' element={<CV/>} />
  </Routes>
  </HashRouter>
);