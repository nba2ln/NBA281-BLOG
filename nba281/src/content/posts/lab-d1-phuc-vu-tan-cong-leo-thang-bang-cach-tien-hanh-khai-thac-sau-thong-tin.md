---
title: LAB D1 - Phục vụ tấn công leo thang bằng cách tiến hành khai thác sâu
  thông Tin.
date: 2021-06-17
category: LEGAL-HACKING
excerpt: • Khai thác lổ hổng smb và samba
cover: /images/lab-d1-phuc-vu-tan-cong-leo-thang-bang-cach-tien-hanh-khai-thac-sau-thong-tin-anh-44.png
draft: false
---
• Khai thác lổ hổng smb và samba

            • Công cụ nmap là công cụ mạnh mẽ để scanning

            • Db\_ nmap\_help để hiển thị thông số giúp chúng ta lựa chọn:

            • Thông số chú ý:

            1.  -sS quét ngầm tìm kiếm thông tin post.

            2. -sV dò tìm dịch vụ chạy trên hệ thống máy tính.

            3. -Pn sát định host còn chạy, và dò tìm.

            4. -O dò tìm phiên bản hệ điều hành.

            5. -P tìm các port đang dò tìm.

Mở terminal:

Msfdb init

msfonsole - q

db\_nmap

db\_ nmap\_help

db\_nmap -sS -sV -O -Pn -P 10.0.2.7,8

Tiếp theo gõ lệnh

            • host

      • services

      • services -h (xem tùy chọn)

            • services -c name,port

      • Services -s ftp

      • host -h

      • host -c (liệt kê địa chỉ ip, hdh.)

            • vulns (liệt kê thông tin lưu vào hệ thống)

            • search portscan type:auxiliary

      • use auxiliary/scanner/portscan/syn

      • info (xem thông tin)

            • show options

      • set RHOSTS 10.0.2.7,8

      • show options

      • set PORT 1-800

      • run

Việc tích hợp nmap vào metas exploit framework. Rất mạnh và thông dụng.

Lab này chúng ta dùng 3 máy máy kali-linux dùng để khai thác, 2 máy còn lại dùng để làm nạn nhân metasolitable2 và windows 7.

Máy metasploitable 2 có ip 10.0.2.5 và máy win 7 có ip 10.0.2.6

 Mở kali-linux và chạy terminal:

![](/images/lab-d1-phuc-vu-tan-cong-leo-thang-bang-cach-tien-hanh-khai-thac-sau-thong-tin-anh-40.png)

msf6 > db\_nmap

\[\*\] Usage: db\_nmap \[--save | \[--help | -h\]\] \[nmap options\]

msf6 > db\_nmap -h

![](/images/lab-d1-phuc-vu-tan-cong-leo-thang-bang-cach-tien-hanh-khai-thac-sau-thong-tin-anh-41.png)

tiến hành scan 2 máy bằng lệnh: db\_nmap -sS -sV -O -Pn -P 10.0.2.5,6

![](/images/lab-d1-phuc-vu-tan-cong-leo-thang-bang-cach-tien-hanh-khai-thac-sau-thong-tin-anh-42.png)

![](/images/lab-d1-phuc-vu-tan-cong-leo-thang-bang-cach-tien-hanh-khai-thac-sau-thong-tin-anh-43.png)

Đã có thông tin và tiếp tục tìm lỗ hỏng.

Dùng lệnh để tìm lỗi auxiliary

msf6 > search portscan type:auxiliary

![](/images/lab-d1-phuc-vu-tan-cong-leo-thang-bang-cach-tien-hanh-khai-thac-sau-thong-tin-anh-44.png)

Để liệt kê các tùy chọn dùng lệnh host

 msf6 auxiliary(scanner/portscan/syn) > host

![](/images/lab-d1-phuc-vu-tan-cong-leo-thang-bang-cach-tien-hanh-khai-thac-sau-thong-tin-anh-45.png)

Cũng như tương tự dùng lệnh services msf6 auxiliary(scanner/portscan/syn) > services -h

![](/images/lab-d1-phuc-vu-tan-cong-leo-thang-bang-cach-tien-hanh-khai-thac-sau-thong-tin-anh-46.png)

Show tùy chọn để xem thiết lập cần thiết

![](/images/lab-d1-phuc-vu-tan-cong-leo-thang-bang-cach-tien-hanh-khai-thac-sau-thong-tin-anh-47.png)

Sau khi set RHOST ta cũng show lại options xem có đúng hết chưa, lúc đó mới run để tấn công. Thầy dặn cái gì cũng phải chắc chắn, cứ từ từ không nóng vội và làm bảo mật phải hết sức tỉnh táo, không được sơ suất, nếu có chuyện gì là hỏng hết, mất thời gian và công sức.

![](/images/lab-d1-phuc-vu-tan-cong-leo-thang-bang-cach-tien-hanh-khai-thac-sau-thong-tin-anh-48.png)

msf6 auxiliary(scanner/portscan/syn) > run

![](/images/lab-d1-phuc-vu-tan-cong-leo-thang-bang-cach-tien-hanh-khai-thac-sau-thong-tin-anh-49.png)

![](/images/lab-d1-phuc-vu-tan-cong-leo-thang-bang-cach-tien-hanh-khai-thac-sau-thong-tin-anh-50.png)
