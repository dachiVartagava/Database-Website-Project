import React from 'react';
import Header from "./Header";
import { User,Mail,Lock } from "lucide-react";
import regisbackground from "../assets/background.png"
export default function Registrationform(){
    return(
        <div className='UserForm'>
            <Header/>
            <div className='Usercard'>
                <div className="Userinterface">
                    <h3>რეგისტრაცია</h3>
                    <span>
                    <User/>
                    <input type="text" placeholder='სახელი და გავრი'/>
                    </span>
                    <span>
                    <Mail/>
                    <input type="email" placeholder='ელ ფოსტა'/>
                    </span>
                    <span>
                    <Lock/>
                    <input type="password" placeholder='პაროლი'/>
                    </span>
                    <span>
                    <Lock/>
                    <input type="password" placeholder='გაიმეორე პაროლი'/>
                    </span>
                    <button className='registrbtn'>რეგისტრაცია</button>
                </div>
            </div>
        </div>
    );
}