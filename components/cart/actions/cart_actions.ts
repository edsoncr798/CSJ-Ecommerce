import type { ICartProduct } from "@/module/intarfaces";
import { doc, getDoc, getFirestore, updateDoc, setDoc } from "firebase/firestore";
import cartStore from "../cart.store";
import { ElMessage } from "element-plus";



export async function addToCart(userId: string, product: ICartProduct, quantity: number) {

    if (!userId) return;

    const db = getFirestore();
    const cartRef = doc(db, 'carts', userId);

    try {

        // Actualizar el localStorage
        const cartData = await getDoc(cartRef);
        const currentCart = cartData.exists() ? cartData.data().products : [];

        const existingProductIndex = currentCart.findIndex((p: ICartProduct) => p.id === product.id);



        if (existingProductIndex > -1) {
            // Si el producto ya existe, actualizar la cantidad
            const existing = currentCart[existingProductIndex];
            const maxQty = product.stock; // stock disponible pasado desde UI
            const newQty = existing.quantity + quantity;
            if (newQty > maxQty) {
                const allowed = Math.max(0, maxQty - existing.quantity);
                if (allowed > 0) {
                    existing.quantity += allowed;
                    ElMessage.warning(`Solo puedes agregar ${allowed} unidad(es) adicionales. Stock disponible: ${maxQty}`);
                } else {
                    ElMessage.warning(`No puedes agregar más. Stock disponible: ${maxQty}`);
                }
            } else {
                existing.quantity = newQty;
            }
        } else {
            // Si no existe, agregar el nuevo producto
            const addQty = Math.min(quantity, product.stock);
            if (quantity > product.stock) {
                ElMessage.warning(`Cantidad ajustada al stock disponible: ${product.stock}`);
            }
            currentCart.push({ ...product, quantity: addQty });
        };

        // Actualizamos firestore
        await setDoc(cartRef, {
            products: currentCart
        }, { merge: true });

        cartStore.setCartProducts(currentCart);
        localStorage.setItem('carts', JSON.stringify(currentCart));
        console.log('agregado');
    } catch (error) {
        console.log('Error al agregar porducto al carrito:', error);
    }
};


export async function removeFromCart(userId: string, productId: number) {

    if (!userId) return;

    const db = getFirestore();
    const cartRef = doc(db, 'carts', userId);


    try {
        //obtener el carrito actual desde localStorage
        const currentCart = JSON.parse(localStorage.getItem('carts') || '[]');

        //Filtrar el producto que se desea eliminar
        const updatedCart = currentCart.filter((product: ICartProduct) => product.id !== productId);

        //actualizar el carrito  en firestore
        await updateDoc(cartRef, {
            products: updatedCart
        });


        //actualizar en store y localStorage
        cartStore.setCartProducts(updatedCart);
        localStorage.setItem('carts', JSON.stringify(updatedCart));
        console.log('Producto elimina del carrito');
        return true;
    } catch (error) {
        console.log('Error al eliminar el producto del carrito: ', error)
        return false;
    }

};

export async function removeAllFromCart(userId: string) {
    if (!userId) return;

    const db = getFirestore();
    const cartRef = doc(db, 'carts', userId);  // Referencia al carrito del usuario en Firestore

    try {
        // Establecer el carrito vacío en Firestore
        await updateDoc(cartRef, {
            products: []  // Vacía el campo 'products'
        });

        // Limpiar el carrito en localStorage
        localStorage.setItem('carts', JSON.stringify([]));  // Elimina los datos del carrito en localStorage

        // Limpiar el carrito en el store (si estás usando Vuex o alguna librería de gestión de estado)
        cartStore.setCartProducts([]);  // Vaciar el carrito en el estado

        console.log('Todos los productos han sido eliminados del carrito');
        return true;
    } catch (error) {
        console.log('Error al eliminar todos los productos del carrito: ', error);
        return false;
    }
}



export async function getCart(userId: string) {

    if (!userId) return;

    const db = getFirestore();
    const cardRef = doc(db, 'carts', userId);

    try {
        const cartSnap = await getDoc(cardRef);

        if (cartSnap.exists()) {
            const cartData = cartSnap.data();
            const productsWithStatus = cartData.products.map((product: ICartProduct) => ({
                ...product,
                status: product.status || 'active',
                processingOrderId: product.processingOrderId || undefined,
            }));
            cartStore.setCartProducts(productsWithStatus);
            return { ...cartData, products: productsWithStatus }; //Devolvemos los datos del carrito

        } else {
            console.log('No hay carrito encontrado para este usuario')
            return null;
        }
    } catch (error) {
        console.log('Error al recuperar el carrito:', error)
        return null;
    }

};


export async function updateProductQuantity(userId: string, product: ICartProduct, newQuantity: number) {

    if (newQuantity < 1) return;
    if (newQuantity > product.stock) {
        ElMessage.warning(`No puedes seleccionar mas de ${product.stock} unidades de este producto`);
        return;
    }

    try {
        const cartData = localStorage.getItem('carts')
        const currentCart = cartData ? JSON.parse(cartData) : [];

        const productIndex = currentCart.findIndex((p: ICartProduct) => p.id === product.id);

        if (productIndex > -1) {
            currentCart[productIndex].quantity = newQuantity;

            //actualizar firestore
            const db = getFirestore();
            const cartRef = doc(db, 'carts', userId);
            await updateDoc(cartRef, {
                products: currentCart //actualizamos el carrito en firebase
            });

            //actualizamos el store y localStorage
            cartStore.setCartProducts(currentCart);
            localStorage.setItem('carts', JSON.stringify(currentCart));
        }
    } catch (error) {
        console.error('Error al actualizar la cantidad del producto:', error);
        ElMessage.error('Error al actualizar la cantidad del producto.');
    }
};