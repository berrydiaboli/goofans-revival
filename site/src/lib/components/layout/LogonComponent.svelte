<script>
    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import logonState from "#lib/modules/logon-state.svelte.js";
    import { onMount } from "svelte";
    import AltchaComponent from "../AltchaComponent.svelte";

    /** @type {import('@goofans/api').default?} */
    let instance = $state(null);
    let username = $state("");
    let password = $state("");
    let passwordConfirm = $state("");
    let error = $state("");
    /** @type {AltchaComponent?} */
    let altchaRef = $state(null);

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
            altchaRef.reset();
        } catch (e) {
            if (e instanceof Error) error = e.message;
        }
    }

    async function login() {
        if (!instance) return;
        
        try {
            error = "";
            await instance.login(username, password);
            window.location.reload();
        } catch (e) {
            if (e instanceof Error) error = e.message;
            altchaRef.reset();
        }
    }
</script>
{#if logonState.active}
    <div class="background">
        <div class="signpost">
            <!-- TODO: add way to switch between login and sign up from the sign post itself -->
            <img src="/src/lib/assets/img/signpoststick.png" alt="signpoststick">
            <div class="forum">
                {#if logonState.active === 'signup'}
                    <h1>Let's help you get set up! -The SignPainter</h1>
                    <div class="input">
                        <label>Username <input type="text" bind:value={username} minlength="3" maxlength="20"/></label>
                        <label>Password <input type="password" bind:value={password} minlength="8" maxlength="64"/></label>
                        <label>Repeat Password <input type="password" bind:value={passwordConfirm} minlength="8" maxlength="64"/></label>
                        <AltchaComponent bind:this={altchaRef} />
                        <button onclick={signup}><p>Sign Up</p></button>
                        <button onclick={() => logonState.active = null}><p>Close</p></button>
                    </div>
                {:else}
                    <h1>Let's help you get set up! -The SignPainter</h1>
                    <div class="input">
                        <label>Username <input type="text" bind:value={username} minlength="3" maxlength="20"/></label>
                        <label>Password <input type="password" bind:value={password} minlength="8" maxlength="64"/></label>
                        <AltchaComponent bind:this={altchaRef} />
                        <button onclick={login}><p>Log In</p></button>
                        <button onclick={() => logonState.active = null}><p>Close</p></button>
                    </div>
                {/if}
                <p class="error">{error}</p>
            </div>
        </div>
    </div>
{/if}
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
        position: relative;
        z-index: 14;
        h1 {
            margin-top: 10px;
            padding-top: 45px;
            text-align: center;
            padding-bottom: 50px;
            font-weight: 800;
        }
        .input {
            margin:45px;
            width: 550px;
            margin: 0 auto;
            label {
                display:flex;
                padding: 10px;
                font-size: 2em;
                font-weight: 800;
                input {
                    margin-left: -10px;
                    background-color: rgba(239, 239, 239, 0);
                    border-radius: 3px;
                    border-color: rgba(0, 0, 0, 0.75);
                    border-width: 2px;
                    border-style: none;
                    height: 39px;
                    padding: 5px;
                    -webkit-text-stroke: 4px rgba(0, 0, 0, 0);
                    font-size: 0.75em;
                    background-image: url(/src/lib/assets/img/gooeyinput.png);
                    background-size: contain;
                    background-repeat: no-repeat;
                    margin-left: auto;
                    margin-right: 0;
                }
            }
        }
        button {
            margin-top: 10px;
            float: right;
            width: 145px;
            height: 175px;
            color: white;
            font-size: 2em;
            text-align: center;
            background-color: #00000000;
            -webkit-text-stroke: 4px rgba(0, 0, 0, 0);
            border-style: none;
            background-image: url(/src/lib/assets/img/buttonsubmit.png);
            background-size: cover;
            p {
                transform: translateY(-10px);
            }
        }
        button:hover {
            filter: brightness(200%) contrast(80%);
        }

    }
    .error {
        color: #f00;
        font-size: 1.5em;
        padding-top: 55px;
        margin-left: 220px;
    }
</style>