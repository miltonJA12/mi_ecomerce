corrigelo <!DOCTYPE html>
<html>
<head>
 <title>Mi primera página en PHP</title>
</head>
<body>
 <h1>¡Bienvenido!</h1>
 <?php
 $nombre = "Milton";
 echo "<p>Hola, $nombre. Hoy es " . date("d/m/Y") . ".</p>";
 ?>
</body>
</html>