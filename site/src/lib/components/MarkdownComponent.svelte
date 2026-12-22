<script>
    import MarkdownIt from "markdown-it";
    import ButtonComponent from "./ButtonComponent.svelte";

    let { content = $bindable(), editable = false, maxlength = -1, onsubmit = () => {} } = $props();
    let editing = $state(false);
    let editContent = $derived(content);

    $effect(() => {
        if (!editable) editing = false;
    })

    const md = new MarkdownIt({
        breaks: true,
        xhtmlOut: true
    });
</script>

<div>
    {#if !editing}
        <div class="renderedText">
            {@html md.render(content)}
        </div>
    {:else}
        <textarea bind:value={editContent} maxlength={maxlength}></textarea>
    {/if}

    {#if editable}
        <div class="editButtons">
            {#if !editing}
                <ButtonComponent onclick={() => { editing = true; }}>Edit</ButtonComponent>
            {:else}
                <ButtonComponent onclick={() => { content = editContent; editing = false; onsubmit(content); }}>Submit</ButtonComponent>
                <ButtonComponent type="critical" onclick={() => { editing = false; }}>Cancel</ButtonComponent>
                {#if maxlength > 0}(max {maxlength} characters){/if}
            {/if}
        </div>
    {/if}
</div>

<style>
    div, div :global(*) {
        margin: 0;
    }

    div {
        min-width: fit-content;
    }
    p {
        margin: 5px;
    }
    textarea {
        field-sizing: content;
        resize: none;
        font-family: monospace;
        font-weight: 500;
        min-height: 4em;
        background-color: #d1c8b3;
        border: none;
        border-bottom: 2px solid #0008;
        border-radius: 3px;
        padding: 15px 10px;
        margin-bottom: 5px;
        word-break: break-all;
        width: stretch;
    }

    .editButtons {
        display: flex;
        align-items: center;
        gap: 5px;
    }

    .renderedText {
        background-color: #d1c8b3;
        border: none;
        border-bottom: 2px solid #0008;
        border-radius: 3px;
        padding: 15px 10px;
        margin-bottom: 10px;
        word-break: break-all;
    }
</style>