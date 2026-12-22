import { error } from '@sveltejs/kit';
import GooFansInstance from '#lib/modules/goofans-instance.js';

export async function load({ params, fetch, request }) {
    const instance = await GooFansInstance();

    const user = await instance.getUser(params.id);

    if (!user) {
        throw error(404, 'User not found');
    }

    return {
        user: user.toJSON()
    };
}