import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import photo from "../assets/photo.png"

export default function About(){
    return(
        <div className="about">
            <Header/>
            <div className="aboutsection">
            <div className="aboutcard">
            <h3>ჩვენს შესახებ</h3>
            <hr className="courseline"/>
            <p>ჩვენ ვართ პროფესიონალური გუნდი,რომლის მიზანია თითოეულ სტუდენტს შევუქმნათ გარემო განვითარებისთვის.</p>
            </div>
            <img 
            className="myphone"
            src={photo}
            />
            </div>
            <Footer/>
        </div>
    );
}