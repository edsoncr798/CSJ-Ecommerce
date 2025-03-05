import type { ICartProduct } from "@/module/intarfaces";
import { arrayUnion, doc, getDoc, getFirestore, updateDoc } from "firebase/firestore";
import cartStore from "../cart.store";



export async function addToCart(userId: string, product: ICartProduct){

    if(!userId) return;

    const db = getFirestore();
    const cartRef = doc(db, 'carts', userId);

    try{
        await updateDoc(cartRef, {
            products: arrayUnion(product)
        });

        // Actualizar el localStorage
        const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingProductIndex = currentCart.findIndex((p: ICartProduct) => p.id === product.id);

        if (existingProductIndex > -1) {
            // Si el producto ya existe, actualizar la cantidad
            currentCart[existingProductIndex].quantity += 1;
        } else {
            // Si no existe, agregar el nuevo producto
            currentCart.push({ ...product, quantity: 1 });
        };

        cartStore.setProductCart(currentCart);
        localStorage.setItem('cart', JSON.stringify(currentCart));
        console.log('agregado');
    } catch(error){
        console.log('Error al agregar porducto al carrito:', error);
    }
}



export async function getCart(userId: string){

    if(!userId) return;

    const db = getFirestore();
    const cardRef = doc(db, 'carts', userId);
    
    try{
        const cartSnap = await getDoc(cardRef);

        if(cartSnap.exists()){
            const cartData = cartSnap.data();
            cartStore.setProductCart(cartData.products);
            return cartData;//Devolvemos los datos del carrito
        } else {
            console.log('No hay carrito encontrado para este usuario')
            return null;
        }
    } catch(error){
        console.log('Error al recuperar el carrito:', error)
        return null;
    }
    
}