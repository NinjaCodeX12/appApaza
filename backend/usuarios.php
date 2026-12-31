<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$conn = new mysqli("db", "root", "123", "bd_ventas");
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Error de conexión: " . $conn->connect_error]);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents("php://input"), true);

switch ($method) {
    case 'GET':
        $res = $conn->query("SELECT * FROM usuarios ORDER BY id DESC");
        $data = [];
        while ($row = $res->fetch_assoc()) {
            $data[] = $row;
        }
        echo json_encode($data);
        break;

    case 'POST':
        $stmt = $conn->prepare("INSERT INTO usuarios (nombre, apePaterno, apeMaterno, user, password, estado) VALUES (?, ?, ?, ?, ?, ?)");
        $estado = isset($input['estado']) ? (int)$input['estado'] : 1;
        $stmt->bind_param("sssssi", $input['nombre'], $input['apePaterno'], $input['apeMaterno'], $input['user'], $input['password'], $estado);
        $stmt->execute();
        echo json_encode(["mensaje" => "Usuario registrado", "id" => $stmt->insert_id]);
        break;

    case 'PUT':
        $stmt = $conn->prepare("UPDATE usuarios SET nombre=?, apePaterno=?, apeMaterno=?, user=?, password=?, estado=? WHERE id=?");
        $estado = isset($input['estado']) ? (int)$input['estado'] : 1;
        $id = (int)$input['id'];
        $stmt->bind_param("sssssii", $input['nombre'], $input['apePaterno'], $input['apeMaterno'], $input['user'], $input['password'], $estado, $id);
        $stmt->execute();
        echo json_encode(["mensaje" => "Usuario actualizado"]);
        break;

    case 'DELETE':
        $id = isset($_GET['id']) ? (int)$_GET['id'] : (int)($input['id'] ?? 0);
        $stmt = $conn->prepare("DELETE FROM usuarios WHERE id=?");
        $stmt->bind_param("i", $id);
        $stmt->execute();
        echo json_encode(["mensaje" => "Usuario eliminado"]);
        break;
}
$conn->close();
