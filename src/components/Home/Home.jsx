import React from 'react'
import Main from './main'
import Services from './services'
import Why from './why'
import './home.css'
import OurWork from './our_work';
import HowWork from './how_work';
import Contact from './contact';
import Footer from '../footer/footer'


export default function Home({ setCurrentView }) {
  return (
    <div className="home">
        <div className="container">
            <Main setCurrentView={setCurrentView}></Main>
            <Services></Services>
        </div>
            <Why></Why>
            <OurWork></OurWork>
            <HowWork></HowWork>
          <div className="container">
            <Contact setCurrentView={setCurrentView}></Contact>
          </div>
        
            <Footer></Footer>
    </div>
  )
}
