<script>
    import GooFans, { User } from '@goofans/api';
    import { BACKEND_URL } from '$app/env/public';
    import { onMount } from 'svelte';
    import GooFansInstance from '#lib/modules/goofans-instance.js';
    import logonState from '#lib/modules/logon-state.svelte.js';
    import ButtonComponent from '#lib/components/ButtonComponent.svelte';
    import { goto } from '$app/navigation';

    const { data } = $props();
    const user = $derived(new User(data.user, new GooFans(BACKEND_URL)));

    let reason = $state('');
    let error = $state('');

    /** @type {import('@goofans/api').default?} */
    let instance = $state(null);
    onMount(async () => {
        try {
            instance = await GooFansInstance();
            if (!instance.sessionId) logonState.active = 'login';
        } catch (e) {}
    });

    async function report() {
        try {
            error = "";
            await user.report(reason);
            goto(`/user/${user.id}`);
        } catch (e) {
            if (e instanceof Error) error = e.message;
        }
    }
</script>

{#if instance?.myself}
    <div class="container">
        <img class="avatar" alt={user.username} src={user.getAvatarURL()} />
        <h2>Report {user.username}?</h2>
        <span>Reason: (3-200 characters)</span>
        <input type="text" minlength="3" maxlength="200" bind:value={reason} />
        <div class="row">
            <ButtonComponent href="/user/{user.id}">Cancel</ButtonComponent>
            <ButtonComponent type="critical" onclick={report}>Report</ButtonComponent>
        </div>
        <span class="error">{error}</span>
    </div>
{/if}

<style>
    .container {
        padding: 16px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;

        .avatar {
            width: 48px;
            border-radius: 8px;
            margin-top: 10px;
            background-color: rgb(235, 235, 235);
            aspect-ratio: 1;
        }

        h2 {
            margin: 0;
        }

        .error {
            color: #f00;
        }

        .row {
            display: flex;
            gap: 8px;
        }
    }
</style>