import React from 'react';
import Header from './Header';
import {coursses} from './Courses';
import { useDispatch } from 'react-redux';
import { addToCart } from './cartSlice';
import {useParams,Link} from "react-router-dom";
import { ArrowLeft,Search,Database,CodeXml,TrendingUpIcon,Globe,Gamepad,Gamepad2,Lock,BrainIcon } from "lucide-react";
export default function Coursepage(){
    const { id } = useParams();
    const dispatch = useDispatch();
    const coursesData = [
        {
        id:1,
        icon:<Database />,
        title:"SQL მონაცემთა ბაზები",
        description:"ისწავლე SQL-ის საფუძვლები,კურსი მოიცავს SELECT,JOIN,SUBQUERY,INSERT,UPDATE,DELETE,TRUNCATE,PROCEDURE,TRIGGER და სხვა მნიშვნელოვანი თემების სწავლას.",
        level:<strong>დაწყების დონე: <span>დამწყები</span></strong>,
        duration:<strong>ხანგრძლივობა: <span>8 კვირა</span></strong>,
        lection:<strong>ლექციები: <span>24</span></strong>,
        certificate:<strong>სერტიფიკატი: <span>დიახ</span></strong>,
        Sylabus:<strong>სილაბუსი: <Link to="/Sylabus"><button className='sylabus'>Click Here</button></Link> </strong>,
        price:700 
    },
    {
        id:2,
        icon:<CodeXml/>,
        title:"Python დაპროგრამირება და ოოპ",
        description:"ისწავლე Python-ს სინტაქს ნულიდან(ჯერ ელემენტარული,მერე ფუნქციებს და სხვა საჭირო ცოდნას) და მერე ობიექტზე ორინეტირებულ პროგრამირებას,როგორიცაა მემკვიდრეობას,პოლიმორფიზმს,აბსტრაქციას,ინკაფსულაცია როგორც თეორია ასევე პრაქტიკულ ნაწილს",
        level:<strong>დაწყების დონე: <span>დამწყები</span></strong>,
        duration:<strong>ხანგრძლივობა: <span>64 კვირა</span></strong>,
        lection:<strong>ლექციები: <span>300</span></strong>,
        certificate:<strong>სერტიფიკატი: <span>დიახ</span></strong>,
        Sylabus:<strong>სილაბუსი: <Link to="/Sylabus"><button className='sylabus'>Click Here</button></Link></strong>,
        price:3000
    },
    {
        id:3,
        icon:<TrendingUpIcon />,
        title:"მონაცემთა ანალიტიკა",
        description:"მონაცემების ანალიზი და ვიზუალიზაცია თანამდეროვე ტექნოლოგიებით",
        level:<strong>დაწყების დონე: <span>დამწყები</span></strong>,
        duration:<strong>ხანგრძლივობა: <span>8 კვირა</span></strong>,
        lection:<strong>ლექციები: <span>12</span></strong>,
        certificate:<strong>სერტიფიკატი: <span>დიახ</span></strong>,
        Sylabus:<strong>სილაბუსი: <Link to="/Sylabus"><button className='sylabus'>Click Here</button></Link> </strong>,
        price:499 
    },
    {
        id:4,
        icon:<Globe />,
        title:"ვებ დეველოპმენტი",
        description:"ისწავლი ბაზისს(HTML,CSS,JAVASCRIPT, OOP,TAILWIND,REACT JS,NEXT JS) და backend Django Framework-ით",
        level:<strong>დაწყების დონე: <span>დამწყები,მაგრამ უნდა იცოდეს python, OOP</span></strong>,
        duration:<strong>ხანგრძლივობა: <span>66 კვირა</span></strong>,
        lection:<strong>ლექციები: <span>139</span></strong>,
        certificate:<strong>სერტიფიკატი: <span>დიახ</span></strong>,
        Sylabus:<strong>სილაბუსი: <Link to="/Sylabus"><button className='sylabus'>Click Here</button></Link> </strong>,
        price:2500 
    },
    {
        id:5,
        icon:<Gamepad />,
        title:"Game Development",
        description:"ისწავლი C# შესავალს,ალგორითმებს და მერე Unity-ზე პროექტების აწყობას და მის ფიზიკას",
        level:<strong>დაწყების დონე: <span>საშუალო (OOP-ს ცოდნა აუცილებლად)</span></strong>,
        duration:<strong>ხანგრძლივობა: <span>20 კვირა</span></strong>,
        lection:<strong>ლექციები: <span>54</span></strong>,
        certificate:<strong>სერტიფიკატი: <span>დიახ</span></strong>,
        Sylabus:<strong>სილაბუსი: <Link to="/Sylabus"><button className='sylabus'>Click Here</button></Link> </strong>,
        price:1000 
    },
    {
        id:6,
        icon:<Lock />,
        title:"ეთიკური ჰაკინგი",
        description:"ისწავლი Kali Linux-ის ინსტრუმენტებს ჯერ თეორიულად რა არის საერთოდ UNIX,სკრიპტირება ,ქსელები(ip, dns,http და სხვა) და სოციალურ ინჟინერიას (იგულისხმება თეთრი ჰაკინგი)",
        level:<strong>დაწყების დონე: <span>დამწყები</span></strong>,
        duration:<strong>ხანგრძლივობა: <span>10 კვირა</span></strong>,
        lection:<strong>ლექციები: <span>30</span></strong>,
        certificate:<strong>სერტიფიკატი: <span>დიახ და წვდომა სამუდამოდ მასალებზე და დასაქმების გარანტია</span></strong>,
        Sylabus:<strong>სილაბუსი:  <Link to="/Sylabus"><button className='sylabus'>Click Here</button></Link></strong>,
        price:4000 
    },
    {
        id:7,
        icon:<Lock />,
        title:"ვებ შეღწევადებოდა",
        description:"ისწავლი თეთრ ჰაკინგს",
        level:<strong>დაწყების დონე: <span>საშუალო (ვების ცოდნა აუცილებლად)</span></strong>,
        duration:<strong>ხანგრძლივობა: <span>16 კვირა</span></strong>,
        lection:<strong>ლექციები: <span>48</span></strong>,
        certificate:<strong>სერტიფიკატი: <span>დიახ და წვდომა სამუდამოდ მასალებზე და სტუდენტს ექნება საშუალება დასაქმდეს საერთაშორისო ბაზარზე.</span></strong>,
        Sylabus:<strong>სილაბუსი:  <Link to="/Sylabus"><button className='sylabus'>Click Here</button></Link></strong>,
        price:2000 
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
        description:"ისწავლი პროგრამირების პარადიგმებსა(ისწავლი მეხსიერების ეფექტურად მართვას რაც აუცილებელია სტაბილურობისთვის FPS და RAM,CPU,GPU) და ალგორითმებს C++-ზე და ააწყობ პროექტებს Unreal Engine 5",
        level:<strong>დაწყების დონე: <span>საშუალო მაღალი</span></strong>,
        duration:<strong>ხანგრძლივობა: <span> 24 თვე</span></strong>,
        lection:<strong>ლექციები: <span>რამდენიც იქნება</span></strong>,
        certificate:<strong>სერტიფიკატი: <span>დიახ და დასაქმების გარანტია</span></strong>,
        Sylabus:<strong>სილაბუსი:  <Link to="/Sylabus"><button className='sylabus'>Click Here</button></Link></strong>,
        price:10000 
    },
    ];
    const currentcourse = coursesData.find((course) => course.id === parseInt(id));
    if(!currentcourse) {
        return(
            <div>
                <Header/>
                <h2>კურსი ვერ მოიძებნა!</h2>
                <Link to="/courses">უკან დაბრუნება</Link>
            </div>
        );
    }
    return(
        <div className="CoursePage">
            <Header/>
            <div className="koursecard">
                <div className='details-icon'>
                    <Link to="/courses">
                    <ArrowLeft className='leftclick'/></Link>
                    {currentcourse.icon}
                </div>
                <div className='details-detail'>
                    <h2>{currentcourse.title}</h2>
                    <p>{currentcourse.description}</p>
                    <p>{currentcourse.level}</p>
                    <p>{currentcourse.duration}</p>
                    <p>{currentcourse.lection}</p>
                    <p>{currentcourse.certificate}</p>
                    <p>{currentcourse.Sylabus}</p>
                    <p>{currentcourse.price}</p>
                    <button className='addbtn' onClick={() => dispatch(addToCart({
                        id:currentcourse.id,
                        title:currentcourse.title,
                        description:currentcourse.description,
                        price:currentcourse.price
                    }))}>კურსზე რეგისტრაცია</button>
                </div>
            </div>
        </div>
    );
}