<script>
    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import signupState from "#lib/modules/signup-state.svelte.js";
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
        } catch (e) {}
    });

    async function signup() {
        if (!instance) return;

        if (password !== passwordConfirm) {error = "Passwords do not match"; return;};

        try {
            error = "";
            await instance.createAccount(username, password);
            await instance.login(username, password);
            window.location.reload();
        } catch (e) {
            if (e instanceof Error) error = e.message;
        }
    }
</script>

{#if signupState.active}
    <div class="forum">
        <h1>Use the signpainter to sign up! -The SignPainter</h1>
        <div class="input">
            <label>Username <input type="text" bind:value={username}/></label>
            <label>Password <input type="password" bind:value={password}/></label>
            <label>Repeat Password <input type="password" bind:value={passwordConfirm}/></label>
            <button onclick={signup}>Sign Up</button>
        </div>
        <span class="error">{error}</span>
    </div>
{/if}

<style>
    .forum {
        width: 674px;
        height: 430px;
        margin: 0 auto;
        background-image: url(/src/lib/assets/img/signpost.png);
        background-size: cover;
          -webkit-text-stroke: 4px rgba(0, 0, 0, 0.25);
        h1 {
            margin: 40px;
            margin-top: 10px;
            padding-top: 45px;
        }
        .input {
            margin:45px;
            label {
                display:flex;
                padding: 10px;
                font-size: 1.5em;
                input {
                    margin-left: 10px;
                    background-color: rgb(239, 239, 239);
                    border-radius: 3px;
                    border-color: rgb(0, 0, 0);
                    border-width: 2px;
                    border-style: solid;
                    padding: 5px;
                }
            }
        }

        button {
            float: right;
            width: 100px;
            height: 50px;
            font-size: x-large;
            background-color: #C4A484;
            border-radius: 10px;
            border-style: solid;
            border-color: rgba(0, 0, 0, 0.5);
        }
    }
    .error {
        color: #f00;
    }
</style>