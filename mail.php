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

 $phonenumber= $_POST['phone_number'];

 $service= $_POST['service'];

 $message= $_POST['contact-message'];



 $messageMail='
                <h3 align="left">Contact Us Details</h3>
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
                  <td>'.$phonenumber.'</td>
                  </tr>
                  <tr>
                   <tr>
                  <td>Services</td>
                  <td>'.$service.'</td>
                  </tr>
                  <tr>
                  <td>Message</td>
                  <td>'.$message.'</td>
                  </tr>
                  <tr>
                  <td colspan="2">This mail Sent From <a href ="https://kvtmedia.com/contact.php">https://kvtmedia.com/contact</a></td>
                  </tr>
                  </table>
                '; 




                        $mail = new PHPMailer(true);

                        try {
                                //Server settings
                                                  //Enable verbose debug output
                                $mail->isSMTP();                                            //Send using SMTP
                                $mail->Host       = 's769.use1.mysecurecloudhost.com';   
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
                                $mail->Subject = 'Contact Us';
                                $mail->Body    = $messageMail;
                                //$mail->AltBody = 'This is the body in plain text for non-HTML mail clients';
                            
                                $mail->send();
                                //echo 'Message has been sent';
                                header("Location:thankyou.php");
                                
                            } catch (Exception $e) {
                                echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
                            }



//die;
}

//
//header("Location:index.php");
?>

