<?php
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
date_default_timezone_set('America/Caracas');

require_once 'config.php';

$ciudad = urlencode($_GET['ciudad'] ?? 'Coro');
$url = "https://api.openweathermap.org/data/2.5/forecast?q={$ciudad},VE&appid=" . WEATHER_API_KEY . "&units=metric&lang=es";

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_TIMEOUT, 10);

curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false); // Desactivar verificación SSL

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($response === false || $httpCode !== 200) {
    echo json_encode([
        'status' => 'error',
        'message' => "No se pudo obtener el clima para '{$_GET['ciudad']}' (Código HTTP: {$httpCode}) - {$curlError}"
    ]);
    exit;
}

$data = json_decode($response, true);

$diasSemana = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
$pronostico = [];
foreach ($data['list'] as $item) {
    $fecha = new DateTime($item['dt_txt']);
    $hora = $fecha->format("H");
    if ($hora === "12") { // Bloque del mediodía
        $nombreDia = $diasSemana[$fecha->format("w")];
        $pronostico[] = [
            "dia" => $nombreDia,
            "temp" => round($item['main']['temp']) . " °C",
            "descripcion" => $item['weather'][0]['description'],
             "icon" => $item['weather'][0]['icon']
        ];
    }
}


$actual = $data['list'][0];

echo json_encode([
    'status' => 'success',
    'ciudad' => $data['city']['name'],
    'temperatura' => round($actual['main']['temp']) . " °C",
    'humedad' => $actual['main']['humidity'] . " %",
    'descripcion' => $actual['weather'][0]['description'],
    'viento' => $actual['wind']['speed'] . " m/s",
    'pronostico' => $pronostico


    

]);

?>