<script>
    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import signupState from "#lib/modules/logon-state.svelte.js";
    import { theme, themes } from "#lib/modules/themes.svelte.js";
    import { onMount } from "svelte";

    /** @type {import('@goofans/api').default?} */
    let instance = $state(null);
    let role = $state(null);

    onMount(async () => {
        try {
            instance = await GooFansInstance();
            if (!instance.sessionId) signupState.active = 'login';
            else {
                role = (await instance.getMyInfo()).role;
                console.log(role);
            }
        } catch (e) {}
    });
</script>

<div class="container">
    {#if role !== null}
        {#if role === ''}
            <div style="width: 100%; text-align: center;">you are not a moderator shoo</div>
        {:else}
            <div style="width: 100%; text-align: center;">you are a {role} yay</div>
        {/if}
    {/if}
</div>

<style>
    .container {
        padding: 16px;
    }
</style>