class Wall extends Phaser.GameObjects.TileSprite {
    constructor(scene, x, y, width, height, group) {
        super(scene, x, y, width, height, 'wall')

        scene.add.existing(this)
        group.add(this)

        this.setOrigin(0.5)

        this.body.setSize(width, height)
        this.body.updateFromGameObject()
    }
}