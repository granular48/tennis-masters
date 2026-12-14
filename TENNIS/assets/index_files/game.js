// Definizione della scena di gioco
let gameScene = new Phaser.Scene("game");

// Configurazione della scena
var config = {
    type: Phaser.AUTO,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 800,
        height: 600
    },
    physics: {
        default: 'arcade',
        arcade: {
            debug: true
        }
    },
    scene: gameScene
};


var game = new Phaser.Game(config);

var ball;
var ball_shadow;
var ball_mark;

var playerup;
var playerdown;

var cursors;
var keys;
var court;

var staminabar_playerdown;
var staminabar_playerup;

var points_playerdown_sprite;
var points_playerup_sprite;

function rand(max, min){
    return (Math.floor(Math.random() * (max - min + 1)) + min);
}

gameScene.preload = function() {
    this.load.audio('bombalzo1', 'assets/sounds/bombalzo1.mp3');
    this.load.audio('bombalzo2', 'assets/sounds/bombalzo2.mp3');
    this.load.audio('bombazlo3', 'assets/sounds/bombalzo3.mp3');

    this.load.audio('swing0', 'assets/sounds/swing0.ogg');
    this.load.audio('swing1', 'assets/sounds/swing1.ogg');
    this.load.audio('swing2', 'assets/sounds/swing2.ogg');
    this.load.audio('swing3', 'assets/sounds/swing3.ogg');
    this.load.audio('swing4', 'assets/sounds/swing4.ogg');

    this.load.audio('forehand_hit', 'assets/sounds/forehand_hit.ogg');
    this.load.audio('backhand_hit', 'assets/sounds/backhand_hit.ogg');

    this.load.audio('cheer', 'assets/sounds/cheer.ogg');

    this.load.image('background', 'assets/tennisfield.jpg');

    this.load.spritesheet('ball_sheet', 'assets/ball_sheet.png', {frameWidth: 128, frameHeight: 128});
    this.load.spritesheet('ballshadow_sheet', 'assets/ballshadow_sheet.png', {frameWidth: 128, frameHeight: 128});
    this.load.image('ball_mark', 'assets/ball/ball.shadow.png');

    this.load.spritesheet('staminabar_sheet', 'assets/stamina_sheet.png', {frameWidth: 98, frameHeight: 96});

    this.load.spritesheet('playerup_sheet', 'assets/playerup-sheet.png', { frameWidth: 60, frameHeight: 64 });
    this.load.spritesheet('playerdown_sheet', 'assets/playerdown-sheet.png', { frameWidth: 60, frameHeight: 64 });

    this.load.spritesheet('numbers_sheet', 'assets/numbers_sheet.png', { frameWidth: 7, frameHeight: 10 });
}

gameScene.create = function() {
    cursors = this.input.keyboard.createCursorKeys();
    keys = this.input.keyboard.addKeys({
        J: Phaser.Input.Keyboard.KeyCodes.J,
        L: Phaser.Input.Keyboard.KeyCodes.L,
        A: Phaser.Input.Keyboard.KeyCodes.A,
        D: Phaser.Input.Keyboard.KeyCodes.D,
        S: Phaser.Input.Keyboard.KeyCodes.S,
        K: Phaser.Input.Keyboard.KeyCodes.K,
        W: Phaser.Input.Keyboard.KeyCodes.W,
        I: Phaser.Input.Keyboard.KeyCodes.I,
    });

    court = this.physics.add.image(game.config.width / 2, game.config.height / 2, 'background').setOrigin(0.5, 0.5).setDisplaySize(game.config.width, game.config.height);
    court.setSize(680, 1410, true);
    court.setOffset(382, 125);
 
    // playerup = this.add.sprite(game.config.width / 2, game.config.height / 5 - 75, 'playerup');
    // playerdown = this.add.sprite(game.config.width / 2, game.config.height - game.config.height / 5 + 20, 'playerdown');

    playerup = this.physics.add.sprite(game.config.width / 2, game.config.height / 5 - 75, 'playerup_sheet')
    playerup.setSize(70,30,true);

    ball_mark = this.physics.add.sprite(game.config.width/2, 100, 'ball_mark');;
    ball_shadow = this.physics.add.sprite(game.config.width/2, 100, 'ballshadow_sheet');
    ball = this.physics.add.sprite(game.config.width/2, 100, 'ball_sheet');

    playerdown = this.physics.add.sprite(game.config.width / 2, game.config.height - game.config.height / 5 + 20, 'playerdown_sheet')
    playerdown.setSize(70,30,true);

    ball.scale = 0.14;
    ball_shadow.scale = 0.14;
    ball_mark.scale = 2;

    staminabar_playerup = this.physics.add.sprite(game.config.width / 2, game.config.height / 5 - 107, 'staminabar_sheet');
    staminabar_playerup.scale = 0.6;
    staminabar_playerup.setSize(117,30,true);

    staminabar_playerdown = this.physics.add.sprite(game.config.width / 2, game.config.height - game.config.height / 5 + 60, 'staminabar_sheet');
    staminabar_playerdown.scale = 0.6;
    staminabar_playerdown.setSize(117,30,true);

    
    playerup.body.setCollideWorldBounds(true);
    playerdown.body.setCollideWorldBounds(true);
    staminabar_playerup.body.setCollideWorldBounds(true);
    staminabar_playerdown.body.setCollideWorldBounds(true);
    
    this.anims.create({
        key:"playerup_idle",
        frames: this.anims.generateFrameNumbers("playerup_sheet", {frames: [0,1]}),
        frameRate: 4,
        repeat: -1

    })

    this.anims.create({
        key:"playerdown_idle",
        frames: this.anims.generateFrameNumbers("playerdown_sheet", {frames: [0,1]}),
        frameRate: 4,
        repeat: -1

    })
    
    this.anims.create({
        key:"playerup_walk",
        frames: this.anims.generateFrameNumbers("playerup_sheet", {frames: [4,5,6,7,6,5]}),
        frameRate: 8,
        repeat: -1

    })

    this.anims.create({
        key:"playerdown_walk",
        frames: this.anims.generateFrameNumbers("playerdown_sheet", {frames: [4,5,6,7,6,5]}),
        frameRate: 8,
        repeat: -1

    })

    this.anims.create({
        key:"playerup_forehand",
        frames: this.anims.generateFrameNumbers("playerup_sheet", {frames: [11,12,13]}),
        frameRate: 11,
        repeat: 0

    })

    this.anims.create({
        key:"playerdown_forehand",
        frames: this.anims.generateFrameNumbers("playerdown_sheet", {frames: [11,12,13]}),
        frameRate: 11,
        repeat: 0

    })

    this.anims.create({
        key:"playerup_backhand",
        frames: this.anims.generateFrameNumbers("playerup_sheet", {frames: [14,15,16]}),
        frameRate: 7,
        repeat: 0

    })

    this.anims.create({
        key:"playerdown_backhand",
        frames: this.anims.generateFrameNumbers("playerdown_sheet", {frames: [14,15,16]}),
        frameRate: 7,
        repeat: 0

    })

    this.anims.create({
        key:"playerup_service",
        frames: this.anims.generateFrameNumbers("playerup_sheet", {frames: [11,12,13]}),
        frameRate: 10,
        repeat: 0

    })

    this.anims.create({
        key:"playerdown_service",
        frames: this.anims.generateFrameNumbers("playerdown_sheet", {frames: [11,12,13]}),
        frameRate: 10,
        repeat: 0

    })

    this.physics.world.enable([playerup, playerdown]);

    // Imposta il corpo fisico per i giocatori
    // playerup.body.setCollideWorldBounds(true);
    // playerdown.body.setCollideWorldBounds(true);

    // Aggiungi la palla con la fisica
    this.physics.world.enable(ball);

}

var walk = false;
var speed_playerup;
var speed_playerdown;
var disableSwing_playerup = false;
var disableSwing_playerdown = false;
var disableHitbox_playerup = false;
var disableHitbox_playerdown = false;
var lastHit;

var stamina_playerup = 8;
var stamina_playerdown = 8;
var staminaTimer = 0;

///////////////////////////////////////
var ballVelocity = 5;
var ballAngle = 0;

var ballZinitialVelocity = 0;
var ballZvelocity = ballZinitialVelocity;

var ballInitialHeight = 2.54;
var ballHeight = ballInitialHeight;

var falling = true;
var worldGravity = 10.2;   //9.81
var fallTimer = 0;
var bounces = 0;

var servizio = true;

var points_playerup = 0;
var points_playerdown = 0;




gameScene.update = function() {

    staminaTimer += 0.01666666666;

    speed_playerup = (stamina_playerup + 1) * 0.3888888888 + 1;
    speed_playerdown = (stamina_playerdown + 1) * 0.3888888888 + 1;
    
    //console.log("Height: "+ ballHeight);
    // console.log("Velocita Caduta: "+ ballZvelocity);
    // console.log("Falling: "+ falling);

    ball.x += ballAngle;
    ball.y += ballVelocity;
    ball_shadow.x += ballAngle; 
    ball_shadow.y = ball.y + ballHeight * 40;
  
    if(bounces<2)
    {
        fallTimer += 0.01666666666;

        if(falling){
            ballZvelocity = ballZinitialVelocity + worldGravity * fallTimer;
            ballHeight = -0.5 * worldGravity * fallTimer**2 - ballZinitialVelocity * fallTimer + ballInitialHeight;
        }
        else{
            ballZvelocity = ballZinitialVelocity - worldGravity * fallTimer;
            ballHeight = -0.5 * worldGravity * fallTimer**2 + ballZinitialVelocity * fallTimer + ballInitialHeight;
        }

        if(ballHeight < 0) ballHeight = 0;
        if(ballZvelocity < 0) ballZvelocity = 0;

        if(ballHeight == 0) {
            falling = false;
            fallTimer = 0;
            ballInitialHeight = 0;
            ballZinitialVelocity = Math.abs(ballZvelocity) * 0.7;
            bounces++;
            console.log(bounces)
            ballAngle *= 0.9;
            ballVelocity *= 0.7;
            servizio = false;
            switch(1, 3){
                case 1: this.sound.play('bombalzo1');
                break;
                case 2: this.sound.play('bombalzo2');
                break;
                case 3: this.sound.play('bombalzo2');
                break;
            }       
            
            ball_mark.x = ball.x;
            ball_mark.y = ball.y;
            console.log("mark");
    
            if(bounces>=2){
                if(lastHit == 'playerdown') {points_playerdown++; alert("punto down")}
                else {points_playerup++; alert("punto up");}
                location.reload();
            }
            else if(!this.physics.world.collide(court, ball_mark)){   
                if(lastHit == 'playerup') {points_playerdown++; alert("punto down")}
                else {points_playerup++; alert("punto up");}
                location.reload();
            }


        }
    
        if(ballZvelocity == 0 && servizio == false) {
            falling = true;
            ballZinitialVelocity = 0;
            ballInitialHeight = ballHeight;
            fallTimer = 0;
        } //inverte la direzione della palla quando arriva all'apice della salita
    }
    else{
        ballAngle = 0;
        ballVelocity = 0;
    }
    
if(ballHeight >= 1.5){
    ball.setFrame(0);
    ball_shadow.setFrame(0);
    console.log("big")
}
else if(ballHeight >= 0.7 && ballHeight <1.5){
    ball.setFrame(1);
    ball_shadow.setFrame(1);
    console.log("mid")
}
else if(ballHeight < 0.7){
    ball.setFrame(2);
    ball_shadow.setFrame(2);
    console.log("small")
}




    // Gestione delle collisioni tra la palla e i giocatori

//DRITTO PLAYER 1, PLAYER SOPRA
if(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_forehand' && !disableHitbox_playerup) {
    playerup.body.setCollideWorldBounds(true);
    this.physics.world.collide(playerup, ball, function() {
        // Inverti la direzione della palla sull'asse Y
        
        ballVelocity = rand(7,9);  //metti un booleano metti un booleano metti un booleano metti un booleano metti un booleano metti un booleano metti un booleano metti un boooleano metti un booleano metti un booleano metti un booleano
        let delta = playerup.x - ball.x;
        ballAngle = -(delta/7.5);
        bounces = 0;
        ballInitialHeight = ballHeight;
        ballZinitialVelocity = 3 - ballHeight;
        falling = false;
        fallTimer = 0;
        console.log("Height: "+ ballHeight);
        lastHit = "playerup";
        disableHitbox_playerup = true;
        disableHitbox_playerdown = false;
        this.sound.play('forehand_hit');

    }, null, this);
    
}
//ROVESCIO PLAYER 1, PLAYER SOPRA
else if(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand' && !disableHitbox_playerup) {
    playerup.body.setCollideWorldBounds(true);
    this.physics.world.collide(playerup, ball, function() {
        // Inverti la direzione della palla sull'asse Y
        ballVelocity = 5.5; //rand dopo
        let delta = playerup.x - ball.x;
        ballAngle = -(delta/7.5);
        bounces = 0;
        ballInitialHeight = ballHeight;
        ballZinitialVelocity = 5 - ballHeight;
        falling = false;
        fallTimer = 0;
        console.log("Height: "+ ballHeight);
        lastHit = "playerup";
        disableHitbox_playerup = true;
        disableHitbox_playerdown = false;
        this.sound.play('backhand_hit');

    }, null, this);
}

//DRITTO PLAYER 2, PLAYER SOTTO
if(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_forehand' && !disableHitbox_playerdown) {
    playerdown.body.setCollideWorldBounds(true);
    this.physics.world.collide(playerdown, ball, function() {
        // Inverti la direzione della palla sull'asse Y
        ballVelocity = (rand(-7, -9));
        let delta = playerdown.x - ball.x;
        ballAngle = -(delta/7.5);
        bounces = 0;
        ballInitialHeight = ballHeight;
        ballZinitialVelocity = 3 - ballHeight;
        falling = false;
        fallTimer = 0;
        console.log("Height: "+ ballHeight);
        lastHit = "playerdown";
        disableHitbox_playerdown = true;
        disableHitbox_playerup = false;
        this.sound.play('forehand_hit');

    }, null, this);
}
//ROVESCIO PLAYER 2, PLAYER SOTTO
else if(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_backhand' && !disableHitbox_playerdown) {
    playerdown.body.setCollideWorldBounds(true);
    this.physics.world.collide(playerdown, ball, function() {
        // Inverti la direzione della palla sull'asse Y
        ballVelocity = -5.5 //rand dopo
        let delta = playerdown.x - ball.x;
        ballAngle = -(delta/7.5);
        bounces = 0;
        ballInitialHeight = ballHeight;
        ballZinitialVelocity = 5 - ballHeight;
        falling = false;
        fallTimer = 0;
        console.log("Height: "+ ballHeight);
        lastHit = "playerdown";
        disableHitbox_playerdown = true;
        disableHitbox_playerup = false;
        this.sound.play('backhand_hit');

    }, null, this);
}

    


    // Input and animation player 1
    if (!keys.A.isDown && !keys.D.isDown)
    {
        if (!(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_forehand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand')) {
            playerup.play("playerup_idle", true);
        }
        
    }
    else if (keys.A.isDown) {
        playerup.flipX = false;
        if (!(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_forehand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand')) {
            playerup.x -= speed_playerup; // Sposta a sinistra
            staminabar_playerup.x -= speed_playerup;
            if (!(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_walk')) {
                playerup.play("playerup_idle", false);
                playerup.play("playerup_walk", true);
            }
        }
        else {playerup.x -= speed_playerup/2;  
        staminabar_playerup.x -= speed_playerup/2; }   
        
    } else if (keys.D.isDown) {
        playerup.flipX = true;
        if (!(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_forehand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand')) {
            playerup.x += speed_playerup; // Sposta a sinistra
            staminabar_playerup.x += speed_playerup;
            if (!(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_walk')) {
                playerup.play("playerup_idle", false);
                playerup.play("playerup_walk", true);
            }
        }
        else {playerup.x += speed_playerup/2;  
            staminabar_playerup.x += speed_playerup/2; }   
    }

    // Input and animation player 2
    if (!keys.J.isDown && !keys.L.isDown)
    {
        if (!(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_forehand' || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_backhand')) {
            playerdown.play("playerdown_idle", true);
        }
        
    }
    else if (keys.J.isDown) {
        playerdown.flipX = false;
        if (!(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_forehand' || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_backhand')) {
            playerdown.x -= speed_playerdown; // Sposta a sinistra
            staminabar_playerdown.x -= speed_playerdown;
            if (!(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_walk')) {
                playerdown.play("playerdown_idle", false);
                playerdown.play("playerdown_walk", true);
            }
        }
        else {playerdown.x -= speed_playerdown/2;
        staminabar_playerdown.x -= speed_playerdown/2;}
        
    } else if (keys.L.isDown) {
        playerdown.flipX = true;
        if (!(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_forehand' || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_backhand')) {
            playerdown.x += speed_playerdown; // Sposta a sinistra
            staminabar_playerdown.x += speed_playerdown;
            if (!(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_walk')) {
                playerdown.play("playerdown_idle", false);
                playerdown.play("playerdown_walk", true);
            }
        }
        else {playerdown.x += speed_playerdown/2;
        staminabar_playerdown.x += speed_playerdown/2;}
    }

    //swing forehand playerup

    if (keys.W.isDown)
    {
        if (!disableSwing_playerup && stamina_playerup >= 3) {
            playerup.play("playerup_forehand", true);
            setTimeout(() => {
                disableSwing_playerup = false;
            }, 1000);
            disableSwing_playerup = true;
            stamina_playerup -= 3;
            staminaTimer = 0;
        }
    }

    //swing forehand player 2
        
    if (keys.I.isDown && stamina_playerdown >= 3) {
        if (!disableSwing_playerdown) {
            playerdown.play("playerdown_forehand", true);
            setTimeout(() => {
                disableSwing_playerdown = false;
            }, 1000);
            disableSwing_playerdown = true;
            stamina_playerdown -= 3;
            staminaTimer = 0;
        }
    }

    //swing backhand playerup

    if (keys.S.isDown)
    {
        if (!disableSwing_playerup && stamina_playerup >= 1) {
            playerup.play("playerup_backhand", true);
            setTimeout(() => {
                disableSwing_playerup = false;
            }, 1000);
            disableSwing_playerup = true;
            stamina_playerup -= 1;
            staminaTimer = 0;

        }
    }

    //swing backhand player 2
        
    if (keys.K.isDown) {
        if (!disableSwing_playerdown && stamina_playerdown >= 1) {
            playerdown.play("playerdown_backhand", true);
            setTimeout(() => {
                disableSwing_playerdown = false;
            }, 1000);
            disableSwing_playerdown = true;
            stamina_playerdown -= 1;
            staminaTimer = 0;

        }
    }
    
    if(staminaTimer >= 1)
    {
        staminaTimer = 0;
        if(stamina_playerdown+1 < 9) {
            stamina_playerdown++;
        }
        if(stamina_playerup+1 < 9) {
            stamina_playerup++;
        }
    }

    if(stamina_playerdown < 0) stamina_playerdown = 0;
    if(stamina_playerup < 0) stamina_playerup = 0;

    staminabar_playerup.setFrame(8 - (stamina_playerup));
    staminabar_playerdown.setFrame(8 - (stamina_playerdown));

}