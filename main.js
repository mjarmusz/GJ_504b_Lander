var fuel = 0;
let hiScore = 0;
var score = 0;
let platformBonus = 0;
var gameCount = 0;
var mainState = {
    preload: function () {
        game.load.image('ship', 'assets/ship1.png');
        game.load.image('shipUp', 'assets/shipUp.png');
        game.load.image('shipLeft', 'assets/shipLeft.png');
        game.load.image('shipRight', 'assets/shipRight.png');
        game.load.image('ground', 'assets/ground.png');
        game.load.image('pixel', 'assets/pixel.png');
        game.load.image('landingPixel', 'assets/landingPixel.png');
        game.load.image('fuelPixel', 'assets/fuel.png');
        game.load.image('velocityBar', 'assets/velocityBar.png');
        game.load.image('velocityIndicator', 'assets/velocityIndicator.png');
        game.load.image('crash', 'assets/crash.png');
        

    },



    create: function () {
        gameCount++;

        this.ship = game.add.sprite(100, 50, 'ship');
        
        game.add.tileSprite(game.world.width - 60, game.world.height -500, 30, 400, 'velocityBar');
        this.velocityIndicator = game.add.sprite(game.world.width - 60, game.world.height -312, 'velocityIndicator');
        game.physics.enable(this.velocityIndicator, Phaser.Physics.ARCADE);

        

        game.physics.startSystem(Phaser.Physics.ARCADE);

        game.physics.arcade.enable(this.ship);

        this.ship.body.gravity.y = 40;

        this.blocks = game.add.group();
        this.fuelPixels = game.add.group();

        landingBlocks1 = game.add.group();
        landingBlocks2 = game.add.group();
        landingBlocks3 = game.add.group();
        landingBlocks1.enableBody = true;
        landingBlocks2.enableBody = true;
        landingBlocks3.enableBody = true;



        this.blocks.enableBody = true;
        if (gameCount == 1) {
            fuel = 500;
            score = 0;
        };
        this.platform = 0;

        //var ground = this.blocks.create(100, game.world.height - 64, 'pixel');

        //var fuelBar = this.fuelBars.create(100, game.world.height - 64, 'fuelPixel');

        //ground.body.immovable = true;
        this.correctVelocity = false;
        this.hitCount = 0;
        var y = 1;
        var x = 1;
        var count = 0;
        for (let i = 0; i < 300; i++) {
            if (y < 14.8 && count < 1) {
                y *= 1.4;
                x++;

            } else if (y > 14.8 && y < 152.8 && count < 1) {
                y *= 1.1;
                x += .2;
            } else if (y > 152.8 && y < 222 && count < 1) {
                x += 2;
                y += 7;
            } else if (y > 222 && y < 300 && count < 1) {
                x += 1;
                y += 7;
            } else if (y > 300 && y < 420 && count < 1) {
                x *= .95;
                y += 7;
            } else if (y > 420 && y < 470 && count < 1) {
                y += 7;
            } else if (y > 470 && y < 530 && count < 8) {
                x *= 1.06;
                y += 7;
                count += 1;
            } else if (count > 7 && count < 22) {
                x += 1.5;
                count++;
            } else if (count > 21 && count < 50) {
                y -= 10;
                x += 1.5;
                count++;
            } else if (count >= 50 && count < 60) {
                y -= 10;
                x += .1;
                count++;
            } else if (count >= 60 && count < 65) {
                y -= 10;
                x *= 1.03;
                count++;
            } else if (count >= 65 && count < 72) {
                x += 3;
                count++;
            } else if (count >= 72 && count < 80) {
                x += 2;
                y *= 1.1;
                count++;
            } else if (count >= 80 && count < 86) {
                y += 10;
                count++;
            } else if (count >= 86 && count < 95) {
                y += 10;
                x -= 2;
                count++;
            } else if (count >= 95 && count < 103) {
                y += 10;
                x -= 5;
                count++;
            } else if (count >= 103 && count < 108) {
                y += 10;
                count++;
            } else if (count >= 108 && count < 113) {
                y += 10;
                x += 3;
                count++;
            } else if (count >= 113 && count < 120) {
                x += 3;
                count++;
            } else if (count >= 120 && count < 124) {
                x += 3;
                y *= .98;
                count++;
            } else if (count >= 124 && count < 150) {
                x += 1.1;
                y -= 5;
                count++;
            } else if (count >= 150 && count < 170) {
                x += .5;
                y -= 5;
                count++;
            } else if (count >= 170 && count < 190) {
                y -= 5;
                count++;
            } else if (count >= 190 && count < 210) {
                x += 1;
                y *= .9;
                count++;
            } else if (count >= 210 && count < 240) {
                x += 3;
                y -= 3;
                count++;
            };



            ground = this.blocks.create(x * 5, 120 + y, 'pixel');

            ground.body.immovable = true;
        }

        ground = this.blocks.create(0, 122, 'pixel');

        ground.body.immovable = true;

        for (let g = 0; g < 16; g++) {

            platform2 = landingBlocks2.create(168 + (g * 5), game.world.height - 70, 'landingPixel');

            platform2.body.immovable = true;
        }

        for (let g = 0; g < 15; g++) {

            platform3 = landingBlocks3.create(538 + (g * 5), game.world.height - 55, 'landingPixel');

            platform3.body.immovable = true;
        }

        for (let g = 0; g < 20; g++) {

            platform1 = landingBlocks1.create(555 + (g * 5), game.world.height - 500, 'landingPixel');

            platform1.body.immovable = true;
        }

        for (let g = 0; g < fuel; g++) {

            fuelBar = this.fuelPixels.create(150 + g, game.world.height - 30, 'fuelPixel');

        }
        

        this.labelFuel = game.add.text(70, game.world.height - 35, "Fuel:", {
            font: "30px Arial",
            fill: "#ffffff"
        });

        this.labelScore = game.add.text(game.world.width - 100, game.world.height - 60, score, {
            font: "30px Arial",
            fill: "#ffffff"
        });

        this.scoreText = game.add.text(game.world.width - 200, game.world.height - 60, "Score:", {
            font: "30px Arial",
            fill: "#ffffff"
        });

        this.labelhiScore = game.add.text(60, 20, hiScore, {
            font: "30px Arial",
            fill: "#ffffff"
        });

        this.hiscoreText = game.add.text(20, 20, "Hi:", {
            font: "30px Arial",
            fill: "#ffffff"
        });




        // Call the 'jump' function when the spacekey is hit

        this.ship.anchor.setTo(-0.2, 0.5);


    },




    update: function () {
        //console.log("velocity x:   " + this.ship.body.velocity.x);
        //console.log("velocity y:   " + this.ship.body.velocity.y);
        let velY = this.ship.body.velocity.y;
        let velX = this.ship.body.velocity.x;
        let velTotal = Math.sqrt(velY * velY + velX * velX);
    if(velY < 0){
        this.velocityIndicator.body.position.y = game.world.height -312 - velTotal * .5;
    } else {
        this.velocityIndicator.body.position.y = game.world.height -312 + velTotal * .5;
    }
              
        

        if (!this.ship.alive) {
            this.crash();
        }
        
        

        var hitPlatform1 = game.physics.arcade.collide(this.ship, landingBlocks1);
        var hitPlatform2 = game.physics.arcade.collide(this.ship, landingBlocks2);
        var hitPlatform3 = game.physics.arcade.collide(this.ship, landingBlocks3);
        //console.log("hitCount:   " + this.hitCount);
  
        if (hitPlatform1 || hitPlatform2 || hitPlatform3) {
           // console.log("hitPlatform working right now!");
            this.hitCount++;
        };
        
        if(this.hitCount > 1) {
             this.ship.loadTexture('crash');
            score = 0;
            fuel = 500;
            this.crash();
            
        }

        if (hitPlatform1 && this.hitCount == 1 && velTotal < 40) {
            this.platform = 1;
            platformBonus = 2;
            game.state.start('landScreen');
        } else if (hitPlatform2 && this.hitCount == 1 && velTotal < 40) {
            this.platform = 2;
             platformBonus = 5;
            game.state.start('landScreen');
        } else if (hitPlatform3 && this.hitCount == 1 && velTotal < 40) {
            this.platform = 3;
             platformBonus = 10;
            game.state.start('landScreen');
        };



        if (this.ship.body.velocity.y < 30) {
            if (this.hitCount == 0) {
                this.correctVelocity = true;
            } else {
                this.correctVelocity = false;
            }
        };

        if (game.input.keyboard.isDown(Phaser.Keyboard.LEFT) && this.ship.alive && fuel > 0 && this.hitCount < 1) {
            this.ship.body.velocity.x -= 3;
            this.ship.loadTexture('shipLeft');
            fuel -= 1;
            this.subtractFuel();
        } else if (game.input.keyboard.isDown(Phaser.Keyboard.RIGHT) && this.ship.alive && fuel > 0 && this.hitCount < 1) {
            fuel -= 1;
            this.ship.body.velocity.x += 3;
            this.ship.loadTexture('shipRight');
            this.subtractFuel();
        } else if (game.input.keyboard.isDown(Phaser.Keyboard.UP) && this.ship.alive && fuel > 0 && this.hitCount < 1) {
            fuel -= 1;
            this.ship.body.velocity.y -= 3;
            this.ship.loadTexture('shipUp');
            this.subtractFuel();
        } else {
            if(this.hitCount < 1) {
                this.ship.loadTexture('ship');
            }
        }

        game.physics.arcade.overlap(
            this.ship, this.blocks, this.hitGround, null, this);


    },
    
      crash: function () {
            
             this.ship.body.velocity.y = 0;
             this.ship.body.velocity.x = 0;
             game.time.events.add(Phaser.Timer.SECOND - 600, this.restartGame, this);
      
            
            //this.restartGame();
        },

    subtractFuel: function () {

        this.fuelPixels.getTop().destroy();
        //this.fuelPixels.add(this.fuelPixel);

        //this.fuelPixels.remove(fuelPixel);

    },


    hitGround: function () {
        if (this.ship.alive = false)
            return;
        gameCount = 0;
        score = 0;
        this.ship.alive = false;
        this.ship.loadTexture('crash');
        
    },


    // Restart the game
    restartGame: function () {
        // Start the 'main' state, which restarts the game
        game.state.start('start');
    }
};
/*
// Initialize Phaser, and create a 400px by 490px game
var game = new Phaser.Game(1080, 720);


// Add the 'mainState' and call it 'main'
game.state.add('main', mainState);

// Start the state to actually start the game
game.state.start('main');
*/
