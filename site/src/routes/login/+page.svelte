<script>
    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import { onMount } from "svelte";

    /** @type {import('@goofans/api').default?} */
    let instance = null;
    let username = $state("");
    let password = $state("");
    let error = $state("");

    onMount(async () => {
        try {
            instance = await GooFansInstance();
            if (instance.sessionId) window.location.href = '/';
        } catch (e) {}
    });

    async function login() {
        if (!instance) return;
        
        try {
            error = "";
            await instance.login(username, password);
            window.location.href = '/';
        } catch (e) {
            if (e instanceof Error) error = e.message;
        }
    }
</script>

<h1>Login</h1>
<input type="text" bind:value={username} /><br />
<input type="password" bind:value={password} /><br />
<button onclick={login}>Login</button><br />
<span class="error">{error}</span>

<style>
    .error {
        color: #f00;
    }
</style>