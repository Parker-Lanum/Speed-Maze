class Win extends Phaser.Scene {
    constructor() {
        super('winScene');
    }


    create() {
        this.cameras.main.setBackgroundColor('#ffffff')
        cursors=this.input.keyboard.createCursorKeys()


        //wintext
		this.winText = this.add.text(window.innerWidth/2, 20, 'You Escaped the Maze!\n Press Any Direction to Play Again.', {
			fontSize: `${window.innerWidth * 0.03}px`,
			fill: '#000000',
			fontFamily: 'Arial'
		}).setOrigin(0.5, 0).setScrollFactor(0); // Align text to topmiddle 
    }


    update() {
        if (cursors.left.isDown || cursors.right.isDown || cursors.right.isDown || cursors.right.isDown) {
            this.scene.start('playScene') 
        }
    }
}
