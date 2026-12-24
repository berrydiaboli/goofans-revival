<script>
    import ButtonComponent from "#lib/components/ButtonComponent.svelte";
    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import logonState from "#lib/modules/logon-state.svelte.js";
    import { theme, themes } from "#lib/modules/themes.svelte.js";
    import { onMount } from "svelte";
    import { User, UserReport } from "@goofans/api";
    import UserReportComponent from "#lib/components/panel/UserReportComponent.svelte";
    import MarkdownComponent from "#lib/components/MarkdownComponent.svelte";
    import { validAvatarMimes } from "@goofans/shared";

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

    /** @returns {Promise<File?>} */
    function uploadAvatar() {
        return new Promise((resolve) => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = validAvatarMimes.values().toArray().join(',');
            input.onchange = () => resolve(input.files?.[0] ?? null);
            input.click();
        });
    }

    /** @type {User?} */
    let selectedUser = $state(null);

    async function setSetting(key, value) {
        await instance.setSetting(key, value);
    }
</script>

{#if instance?.myself && instance.myself.role !== ''}
    <div class="tabs">
        <ButtonComponent onclick={() => { tab = 'users'; refreshUserReports(); }}>Users</ButtonComponent>
        <ButtonComponent onclick={() => { tab = 'admin'; refreshUserReports(); }}>Admin</ButtonComponent>
    </div>
    <div class="container">
        {#if tab === 'users'}
            <div class="sidebar">
                {#each userReports as report}
                    <UserReportComponent
                        report={report}
                        onselect={() => { selectedUser = report.reported; }}
                        onclose={() => closeUserReport(report)}
                    />
                {:else}
                    <div style="width: 100%; text-align: center;">no user reports!</div>
                {/each}
            </div>
            <div class="content">
                {let userId = $state(1)}
                <div>
                    ID: <input type="number" bind:value={userId}>
                    <ButtonComponent onclick={async () => { selectedUser = await instance.getUser(userId); }}>Select</ButtonComponent>
                </div>
                {#if selectedUser}
                    <div>
                        Username: {selectedUser.username}
                    </div>

                    <ButtonComponent onclick={async () => {
                        let avatar = await uploadAvatar();
                        if (!avatar) return;
                        selectedUser.adminSetAvatar(avatar);
                    }}>Change Avatar</ButtonComponent>

                    <MarkdownComponent content={selectedUser.bio} editable maxlength="1000" onsubmit={content => selectedUser.adminSetBio(content)} />
                {/if}
            </div>
        {:else if tab === 'admin'}
            <div class="content">
                <ButtonComponent onclick={setSetting.bind(this, 'allow_create_accounts', true)}>Enable account creation</ButtonComponent>
                <ButtonComponent type="critical" onclick={setSetting.bind(this, 'allow_create_accounts', false)}>Disable account creation</ButtonComponent>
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
        padding: 4px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .content {
        padding: 16px;
        flex: 1;
    }
</style>