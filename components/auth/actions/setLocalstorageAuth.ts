import profileStorage from "~/components/auth/profile.storage";


export default function (user: any) {
    localStorage.setItem('user', JSON.stringify(user));
    profileStorage.setUser(user);
}