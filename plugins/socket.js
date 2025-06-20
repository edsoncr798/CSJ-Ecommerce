import { defineNuxtPlugin } from "#app";
import { io } from "socket.io-client";

export default defineNuxtPlugin((nuxtApp) => {
    const socket = typeof window !== 'undefined' ? io("https://api.comsanjuan.com:8443", {
        transports: ["websocket"],
        path: "/socket.io",
        autoConnect: true,
    }): null;
    
    nuxtApp.provide("socket", socket);
});