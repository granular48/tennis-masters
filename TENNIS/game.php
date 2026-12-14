<!DOCTYPE html>
<html style="margin: 0;" id="html">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title data-translate="Home">Game</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"> 
    <script src="https://cdnjs.cloudflare.com/ajax/libs/phaser/3.70.0/phaser.min.js"></script>
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js"></script>
    <style>
        canvas{
        position: absolute;
        z-index: -1;
        left: 0;
            }   
    </style>
</head>
<body>
    <script src="game.js" type="module"></script>
    <?php
    if($_SERVER["REQUEST_METHOD"] == "POST"){
        $name_playerup = $_POST['namesArray'];
        $name_playerdown = $_POST['namesArray2'];
        $points_playerup = $_POST['points_playerup'];
        $points_playerdown = $_POST['points_playerdown'];
        $playerup = $_POST['playerup'];
        $playerdown = $_POST['playerdown'];
        $fields = $_POST['fields'];

        // Crea connessione
        $mysqli = new mysqli('localhost', 'root', 'root', 'tennis');

        // Controlla connessione
    if ($mysqli->connect_error) {
            die("Connessione fallita: " . $mysqli->connect_error);
        }

        $sql = 'INSERT INTO storico_partite (name_playerup, name_playerdown, points_playerup, points_playerdown, playerup, playerdown, fields) VALUES ("' .$name_playerup.'","'.$name_playerdown.'","'.$points_playerup.'","'.$points_playerdown.'","'.$playerup.'","'.$playerdown.'","'.$fields.'");';

    if ($mysqli->query($sql) === TRUE) {
            echo "Record inserito con successo";
        } else {
            echo "Errore: " . $sql . "<br>" . $mysqli->error;
        }

        $mysqli->close();
        }
?>

</body>
</html>