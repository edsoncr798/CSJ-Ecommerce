import type {IUser} from "@/module/intarfaces";
import {createUserWithEmailAndPassword, getAuth} from "@firebase/auth";
import {collection, doc, getFirestore, setDoc} from "@firebase/firestore";
import {ElMessage} from "element-plus";


async function registerUser(model: IUser){
    const auth = getAuth();
    const { email, password } = model;
    let response;

    try {
        response = await createUserWithEmailAndPassword(auth, email, password || '');
        const db = getFirestore();
        const userProfileCollection = collection(db, "userProfile");

        const userProfileData = {
            uid: response?.user.uid,
            email,
            first_name: model.first_name,
            last_name: model.last_name,
            gender: model.gender,
            birthday: model.birthday,
            address: model.address,
            phone_number: model.phone_number,
            document_number: model.document_number,
            district: model.district,
        };

        const userDoc = doc(userProfileCollection, response?.user.uid);
        await setDoc(userDoc, userProfileData);
        ElMessage.success("Usuario registrado correctamente.");
        return true;
    }catch(error: any){
        console.log(error);
    switch (error.code) {
      case 'auth/email-already-in-use':
        ElMessage.error('El correo ya está en uso');
        break;
      case 'auth/invalid-email':
        ElMessage.error('El correo es inválido');
        break;
      case 'auth/weak-password':
        ElMessage.error('La contraseña es débil');
        break;
      case 'auth/operation-not-allowed':
        ElMessage.error('Operación no permitida');
        break;
      default:
        break;
    }
    return false;
    }
}


export default registerUser;