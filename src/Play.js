class Play extends Phaser.Scene {
    constructor() {
        super('playScene')
    }

    init(){
        this.PLAYER_VELOCITY = 400
    }

    preload() {
        this.load.spritesheet('character', './assets/spritesheets/Character_002.png', {
            frameWidth: 48
        })

        this.load.image('background', './assets/background.png')
        this.load.image('key', './assets/key.png')
        this.load.image('wall', './assets/wall.png')
        this.load.image('lock', './assets/lock.png')
        this.load.image('exit', './assets/exit.png')

        this.load.audio('pickup', './assets/pickup_sound.wav')
        this.load.audio('unlock', './assets/unlock_sound.wav')
    }

    create() {
        this.cameras.main.setBackgroundColor('#ffffff')

        this.pickupSFX = this.sound.add('pickup', { 
			loop: false, 
			detune: 0, // Ensures no pitch distortions
			rate: 1,   // Default playback speed
			volume: 0.7 //too loud!
		})

        this.unlockSFX = this.sound.add('unlock', { 
			loop: false, 
			detune: 0, // Ensures no pitch distortions
			rate: 1,   // Default playback speed
			volume: 0.7 //too loud!
		})

        // Check when objects like the player collide with objects in this.staticGroup (like walls)
		this.itemGroup = this.physics.add.group()
        this.lockGroup = this.physics.add.group()
        this.exitGroup = this.physics.add.group()
        this.staticGroup = this.physics.add.staticGroup()

        new Wall(this, 0,    0,    4096, 64,   this.staticGroup)  // top left of exit
        new Wall(this, 0,    3008, 1636, 64,   this.staticGroup)  // bottom left of entry
        new Wall(this, 2045, 3008, 2051, 64,   this.staticGroup)  // bottom right of entry
        new Wall(this, 0,    0,    64,   3072, this.staticGroup)  // left
        new Wall(this, 4032, 0,    64,   3072, this.staticGroup)  // right

        // ── HORIZONTAL WALLS ──
        new Wall(this, 0,    582,  409, 64, this.staticGroup)  // h r1c0
        new Wall(this, 1227, 582,  409, 64, this.staticGroup)  // h r1c3
        new Wall(this, 1636, 582,  409, 64, this.staticGroup)  // h r1c4
        new Wall(this, 2045, 582,  409, 64, this.staticGroup)  // h r1c5
        new Wall(this, 2454, 582,  409, 64, this.staticGroup)  // h r1c6
        new Wall(this, 3272, 582,  409, 64, this.staticGroup)  // h r1c8
        new Wall(this, 0,    889,  409, 64, this.staticGroup)  // h r2c0
        new Wall(this, 818,  889,  409, 64, this.staticGroup)  // h r2c2
        new Wall(this, 1227, 889,  409, 64, this.staticGroup)  // h r2c3
        new Wall(this, 409,  1196, 409, 64, this.staticGroup)  // h r3c1
        new Wall(this, 1227, 1196, 409, 64, this.staticGroup)  // h r3c3
        new Wall(this, 1636, 1196, 409, 64, this.staticGroup)  // h r3c4
        new Wall(this, 2454, 1196, 409, 64, this.staticGroup)  // h r3c6
        new Wall(this, 2863, 1196, 409, 64, this.staticGroup)  // h r3c7
        new Wall(this, 818,  1503, 409, 64, this.staticGroup)  // h r4c2
        new Wall(this, 1227, 1503, 409, 64, this.staticGroup)  // h r4c3
        new Wall(this, 1636, 1503, 409, 64, this.staticGroup)  // h r4c4
        new Wall(this, 2045, 1503, 409, 64, this.staticGroup)  // h r4c5
        new Wall(this, 3681, 1503, 409, 64, this.staticGroup)  // h r4c9
        new Wall(this, 0,    1810, 409, 64, this.staticGroup)  // h r5c0
        new Wall(this, 409,  1810, 409, 64, this.staticGroup)  // h r5c1
        new Wall(this, 818,  1810, 409, 64, this.staticGroup)  // h r5c2
        new Wall(this, 1227, 1810, 409, 64, this.staticGroup)  // h r5c3
        new Wall(this, 2045, 1810, 409, 64, this.staticGroup)  // h r5c5
        new Wall(this, 1227, 2117, 409, 64, this.staticGroup)  // h r6c3
        new Wall(this, 1636, 2117, 409, 64, this.staticGroup)  // h r6c4
        new Wall(this, 2045, 2117, 409, 64, this.staticGroup)  // h r6c5
        new Wall(this, 2454, 2117, 409, 64, this.staticGroup)  // h r6c6
        new Wall(this, 2863, 2117, 409, 64, this.staticGroup)  // h r6c7
        new Wall(this, 409,  2424, 409, 64, this.staticGroup)  // h r7c1
        new Wall(this, 818,  2424, 409, 64, this.staticGroup)  // h r7c2
        new Wall(this, 1227, 2424, 409, 64, this.staticGroup)  // h r7c3
        new Wall(this, 1636, 2424, 409, 64, this.staticGroup)  // h r7c4
        new Wall(this, 0,    2731, 409, 64, this.staticGroup)  // h r8c0
        new Wall(this, 2045, 2731, 409, 64, this.staticGroup)  // h r8c5
        new Wall(this, 3272, 2731, 409, 64, this.staticGroup)  // h r8c8
        new Wall(this, 3681, 2731, 409, 64, this.staticGroup)  // h r8c9

        // ── VERTICAL WALLS ──
        new Wall(this, 1604, 0,    64, 307, this.staticGroup)  // v r0c3
        new Wall(this, 2013, 0,    64, 307, this.staticGroup)  // v r0c4
        new Wall(this, 2831, 0,    64, 307, this.staticGroup)  // v r0c6
        new Wall(this, 786,  307,  64, 307, this.staticGroup)  // v r1c1
        new Wall(this, 1195, 307,  64, 307, this.staticGroup)  // v r1c2
        new Wall(this, 2013, 307,  64, 307, this.staticGroup)  // v r1c4
        new Wall(this, 2422, 307,  64, 307, this.staticGroup)  // v r1c5
        new Wall(this, 3240, 307,  64, 307, this.staticGroup)  // v r1c7
        new Wall(this, 786,  614,  64, 307, this.staticGroup)  // v r2c1
        new Wall(this, 2831, 614,  64, 307, this.staticGroup)  // v r2c6
        new Wall(this, 3649, 614,  64, 307, this.staticGroup)  // v r2c8
        new Wall(this, 786,  921,  64, 307, this.staticGroup)  // v r3c1
        new Wall(this, 2013, 921,  64, 307, this.staticGroup)  // v r3c4
        new Wall(this, 2422, 921,  64, 307, this.staticGroup)  // v r3c5
        new Wall(this, 3240, 921,  64, 307, this.staticGroup)  // v r3c7
        new Wall(this, 3649, 921,  64, 307, this.staticGroup)  // v r3c8
        new Wall(this, 377,  1228, 64, 307, this.staticGroup)  // v r4c0
        new Wall(this, 1195, 1228, 64, 307, this.staticGroup)  // v r4c2
        new Wall(this, 2831, 1228, 64, 307, this.staticGroup)  // v r4c6
        new Wall(this, 3240, 1228, 64, 307, this.staticGroup)  // v r4c7
        new Wall(this, 786,  1535, 64, 307, this.staticGroup)  // v r5c1
        new Wall(this, 2422, 1535, 64, 307, this.staticGroup)  // v r5c5
        new Wall(this, 2831, 1535, 64, 307, this.staticGroup)  // v r5c6
        new Wall(this, 3649, 1535, 64, 307, this.staticGroup)  // v r5c8
        new Wall(this, 786,  1842, 64, 307, this.staticGroup)  // v r6c1
        new Wall(this, 2831, 1842, 64, 307, this.staticGroup)  // v r6c6
        new Wall(this, 3240, 1842, 64, 307, this.staticGroup)  // v r6c7
        new Wall(this, 3649, 1842, 64, 307, this.staticGroup)  // v r6c8
        new Wall(this, 377,  2149, 64, 307, this.staticGroup)  // v r7c0
        new Wall(this, 786,  2149, 64, 307, this.staticGroup)  // v r7c1
        new Wall(this, 2422, 2149, 64, 307, this.staticGroup)  // v r7c5
        new Wall(this, 2831, 2149, 64, 307, this.staticGroup)  // v r7c6
        new Wall(this, 3649, 2149, 64, 307, this.staticGroup)  // v r7c8
        new Wall(this, 1195, 2456, 64, 307, this.staticGroup)  // v r8c2
        new Wall(this, 2013, 2456, 64, 307, this.staticGroup)  // v r8c4
        new Wall(this, 2831, 2456, 64, 307, this.staticGroup)  // v r8c6
        new Wall(this, 3240, 2456, 64, 307, this.staticGroup)  // v r8c7
        new Wall(this, 786,  2763, 64, 307, this.staticGroup)  // v r9c1
        new Wall(this, 1604, 2763, 64, 307, this.staticGroup)  // v r9c3
        new Wall(this, 2831, 2763, 64, 307, this.staticGroup)  // v r9c6
        
        new Wall(this, 1200, 2150, 64, 128, this.staticGroup)
        this.lock1 = new Lock(this, 1200, 2150+128, this.lockGroup)
        new Wall(this, 1200, 2150+64+128, 64, 128, this.staticGroup)

        new Wall(this, 2450, 900, 128+64, 64, this.staticGroup)
        this.lock2 = new Lock(this, 2450+128+64, 900, this.lockGroup)
        new Wall(this, 2450+128+64+64, 900, 128+64, 64, this.staticGroup)

        new Wall(this, 3250, 2150, 64, 128, this.staticGroup)
        this.lock1 = new Lock(this, 3250, 2150+128, this.lockGroup)
        new Wall(this, 3250, 2150+64+128, 64, 128, this.staticGroup)

        this.key1 = new Key(this, 600, 2350, this.itemGroup)
        this.key2 = new Key(this, 200, 750, this.itemGroup)
        this.key3 = new Key(this, 2250, 500, this.itemGroup)

        this.exit1 = new Exit(this, 3900, 2900, this.exitGroup)

        this.player=this.physics.add.sprite(1900, 3000, 'character', 1).setScale(2)
        this.player.body.setCollideWorldBounds(true)
        this.player.body.setSize(30,30).setOffset(8,16)
                
        this.player.keysHeld = 0
        	
        let lock
        this.lockGroup.children.iterate((lock) => {
            lock.body.setImmovable(true)
        })

        this.physics.add.collider(this.player, this.staticGroup, (player, wall) => {})
        this.physics.add.collider(this.player, this.lockGroup, (player, lock) => {
            if (this.player.keysHeld){
                lock.destroy()
                this.player.keysHeld--
                this.unlockSFX.play()
            }
        })

        this.physics.add.collider(this.player, this.itemGroup, (player, obj) => {
            this.player.keysHeld++
            obj.destroy()
            this.pickupSFX.play()
        })

        this.physics.add.collider(this.player, this.exitGroup, (player, exit) => {
            this.scene.start('winScene') 
        })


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
	
		
		this.elapsedTime = 0; // Initialize timer

		//COUNTDOWN
		this.countdownText = this.add.text(window.innerWidth/2, 20, 'RESET IN: 10', {
			fontSize: `${window.innerWidth * 0.03}px`,
			fill: '#000000',
			fontFamily: 'Arial'
		}).setOrigin(0.5, 0).setScrollFactor(0); // Align text to topmiddle 

        //KEYS HELD TEXT
		this.keysText = this.add.text(100, window.innerHeight-50, 'KEYS HELD: 0', {
			fontSize: `${window.innerWidth * 0.03}px`,
			fill: '#000000',
			fontFamily: 'Arial'
		}).setOrigin(0, 1).setScrollFactor(0); // Align text to bottom left 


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
			this.player.x = 1900
            this.player.y = 3000
		}

        //Update Keys Held
        this.keysText.setText('Keys Held: ' + this.player.keysHeld)

    }
}