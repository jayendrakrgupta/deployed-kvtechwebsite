<?php
 use PHPMailer\PHPMailer\PHPMailer;
 use PHPMailer\PHPMailer\SMTP;
 use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';
if(isset($_POST['submit'])){
//get data from form  
$name = $_POST['name'];
$email= $_POST['email'];
$phone= $_POST['phone'];
$subject= $_POST['subject'];
$message= $_POST['message'];


 $messageMail='<h3 align="left">Requirement Details</h3>
                 <table boder="1" width="100%">
                  <tr>
                  <td>Name</td>
                  <td>'.$name.'</td>
                  </tr>
                  <tr>
                  <td>Email</td>
                  <td>'.$email.'</td>
                  </tr>
                  <tr>
                  <td>Phone Number</td>
                  <td>'.$phone.'</td>
                  </tr>
                   <tr>
                  <td>Subject</td>
                  <td>'.$subject.'</td>
                  </tr>
                  <tr>
                  <td>Message</td>
                  <td>'.$message.'</td>
                  </tr>
                   <tr>
                  <td colspan="2">This mail Sent From <a href ="https://kvtmedia.com/">https://kvtmedia.com/</a></td>
                  </tr>
                  </table>
                '; 




                        $mail = new PHPMailer(true);

                        try {
                                //Server settings
                                                  //Enable verbose debug output
                                $mail->isSMTP();                                            //Send using SMTP
                                $mail->Host       = 'mail.kvtmedia.com';   
                                $mail->SMTPAuth   = true;               
                                $mail->Username   = 'contact@kvtmedia.com';                     //SMTP username
                                $mail->Password   = 'd991.r!ng~i+';     
                                $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; 
                                $mail->Port       = 465;                         
                                //Recipients
                                $mail->setFrom('contact@kvtmedia.com','KV TechMedia');
                                $mail->addAddress('contact@kvtmedia.com'); //Add a recipient
                                $mail->AddCC('siddharth@kvtmedia.com');
                                $mail->AddCC('seo@kvtmedia.com');
                               
                                $mail->isHTML(true); 
                              
                                //Content
                                                                //Set email format to HTML
                                $mail->Subject = 'Requirement Details';
                                $mail->Body    = $messageMail;
                                //$mail->AltBody = 'This is the body in plain text for non-HTML mail clients';
                            
                                $mail->send();
                                //echo 'Message has been sent';
                                header("Location:thankyou.php");
                                
                            } catch (Exception $e) {
                                echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
                            }
}
?>

