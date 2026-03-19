class Play extends Phaser.Scene {
    constructor() {
        super('playScene')
    }

    init(){
        this.PLAYER_VELOCITY = 350
    }

    preload() {
        this.load.spritesheet('character', './assets/spritesheets/Character_002.png', {
            frameWidth: 48
        })

        this.load.image('background', './assets/background.png')
        this.load.image('key', './assets/key.png')
        this.load.image('wall', './assets/wall.png')
    }

    create() {
        this.background = this.add.sprite(0, 0, "background").setOrigin(0, 0)

        // Check when objects like crates or the player collide with objects in this.staticGroup (like walls)
		this.objects = this.physics.add.group()
        this.staticGroup = this.physics.add.staticGroup()

        this.wall1 = new Wall(this, 1500, 1500, 512, 512, this.staticGroup)
        
        this.key1 = new Key(this, 2000, 2000, this.objects)

        this.player=this.physics.add.sprite(2048, 1536, 'character', 1).setScale(2)
        this.player.body.setCollideWorldBounds(true)
        this.player.body.setSize(32,32).setOffset(8,16)
                
        this.player.hasKey = false
        		
        this.physics.add.collider(this.player, this.staticGroup, (obj1, obj2) => {})


        this.anims.create({
            key: 'idle-down',
            frameRate: 0,
            repeat: -1,
            frames: this.anims.generateFrameNumbers('character', {
                start: 1,
                end: 1,
            })
        })

        this.anims.create({
            key: 'walk-down',
            frameRate: 5,
            repeat: -1,
            frames: this.anims.generateFrameNumbers('character', {
                start: 0,
                end: 2,
            })
        })

        this.anims.create({
            key: 'idle-left',
            frameRate: 0,
            repeat: -1,
            frames: this.anims.generateFrameNumbers('character', {
                start: 4,
                end: 4,
            })
        })
    
        this.anims.create({
            key: 'walk-left',
            frameRate: 5,
            repeat: -1,
            frames: this.anims.generateFrameNumbers('character', {
                start: 3,
                end: 5,
            })    
        })

        this.anims.create({
            key: 'idle-right',
            frameRate: 0,
            repeat: -1,
            frames: this.anims.generateFrameNumbers('character', {
                start: 7,
                end: 7,
            })
        })

        this.anims.create({
            key: 'walk-right',
            frameRate: 5,
            repeat: -1,
            frames: this.anims.generateFrameNumbers('character', {
                start: 6,
                end: 8,
            })
        })

        this.anims.create({
            key: 'idle-up',
            frameRate: 0,
            repeat: -1,
            frames: this.anims.generateFrameNumbers('character', {
                start: 10,
                end: 10,
            })
        })
    
        this.anims.create({
            key: 'walk-up',
            frameRate: 5,
            repeat: -1,
            frames: this.anims.generateFrameNumbers('character', {
                start: 9,
                end: 11,
            })    
        })

        cursors=this.input.keyboard.createCursorKeys()


        //camera
		this.cameras.main.setBounds(0, 0, 4096, 3072)
		this.cameras.main.startFollow(this.player, true, 0.1, 0.1)

		//extend world physics	
        this.physics.world.setBounds(0, 0, 4096, 3072)
	

		// Create Timer
		this.timerText = this.add.text(window.innerWidth-50, 20, 'TIME: 0', {
			fontSize: `${window.innerWidth * 0.02}px`,
			fill: '#000000',
			fontFamily: 'Pacifico, cursive'
		}).setOrigin(1, 0).setScrollFactor(0); // Align text to top-right corner
		
		this.elapsedTime = 0; // Initialize timer

		//TEMPORARY COUNTDOWN
		this.countdownText = this.add.text(window.innerWidth/2, 20, 'RESET IN: 10', {
			fontSize: `${window.innerWidth * 0.03}px`,
			fill: '#000000',
			fontFamily: 'Pacifico, cursive'
		}).setOrigin(0.5, 0).setScrollFactor(0); // Align text to topmiddle corner


    }

    update(time, dt) {
        time /= 1000
		dt /= 1000
        
        let playerVector = new Phaser.Math.Vector2(0,0)
        let playerDirection = 'down'

        if (cursors.left.isDown) {
            playerVector.x = -1
            playerDirection='left'

        } else if (cursors.right.isDown){
            playerVector.x = 1
            playerDirection='right'

        }

        if (cursors.up.isDown) {
            playerVector.y = -1
            playerDirection='up'

        } else if (cursors.down.isDown){
            playerVector.y = 1
            playerDirection='down'
        }

        playerVector.normalize()

        this.player.setVelocity(this.PLAYER_VELOCITY*playerVector.x, this.PLAYER_VELOCITY*playerVector.y)

        let playerMovement
        playerVector.length() ? playerMovement='walk' :
        playerMovement='idle'
        this.player.play(playerMovement + '-' + playerDirection, true)

        		// Update Timer
		this.elapsedTime += dt; // Convert from milliseconds to seconds
		this.timerText.setText('TIME: ' + Math.round(this.elapsedTime))

		// Update countdown
		this.countdownText.setText('RESET IN: ' + (30-Math.round(this.elapsedTime)%30))
		if (30-Math.round(this.elapsedTime)%30<10){
			this.countdownText.setFontSize( `${window.innerWidth * 0.04}px`)
			this.countdownText.setFill('#ff0000')
		}else{
			this.countdownText.setFontSize( `${window.innerWidth * 0.03}px`)
			this.countdownText.setFill('#000000')
		}

        if (Math.round(this.elapsedTime)%30==0){
			this.player.x = 2048
            this.player.y = 1536
		}
    }
}