<?php
require_once 'config.php';
$cities = [
    "Puerto Ayacucho", // Amazonas
    "Barcelona",       // Anzoátegui
    "San Fernando de Apure", // Apure
    "Maracay",         // Aragua
    "Barinas",         // Barinas
    "Ciudad Bolívar",  // Bolívar
    "Valencia",        // Carabobo
    "San Carlos",      // Cojedes
    "Tucupita",        // Delta Amacuro
    "Coro",            // Falcón
    "San Juan de los Morros", // Guárico
    "Barquisimeto",    // Lara
    "Mérida",          // Mérida
    "Los Teques",      // Miranda
    "Maturín",         // Monagas
    "La Asunción",     // Nueva Esparta
    "Guanare",         // Portuguesa
    "Cumaná",          // Sucre
    "San Cristóbal",   // Táchira
    "Trujillo",        // Trujillo
    "La Guaira",       // Vargas
    "San Felipe",      // Yaracuy
    "Maracaibo",       // Zulia
    "La Vela de Coro"  // Falcón
];
echo json_encode($cities);
?>