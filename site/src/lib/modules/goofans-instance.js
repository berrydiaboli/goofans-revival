import GooFans from "@goofans/api";
import { BACKEND_URL } from '$app/env/public';

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}

export default async function GooFansInstance() {
    const instance = GooFans.create(BACKEND_URL, (await cookieStore.get('sessionId'))?.value);
    GooFansInstance = () => instance;
    return (window.goofans = await instance);
}