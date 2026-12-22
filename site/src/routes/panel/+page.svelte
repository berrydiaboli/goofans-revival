<script>
    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import signupState from "#lib/modules/logon-state.svelte.js";
    import { theme, themes } from "#lib/modules/themes.svelte.js";
    import { onMount } from "svelte";

    /** @type {import('@goofans/api').default?} */
    let instance = $state(null);

    onMount(async () => {
        try {
            instance = await GooFansInstance();
            if (!instance.sessionId) signupState.active = 'login';
        } catch (e) {}
    });
</script>

{#if instance?.myself}
    <div class="container">
        {#if instance.myself.role === ''}
            <div style="width: 100%; text-align: center;">you are not a moderator shoo</div>
        {:else}
            <div style="width: 100%; text-align: center;">you are a {instance.myself.role} yay</div>
        {/if}
    </div>
{/if}

<style>
    .container {
        padding: 16px;
    }
</style>