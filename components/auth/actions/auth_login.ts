import {type ICart, type ILoginCredentials, type IUserDB} from "@/module/intarfaces";
import {
    getAuth,
    signInWithEmailAndPassword,
} from "@firebase/auth";
import {ElMessage} from "element-plus";
import setLocalstorageAuth from "@/components/auth/actions/setLocalstorageAuth";
import profileStorage from "@/components/auth/profile.storage";
import { apiFetch } from "@/services/apiService";
import { doc, getDoc, getFirestore, setDoc } from "firebase/firestore";
import cartStore from "@/components/cart/cart.store";

const API_URL = '/auth/login'; // Endpoint para iniciar sesión

export default async function signInWithEmailAndPass(model: ILoginCredentials) {

    try {
        // Intentar iniciar sesión con correo y contraseña
        const db = getFirestore();
        const auth = getAuth();
        const {email, password} = model;
        const firebaseResponse = await signInWithEmailAndPassword(auth, email, password);
        // 2. Si Firebase acepta, hacemos login en nuestra API
        const apiResponse = await apiFetch(API_URL, {
            method: 'POST',
            body: JSON.stringify(model)
        });

        // Asegúrate de que apiResponse sea un objeto JSON
        if (!apiResponse.success) {
            if (apiResponse.error?.includes('email not verified') || 
                apiResponse.error?.includes('account not activated')) {
                ElMessage({
                    message: 'Tu cuenta aún no ha sido confirmada. Por favor, revisa tu correo electrónico y confirma tu cuenta para poder iniciar sesión.',
                    type: 'warning',
                    duration: 6000,
                    showClose: true
                });
                return false;
            }
            throw new Error(apiResponse.message || 'Error en la autenticación');
        }
        
        console.log('User data: ', apiResponse.data.user);
        

        const user: IUserDB = {
            uid: firebaseResponse.user.uid,
            IdUsuario: apiResponse.data.user.IdUsuario,
            FechaCumpleaños: apiResponse.data.user.FechaCumpleaños,
            Provincia: apiResponse.data.user.Provincia,
            TipoDocumento: apiResponse.data.user.TipoDocumento,
            Email: apiResponse.data.user.Email,
            NombreCompleto: apiResponse.data.user.NombreCompleto,
            ApellidoPaterno: apiResponse.data.user.ApellidoPaterno,
            ApellidoMaterno: apiResponse.data.user.ApellidoMaterno,
            PrimerNombre: apiResponse.data.user.PrimerNombre,
            SegundoNombre: apiResponse.data.user.SegundoNombre,
            Image: '',
            NumeroDocumento: apiResponse.data.user.NumeroDocumento,
            Genero: apiResponse.data.user.Genero,
            Departamento: apiResponse.data.user.Departamento,
            Direccion: apiResponse.data.user.Direccion,
            UbigeoDistrito: apiResponse.data.user.UbigeoDistrito,
            IdDireccion: apiResponse.data.user.IdDireccion,
            Distrito: apiResponse.data.user.Distrito,
            Telefono: apiResponse.data.user.Telefono,
        };

        const cartRef = doc(db, 'carts', firebaseResponse.user.uid);
        const cartSnap = await getDoc(cartRef);

        if(!cartSnap.exists()){
            const cart: ICart = {
                uid: firebaseResponse.user.uid,
                products: [],
                totalPrice: 0,
                createdAt: new Date(),
                updatedAt: new Date(),
            };

            await setDoc(cartRef, cart);

            localStorage.setItem('carts', JSON.stringify(cart.products));
        } else {
            const existingCart = cartSnap.data();
            localStorage.setItem('carts', JSON.stringify(existingCart.products));
            cartStore.setCartProducts(existingCart.products);
        }
        
        setLocalstorageAuth(user);

        localStorage.setItem('token', apiResponse.data.token);
        profileStorage.setIsLoggedIn(true);
        return user;
    } catch (error: any) {
        // Manejar errores de Firebase
        if (error.code) {
            switch (error.code) {
                case 'auth/user-not-found':
                    ElMessage.error('El usuario o la contraseña son incorrectos.');
                    break;
                case 'auth/wrong-password':
                    ElMessage.error('Contraseña incorrecta');
                    break;
                case 'auth/invalid-email':
                    ElMessage.error('Email inválido');
                    break;
                default:
                    ElMessage.error('Error al iniciar sesión');
                    break;
            }
        } 
        // Manejar errores de la API
        else {
            ElMessage.error(error.message || 'Error al iniciar sesión');
        }

        return false;
    }
}
