import React from 'react';

import Awards from './Awards';
import Education from './Education';
import Stats from './Stats';
import Pricing from './Pricing';
import OpenAccount from '../OpenAccont';
import Footer from '../Footer';
import Navbar from '../Navbar';
import Hero from './Hero';

function Homepage() {
    return (
        <>
        <Navbar/>
        <Hero/>
        <Awards/>
        <Stats/>
        <Education/>
        <Pricing/>
        <OpenAccount/>
        <Footer/>

        </>
    );
}

export default Homepage;