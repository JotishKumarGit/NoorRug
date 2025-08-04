import React from 'react';
import Slider from './Slider';
import About from './About';
import Product from './Product';
import Service from './Service';
import Faq from './Faq';
import Newsletter from './NewsLetter';
import Test from './Test';

function Home() {
  return (
   <>
   <Slider/>
   <About/>
   <Product/>
   <Service/>
   <Test/>
   <Faq />
   <Newsletter/>
   </>
  )
}

export default Home;

