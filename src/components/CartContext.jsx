import React,{createContext,useState,useContext, useEffect} from 'react';
import Header from './Header';
import { FaObjectGroup } from 'react-icons/fa';
const CartContext = createContext();
export function CartProvider({children}){

    const [cartItems,setCartItems] = useState(() => {
        const saved = localStorage.getItem('cartItems');
        return saved ? JSON.parse(saved) : [];
    });
    useEffect(() =>{
        const otherStringify = (obj) =>
            JSON.stringify(obj,(key,value) =>{
                if(key === 'Provider' || key === '_owner' || key === 'icon' || React.isValidElement?.(value)){
                    return undefined;
                }
                return value;
            });
            localStorage.setItem('cartItems',otherStringify(cartItems));
    },[cartItems]);
     
    const addToCart = (course) =>{
        setCartItems((prevItems = []) =>{
            const exists = prevItems.some((item) => item.id === course.id);
            if(exists) return prevItems;
            return [...prevItems,course];
        });
    };
    const removeFromCart = (id) =>{
        setCartItems((prevItems = []) => prevItems.filter((item) => item.id !==id))
    };
    const clearCart = () => {
        setcartItems([]);
    };
    const getPrice = () =>{
        return cartItems.reduce((total,item) =>{
            const numPrice = typeof item.price === 'number'
            ? item.price
            : parseInt(String(item.priceRaw || item.price).replace(/\D/g,'')) || 0;
            return total + numPrice;
        },0);
    };
    return(
        <CartContext.Provider value={{cartItems, addToCart,removeFromCart,getPrice,clearCart}}>
            {children}
        </CartContext.Provider>
    );
}
export const useCart = () => useContext(CartContext);