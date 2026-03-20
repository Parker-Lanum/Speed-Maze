// Speed Maze
// Names: Parker Lanum, Charles Li, Dominic Umbrasas
// Date: 3/14/2026

// template Spritesheet by ElvGames: https://elv-games.itch.io/free-fantasy-dreamland-sprites
// Sounds generated with jsfxr at: https://sfxr.me/

"use strict"


let config = {
    type: Phaser.AUTO,
    width: window.innerWidth,
    height: window.innerHeight,
    render: {
        pixelArt: true
    },
    physics: {
        default: 'arcade',
        arcade: {
            debug: false,
        }
    },
    scene: [ Play, Win ]
}

let game = new Phaser.Game(config)

let cursors
let { height, width } = game.config