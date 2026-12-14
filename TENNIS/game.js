var link = document.createElement('link');
link.setAttribute('rel', 'stylesheet');
link.setAttribute('type', 'text/css');
link.setAttribute('href', './assets/fonts/LevelUp.otf');
document.head.appendChild(link);

    var data = localStorage.getItem('data');
    var dataArray;
    if(data) dataArray = data.split("|");
    else dataArray = [rand(1,4).toString(),rand(1,4).toString(),rand(1,6).toString()];
    console.log(dataArray);

    var audioData = localStorage.getItem('audioData');
    var audioDataArray;
    if(audioData)   audioDataArray = audioData.split(",");
    else            audioDataArray = [0.2, 0.5];
    var musicVolume = audioDataArray[0];
    var effectsVolume = audioDataArray[1];

    var names = localStorage.getItem('names');
    var namesArray;
    if(names && names != "|") namesArray = names.split("|");
    else      namesArray = ['Player1', 'Player2'];
    var name_player1 = namesArray[0];
    var name_player2 = namesArray[1];
    console.log(name_player1);
    console.log(name_player2);

// Definizione della scena di gioco
let gameScene = new Phaser.Scene("game");

// Configurazione della scena
var config = {
    type: Phaser.AUTO,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 1920,
        height: 1080
    },
    physics: {
        default: 'arcade',
        arcade: {
            debug: false
        }
    },
    scene: gameScene
};

var game = new Phaser.Game(config);

// dichiaro variabili degli oggetti

var ball;
var ball_shadow;
var ball_mark;

var playerup;
var playerdown;
var name_player1_text;
var name_player2_text;

var playerup_sheet_nameholder;
var playerdown_sheet_nameholder;

var cursors;
var keys;
var court;

var staminabar_playerdown;
var staminabar_playerup;

var points_playerdown_sprite;
var points_playerup_sprite;
var dash;

var overtime;
var ot;
var out;
var match_point;
var gameWin;

// game variables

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

var ballVelocity = 0;
var ballAngle = 0;

var ballZinitialVelocity = 0;
var ballZvelocity = ballZinitialVelocity;

var ballInitialHeight = 0;
var ballHeight = ballInitialHeight;

var falling = true;
var worldGravity = 10.2;
var fallTimer = 0;
var bounces = 0;

var points_playerup = 0;
var points_playerdown = 0; 

var musicPlaying = false;
var soundPlaying = false;
var isReloading = true;

// bool dello stato del gioco
var served = false;
var inOt = false;
var ended = false;



gameScene.preload = function() {
    this.load.audio('bombalzo1', 'assets/sounds/bombalzo1.mp3');
    this.load.audio('bombalzo2', 'assets/sounds/bombalzo2.mp3');
    this.load.audio('bombazlo3', 'assets/sounds/bombalzo3.mp3');

    this.load.audio('swing0', 'assets/sounds/swing0.ogg');
    this.load.audio('swing1', 'assets/sounds/swing1.ogg');
    this.load.audio('swing2', 'assets/sounds/swing2.ogg');
    this.load.audio('swing3', 'assets/sounds/swing3.ogg');
    this.load.audio('swing4', 'assets/sounds/swing4.ogg');

    this.load.audio('music', 'assets/music.mp3');

    this.load.audio('forehand_hit', 'assets/sounds/forehand_hit.ogg');
    this.load.audio('backhand_hit', 'assets/sounds/backhand_hit.ogg');

    this.load.audio('cheer_out', 'assets/sounds/cheer_out.mp3');
    this.load.audio('match_point_sound', 'assets/sounds/MatchPoint.ogg');
    this.load.audio('game_sound', 'assets/sounds/Game.ogg');
    this.load.audio('cheer_point', 'assets/sounds/cheer_point.mp3');
    this.load.audio('cheer_win', 'assets/sounds/cheer_win.mp3');

    this.load.image('background', 'assets/fields/tennisfield' + dataArray[2] + '.png');
    console.log('assets/fields/tennisfield' + dataArray[2] + '.png');

    this.load.spritesheet('ball_sheet', 'assets/ball_sheet.png', {frameWidth: 128 * 3, frameHeight: 128 * 3});
    this.load.spritesheet('ballshadow_sheet', 'assets/ballshadow_sheet.png', {frameWidth: 128 * 3, frameHeight: 128 * 3});
    this.load.image('ball_mark', 'assets/ball/ball.shadow.png');

    this.load.spritesheet('staminabar_sheet', 'assets/stamina-sheet.png', {frameWidth: 98*3, frameHeight: 96*3});
    
    this.load.spritesheet('defaultup_sheet', 'assets/skins/Default/playerup_sheet.png', { frameWidth: 180, frameHeight: 194 });
    this.load.spritesheet('defaultdown_sheet', 'assets/skins/Default/playerdown_sheet.png', { frameWidth: 180, frameHeight: 194 });
    this.load.spritesheet('federerup_sheet', 'assets/skins/Federer/playerup_sheet.png', { frameWidth: 180, frameHeight: 194 });
    this.load.spritesheet('federerdown_sheet', 'assets/skins/Federer/playerdown_sheet.png', { frameWidth: 180, frameHeight: 194 });
    this.load.spritesheet('medvedevup_sheet', 'assets/skins/Medvedev/playerup_sheet.png', { frameWidth: 180, frameHeight: 194 });
    this.load.spritesheet('medvedevdown_sheet', 'assets/skins/Medvedev/playerdown_sheet.png', { frameWidth: 180, frameHeight: 194 });
    this.load.spritesheet('sinnerup_sheet', 'assets/skins/Sinner/playerup_sheet.png', { frameWidth: 180, frameHeight: 194 });
    this.load.spritesheet('sinnerdown_sheet', 'assets/skins/Sinner/playerdown_sheet.png', { frameWidth: 180, frameHeight: 194 });

    this.load.spritesheet('numbersblue_sheet', 'assets/numbers/numbersblue_sheet.png', { frameWidth: 770, frameHeight: 770 });
    this.load.spritesheet('numbersred_sheet', 'assets/numbers/numbersred_sheet.png', { frameWidth: 770, frameHeight: 770 });

    this.load.image('dash', 'assets/numbers/dash.png');

    //load dei text
    // this.load.image('ad_blue', 'assets/texts/AD_blue.png');
    // this.load.image('ad_red', 'assets/texts/AD_red.png');
    this.load.image('game', 'assets/texts/GAME.png');
    this.load.image('match_point', 'assets/texts/Match_Point.png');
    this.load.image('ot', 'assets/texts/OT.png');
    this.load.image('out', 'assets/texts/OUT.png');
    this.load.image('overtime', 'assets/texts/OverTime.png');
    
}

//dichiaro le funzioni

function winSituation(pts_pu, pts_pd){  // sposta il punteggio in avanti per 2 secondi e poi mostra "game" per 2 secondi (quando uno dei due giocatori vince)
    points_playerup_sprite.setFrame(pts_pu);
    points_playerdown_sprite.setFrame(pts_pd);
    
    points_playerup_sprite.scale = 0.7;
    points_playerdown_sprite.scale = 0.7;

    points_playerup_sprite.setPosition(game.config.width / 2 - 350, game.config.height / 2);
    points_playerdown_sprite.setPosition(game.config.width / 2 + 350, game.config.height / 2);
    dash.visible = true;

    ended = true;
    $.ajax({
        type: "POST",
        url: "game.php",
        data: {
            namesArray: namesArray[0],
            namesArray2: namesArray[1],
            points_playerup: points_playerup,
            points_playerdown: points_playerdown,
            playerup: dataArray[0],
            playerdown: dataArray[1],
            fields: dataArray[2]
        },
    });

    game.sound.play('cheer_win');
    setTimeout(() => {
        points_playerdown_sprite.visible = false;
        points_playerup_sprite.visible = false;
        name_player1_text.visible = false;
        name_player2_text.visible = false;
        dash.visible = false;
        game.sound.play('game_sound', {volume : effectsVolume});
        gameWin.visible = true;

        setTimeout(() => {
            gameWin.visible = false;         
            window.location.href = "home.html"  
        }, 4500);
    }, 2000);
}

function winConditions(thisgame) { // controlla se un giocatore si trova in una win condition

    if(points_playerdown >= 9 && points_playerup >= 9){
        if(inOt) ot.visible = true;
        inOt = true;
        ot.visible = false;

        if(points_playerup == points_playerdown) {
            points_playerdown_sprite.setFrame(9);
            points_playerup_sprite.setFrame(9);
            overtime.visible = true;
            setTimeout(() => {
                overtime.visible = false;
                ot.visible = true;           
            }, 3000);
        }
        else if (points_playerup == points_playerdown + 1) {
            points_playerdown_sprite.setFrame(9);
            points_playerup_sprite.setFrame(11);
            game.sound.play('match_point_sound', {volume : effectsVolume});
            match_point.visible = true;
            setTimeout(() => {
                ot.visible = true;    
                match_point.visible = false;           
            }, 3000);
        }
        else if (points_playerdown == points_playerup + 1) {
            points_playerdown_sprite.setFrame(11);
            points_playerup_sprite.setFrame(9);
            game.sound.play('match_point_sound', {volume : effectsVolume});
            match_point.visible = true;
            setTimeout(() => {
                ot.visible = true;   
                match_point.visible = false;            
            }, 3000);
        }
        else if (points_playerdown == points_playerup + 2) {
            winSituation(9, 10);
        }
        else if (points_playerup == points_playerdown + 2) {
            winSituation(10, 9);
        }
    }
    else if((points_playerdown == 9 && !inOt) || (points_playerup == 9 && !inOt)) {
        game.sound.play('match_point_sound', {volume : effectsVolume});
        match_point.visible = true;
        setTimeout(() => {
            match_point.visible = false;             
        }, 3000);
    }
    else if(points_playerdown == 10) // se il giocatore sotto vince
    {
        winSituation(points_playerup, points_playerdown);
    }
    else if(points_playerup == 10) // se il giocactore sopra vince
    {
        winSituation(points_playerup, points_playerdown);
    }
    points_playerup_sprite.scale = 0.7;
    points_playerdown_sprite.scale = 0.7;

    points_playerup_sprite.setPosition(game.config.width / 2 - 350, game.config.height / 2);
    points_playerdown_sprite.setPosition(game.config.width / 2 + 350, game.config.height / 2);


    name_player1_text.scale = 1.3;
    name_player2_text.scale = 1.3;

    name_player1_text.setPosition(game.config.width / 2 - 350, game.config.height / 2 + 200);
    name_player2_text.setPosition(game.config.width / 2 + 350, game.config.height / 2 + 200);

    dash.visible = true;

    setTimeout(() => {
        if(!ended) {
            soundPlaying = false;
            isReloading = true;
            served = false;
        }
        
        points_playerup_sprite.scale = 0.4;
        points_playerdown_sprite.scale = 0.4;

        dash.visible = false;
    
        points_playerup_sprite.setPosition(270, 305);
        points_playerdown_sprite.setPosition(270, 780);
        name_player1_text.setPosition(270, 130);
        name_player2_text.setPosition(270, 945);
    }, 3000);
    
}

function rand(max, min){
    return (Math.floor(Math.random() * (max - min + 1)) + min);
}

gameScene.create = function() {

    const music = this.sound.add('music', {volume: musicVolume});
    music.loop = true;
    music.play();

    switch(dataArray[2])
    {
        case '1':
            document.bgColor = "#cb784e"
            break;
        case '2':
            document.bgColor = "#5586ea"
            break;
        case '3':
            document.bgColor = "#137000"
            break;
        case '4':
            document.bgColor = "#130647"
            break;
        case '5':
            document.bgColor = "#ab00ab"
            break;
        case '6':
            document.bgColor = "#80c669"
            break;
    }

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
    court.setSize(612, 981, true);
    court.setOffset(656, 50);

    staminabar_playerup = this.physics.add.sprite(game.config.width / 2, game.config.height / 5 - 190, 'staminabar_sheet');
    staminabar_playerup.scale = 0.32;
    staminabar_playerup.setSize(340,30,true);

    switch(dataArray[0])
    {
        case '1':
            playerup_sheet_nameholder = "defaultup_sheet";
            playerup = this.physics.add.sprite(game.config.width / 2, game.config.height / 5 - 130, playerup_sheet_nameholder);
        break;
        case '2':
            playerup_sheet_nameholder = "federerup_sheet";
            playerup = this.physics.add.sprite(game.config.width / 2, game.config.height / 5 - 130, playerup_sheet_nameholder);
        break;
        case '3':
            playerup_sheet_nameholder = "medvedevup_sheet";
            playerup = this.physics.add.sprite(game.config.width / 2, game.config.height / 5 - 130, playerup_sheet_nameholder);
        break;
        case '4':
            playerup_sheet_nameholder = "sinnerup_sheet";
            playerup = this.physics.add.sprite(game.config.width / 2, game.config.height / 5 - 130, playerup_sheet_nameholder);
        break;
    }

    playerup.setSize(180,70,true);
    playerup.scale = 0.6;

    name_player1_text = this.add.text(270, 130, name_player1, {fontSize: "60px", fontFamily: 'LevelUp', boundsAlignH: "center", boundsAlignV: "middle"}).setOrigin(0.5, 0.5);

    ball_mark = this.physics.add.sprite(game.config.width/2, 100, 'ball_mark');;
    ball_shadow = this.physics.add.sprite(game.config.width/2, 100, 'ballshadow_sheet');
    ball = this.physics.add.sprite(game.config.width/2, 100, 'ball_sheet');
    ball.scale = 0.08;
    ball_shadow.scale = 0.08;
    ball_mark.scale = 1;

    switch(dataArray[1])
    {
        case '1':
            playerdown_sheet_nameholder = "defaultdown_sheet";
            playerdown = this.physics.add.sprite(game.config.width / 2, game.config.height - game.config.height / 5 + 98, playerdown_sheet_nameholder);
        break;
        case '2':
            playerdown_sheet_nameholder = "federerdown_sheet";
            playerdown = this.physics.add.sprite(game.config.width / 2, game.config.height - game.config.height / 5 + 98, playerdown_sheet_nameholder);
        break;
        case '3':
            playerdown_sheet_nameholder = "medvedevdown_sheet";
            playerdown = this.physics.add.sprite(game.config.width / 2, game.config.height - game.config.height / 5 + 98, playerdown_sheet_nameholder);
        break;
        case '4':
            playerdown_sheet_nameholder = "sinnerdown_sheet";
            playerdown = this.physics.add.sprite(game.config.width / 2, game.config.height - game.config.height / 5 + 98, playerdown_sheet_nameholder);
        break;
    }

    playerdown.setSize(180,70,true);
    playerdown.scale = 0.6;

    name_player2_text = this.add.text(270, 945, name_player2, {fontSize: "60px", fontFamily: 'LevelUp', boundsAlignH: "center", boundsAlignV: "middle"}).setOrigin(0.5, 0.5);

    staminabar_playerdown = this.physics.add.sprite(game.config.width / 2, game.config.height - game.config.height / 5 + 162, 'staminabar_sheet');
    staminabar_playerdown.scale = 0.32;
    staminabar_playerdown.setSize(340,30,true);

    dash = this.add.image(game.config.width / 2, game.config.height / 2, 'dash');
    dash.visible = false;
    points_playerup_sprite = this.physics.add.sprite(game.config.width / 2, game.config.height / 2, 'numbersblue_sheet');
    points_playerdown_sprite = this.physics.add.sprite(game.config.width / 2, game.config.height / 2, 'numbersred_sheet');
    
    points_playerup_sprite.scale = 0.4;
    points_playerdown_sprite.scale = 0.4;

    points_playerup_sprite.setPosition(270, 305);
    points_playerdown_sprite.setPosition(270, 780);

    points_playerup_sprite.setSize(1,1,false)
    points_playerdown_sprite.setSize(1,1,false)

    overtime = this.add.image(game.config.width / 2, game.config.height / 2 - 300, 'overtime');
    overtime.visible = false;
    overtime.scale = 0.40;

    out = this.add.image(game.config.width / 2, game.config.height / 2, 'out');
    out.visible = false;
    out.scale = 0.4;

    ot = this.add.image(270, 542.5, 'ot');
    ot.visible = false;
    ot.scale = 0.05;

    match_point = this.add.image(game.config.width / 2, game.config.height / 2 - 300, 'match_point');
    match_point.visible = false;
    match_point.scale = 0.4;

    gameWin = this.add.image(game.config.width / 2, game.config.height / 2, 'game');
    gameWin.visible = false;
    gameWin.scale = 0.4;


    playerup.body.setCollideWorldBounds(true);
    playerdown.body.setCollideWorldBounds(true);
    staminabar_playerup.body.setCollideWorldBounds(true);
    staminabar_playerdown.body.setCollideWorldBounds(true);
    
    // creiamo le animazioni degli swing dei giocatori 

    this.anims.create({
        key:"playerup_idle",
        frames: this.anims.generateFrameNumbers(playerup_sheet_nameholder, {frames: [0,1]}),
        frameRate: 4,
        repeat: -1

    })

    this.anims.create({
        key:"playerdown_idle",
        frames: this.anims.generateFrameNumbers(playerdown_sheet_nameholder, {frames: [0,1]}),
        frameRate: 4,
        repeat: -1

    })
    
    this.anims.create({
        key:"playerup_walk",
        frames: this.anims.generateFrameNumbers(playerup_sheet_nameholder, {frames: [4,5,6,7,6,5]}),
        frameRate: 8,
        repeat: -1

    })

    this.anims.create({
        key:"playerdown_walk",
        frames: this.anims.generateFrameNumbers(playerdown_sheet_nameholder, {frames: [4,5,6,7,6,5]}),
        frameRate: 8,
        repeat: -1

    })

    this.anims.create({
        key:"playerup_forehand",
        frames: this.anims.generateFrameNumbers(playerup_sheet_nameholder, {frames: [11,12,13]}),
        frameRate: 11,
        repeat: 0

    })

    this.anims.create({
        key:"playerdown_forehand",
        frames: this.anims.generateFrameNumbers(playerdown_sheet_nameholder, {frames: [11,12,13]}),
        frameRate: 11,
        repeat: 0

    })

    this.anims.create({
        key:"playerup_backhand",
        frames: this.anims.generateFrameNumbers(playerup_sheet_nameholder, {frames: [14,15,16]}),
        frameRate: 7,
        repeat: 0

    })

    this.anims.create({
        key:"playerdown_backhand",
        frames: this.anims.generateFrameNumbers(playerdown_sheet_nameholder, {frames: [14,15,16]}),
        frameRate: 7,
        repeat: 0

    })

    this.anims.create({
        key:"playerup_serve",
        frames: this.anims.generateFrameNumbers(playerup_sheet_nameholder, {frames: [8,9,10]}),
        frameRate: 10,
        repeat: 0

    })

    this.anims.create({
        key:"playerdown_serve",
        frames: this.anims.generateFrameNumbers(playerdown_sheet_nameholder, {frames: [8,9,10]}),
        frameRate: 10,
        repeat: 0

    })

    this.physics.world.enable([playerup, playerdown]);

    // Imposta il corpo fisico per i giocatori
    // playerup.body.setCollideWorldBounds(true);
    // playerdown.body.setCollideWorldBounds(true);

    // Aggiungi la palla con la fisica
    this.physics.world.enable(ball)
}

gameScene.update = function() {

    // if(!this.game.sound.play('music').isPlaying) {game.sound.play('music', {volume: musicVolume});}

    if(served) {
        staminaTimer += 0.01666666666;
        speed_playerup = (stamina_playerup + 1) * 0.8 + 1;
        speed_playerdown = (stamina_playerdown + 1) * 0.8 + 1;
        
        //console.log("Height: "+ ballHeight);
        // console.log("Velocita Caduta: "+ ballZvelocity);
        // console.log("Falling: "+ falling);

        ball.x += ballAngle;
        ball.y += ballVelocity;
        ball_shadow.x += ballAngle; 
        ball_shadow.y = ball.y + ballHeight * 40;
    
        if(bounces < 8)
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

            // evita che l'altezza e la velocità della palla scendano sotto 0 (sbatti)
            if(ballHeight < 0) ballHeight = 0;
            if(ballZvelocity < 0) ballZvelocity = 0;
            
            // inverte la direzione della palla quando arriva all'apice della salita
            if(ballZvelocity == 0) {
                falling = true;
                ballZinitialVelocity = 0;
                ballInitialHeight = ballHeight;
                fallTimer = 0;
            } 

            if(ballHeight == 0) {
                falling = false;
                fallTimer = 0;
                ballInitialHeight = 0;
                ballZinitialVelocity = Math.abs(ballZvelocity) * 0.7;
                bounces++;
                ballAngle *= 0.9;
                ballVelocity *= 0.7;
                ball_mark.x = ball.x;      
                ball_mark.y = ball.y;
                switch(rand(1,2)){
                    case 1: this.sound.play('bombalzo1'), {volume : effectsVolume};
                    break;
                    case 2: this.sound.play('bombalzo2'), {volume : effectsVolume};
                    break;
                }       

                if(bounces>=2  && !soundPlaying){   // controllo se la palla rimbalza due volte o fuori dal campo
                    if(lastHit == 'playerdown') {points_playerdown++; points_playerdown_sprite.setFrame(points_playerdown);}
                    else {points_playerup++; points_playerup_sprite.setFrame(points_playerup);}
                    if(soundPlaying == false){       
                        soundPlaying = true;
                        console.log("Punti playerup: " + points_playerup + "\n" + "Punti playerdown: " + points_playerdown);
                    }

                    this.sound.play('cheer_point', {volume : effectsVolume});
                    // controllo match point e condizioni di vittoria
                    winConditions(this); 
                }
                else if(!this.physics.world.collide(court, ball) && !soundPlaying){   
                    if(lastHit == 'playerup') {points_playerdown++; points_playerdown_sprite.setFrame(points_playerdown);}
                    else {points_playerup++; points_playerup_sprite.setFrame(points_playerup);}

                    if(soundPlaying == false) soundPlaying = true;

                    // controllo match point e condizioni di vittoria
                    out.visible = true;
                    points_playerdown_sprite.visible = false;
                    points_playerup_sprite.visible = false;
                    name_player1_text.visible = false;
                    name_player2_text.visible = false;
                    ot.visible = false;
                    this.sound.play('cheer_out', {volume : effectsVolume});
                    setTimeout(() => {
                        out.visible = false;
                        points_playerdown_sprite.visible = true;
                        points_playerup_sprite.visible = true;
                        name_player1_text.visible = true;
                        name_player2_text.visible = true;
                        winConditions();
                    }, 1000);
                }
            }  
        }
        else{
            ballAngle = 0;
            ballVelocity = 0;
        }
        
    if(ballHeight >= 1.5){
        ball.setFrame(0);
    }
    else if(ballHeight >= 0.7 && ballHeight <1.5){
        ball.setFrame(1);
        ball_shadow.setFrame(1);
    }
    else if(ballHeight < 0.7){
        ball.setFrame(2);
        ball_shadow.setFrame(2);
    }
        // Gestione delle collisioni tra la palla e i giocatori

    //DRITTO PLAYER 1, PLAYER SOPRA
    if(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_forehand' && !disableHitbox_playerup) {
        playerup.body.setCollideWorldBounds(true);
        
        this.physics.world.collide(playerup, ball, function() {
            // Inverti la direzione della palla sull'asse Y
            
            ballVelocity = rand(15, 16.5);  //metti un booleano metti un booleano metti un booleano metti un booleano metti un booleano metti un booleano metti un booleano metti un boooleano metti un booleano metti un booleano metti un booleano
            let delta = playerup.x - ball.x;
            ballAngle = -(delta/7.5);
            bounces = 0;
            ballInitialHeight = ballHeight;
            ballZinitialVelocity = 4 - ballHeight;
            falling = false;
            fallTimer = 0;
            //console.log("Height: "+ ballHeight);
            lastHit = "playerup";
            disableHitbox_playerup = true;
            disableHitbox_playerdown = false;
            this.sound.play('forehand_hit', {volume : effectsVolume});

        }, null, this);
        
    }
    //ROVESCIO PLAYER 1, PLAYER SOPRA
    else if(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand' && !disableHitbox_playerup) {
        playerup.body.setCollideWorldBounds(true);
        this.physics.world.collide(playerup, ball, function() {
            // Inverti la direzione della palla sull'asse Y
            ballVelocity = rand(9, 10); //rand dopo
            let delta = playerup.x - ball.x;
            ballAngle = -(delta/7.5);
            bounces = 0;
            ballInitialHeight = ballHeight;
            ballZinitialVelocity = 6 - ballHeight;
            falling = false;
            fallTimer = 0;
            //console.log("Height: "+ ballHeight);
            lastHit = "playerup";
            disableHitbox_playerup = true;
            disableHitbox_playerdown = false;
            this.sound.play('backhand_hit', {volume : effectsVolume});

        }, null, this);
    }

    //DRITTO PLAYER 2, PLAYER SOTTO
    if(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_forehand' && !disableHitbox_playerdown) {
        playerdown.body.setCollideWorldBounds(true);
        this.physics.world.collide(playerdown, ball, function() {
            // Inverti la direzione della palla sull'asse Y
            ballVelocity = (rand(-15, -16.5));
            let delta = playerdown.x - ball.x;
            ballAngle = -(delta/7.5);
            bounces = 0;
            ballInitialHeight = ballHeight;
            ballZinitialVelocity = 4 - ballHeight;
            falling = false;
            fallTimer = 0;
            //console.log("Height: "+ ballHeight);
            lastHit = "playerdown";
            disableHitbox_playerdown = true;
            disableHitbox_playerup = false;
            this.sound.play('forehand_hit', {volume : effectsVolume});

        }, null, this);
    }
    //ROVESCIO PLAYER 2, PLAYER SOTTO
    else if(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_backhand' && !disableHitbox_playerdown) {
        playerdown.body.setCollideWorldBounds(true);
        this.physics.world.collide(playerdown, ball, function() {
            // Inverti la direzione della palla sull'asse Y
            ballVelocity = rand(-9, -10) //rand dopo
            let delta = playerdown.x - ball.x;
            ballAngle = -(delta/7.5);
            bounces = 0;
            ballInitialHeight = ballHeight;
            ballZinitialVelocity = 6 - ballHeight;
            falling = false;
            fallTimer = 0;
            //console.log("Height: "+ ballHeight);
            lastHit = "playerdown";
            disableHitbox_playerdown = true;
            disableHitbox_playerup = false;
            this.sound.play('backhand_hit', {volume : effectsVolume});

        }, null, this);
    }

        // Input and animation player 1
        if (!keys.A.isDown && !keys.D.isDown)
        {
            if (!(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_forehand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_serve')) {
                playerup.play("playerup_idle", true);
            }
            
        }
        else if (keys.A.isDown) {
            playerup.flipX = false;
            if (!(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_forehand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_serve')) {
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
            if (!(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_forehand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_serve')) {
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
            if (!(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_forehand' || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_backhand' || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_serve')) {
                playerdown.play("playerdown_idle", true);
            }
        }
        else if (keys.J.isDown) {
            playerdown.flipX = false;
            if (!(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_forehand' || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_backhand' || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_serve')) {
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
            if (!(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_forehand' || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_backhand'  || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_serve')) {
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
                switch(rand(0,4))
                {
                    case 0:
                        this.sound.play("swing0", {volume : effectsVolume})
                        break;
                    case 1:
                        this.sound.play("swing1", {volume : effectsVolume})
                        break;
                    case 2:
                        this.sound.play("swing2", {volume : effectsVolume})
                        break;
                    case 3:
                        this.sound.play("swing3", {volume : effectsVolume})
                        break;
                    case 4:
                        this.sound.play("swing4", {volume : effectsVolume})
                        break;
                    
                }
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
                switch(rand(0,4))
                {
                    case 0:
                        this.sound.play("swing0", {volume : effectsVolume})
                        break;
                    case 1:
                        this.sound.play("swing1", {volume : effectsVolume})
                        break;
                    case 2:
                        this.sound.play("swing2", {volume : effectsVolume})
                        break;
                    case 3:
                        this.sound.play("swing3", {volume : effectsVolume})
                        break;
                    case 4:
                        this.sound.play("swing4", {volume : effectsVolume})
                        break;
                    
                }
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
                switch(rand(0,4))
                {
                    case 0:
                        this.sound.play("swing0", {volume : effectsVolume})
                        break;
                    case 1:
                        this.sound.play("swing1", {volume : effectsVolume})
                        break;
                    case 2:
                        this.sound.play("swing2", {volume : effectsVolume})
                        break;
                    case 3:
                        this.sound.play("swing3", {volume : effectsVolume})
                        break;
                    case 4:
                        this.sound.play("swing4", {volume : effectsVolume})
                        break;
                    
                }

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
                
                switch(rand(0,4))
                {
                    case 0:
                        this.sound.play("swing0", {volume : effectsVolume})
                        break;
                    case 1:
                        this.sound.play("swing1", {volume : effectsVolume})
                        break;
                    case 2:
                        this.sound.play("swing2", {volume : effectsVolume})
                        break;
                    case 3:
                        this.sound.play("swing3", {volume : effectsVolume})
                        break;
                    case 4:
                        this.sound.play("swing4", {volume : effectsVolume})
                        break;
                    
                }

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
    else if(!ended){
        if(isReloading) {
            isReloading = false;

            playerup.flipX = true; //giro i giocatori dal lato giusto
            playerdown.flipX = false; 

            //resetto le animazioni
            playerup.anims.stop();
            playerup.play("playerup_idle", true);

            playerdown.anims.stop();
            playerdown.play("playerdown_idle", true);

            //resetto tutti i valori di gioco
            walk = false;
            disableSwing_playerup = false;
            disableSwing_playerdown = false;
            disableHitbox_playerup = false;
            disableHitbox_playerdown = false;
            
            ballZinitialVelocity = 0;
            ballZvelocity = ballZinitialVelocity;
            ballInitialHeight = 2.7;
            ballHeight = ballInitialHeight;

            falling = false;
            fallTimer = 0;
            bounces = 0;
            soundPlaying = false;
            
            //resetto stamina giocatori
            stamina_playerup = 8;
            stamina_playerdown = 8;
            staminaTimer = 0;
            staminabar_playerup.setFrame(8 - (stamina_playerup));
            staminabar_playerdown.setFrame(8 - (stamina_playerdown));

            //reimposto le posizioni dei giocatori
            playerup.setPosition(720, 80);
            staminabar_playerup.setPosition(720, 20);

            playerdown.setPosition(1210, 964);
            staminabar_playerdown.setPosition(1210, 1034);

            //setto pos palla
            if((points_playerdown + points_playerup) % 2 == 0){
                ball.setPosition(740, 80);
                ball_shadow.setPosition(740, 80);
            }
            else {
                ball.setPosition(1180, 964);
                ball_shadow.setPosition(1180, 964);
            }
            ball_mark.setPosition(-100, -100);
        }

        speed_playerup = (stamina_playerup + 1) * 0.8 + 1;
        speed_playerdown = (stamina_playerdown + 1) * 0.8 + 1;
        
        if((points_playerdown + points_playerup) % 2 == 0){
            if (keys.W.isDown) {
                ballVelocity = 13;
                ballAngle = 7;
                lastHit = "playerup";
                playerdown.play("playerup_idle", false);
                playerup.play("playerup_serve", true);
                this.sound.play('forehand_hit', {volume : effectsVolume});
                    setTimeout(() => {
                        disableSwing_playerup = false;
                    }, 1000);
                    disableSwing_playerup = true;
                    served = true;
            }
            // Input and animation player 2
            if (!keys.J.isDown && !keys.L.isDown)
            {
                if (!(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_forehand' || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_backhand' || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_serve')) {
                    playerdown.play("playerdown_idle", true);
                }
                
            }
            else if (keys.J.isDown) {
                playerdown.flipX = false;
                if (!(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_forehand' || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_backhand' || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_serve')) {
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
                if (!(playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_forehand' || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_backhand'  || playerdown.anims.isPlaying && playerdown.anims.currentAnim.key === 'playerdown_serve')) {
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
        }
        else if(!ended) {
            if (keys.I.isDown) {
                ballVelocity = -13;
                ballAngle = -7;
                lastHit = "playerdown";
                playerdown.play("playerdown_idle", false);
                playerdown.play("playerdown_serve", true);
                this.sound.play('forehand_hit', {volume : effectsVolume});
                    setTimeout(() => {
                        disableSwing_playerdown = false;
                    }, 1000);
                    disableSwing_playerdown = true;
                    served = true;
            }
            // Input and animation player 1
            if (!keys.A.isDown && !keys.D.isDown)
            {
                if (!(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_forehand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_serve')) {
                    playerup.play("playerup_idle", true);
                }
                
            }
            else if (keys.A.isDown) {
                playerup.flipX = false;
                if (!(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_forehand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_serve')) {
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
                if (!(playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_forehand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_backhand' || playerup.anims.isPlaying && playerup.anims.currentAnim.key === 'playerup_serve')) {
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
        }
        
    }
}
