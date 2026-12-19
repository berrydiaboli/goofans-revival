import GooFans from "@goofans/api";
import { BACKEND_URL } from '$app/env/public';

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}

// this does a bunch of bs for the serverside and im not too proud of it
export default async function GooFansInstance() {
    const instance = GooFans.create(BACKEND_URL, typeof cookieStore !== "undefined" ? (await cookieStore.get('sessionId'))?.value : null);
    GooFansInstance = () => instance;
    if (typeof window === "undefined") {var window = {}};
    return (window.goofans = await instance);
}