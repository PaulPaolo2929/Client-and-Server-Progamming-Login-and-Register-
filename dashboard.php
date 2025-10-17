<?php
session_start();
if(!isset($_SESSION['user_id'])){
  header('Location: index.html');
  exit;
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>User Dashboard</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="page">
    <section class="card" style="text-align:center;">
      <h1>Welcome, <?php echo htmlspecialchars($_SESSION['fullname']); ?>!</h1>
      <p>You have successfully logged in.</p>
      <form action="logout.php" method="post">
        <button type="submit" class="primary">Logout</button>
      </form>
    </section>
  </main>
</body>
</html>
