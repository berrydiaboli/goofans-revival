<script>
    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import signupState from "#lib/modules/logon-state.svelte.js";
    import { theme, themes } from "#lib/modules/themes.svelte.js";
    import { onMount } from "svelte";

    /** @type {import('@goofans/api').default?} */
    let instance = $state(null);
	let userinfo = $state(null);

    onMount(async () => {
        try {
            instance = await GooFansInstance();
            if (!instance.sessionId) signupState.active = 'login';
            else userinfo = await instance.getMyInfo();
        } catch (e) {}
    });
</script>

{#if userinfo}
    <div class="container">
        {#if userinfo.role === ''}
            <div style="width: 100%; text-align: center;">you are not a moderator shoo</div>
        {:else}
            <div style="width: 100%; text-align: center;">you are a {userinfo.role} yay</div>
        {/if}
    </div>
{/if}

<style>
    .container {
        padding: 16px;
    }
</style>