/**
 * @typedef {Object} Theme
 * @property {string} name
 * @property {string} backgroundStyle
 * @property {string} defaultButtonColor
 * @property {string} accountButtonColor
 * @property {string} collapsedButtonColor
 * @property {string} criticalButtonColor
 * @property {string} waterColor
 * @property {string} navBackground
 * @property {string} accountBackground
 */

/** @type {Map<string, Theme>} */
export const themes = new Map([
    ['classic', {
        name: 'Classic',
        backgroundStyle: 'linear-gradient(to bottom, #5a53f2, #8393d8)',
        defaultButtonColor: '#76f987',
        accountButtonColor: '#7f7dfc',
        collapsedButtonColor: '#bec94c',
        criticalButtonColor: '#ff8476',
        waterColor: '#000000aa',
        navBackground: '#262525',
        accountBackground: 'rgb(69, 98, 91)'
    }],
    ['chapter2', {
        name: 'Little Miss World of Goo',
        backgroundStyle: `url(${(await import('#lib/assets/themes/chapter2/bg.png')).default})`,
        defaultButtonColor: '#9cb65c',
        accountButtonColor: '#8c8fc2',
        collapsedButtonColor: '#c58e63',
        criticalButtonColor: '#e08065',
        waterColor: '#000000dd',
        navBackground: '#3f3d00',
        accountBackground: 'rgb(59, 84, 81)'
    }],
    ['chapter3', {
        name: 'Cog in the Machine',
        backgroundStyle: `url(${(await import('#lib/assets/themes/chapter3/bg.png')).default})`,
        defaultButtonColor: '#9cb65c',
        accountButtonColor: '#8c8fc2',
        collapsedButtonColor: '#c58e63',
        criticalButtonColor: '#e08065',
        waterColor: '#000000dd',
        navBackground: '#3f3d00',
        accountBackground: 'rgb(59, 84, 81)'
    }],
    ['tomorrowCorp', {
        name: 'Tomorrow Corporation',
        backgroundStyle: `url(${(await import('#lib/assets/themes/tomorrowCorp/bg.png')).default})`,
        defaultButtonColor: '#9cb65c',
        accountButtonColor: '#8c8fc2',
        collapsedButtonColor: '#c58e63',
        criticalButtonColor: '#e08065',
        waterColor: '#000000dd',
        navBackground: '#3d352d',
        accountBackground: 'rgb(48, 70, 59)'
    }]
]);

export const theme = new class Theme {
    id = $state('classic')
    object = $derived(themes.get(this.id))

    setTheme(id, dontStore = false) {
        this.id = id;
        if (!dontStore) cookieStore.set('theme', id);
    }
};