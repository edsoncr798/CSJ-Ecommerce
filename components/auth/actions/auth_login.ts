import type {ILogin} from "~/module/intarfaces";
import {
    FacebookAuthProvider,
    fetchSignInMethodsForEmail,
    GoogleAuthProvider, linkWithCredential,
    signInWithEmailAndPassword,
    signInWithPopup
} from "@firebase/auth";
import {useFirebaseAuth} from "vuefire";
import {ElMessage} from "element-plus";
import setLocalstorageAuth from "~/components/auth/actions/setLocalstorageAuth";

const auth = useFirebaseAuth();

export async function signInWithEmailAndPass(model: ILogin) {
    try {
        if (!auth) return;
        // Intentar iniciar sesión con correo y contraseña
        const userCredential = await signInWithEmailAndPassword(auth, model.email, model.password);
        const user = userCredential.user;

        // Inicio de sesión exitoso
        console.log(`Bienvenido, ${user.email}`);
        setLocalstorageAuth(user);
    } catch (error: any) {
        // Manejo de errores
        console.log(error);
        switch (error.code) {
            case 'auth/user-not-found':
                ElMessage.error('Usuario no encontrado');
                break;
            case 'auth/wrong-password':
                ElMessage.error('Contraseña incorrecta');
                break;
            default:
                ElMessage.error('Error al iniciar sesión');
                break;
        }
    }
}
