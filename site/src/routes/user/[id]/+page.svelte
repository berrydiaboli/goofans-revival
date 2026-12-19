<script>
    import { User } from '@goofans/api';
    import { BACKEND_URL } from '$app/env/public';

    // @ts-ignore
    const { data } = $props();
    const user = $derived(new User(data.user));
</script>

<svelte:head>
    <title>GooFans - {user.username}</title>
  	<meta property="og:title" content="jwklong" />
  	<meta property="og:description" content={user.bio} />
  	<meta property="og:image" content="{BACKEND_URL}/users/getAvatar?userId={user.id}" />
    <meta property="og:image:width" content="256" />
    <meta property="og:image:height" content="256" />
</svelte:head>

<h1>{user.username}</h1>
<img alt={user.username} src="{BACKEND_URL}/users/getAvatar?userId={user.id}" />