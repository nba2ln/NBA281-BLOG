---
title: "SESSION HIJACKING"
date: 2020-06-17
category: "CEH"
excerpt: "2. Session hijacking la hinh thuc tang cong vao cac phien lam viec giua client va server cach danh cap cookie cua nguoi su dung sau khi ho da qua buoc xac th..."
cover: "/images/session-hijacking-image-40.png"
draft: false
---1. **Gioi thieu .**
2. **Session hijacking la hinh thuc tang cong vao cac phien lam viec giua client va server cach danh cap cookie cua nguoi su dung sau khi ho da qua buoc xac thuc voi may chu, su do chiem quyen dieu khien cua phien lam viec nay.s**
3. **TCP/IP Hijacking (state full)**
4. **Ket thuc phien lam viec ngay khi mat ket noi tcp/cp**
5. **Rdp, ftp..**
6. **Application (statefull)**
7. **Cookie, url, form, Http,**
8. **Uu diem : khong can biet pass**
9. **Khuyet diem: phien lam viec con thi con ket noi, phien lam viec mat la mat ket noi.**

**Thuc hanh state full:**

**Chuan bi 3 may, kali linux, server 2012, win 7.**

**May Aàtelnetàmay B**

<figure>

![](/images/session-hijacking-image-1.png)

<figcaption>

  
Thuc hanh: may server 2012 bat telnet server, set pass administrator

</figcaption>

</figure>

![](/images/session-hijacking-image-2.png)

![](/images/session-hijacking-image-3.png)

![](/images/session-hijacking-image-4.png)

![](/images/session-hijacking-image-5.png)

![](/images/session-hijacking-image-6.png)

<figure>

![](/images/session-hijacking-image-7.png)

<figcaption>

  
Set password server 2012

</figcaption>

</figure>

![](/images/session-hijacking-image-8.png)

![](/images/session-hijacking-image-9.png)

![](/images/session-hijacking-image-10.png)

<figure>

![](/images/session-hijacking-image-11.png)

<figcaption>

  
win 7 telnet client va telnet vao kiem tra

</figcaption>

</figure>

![](/images/session-hijacking-image-12.png)

![](/images/session-hijacking-image-13.png)

![](/images/session-hijacking-image-14.png)

![](/images/session-hijacking-image-15.png)

![](/images/session-hijacking-image-16.png)

![](/images/session-hijacking-image-17.png)

![](/images/session-hijacking-image-18.png)

Nhu vay win 7 da telnet dc vao server 2012.

Tren kali linux lam cac buoc de tan cong

![](/images/session-hijacking-image-19.png)

![](/images/session-hijacking-image-20.png)

![](/images/session-hijacking-image-21.png)

![](/images/session-hijacking-image-22.png)

Sau khi download ve, mo terminal tien hanh giai nen va chay tap tin

![](/images/session-hijacking-image-23.png)

![](/images/session-hijacking-image-24.png)

![](/images/session-hijacking-image-25.png)

Neu chay file no bo loi “**no such file or directory**” thi chay 3 lenh nay .

**dpkg --add-architecture i386**

**apt-get update**

**apt-get install libpcre3:i386 libxdmcp6:i386 libc6:i386 libffi6:i386 libxcb1:i386 libgcc1:i386 libxau6:i386 zlib1g:i386 libx11-6:i386**

sau khi chay xong ta tiep tuc chay lai

cd hunt-1.5/ ./hunt

![](/images/session-hijacking-image-26.png)

![](/images/session-hijacking-image-27.png)

Tiep tuc nhap lenh a

![](/images/session-hijacking-image-28.png)

![](/images/session-hijacking-image-29.png)

![](/images/session-hijacking-image-30.png)

![](/images/session-hijacking-image-31.png)

Ta da telnet dc va tao dc user tren server 2012 :

User: u1

Pass: Qwe@123

![](/images/session-hijacking-image-32.png)

Thuc hanh bai lab cer application:

Application

Tools:

            1. Sniff: Wireshark

            2. ARP poisoning: Cain / Ettercap

            \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

B1. Victim: login me.zing.vn

B2. HAcker:

            1. Install cookie manager addon: Cookie pro

            2. Open Cain arp poisoning

            3. Open Wireshark

               ip.addr==..... and http.host contains zing.vn

            4. (victim truy cap trang)

            5. Wireshark: follow tcp stream

                        vngauth=xxxxx

may victim dang nhap : login me.zing.vn

![](/images/session-hijacking-image-33.png)

May hacker

\-           1. Sniff: Wireshark

\-           2. ARP poisoning: Cain / Ettercap

1\. Install cookie manager addon: Cookie pro

2\. Open Cain arp poisoning

![](/images/session-hijacking-image-34.png)

Sau khi poisoning va bat wireshark may victim f5 reload lai va hacker da bat dc goi tin dang nhap login me.zing.vn

![](/images/session-hijacking-image-35.png)

![](/images/session-hijacking-image-36.png)

Mo firefox nhap cookie vao

![](/images/session-hijacking-image-37.png)

![](/images/session-hijacking-image-38.png)

![](/images/session-hijacking-image-39.png)

![](/images/session-hijacking-image-40.png)

Nhu vay ta da lay dc session va login dc me.zing.vn
