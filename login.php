<?php
session_start();
header('Content-Type: application/json');
include 'db_connect.php';

$data = json_decode(file_get_contents('php://input'), true);
$email = trim($data['email'] ?? '');
$password = trim($data['password'] ?? '');

if (empty($email) || empty($password)) {
  echo json_encode(['status'=>'error','message'=>'Email and password required.']);
  exit;
}

$stmt = $conn->prepare("SELECT id, fullname, password FROM users WHERE email=?");
$stmt->bind_param("s",$email);
$stmt->execute();
$result = $stmt->get_result();

if($row = $result->fetch_assoc()){
  if(password_verify($password,$row['password'])){
    $_SESSION['user_id'] = $row['id'];
    $_SESSION['fullname'] = $row['fullname'];
    echo json_encode(['status'=>'success','message'=>'Login successful!']);
  } else {
    echo json_encode(['status'=>'error','message'=>'Incorrect password.']);
  }
} else {
  echo json_encode(['status'=>'error','message'=>'No account found with that email.']);
}

$stmt->close();
$conn->close();
?>
