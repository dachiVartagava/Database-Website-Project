import React,{useState} from 'react';
import Header from './Header';
import Footer from './Footer';
import { useCart } from './CartContext';
import { useSelector,useDispatch } from 'react-redux';
import {removeFromCart, clearCart} from './cartSlice';
import {SquareArrowRightExit} from 'lucide-react';
export default function Cart(){
    const cartItems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();
    const [showSuccess,setShowSuccess] = useState(false);
    const [paidAmount,setPaidAmount] = useState(0);
    const getPrice = () =>{
        return cartItems.reduce((total,item) => {
            const amount = item.priceNumber || item.price || 0;
            return total + Number(amount);
        },0);
    };
    
    const handlePayment = () =>{
        if(cartItems.length === 0) return;
        const total = typeof getPrice === 'function' ? getPrice() : getPrice;
        setPaidAmount(total);
        setShowSuccess(true);
        dispatch(clearCart());
       
    };
    return(
        <div className='CartCard'>
            <Header/>
            <div className='Cartsection'>
                <h2>კალათა</h2>
                <hr className="courseline"/>
                {showSuccess && (
                     <div className='successwindow'>
                    <h3>გადახდა წარმატებით შესრულდა</h3>
                    <p>გადახდილი {paidAmount} ლ</p>
                    <SquareArrowRightExit className='exit1' onClick={() =>setShowSuccess(false)}/>
                    
                </div>
                )}
                
                {cartItems.map((item) =>{
                    const priceNumber = item.price ? String(item.price).split(" ")[0] : "0";
                    return(
                    <div key={item.id} className='CartCart'>
                        <div className="Cartt">
                        <div className='Cartdetails'>
                        <p>{item.icon}</p>
                        <h4>{item.title}</h4>
                        <p>{item.description}</p>
                        <SquareArrowRightExit className='exit' onClick={() =>dispatch(removeFromCart(item.id))}/>
                        </div>
                        <div className="itemprice">
                            <h3>{item.price}ლ</h3>
                        </div>
                        </div>
                        <div className="otherdetails">
                            <p>{item.lection}</p>
                            <p>{item.duration}</p>
                            <p className='itemlevel'>{item.level}</p>
                        </div>
                    </div>
                    );
                })}
                {cartItems.length > 0 && (
                        <div className='payment'>
                            <div>
                            <h3>ჩემი შეკვეთები</h3>
                            <p>ჯამური ფასი {cartItems.length} პროდუქტი</p></div>
                            <p>ჯამური ფასი <span className='strongerprice'>{typeof getPrice === 'function' ? getPrice() : getPrice()} ლარი </span></p>
                            <div className="crucial">
                            <input className='imposter' type="email" placeholder='აკრიფეთ მეილი...' />
                            <input className='imposter' type="tel" placeholder='აკრიფეთ აუცილებლად ნომერი...'/>
                            <input className='imposter' type="tel" placeholder='აკრიფეთ თქვენი ბარათის ნომერი...'/>
                            <button className="buybtn" onClick={handlePayment}>გადახდა</button>
                            </div>
                        </div>
                )}
            </div>
            <Footer/>
        </div>
    );
}