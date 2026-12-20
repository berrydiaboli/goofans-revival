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
            window.location.reload();
        } catch (e) {
            if (e instanceof Error) error = e.message;
        }
    }
</script>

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

<style>

    @keyframes signpostgoingupanim {
        0% {
            transform: translate(-500px, 1000px) scale(0.5,0.5) rotateX(90deg) rotate(30deg);
        }
        72% {
            transform: translate(200px, 100px) scale(0.8,0.8) rotateX(15deg) rotate(30deg);
        }
        100% {
            transform: translate(0px, 0px);
        }
    }
    .background {
        width: 100%;
        height: 100%;
        position: fixed;
        z-index: 15;
        background-color: rgba(0, 0, 0, 0.5);
        top: 0;
        display: flex;
        padding-top: 100px;
    }

    .signpost {
        animation-name: signpostgoingupanim;
        animation-duration: 0.6s;
        animation-timing-function:cubic-bezier(0.7, 0.445, 0.465, 0.445);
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
                    background-color: rgba(239, 239, 239, 0.25);
                    border-radius: 3px;
                    border-color: rgba(0, 0, 0, 0.75);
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