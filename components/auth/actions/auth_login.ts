import {type ILoginCredentials, type IUserDB} from "@/module/intarfaces";
import {
    getAuth,
    signInWithEmailAndPassword,
} from "@firebase/auth";
import {ElMessage} from "element-plus";
import setLocalstorageAuth from "@/components/auth/actions/setLocalstorageAuth";
import profileStorage from "@/components/auth/profile.storage";

export default async function signInWithEmailAndPass(model: ILoginCredentials) {

    try {
        // Intentar iniciar sesión con correo y contraseña
        const auth = getAuth();
        const {email, password} = model;
        const firebaseResponse = await signInWithEmailAndPassword(auth, email, password);
        console.log(auth);
        // 2. Si Firebase acepta, hacemos login en nuestra API
        const apiResponse = await fetch('https://34a1-181-176-22-95.ngrok-free.app/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                
            },
            body: JSON.stringify({ 
                email,
                password 
            })
        });

        const data = await apiResponse.json();

        console.log('respuesta del API', data);

        if (!apiResponse.ok) {
            throw new Error(data.message || 'Error en la autenticación');
        }

        if (!data.success) {
            throw new Error(data.message);
        }


        const user: IUserDB = {
            uid: firebaseResponse.user.uid,
            IdUsuario: data.data.user.IdUsuario,
            FechaCumpleaños: data.data.user.FechaCumpleaños,
            Provincia: data.data.user.Provincia,
            TipoDocumento: data.data.user.TipoDocumento,
            Email: data.data.user.Email,
            NombreCompleto: data.data.user.NombreCompleto,
            ApellidoPaterno: data.data.user.ApellidoPaterno,
            ApellidoMaterno: data.data.user.ApellidoMaterno,
            PrimerNombre: data.data.user.PrimerNombre,
            SegundoNombre: data.data.user.SegundoNombre,
            NumeroDocumento: data.data.user.NumeroDocumento,
            Genero: data.data.user.Genero,
            Departamento: data.data.user.Departamento,
            Direccion: data.data.user.Direccion,
            Distrito: data.data.user.Distrito,
            Telefono: data.data.user.Telefono,
        }

        setLocalstorageAuth(user);

        localStorage.setItem('api_token', data.data.token);
        profileStorage.setUser(user);
        profileStorage.setIsLoggedIn(true);
        return user;
    } catch (error: any) {
        console.error('Error en login:', error);

        // Manejar errores de Firebase
        if (error.code) {
            switch (error.code) {
                case 'auth/user-not-found':
                    ElMessage.error('Usuario no encontrado');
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
