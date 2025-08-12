<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';




   

    $position= $_POST['jobTitle'];
// Get form data
$name = $_POST['name'] ?? '';
$email = $_POST['email'] ?? '';
$mobile = $_POST['mobile'] ?? '';
$city = $_POST['city'] ?? '';
$experience = $_POST['experience'] ?? '';

    
$messageMail = '<h3 align="left">Job Application Details</h3>
    <table border="1" width="100%" cellpadding="5" cellspacing="0">
      
        <tr><td>Name</td><td>' . htmlspecialchars($name) . '</td></tr>
        <tr><td>Email</td><td>' . htmlspecialchars($email) . '</td></tr>
        <tr><td>Mobile Number</td><td>' . htmlspecialchars($mobile) . '</td></tr>
        <tr><td>City</td><td>' . htmlspecialchars($city) . '</td></tr>
        <tr><td>Experience</td><td>' . htmlspecialchars($experience) . ' </td></tr>
        <tr><td colspan="2">This mail was sent from <a href="https://kvtmedia.com/career">https://kvtmedia.com/career</a></td></tr>
    </table>';


    $mail = new PHPMailer(true);

    // Server settings
    $mail->isSMTP();
    $mail->Host = 'mail.nayavision.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'connect@nayavision.com';
    $mail->Password = 'mRzb3b?fv5Eb';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port = 465;

    // Recipients
    $mail->setFrom('connect@nayavision.com', 'KV TechMedia');
    $mail->addAddress('info@kvtmedia.com');
   

    // Attach resume directly from temp location
    if (isset($_FILES['resume']) && $_FILES['resume']['error'] === UPLOAD_ERR_OK) {
        $mail->addAttachment(
            $_FILES['resume']['tmp_name'],
            $_FILES['resume']['name']
        );
    }

    // Content
    $mail->isHTML(true);
    $mail->Subject = 'Job Application - ' . $position;
    $mail->Body = $messageMail;

 
   // Send email
   if ($mail->send()) {
    echo "success";
} else {
    echo "Mailer Error: " . $mail->ErrorInfo; // Show the error if email fails
}
  


?>
