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
    <div class="wrapper">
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
                        <div class="username">
                            Username: {selectedUser.username}
                        </div>
                        <div class="changeAvatar">
                            <ButtonComponent onclick={async () => {
                                let avatar = await uploadAvatar();
                                if (!avatar) return;
                                selectedUser.adminSetAvatar(avatar);
                            }}>Change Avatar</ButtonComponent>
                        </div>

                        <MarkdownComponent content={selectedUser.bio} editable maxlength="1000" onsubmit={content => selectedUser.adminSetBio(content)} />

                        <div>
                            {let banDuration = $state(1)}
                            ban duration (hours): <input type="number" bind:value={banDuration} /><br/>
                            {let reason = $state("")}
                            reason: <input type="text" bind:value={reason} /><br/>
                            <ButtonComponent type="critical" onclick={() => selectedUser.adminBan(reason, banDuration * 60 * 60 * 1000)}>Ban</ButtonComponent>
                            <ButtonComponent type="critical" onclick={() => selectedUser.adminBan(reason)}>Perma-Ban</ButtonComponent>
                            <ButtonComponent onclick={() => selectedUser.adminBan('', 0)}>Unban</ButtonComponent>
                        </div>
                    {/if}
                </div>
            {:else if tab === 'admin'}
                <div class="content">
                    <ButtonComponent onclick={setSetting.bind(this, 'allow_create_accounts', true)}>Enable account creation</ButtonComponent>
                    <ButtonComponent type="critical" onclick={setSetting.bind(this, 'allow_create_accounts', false)}>Disable account creation</ButtonComponent>
                </div>
            {/if}
        </div>
    </div>
{/if}

<style>
    .wrapper {
        margin: 0;
        padding: 8px;
        background-color: #b2a075;
        /* background-image: conic-gradient(from 60deg at 56.25% calc(425% / 6), transparent 0deg, transparent 0.5deg, #c6b282 0.5deg, #c6b282 119.5deg, transparent 119.5deg, transparent 120deg), conic-gradient(from 60deg at 56.25% calc(425% / 6), transparent 0deg, transparent 0.5deg, #c6b282 0.5deg, #c6b282 119.5deg, transparent 119.5deg, transparent 120deg), conic-gradient(from 180deg at 43.75% calc(425% / 6), transparent 0deg, transparent 0.5deg, #c6b282 0.5deg, #c6b282 119.5deg, transparent 119.5deg, transparent 120deg), conic-gradient(from 180deg at 43.75% calc(425% / 6), transparent 0deg, transparent 0.5deg, #c6b282 0.5deg, #c6b282 119.5deg, transparent 119.5deg, transparent 120deg), conic-gradient(from -60deg at 50% calc(175% / 12), transparent 0deg, transparent 0.5deg, #c6b282 0.5deg, #c6b282 119.5deg, transparent 119.5deg, transparent 120deg), conic-gradient(from -60deg at 50% calc(175% / 12), transparent 0deg, transparent 0.5deg, #c6b282 0.5deg, #c6b282 119.5deg, transparent 119.5deg, transparent 120deg); */
        background-image: url(/src/lib/assets/img/tileIvy.png);
        background-size: 20%;
        background-blend-mode:soft-light;
        /* background-position: 0 0, 19px 33px, 0 0, 19px 33px, 19px 0, 0 33px; */
        /* background-size: 38px 66px; */
    }
    .tabs {
        padding: 12px;
        margin: 8px;
        display: flex;
        gap: 8px;
        border-radius: 8px;
        background-color: #efe7ca99;
        box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(3px);
    }

    .container {
        min-height: 480px;
        display: flex;
    }

    .sidebar {
        background-color: rgba(255, 255, 255, 0.5);
        backdrop-filter: blur(3px);
        box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.5);
        border-radius: 8px;
        width: 240px;
        padding: 4px;
        margin: 8px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .content {
        padding: 16px;
        flex: 1;
        background-color: rgba(240, 248, 255, 0.5);
        backdrop-filter: blur(3px);
        box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.5);
        border-radius: 8px;
        margin: 8px;
    }
    .username {
        margin: 8px 0px 5px 0px;
        font-size:medium;
        background-color: rgba(122, 213, 255, 0.5);
        border-bottom: 3px solid rgba(0, 0, 0, 0.25);
        width: fit-content;
        padding: 5px;
        border-radius: 8px;
    }
    .changeAvatar {
        margin: 5px 0px 5px 0px;
    }
    input {
        padding: 6px;
        background-color: rgba(255, 255, 255, 0.5);
        border-radius: 5px;
    }
</style>