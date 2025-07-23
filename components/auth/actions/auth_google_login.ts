import { auth } from "@/components/auth/firebase";
import { GoogleAuthProvider, signInWithPopup } from "@firebase/auth";
import profileStorage from "@/components/auth/profile.storage";
import { type ICart, type IUserDB, type IUserGoogle } from "@/module/intarfaces";
import { apiFetch } from "@/services/apiService";
import setLocalstorageAuth from "./setLocalstorageAuth";
import { doc, getDoc, getFirestore, setDoc } from "firebase/firestore";
import cartStore from "@/components/cart/cart.store";

const API_URL = '/auth/login-google';

export const signInWithGoogle = async () => {

    try {
        const db = getFirestore();
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        const token = await user.getIdToken(); // Obtén el token de ID

        const userGoogle: IUserGoogle = {
            uid: result.user.uid,
            idToken: token,
            displayName: result.user.displayName,
            email: result.user.email,
            photoUrl: result.user.photoURL,
            emailVerified: result.user.emailVerified
        }

        // Envía el token al backend para verificar
        const response = await apiFetch(API_URL, {
            method: 'POST',
            body: JSON.stringify({ token }),
        });

        console.log('responseApi: ', response);

        if (response.success === true) {
            // Usuario existe - Login exitoso
            const userData: IUserDB = {
                uid: user.uid,
                IdUsuario: response.data.user.IdUsuario,
                FechaCumpleaños: response.data.user.FechaCumpleaños,
                Provincia: response.data.user.Provincia,
                TipoDocumento: response.data.user.TipoDocumento,
                Email: response.data.user.Email,
                NombreCompleto: response.data.user.NombreCompleto,
                ApellidoPaterno: response.data.user.ApellidoPaterno,
                ApellidoMaterno: response.data.user.ApellidoMaterno,
                PrimerNombre: response.data.user.PrimerNombre,
                SegundoNombre: response.data.user.SegundoNombre,
                Image: userGoogle.photoUrl,
                NumeroDocumento: response.data.user.NumeroDocumento,
                Genero: response.data.user.Genero,
                Departamento: response.data.user.Departamento,
                Direccion: response.data.user.Direccion,
                UbigeoDistrito: response.data.user.UbigeoDistrito,
                IdDireccion: response.data.user.IdDireccion,
                Distrito: response.data.user.Distrito,
                Telefono: response.data.user.Telefono,
            };

            // Manejo del carrito
            const cartRef = doc(db, 'carts', user.uid);
            const cartSnap = await getDoc(cartRef);

            if(!cartSnap.exists()){
                const cart: ICart = {
                    uid: user.uid,
                    products: [],
                    totalPrice: 0,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                };
    
                await setDoc(cartRef, cart);
    
                localStorage.setItem('carts', JSON.stringify(cart.products))
            } else {
                const existingCart = cartSnap.data();
                localStorage.setItem('carts', JSON.stringify(existingCart.products));
                cartStore.setCartProducts(existingCart.products);
            };

            setLocalstorageAuth(userData)
            localStorage.setItem('token', response.data.token);
            profileStorage.setIsLoggedIn(true); 

            return userData; 
        } else if (response.success === false && response.needsRegistration === true) {
            // Usuario no existe - Necesita completar registro
            profileStorage.setIsLoggedIn(false);
            return {
                needsRegistration: response.needsRegistration,
                userGoogle: response.userGoogle
            };
        } else {
            // Otros errores del backend
            throw new Error(response.message || 'Error desconocido del servidor');
        }
    } catch (error: any) {
        // Manejo de errores específicos
        if (error.code === 'auth/popup-closed-by-user') {
            throw error;
        }
        
        if (error.message && (error.message.includes('network') || error.message.includes('conexión'))) {
            throw new Error('Error de conexión. Verifique su conexión a internet e intente nuevamente.');
        }
        
        const errorMessage = error.message || 'Error desconocido';
        console.log('errorMessage: ', errorMessage);
        throw new Error(errorMessage);
    }
};