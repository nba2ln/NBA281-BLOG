---
title: "LAB EG9 - Dùng Script tự động tấn công kiểm định system"
date: 2021-06-15
category: "LEGAL-HACKING"
excerpt: "use auxiliary/scanner/smb/smb\\ms17-010"
draft: false
---09 Tháng Sáu 2021

12:55 CH

use auxiliary/scanner/smb/smb\_ms17-010

set RHOSTS 10.0.2.4

set RPORT 445

run

makerc /root/Desktop/khoa/scanms17010.rc

Để xem đc file này chúng vào thư mục bằng terminal

subl scanms17010

Để chạy file rc chúng ta dùng lệnh

resource /root/Desktop/khoa/scanms17010

Ngoài ra còn một số script chúng ta xem và nghiên cứu theo ý mình.

Cd /usr/share/metasploit-framework/scripts/resource/

Trong bài lab này chúng ta tạo script tự động tấn công hệ thống:

B1 để tạo được script tự động tấn công chúng ta cần hiểu và thành thục các bài lab trước ví dụ ở đây ms17-010

Trên máy kali mở terminal chạy các lệnh cần:

\# msfdb init  

\# msfconsole -q

![](/images/lab-eg9-dung-script-tu-dong-tan-cong-kiem-dinh-system-image-30.png)

msf6 > use auxiliary/scanner/smb/smb\_ms17\_010

msf6 auxiliary(scanner/smb/smb\_ms17\_010) > set RHOST 10.0.2.6

msf6 auxiliary(scanner/smb/smb\_ms17\_010) > set RPORT 445

msf6 auxiliary(scanner/smb/smb\_ms17\_010) > run

![](/images/lab-eg9-dung-script-tu-dong-tan-cong-kiem-dinh-system-image-31.png)

Tiếp theo chúng ta tạo file tự động tấn công tên là scanms17010 bằng lệnh:

\> makerc /root/Desktop/khoa/scanms17010.rc

![](/images/lab-eg9-dung-script-tu-dong-tan-cong-kiem-dinh-system-image-32.png)

File sau khi tạo được lưu ngoài Desktop thư mục khoa

![](/images/lab-eg9-dung-script-tu-dong-tan-cong-kiem-dinh-system-image-33.png)

Để xem được file này chúng ta dùng lệnh subl để xem thôi hoặc mở trực tiếp.

Để chạy file scanms17010.rc chúng ta chạy bằng lệnh:

msf6 > resource /root/Desktop/khoa/scanms17010.rc

![](/images/lab-eg9-dung-script-tu-dong-tan-cong-kiem-dinh-system-image-34.png)

Nhưng vậy ta đã tạo và tấn công được bằng script tự động tấn công rồi nhé.

Ngoài ra kali còn cho ta rất nhiều script tự động tấn công rất hữu ích.

\# cd /usr/share/metasploit-framework/scripts/resource/ 

![](/images/lab-eg9-dung-script-tu-dong-tan-cong-kiem-dinh-system-image-35.png)

Chúng ta cần nghiên cứu và sửa lại theo ý mình vì đây là những Script do các lập trình viên hoặc hacker viết, các script này cực kỳ hay và hữu ích. Nếu muốn master trong việc này chúng ta cần phải học những đàn anh lão luyện trong nghề…
