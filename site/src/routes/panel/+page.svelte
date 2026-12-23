<script>
    import ButtonComponent from "#lib/components/ButtonComponent.svelte";
    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import logonState from "#lib/modules/logon-state.svelte.js";
    import { theme, themes } from "#lib/modules/themes.svelte.js";
    import { onMount } from "svelte";
    import { User, UserReport } from "@goofans/api";
    import UserReportComponent from "#lib/components/panel/UserReportComponent.svelte";

    /** @type {import('@goofans/api').default?} */
    let instance = $state(null);
    let tab = $state('users');

    onMount(async () => {
        try {
            instance = await GooFansInstance();
            if (!instance.sessionId) logonState.active = 'login';
            else refreshUserReports();
        } catch (e) {}
    });

    /** @type {UserReport[]} */
    let userReports = $state([]);
    async function refreshUserReports() {
        userReports = [];
        userReports = await instance.getUserReports();
    }

    /**
     * @param {UserReport} report
     */
    async function closeUserReport(report) {
        await report.close();
        await refreshUserReports();
    }
</script>

{#if instance?.myself && instance.myself.role !== ''}
    <div class="tabs">
        <ButtonComponent onclick={() => { tab = 'users'; refreshUserReports(); }}>Users</ButtonComponent>
    </div>
    <div class="container">
        {#if tab === 'users'}
            <div class="sidebar">
                {#each userReports as report}
                    <UserReportComponent report={report} onclose={() => closeUserReport(report)} />
                {:else}
                    <div style="width: 100%; text-align: center;">no user reports!</div>
                {/each}
            </div>
            <div class="content">

            </div>
        {/if}
    </div>
{/if}

<style>
    .tabs {
        padding: 8px;
        display: flex;
        gap: 8px;
    }

    .container {
        min-height: 480px;
        display: flex;
    }

    .sidebar {
        background-color: rgba(0, 0, 0, 0.15);
        border-top: rgba(0, 0, 0, 0.5) solid 3px;
        border-right: rgba(0, 0, 0, 0.5) solid 3px;
        border-top-right-radius: 8px;
        width: 240px;
    }

    .content {
        padding: 16px;
    }
</style>