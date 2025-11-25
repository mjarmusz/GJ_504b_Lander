var landScreen = {

    preload: function () {
        game.load.image('fuelPixel', 'assets/fuel.png');


    },
    create: function () {
        this.bonus = 200;
        this.restartTime = 0;
        this.fuelPixels = game.add.group();
        
         this.labelBonus = game.add.text((game.world.width / 2) - 270, (game.world.height / 2) - 105, "X     Bonus", {
            font: "40px Arial",
            fill: "#ffffff",
        });
        
        this.labelBonusNum = game.add.text((game.world.width / 2) - 235, (game.world.height / 2) - 105, platformBonus, {
            font: "40px Arial",
            fill: "#ffffff",
        });


        this.labelScore1 = game.add.text((game.world.width / 2) - 270, (game.world.height / 2) - 50, "Score:", {
            font: "30px Arial",
            fill: "#ffffff",
        });
        
         this.labelScore = game.add.text((game.world.width / 2) - 170, (game.world.height / 2) - 50, score, {
            font: "30px Arial",
            fill: "#ffffff",
        });


        this.labelFuel = game.add.text((game.world.width / 2) - 270, (game.world.height / 2) - 5, "Fuel: ", {
            font: "30px Arial",
            fill: "#ffffff"
        });

        this.scoreCount();

        for (let g = 0; g < fuel; g++) {

            let fuelBar = this.fuelPixels.create(game.world.width / 2 + g - 200, game.world.height / 2, 'fuelPixel');

        }


    },

    //update: function () {},

    scoreCount: function () {

        this.labelScore.text = score;
        fuel += .5;
        this.timeCount = 0;
        for (let i = 0; i < this.bonus; i++) {
            this.timeCount += 5;
            game.time.events.add(Phaser.Timer.SECOND - .999 + this.timeCount, this.scoreCountUp, this);

        };

    },

    scoreCountUp: function () {
        if (mainState.platform == 1) {
            score++;
            fuelBar = this.fuelPixels.create(game.world.width / 2 + fuel -200, game.world.height / 2, 'fuelPixel');
        } else if (mainState.platform == 2) {
            score += 5;
            fuelBar = this.fuelPixels.create(game.world.width / 2 + fuel -200, game.world.height / 2, 'fuelPixel');
        } else if (mainState.platform == 3) {
            score += 10;
        };
        this.labelScore.text = score;
        if (fuel < 500) {
            fuel += .5;
            fuelBar = this.fuelPixels.create(game.world.width / 2 + fuel -200, game.world.height / 2, 'fuelPixel');
        }

        if (score > hiScore) {
            hiScore = score;
        };
        this.restartTime++;
        if (this.restartTime == this.bonus) {
            game.time.events.add(Phaser.Timer.SECOND * 2, this.returnToMain, this);

        };

    },

    returnToMain: function () {

        game.state.start('main');

    },




};
