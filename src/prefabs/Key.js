class Key extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, group) {
        super(scene, x, y, 'key')

        scene.add.existing(this)
        group.add(this)

        this.setOrigin(0.5)
        this.setScale(3)
    }
}