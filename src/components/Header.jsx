import React from "react";
import { Link } from "react-router-dom";
import {User,ShoppingCart} from "lucide-react";
export default function Header(){
    return(
        <div className="header">
            <h3 className="title">მონაცემთა ბაზის აკადემია</h3>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/courses">Courses</Link></li>
                    <li><Link to="/about">About US</Link></li>
                </ul>
            </nav>
            <div className="userspace">
            <Link to="/userform">
            <User className="user"/>
            <p>Sign In</p></Link>
            </div>
            <Link to="/Cart">
            <ShoppingCart className="userspace"/></Link>

        </div>
    );
}