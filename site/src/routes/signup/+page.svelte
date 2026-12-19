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
            await instance.createAccount(username, password);
            await instance.login(username, password);
            window.location.href = '/';
        } catch (e) {
            if (e instanceof Error) error = e.message;
        }
    }
</script>

<div class="forum">
    <h1>Use the signpainter to sign the fuck up! -The SignPainter</h1>
    <div class="input">
        <label>Username <input type="text" bind:value={username}/></label>
        <label>Password <input type="password" bind:value={password}/></label>
        <label>Repeat Password <input type="password" bind:value={passwordConfirm}/></label>
    </div>
    <button onclick={signup}>Login</button>
    <span class="error">{error}</span>
</div>

<style>
    .forum {
        background-color: rgb(203, 204, 204);
        width: 70%;
        margin: 0 auto;

        .input {
            display:contents;
            justify-content: center;
            align-items: center;

            label {
                display:flex;
                background-color: rgba(119, 119, 119, 0.677);
                padding: 10px;
                font-size: larger;
                input {
                    margin-left: 10px;
                }
            }
        }

        button {
            float: right;
            width: 100px;
            height: 50px;
            font-size: x-large;
        }
    }
    .error {
        color: #f00;
    }
</style>