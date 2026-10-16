---
title: "LAB C1 - Kỹ năng thực tế khi dùng Script TCP Port Scan"
date: 2021-06-03
category: "LEGAL-HACKING"
excerpt: "Máy kali-linux dùng để scanner"
draft: false
---Máy kali-linux dùng để scanner

Khởi chạy và mở terminal quyền root chạy các lệnh sau:

- msfdb init (khởi chạy metasploit-framework database)
- msfconsole (khởi chạy metasploit-frame)

Ta dùng lệnh scan như sau: để vào scan port tcp/ip.

msf6 > use /auxiliary/scanner/portscan/tcp                                                                                                                            

msf6> auxiliary(scanner/portscan/tcp) > show options

msf6> auxiliary(scanner/portscan/tcp) > set RHOST 10.0.2.4

RHOST => 10.0.2.4

msf6 auxiliary(scanner/portscan/tcp) > set PORTS 1-600

PORTS => 1-600 auxiliary(scanner/portscan/tcp) > show options

![](/images/lab-c1-ky-nang-thuc-te-khi-dung-script-tcp-port-scan-image.png)

tiến hành: dùng lệnh run ta scan được máy metasploit3 có những port mở sau:

msf6> auxiliary(scanner/portscan/tcp) > run

và ta thấy có các port đang chạy: p 22, 21, 139, 135, 445

![](/images/lab-c1-ky-nang-thuc-te-khi-dung-script-tcp-port-scan-image-1.png)
