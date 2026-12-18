<script>
    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import { onMount } from "svelte";

    /** @type {import('@goofans/api').default?} */
    let instance = null;
    let username = $state("");
    let password = $state("");
    let passwordConfirm = $state("");
    let error = $state("");

    onMount(async () => {
        try {
            instance = await GooFansInstance();
            if (instance.sessionId) window.location.href = '/';
        } catch (e) {}
    });

    async function signup() {
        if (!instance) return;

        if (password !== passwordConfirm) {error = "Passwords do not match"; return;};

        try {
            error = "";
            await instance?.createAccount(username, password);
            window.location.href = '/';
        } catch (e) {
            if (e instanceof Error) error = e.message;
        }
    }
</script>

<h1>Login</h1>
<input type="text" bind:value={username} /><br />
<input type="password" bind:value={password} /><br />
<input type="password" bind:value={passwordConfirm} /><br />
<button onclick={signup}>Login</button><br />
<span class="error">{error}</span>

<style>
    .error {
        color: #f00;
    }
</style>