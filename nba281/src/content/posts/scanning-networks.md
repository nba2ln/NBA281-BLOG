---
title: "Scanning Networks"
date: 2020-06-19
category: "CEH"
excerpt: "Cau truc giao thuc IP:"
cover: "/images/scanning-networks-e1baa3nh-75.png"
draft: false
---**. TCP/IP**

**Cau truc giao thuc IP:**

![](/images/scanning-networks-e1baa3nh-72.png)

**Cau truc giao thuc TCP:**

![](/images/scanning-networks-e1baa3nh-73.png)

**Cau truc giao thuc ICMP:**

![](/images/scanning-networks-e1baa3nh-74.png)

**Cau truc giao thuc UDP:**

![](/images/scanning-networks-e1baa3nh-75.png)

**27/10/18**

**SCANNING (TT)**

1. **TCP/IP**

**Mo hinh tcp/ip :**

- **Application: tan giao dien http, smtp, telnet, ftp,rdp...(data)**
- **Tcp : chia segment de gui di xuong tan duoi(chia nho segment)**
- **IP:packet dinh tuyen de gui di**
- **Link: chiu dong goi dia chi dg di.**

**\+ ICMP : chi su dung 3 buoc trong mo hinh tcp/ip.**

**\+ ARP: Chi su dung 2 buoc trong mo hinh tcp/ip.**

**\+ Ipv6: su dung 5 buoc de**

1. **ICMP:  Goi la giao thuc di kem theo tcp/ip**
2. **Layer 3 trong mo hinh (packet)**
3. **Cong dung: kiem tra ket noi, thong bao loi trong mang.**
4. **Dong goi kich thuoc: header 8byte + data(32 byte).**

![](/images/scanning-networks-e1baa3nh-76.png)

1. **IP:**  
2. **Layer 3:**
3. **Cong dung : dinh tuyen**
4. **Kich thuoc : 20 byte**

**+    Soucre Address (dia chi nguon)**

**+    Destination Address  (dia chi dich)**

**\+    Ip header co TTL (gan lon hon so luong modem, 32,64,....256)**

**+    Protocol (cac giao thuc, 1 ICMP, 6 TCP, 17 UDP....)**

- **TCP:**

**Dam bao du lieu ko mat , tu kiem tra port.**

- **Layer 4 (Tranport)**
- **Cong dung : dam bao truyen du lieu ko mat.**
- **Kich thuoc: 20 byte**
- **Hai truong du dk de ko mat du lieu**

**+          Sequence number**

**+          Ack number**

**+          Port (protocol)**

**Xac dinh cong mo va dich vu dang hoat dong**

**Three way handshake (Goi la qua trinh bat tay 3 buoc)**

**1.1: Cac buoc gui nhan thanh cong :**

**A****à****B (SYN)**

**B****à****A(SYN+ACK)**

**A****à****B(ACK) neu thanh cong se mo**

**1\. 2: Cac buoc gui nhan ko thanh cong:**

**A****à****B (SYN)**

**B****à****A(RST) neu  KO thanh cong**

- **UDP:**

**Giao thuc ko tin cay , nhanh**

1. **SCANNING : NMAP**
2. **IP PROTOCOL:**

**Khoi dong kali linux , khoi dong terminal nhap lenh nmap.**

![](/images/scanning-networks-e1baa3nh-77.png)

**Nmap –sn** **<target> scan ip**

                        **<ip>**

                        **<host name>**

                         **<net>**

                        **<range>**

![](/images/scanning-networks-e1baa3nh-78.png)

**Nmap –sO** **<target> scan port**

**<ip>**

**<host name>**

**<range>**

  **<net>**

![](/images/scanning-networks-e1baa3nh-79.png)

**UDP PORT: (0-65535)**

![](/images/scanning-networks-e1baa3nh-80.png)

**UDP scan port ko tra loi se bao loi ta se thay trong wireshark**

![](/images/scanning-networks-e1baa3nh-81.png)

![](/images/scanning-networks-e1baa3nh-82.png)

**02/11/18**

**SCANNING (TT)**

1. **TCP/IP**
2. **SCANGNING**
3. **IP PROTOCOL**
4. **UDP PORT**
5. **TCP PORT**

**Nmap –sU 192.168.16.x (lenh scan udp port)**

![](/images/scanning-networks-e1baa3nh-83.png)

**Scan port trong may tinh**

**Nmap –sU <> -p <port can scan>**

![](/images/scanning-networks-e1baa3nh-84.png)

**Nmap –sU 192.168.16.x –p 132,124 –reason**

![](/images/scanning-networks-e1baa3nh-85.png)

**Scan port**

**Tu khoa no-response co the dang mo ,**

![](/images/scanning-networks-e1baa3nh-86.png)

**Nmap –sS <target> lenh SYN scan port**

![](/images/scanning-networks-e1baa3nh-87.png)

**Nmap –sS <target> -p 80,445 –reason (lenh SYN scan port can quet)**

![](/images/scanning-networks-e1baa3nh-88.png)

**Nmap –sT <target> (scan tcp connect)**

![](/images/scanning-networks-e1baa3nh-89.png)

**Nmap –sR <target>(RPC scan )**

**Nmap –sF <target> (fin scan)**

![](/images/scanning-networks-e1baa3nh-90.png)

**Nmap –sN <target> (null scan)**

**Nmap –sM <target> (xmas scan f,u,a scan 3 co)**

![](/images/scanning-networks-e1baa3nh-91.png)

**Ta thay Identification tang dan +1**

**Nmap –sI <ip zombie> <target> -p <port> -reason**

**(muon may zombie scan port de dau ip may scan)**

![](/images/scanning-networks-e1baa3nh-92.png)

1. **SERVICE (APPLICATION)**

**Scan port va xem port do dang su dung dich vu gi co 2 cach scan tren windows vs kali linux**

**Nmap –sS <target> -p <port> -reason**

**Nmap –sS 192.168.16.14 -p 1-10000 -reason**

![](/images/scanning-networks-e1baa3nh-93.png)

**Cach 1: tren windows banner lay thong tin trang web**

**telnet <ip> <80>**

**get \_/\_http/1.0**

**<domain name>**

**Cach 2: tren kali linux**

**Nmap –sV <target> -p <port> -reason (Scan port va xem port su dung dich vu nao )Nmap –sV 192.168.16.14 –p 800 -reason**

![](/images/scanning-networks-e1baa3nh-94.png)

1. **OS**

**Ta dua vao services de nhan biet os**

**Ta ket qua iis bao nhieu dua vao do ta se biet dang su dung windows gi.**

![](/images/scanning-networks-e1baa3nh-95.png)

![](/images/scanning-networks-e1baa3nh-96.png)

**Cach 2: tcp/ip**

**Nmap –o <target>**

![](/images/scanning-networks-e1baa3nh-97.png)
