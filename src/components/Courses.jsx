import React from "react";
import Footer from "./Footer";
import Header from "./Header";
import {Link} from "react-router-dom";
import { Search,Database,CodeXml,TrendingUpIcon,Globe,Gamepad,Gamepad2,Lock,BrainIcon } from "lucide-react";
export const coursses = [
        {
            id:1,
            icon:<Database />,
            title:"SQL მონაცემთა ბაზები",
            description:"ისწავლე SQL-ის საფუძვლები პრაქტიკული მეცადინეობით",
        },
        {
            id:2,
            icon:<CodeXml/>,
            title:"Python დაპროგრამირება და ოოპ",
            description:"ისწავლე Python-ს სინტაქს ნულიდან და მერე ობიექტზე ორინეტირებულ პროგრამირებას",
        },
        {
            id:3,
            icon:<TrendingUpIcon />,
            title:"მონაცემთა ანალიტიკა",
            description:"მონაცემების ანალიზი და ვიზუალიზაცია თანამდეროვე ტექნოლოგიებით",
        },
        {
            id:4,
            icon:<Globe />,
            title:"ვებ დეველოპმენტი",
            description:"ისწავლი ბაზისს და backend Django Framework-ით",
        },
        {
            id:5,
            icon:<Gamepad />,
            title:"Game Development",
            description:"ისწავლი C# შესავალს და მერე Unity-ზე პროექტების აწყობას",
        },
        {
            id:6,
            icon:<Lock />,
            title:"ეთიკური ჰაკინგი",
            description:"ისწავლი Kali Linux-ის ინსტრუმენტებს და სოციალურ ინჟინერიას",
        },
        {
            id:7,
            icon:<Lock />,
            title:"ვებ შეღწევადებოდა",
            description:"ისწავლი თეთრ ჰაკინგს",
        },
        {
            id:8,
            icon:<BrainIcon />,
            title:"LLM",
            description:"ისწავლი ალგორითმებსა და მონაცემთა სტრუქტურებს და გაწვრთნი შენს საკუთარ ხელოვნურ ინტელექტს",
        },
        {
            id:9,
            icon:<Gamepad2 />,
            title:"Game Development",
            description:"ისწავლი პროგრამირების პარადიგმებსა და ალგორითმებს C++-ზე და ააწყობ პროექტებს Unreal Engine 5",
        },
    ];
export default function Courses(){
    return(
    <div className="courses">
        <Header/>
        <div className="courseCard">
            <div className="courseCards">
            <div className="courseheader">
                <h2>კურსები</h2>
                <hr className="courseline"/>
            </div>
            <div className="search">
                <input type="text" placeholder="კურსების ძიება..."/>
                <Search className="searchicon"/>
            </div>
            </div>
            <div className="coursescontainer">
                {coursses.map((course) =>(
                    <div className="Cousecard"
                    key={course.id}
                    icon={course.icon}
                    title={course.title}
                    description={course.description}
                    >
                        <div className="card-icon-circle">{course.icon}</div>
                        <h4>{course.title}</h4>
                        <p>{course.description}</p>
                        <Link to={`/coursescatalog/${course.id}`}>
                        <button className="details">დეტალურად</button>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
        <Footer/>
    </div>
    );
}