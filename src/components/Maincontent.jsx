import React from 'react';
import {ArrowRight} from "lucide-react";
import Header from './Header';
import Footer from './footer';
import {Link} from 'react-router-dom';
export default function Maincontent(){
    return(
        <div className='main'>
            <Header/>
            <div className='maincard'>
            <h2 className='maintext'>
                ყველა დიდი სისტემა ერთი მონაცემთა ბაზით იწყება.</h2>
            <p>დაიწყე დღეს და გახდი წარმატებული Database Developer, ბრაქტიკული მეცადინეობებით.</p>
            <Link to="/courses">
            <div className='startbtn'>
                <p>დაიწყე დღესვე</p>
                <ArrowRight className='rightarrow'/>
            </div>
            </Link>
            </div>
            <Footer/>
        </div>
    );
}