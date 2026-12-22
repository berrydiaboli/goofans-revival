<script>
    import GooFans, { User } from '@goofans/api';
    import { BACKEND_URL } from '$app/env/public';
    import { onMount } from 'svelte';
    import GooFansInstance from '#lib/modules/goofans-instance.js';
    import { validAvatarMimes } from '@goofans/shared';
    import FlagComponent from '#lib/components/FlagComponent.svelte';
    import FlagPickerComponent from '#lib/components/FlagPickerComponent.svelte';
    import MarkdownComponent from '#lib/components/MarkdownComponent.svelte';
    import ButtonComponent from '#lib/components/ButtonComponent.svelte';

    const { data } = $props();
    const user = $derived(new User(data.user, new GooFans(BACKEND_URL)));
    let avatarURL = $derived(user.getAvatarURL());

    /** @type {import('@goofans/api').default?} */
    let instance = $state(null);
    onMount(async () => {
        try {
            instance = await GooFansInstance();
        } catch (e) {}
    });

    async function uploadAvatar() {
        /** @type {File?} */
        const image = await new Promise((resolve) => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = validAvatarMimes.values().toArray().join(',');
            input.onchange = () => resolve(input.files?.[0] ?? null);
            input.click();
        });
        if (!image) return;

        await instance?.setAvatar(image);

        const reader = new FileReader();
        reader.addEventListener('load', () => avatarURL = reader.result);
        reader.readAsDataURL(image);
    }

    async function setCountry(country) {
        await instance.setCountry(country);
    }

    async function setBio(bio) {
        await instance.setBio(bio);
    }
</script>

<svelte:head>
    <title>GooFans - {user.username}</title>
  	<meta property="og:title" content="jwklong" />
  	<meta property="og:description" content={user.bio} />
  	<meta property="og:image" content={avatarURL} />
    <meta property="og:image:width" content="256" />
    <meta property="og:image:height" content="256" />
</svelte:head>

<div class="header">
    <img class="avatar" alt={user.username} src={avatarURL} />
    {#if instance?.myself && instance.myself.id === user.id}
        <!-- svelte-ignore a11y_interactive_supports_focus -->
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <div class="upload" role="button" onclick={uploadAvatar}>Upload</div>
    {/if}
    <div>
        <h1>
            <span>{user.username}</span>
            {#if instance?.myself && instance.myself.id === user.id}
                <FlagPickerComponent country={user.country} onchange={setCountry} />
            {:else}
                <FlagComponent country={user.country} />
            {/if}
        </h1>
        <i>joined {new Date(user.creationDate).toDateString()}</i>
        <div class="buttons">
            {#if !instance?.myself || instance.myself.id !== user.id}
                <ButtonComponent type="critical" href="/user/{user.id}/report">Report</ButtonComponent>
            {/if}
        </div>
        <MarkdownComponent
            content={user.bio}
            editable={instance?.myself && instance.myself.id === user.id}
            maxlength="1000"
            onsubmit={setBio}
        />
    </div>
</div>

<style>
    .header {
        padding: 16px;
        padding-top: 6px;
        display: flex;
        gap: 16px;
        align-items: flex-start;
        background-color: rgba(0, 0, 0, 0.15);
        border-bottom: rgba(0, 0, 0, 0.5) solid 3px;

        .avatar {
            min-width: 128px;
            max-width: 128px;
            border-radius: 8px;
            margin-top: 10px;
            background-color: rgb(235, 235, 235);
            aspect-ratio: 1;
        }

        div {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: flex-start;

            &.buttons {
                flex-direction: row;
                gap: 8px;
                margin-bottom: 8px;
            }
        }

        h1 {
            margin: 0;
        }

        i {
            opacity: 0.5;
            margin-bottom: 0.5em;
            display: inline-block;
        }

        .upload {
            position: absolute;
            width: 128px;
            max-width: 128px;
            margin-top: 10px;
            aspect-ratio: 1;
            backdrop-filter: brightness(0.5) blur(8px);
            border-radius: 8px;
            color: #fff;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 2em;
            opacity: 0;
            transition: opacity 0.2s;
            user-select: none;

            &:hover {
                opacity: 1;
            }
        }
    }
</style>