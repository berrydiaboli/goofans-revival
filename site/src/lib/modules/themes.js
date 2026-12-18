export function theme() {
    const headerIMG = document.getElementById(`header`)
    const bodyIMG = document.getElementById(`page_borders`)
    const footerIMG = document.getElementById(`bottom`)

    const themeNames = [
        `classic`,
        `chapter2`,
    ]

    headerIMG.style.background = `url(../lib/assets/themes/${themeNames[1]}/header.png) no-repeat;`
    return
}