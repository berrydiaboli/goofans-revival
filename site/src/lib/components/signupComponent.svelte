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
<div class="background">
    <div class="signpost">
        <img src="/src/lib/assets/img/signpoststick.png" alt="signpoststick">
        <div class="forum">
        <!-- for JWKlong us the if statement for if they wanna log in or sign up by which button they press! -->
            <h1>Use the signpainter to sign up! -The SignPainter</h1>
            <div class="input">
                <label>Username <input type="text" bind:value={username}/></label>
                <label>Password <input type="password" bind:value={password}/></label>
                <label>Repeat Password <input type="password" bind:value={passwordConfirm}/></label>
                <button onclick={signup}>Sign Up</button>
            </div>
            <span class="error">{error}</span>
            </div>
    </div>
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

    @keyframes bgAnimation {
        0% {
            background-position: 0 0;
        }
        100% {
            background-position: 100% 0;
        }
    }


    .background {
        width: 100%;
        height: 100%;
        position: fixed;
        z-index: 15;
        background-color: rgba(0, 0, 0, 0.5);
        background-image: url(/src/lib/assets/img/tileIvy.png);
        background-size: 20%;
        animation-name: bgAnimation;
        animation-duration: 30s;
        animation-iteration-count: infinite;
        animation-timing-function: linear;
        top: 0;
        display: flex;
        padding-top: 100px;
    }

    .signpost {
        animation-name: signpostgoingupanim;
        animation-duration: 0.6s;
        animation-timing-function:cubic-bezier(0.7, 0.445, 0.465, 0.445);
        margin: 0 auto;
        img {
            position: absolute;
            z-index: 13;
            width: 140px;
            transform: translate(445px, -60px);
        }
    }

    .forum {
        background-image: url(/src/lib/assets/img/signpost.png);
        background-size: cover;
        width: 1011px;
        height: 645px;
        -webkit-text-stroke: 4px rgba(0, 0, 0, 0.25);
        position: relative;
        z-index: 14;
        h1 {
            margin-left: 40px;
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
                    -webkit-text-stroke: 4px rgba(0, 0, 0, 0);
                    font-size: 0.75em;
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