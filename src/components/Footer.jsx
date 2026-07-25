import React from "react";
import { Link } from "react-router-dom";
import { Mail,Phone,MapPin } from "lucide-react";
import { FaFacebookF,FaInstagram,FaLinkedinIn } from "react-icons/fa";
export default function Footer(){
    return(
        <div className="footer">
            <div className="footeritems">
            <div className="leftitems">
                <h2 className="title">მონაცემთა ბაზის აკადემია</h2>
                <p>ისწავლე დღეს,შექმენი მომვალი</p>
            </div>
            <div className="navigation">
                <p>ნავიგაცია</p>
                <Link to="/">Home</Link>
                <Link to="/courses">Courses</Link>
                <Link to="/about">About US</Link>
            </div>
            <div className="contact">
                <p>კონტაქტი</p>
                <span><Mail/> Info@academy.ge</span>
                <span><Phone/> +995</span>
                <span><MapPin/> თბილისი,საქართველო</span>
            </div>
            <div className="socialbid">
                <p>ჩვენი სოციალური ქსელები</p>
                <span className="meta">
                <FaFacebookF className="metacards"/>
                <FaInstagram className="metacards"/>
                <FaLinkedinIn className="metacards"/>
                </span>
            </div>
            </div>
            <p className="desc">&copy; {new Date().getFullYear()} მონაცემთა ბაზის აკადემია, ყველა უფლება დაცულია</p>
        </div>
    );
}