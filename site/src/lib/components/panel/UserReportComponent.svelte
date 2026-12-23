<script>
    import { UserReport } from "@goofans/api";
    import ButtonComponent from "../ButtonComponent.svelte";

    /** @type {{report: UserReport}} */
    let { report, onselect = () => {}, onclose = () => {} } = $props();
    let collapsed = $state(true);
</script>

<div class="container">
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="header" onclick={() => { collapsed = !collapsed; }}>
        <img alt={report.reported.username} src={report.reported.getAvatarURL()} />
        <span aria-label="{report.reported.username} (by {report.reporter.username})">{report.reported.username} (by {report.reporter.username})</span>
    </div>
    {#if !collapsed}
    <span>{report.reason}</span>
    <div class="buttons">
        <ButtonComponent type="account" href="/user/{report.reported.id}" newtab="true">Go to profile</ButtonComponent>
        <ButtonComponent onclick={onselect}>Select</ButtonComponent>
        <ButtonComponent type="critical" onclick={onclose}>Close</ButtonComponent>
    </div>
    {/if}
</div>

<style>
    .container {
        padding: 4px;
        background-color: #d1c8b3;
        border-radius: 3px;
        border-bottom: 2px solid #0008;
    }

    .header {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        cursor: pointer;

        span {
            text-overflow: ellipsis;
            overflow: hidden;
            white-space: nowrap;
        }
    }

    img {
        width: 32px;
        border-radius: 8px;
    }
</style>