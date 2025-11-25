var start = {

    preload: function () {


    },
    create: function () {
        this.text1 = game.add.text((game.world.width / 2) - 400, (game.world.height / 2) - 200, "This is a recreation of Commodore VIC-20's Jupiter Lander.", {
            font: "25px Arial",
            fill: "#ffffff",
        });
        this.text2 = game.add.text((game.world.width / 2) - 400, (game.world.height / 2) - 150, "Use the arrow keys to fly your ship to one of the three platforms.", {
            font: "25px Arial",
            fill: "#ffffff",
        });
         this.text3 = game.add.text((game.world.width / 2) - 400, (game.world.height / 2) - 100, "Beware! A hard landing will destroy your ship (Look at the ", {
            font: "25px Arial",
            fill: "#ffffff",
        });
        
        this.text3 = game.add.text((game.world.width / 2) - 400, (game.world.height / 2) - 50, "velocity indicator to get the perfect landing speed)!", {
            font: "25px Arial",
            fill: "#ffffff",
        });
         this.text4 = game.add.text((game.world.width / 2) - 400, (game.world.height / 2), "Land as many times as you can before you run out of fuel!", {
            font: "25px Arial",
            fill: "#ffffff",
        });
         this.text5 = game.add.text((game.world.width / 2) - 400, (game.world.height / 2) + 50, "Get major bonuses for landing on the difficult platforms!", {
            font: "25px Arial",
            fill: "#ffffff",
        });
        
         this.text6 = game.add.text((game.world.width / 2) - 400, (game.world.height / 2) + 100, "Press space to begin...", {
            font: "25px Arial",
            fill: "#ffffff",
        });
    },


    update: function () {
        if (game.input.keyboard.isDown(Phaser.Keyboard.SPACEBAR)) {
            this.returnToMain();
        }

    },



    returnToMain: function () {
        game.state.start('main');
    }




};
