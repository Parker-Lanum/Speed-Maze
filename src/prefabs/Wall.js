class Wall extends PhysicsObject {
    constructor(scene, x, y, group) {
        super(scene, x, y, "wall", group); // Call Sprite parent class
		
		this.setOrigin(0.5, 0.5)
		this.setDisplaySize(30, 30)
	}
}