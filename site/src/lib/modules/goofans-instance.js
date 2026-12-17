import GooFans from "@goofans/api";
import { BACKEND_URL } from '$app/env/public';

export default async function GooFansInstance() {
    const instance = GooFans.create(BACKEND_URL);
    GooFansInstance = () => instance;
    return await instance;
}