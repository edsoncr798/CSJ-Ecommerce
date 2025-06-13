import { defineNuxtPlugin } from "#app";
import { io } from "socket.io-client";

export default defineNuxtPlugin((nuxtApp) => {
    const socket = typeof window !== 'undefined' ? io("https://9ae3-45-5-58-10.ngrok-free.app", {
        transports: ["websocket"],
        path: "/socket.io",
        autoConnect: true,
    }): null;
    
    nuxtApp.provide("socket", socket);
});