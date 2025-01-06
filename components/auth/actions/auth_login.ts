import {type ILogin, type IUser} from "@/module/intarfaces";
import {
    getAuth,
    signInWithEmailAndPassword,
} from "@firebase/auth";
import {ElMessage} from "element-plus";
import setLocalstorageAuth from "@/components/auth/actions/setLocalstorageAuth";
import {collection, doc, getDoc, getFirestore, setDoc} from "@firebase/firestore";



export default async function signInWithEmailAndPass(model: ILogin) {

    try {
        const auth = getAuth();
        // Intentar iniciar sesión con correo y contraseña
        const {email, password} = model;
        const response = await signInWithEmailAndPassword(auth, email, password);
        // console.log("response: ", response);
        const db = getFirestore();
        const usersRef = collection(db, 'userProfile');
        const userDoc = doc(usersRef, response.user.uid);
        const userDocSnap = await getDoc(userDoc);

        let user = userDocSnap.data() as IUser;
        if (!userDocSnap.exists()) {
            user = {
                uid: response.user.uid,
                email: '',
                first_name: '',
                last_name: '',
                phone_number: '',
                address: '',
                document_number: '',
                district: null,
            };
            await setDoc(userDoc, user);
        }
        setLocalstorageAuth(user);
        return user;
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
        return false
    }
}
