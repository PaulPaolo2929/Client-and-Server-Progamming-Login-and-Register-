<?php
header('Content-Type: application/json');
include 'db_connect.php';

$data = json_decode(file_get_contents('php://input'), true);
if (!$data) { echo json_encode(['status'=>'error','message'=>'No data received']); exit; }

$fullname = trim($data['fullname'] ?? '');
$email = trim($data['email'] ?? '');
$password = trim($data['password'] ?? '');

if (!$fullname || !$email || !$password) {
  echo json_encode(['status'=>'error','message'=>'All fields are required.']); exit;
}

$stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$stmt->store_result();
if ($stmt->num_rows > 0) {
  echo json_encode(['status'=>'error','message'=>'Email already registered.']); exit;
}
$stmt->close();

$hashed = password_hash($password, PASSWORD_DEFAULT);
$stmt = $conn->prepare("INSERT INTO users (fullname, email, password) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $fullname, $email, $hashed);

if ($stmt->execute()) echo json_encode(['status'=>'success','message'=>'Registration successful!']);
else echo json_encode(['status'=>'error','message'=>'Database error.']);
$stmt->close(); $conn->close();
?>
