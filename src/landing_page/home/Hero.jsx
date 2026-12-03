import React from 'react';
import Box from "@mui/material/Box";

import Button from '@mui/material/Button';

function Hero() {
    return (
          <div className='container' p-5>
            <div className='row'>
                   
            <img src="media\images\homeHero.png" 
            alt="Home-Hero-Image" 
            className="w-100"
            />
          <div classname="col-md-6 mx-auto text-center">
            <h1 className="text-center"> Invest in everything</h1>
            <p className="text-center">Invest in everything
               Online platform to invest in stocks, IPOs, derivatives, mutual funds, ETFs, bonds, and more.</p></div>
            
        <Box sx={{ textAlign: "center", mt: 1}}>
              <Button variant="contained" size="small">
             Sign up now
           </Button>
               </Box>
            
            </div>
          </div>
       
    );
}

export default Hero;
