/**
 * @typedef {Object} Theme
 * @property {string} backgroundStyle
 */

/** @type {Map<string, Theme>} */
export const themes = new Map([
    ['classic', {
        backgroundStyle: 'linear-gradient(to bottom, #5a53f2, #8393d8)'
    }],
    ['chapter2', {
        backgroundStyle: `url(${(await import('#lib/assets/themes/chapter2/bg.png')).default})`
    }]
]);

export function theme() {
    const headerIMG = document.getElementById(`header`)
    const bodyIMG = document.getElementById(`page_borders`)
    const footerIMG = document.getElementById(`bottom`)
    const bgIMG = document.getElementById(`bg`)

    var themeNum = 1

    const themeStyleName = [
        `classic`,
        `chapter2`,
    ]

    const themeStyleBackground = [
        `-moz-linear-gradient(top,#5a53f2,#8393d8 10%,#8393d8)`, //Goofans Classic
        `url(/src/lib/assets/themes/chapter2/bg.png)`, //Chapter 2
    ]
    // `url(../lib/assets/themes/${themeStyle[0]}/header.png) no-repeat`
    headerIMG.style.background = `url(/src/lib/assets/themes/${themeStyleName[themeNum]}/header.png) no-repeat`
    bodyIMG.style.background = `url(/src/lib/assets/themes/${themeStyleName[themeNum]}/border.png) repeat-y`
    footerIMG.style.background = `url(/src/lib/assets/themes/${themeStyleName[themeNum]}/bottom.png) no-repeat`
    bgIMG.style.background = themeStyleBackground[themeNum]
}