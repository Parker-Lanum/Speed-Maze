class Lock extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, group) {
        super(scene, x, y, 'lock')

        scene.add.existing(this)
        group.add(this)

        this.setOrigin(0, 0)
    }
}