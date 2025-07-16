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
        console.log('resul firebase: ', result.user)
        const token = await user.getIdToken(); // Obtén el token de ID

        const userGoogle: IUserGoogle = {
            uid: result.user.uid,
            idToken: token,
            displayName: result.user.displayName,
            email: result.user.email,
            photoUrl: result.user.photoURL,
            emailVerified: result.user.emailVerified
        }

        profileStorage.setUserGoogle(userGoogle);

        // Envía el token al backend para verificar
        const response = await apiFetch(API_URL, {
            method: 'POST',
            body: JSON.stringify({ token }),
        });

        console.log('user data: ', response.data.user);

        if (response.success) {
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
            profileStorage.setIsLoggedIn(true); // Cambia a true si el usuario está autenticado

            return userData; // Devuelve los datos del usuario
        } else {
            throw new Error(response.message || 'Usuario no encontrado, por favor complete el registro.');
        }
    } catch (error: any) {
        if (error.code === 'auth/popup-closed-by-user') {
            throw error; // Propaga el error con el código original
        }
        // Para otros errores, verifica si tienen una propiedad message
        const errorMessage = error.message || 'Error desconocido';
        throw new Error(errorMessage);
    }
};