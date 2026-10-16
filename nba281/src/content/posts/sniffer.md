---
title: "SNIFFER"
date: 2020-06-18
category: "CEH"
excerpt: "\\= luu y: phai cai luon winpcap. chay phan mem nao dung chung winpcap thi cai het 1 luot roi moi duoc mo."
cover: "/images/sniffer-image-164.png"
draft: false
---**(date 17,18/11)**

\*\* Cai tool:

1. Cain (module 4)
2. Wireshark

**_\=> luu y: phai cai luon winpcap. chay phan mem nao dung chung winpcap thi cai het 1 luot roi moi duoc mo._**

1.  **Gioi thieu:**

\*\* 2 loai:

1. **Passive attack**: (ghi nhung ko can can thiep)
2. wireless: user hack user
3. quan tri: nguoi quan tri hack user

2\. **Active attack**: chu dong nghe len goi cac tin hieu gia mao arp (address resolution protocol)

- **ARP poisoning / arp spoofing**: attacker gui cho “may hoi” thong diep “ip may nhan co mac la cua attacker”
- **DNS poisoning**: proxy server dns poisoning—thay doi cac chi muc dns tren proxy server de chuyen  
    huong nguoi dung den mot tram dich khac
- **MAC flooding**: lam tran ngap mang boi cac goi tin  
    hay tin hieu ARP gia mao de thiet bi switch khong hoat dong duoc theo co che truyen truc tiep ma phai chuyen qua cach truyen thong broadcast

**II>  Thuc hanh:**

**Etherflood** : duoc su dung de lam tran ngap mot he thong ethernet switch va  
lam no hoat dong nhu hub.

![](/images/sniffer-image-147.png)

![](/images/sniffer-image-148.png)

![](/images/sniffer-image-149.png)

![](/images/sniffer-image-150.png)

![](/images/sniffer-image-151.png)

![](/images/sniffer-image-152.png)

![](/images/sniffer-image-153.png)

\*\* Nhu vay sau khi cho switch hoc them dia chi MAC ta thay cac packets tang lien tuc lam cho he thong bi nghien .

\*\* De phong chong lam nghien he thong chung ta cau hinh moi port secutity (moi port tren switch chi hoc 1 dia chi mac )

CMD: xem dia chi mac: Arp -a (xem dia chi mac)

![](/images/sniffer-image-154.png)

Arp -d (xoa cache dia chi mac)

Co the dung lenh

Ipconfig /all (xem dia chi mac va ip)

![](/images/sniffer-image-155.png)

**Ipconfig /flushdns (xoa cache dns )**

**Ipconfig /displaydns (xem cache dns)**

![](/images/sniffer-image-156.png)

**ARP poisoning: lab**

 **E:\\04. Enumeration\\- InClass -\\ca\_setup2:**

**Cain & Able:** Chan bat cac goi tin thong qua buoc dau doc arp de dieu  
huong cac du lieu nhay cam ve may cua hacker va danh cap thong tin nhay cam  
cua nguoi dung. ngoai ra, cain & able co kha nang bat ca nhung goi tin voice ip  
cua skype, gia mao chung chi dien tu de tham nhap cac hop thu gmail, yahoo  
hay be khoa mat khau cua he thong mang khong day, mat khau ma hoa voi md5

![](/images/sniffer-image-157.png)

![](/images/sniffer-image-158.png)

![](/images/sniffer-image-159.png)

\-Neu da co winpcap roi thi bo qua buoc nay.

![](/images/sniffer-image-160.png)

![](/images/sniffer-image-161.png)

![](/images/sniffer-image-162.png)

![](/images/sniffer-image-163.png)

![](/images/sniffer-image-164.png)

![](/images/sniffer-image-165.png)

![](/images/sniffer-image-166.png)

**DNS poisoning: lab**

**Dieu huong den 1 website:**

![](/images/sniffer-image-167.png)

![](/images/sniffer-image-168.png)

![](/images/sniffer-image-169.png)

Ta thay dc ket qua tra ve website **24h.com.vn** sau khi ta vao **vnexpress.net**

**ENCRYPT**

\+ **Encrypt** (**Plaintext** ) à **Ciphertext**

\+ **Decrypt** (**Cipertext** ) à **Plaintext**

**Co 2 loai:**

1. **Symmetric** (Secret key): cung key

**Giai thuat**: **AES, RC4, RC5, DES, 3DES**

- **Uu diem**: nhanh
- **Khuyet diem**: chuyen key kho

**EK**(**P**)=C à**DK**(C)=**P**

- **A Symmetric** (Public key): khac key

Giai thuat: RSA

- **Uu diem**: Chuyen key de
- **Khuyet diem**: cham
- **EK1(P)=C** **à****DK2(C)=P**
- **Ket hop :**
- **A****à****B sinh ra 2 k(K1,K2)**
- **EK1(k)=CK** **à****DK2(Ck)=k**
- **EK(P)=C** **à****DK(C)=P**

\*\*\*Giai ma

**Cach 1.**

- attacker tao key gia giu cho may A va B
- security: de bao chong gia mao key  nguoi lam network security dung chung thuc key co to chuc ten goi la CA (Certificate).

CA chung thuc bang cach tao ra 2 key :

- key 1 Encrypt voi (infor) thong tin to chuc tao va dong thoi hash (key 1+ infor)
- key 2 kiem tra dung key 1

**Cach 2.**

- Dung rieng cho web : attacker chan ssl giu may, redirect B à B de thu thap duoc thong tin ko thong qua CA.
- Security: trainning nguoi dung cuoi , doi voi web go https://..

Bai tap nho:

https://www.mailvelope.com/en

- Cong cu ma hoa email tren web: may A va may B. Hai may se tao key rieng cho nhau.

Lab: may A va may B cung tao key gui cho nhau 2 may cung lam nhe.

May A: Tao key gui may B ta dang nhap vao [https://www.mailvelope.com/en](https://www.mailvelope.com/en)

![](/images/sniffer-image-170.png)

Sau khi cai ta thay dc bieu tuong o khoa

![](/images/sniffer-image-171.png)

![](/images/sniffer-image-172.png)

![](/images/sniffer-image-173.png)

Copy key gui may B

![](/images/sniffer-image-174.png)

MAY B nhan key import keys vao

![](/images/sniffer-image-175.png)

Ket qua ta da tao dc key rieng cho may A va may B

![](/images/sniffer-image-176.png)

Ta se thu gui thu nhe

![](/images/sniffer-image-177.png)

![](/images/sniffer-image-178.png)

![](/images/sniffer-image-179.png)

![](/images/sniffer-image-180.png)

![](/images/sniffer-image-181.png)

Bay gio may A va may B gui cho nhau da dc ma hoa, va mat da dc bao mat boi GERENATE KEY .

Thuc hanh lab: tao gia fake cer chung trong rdp

**Cach 1.**

- attacker tao key gia giu cho may A va B
- security: de bao chong gia mao key  nguoi lam network security dung chung thuc key co to chuc ten goi la CA (Certificate).

CA chung thuc bang cach tao ra 2 key :

- key 1 Encrypt voi (infor) thong tin to chuc tao va dong thoi hash (key 1+ infor)

key 2 kiem tra dung key 1

chuan bi:

- May  server 2012: bat rdp , tat firewall.
- May  kali linux: hacker
- May win 8:

Tien hanh May server 2012:bat RDP

Ipv4 192.168.0.128

![](/images/sniffer-image-182.png)

![](/images/sniffer-image-183.png)

![](/images/sniffer-image-184.png)

SERVER 2012 TAT FIREWALL:

![](/images/sniffer-image-185.png)

![](/images/sniffer-image-186.png)

![](/images/sniffer-image-187.png)

![](/images/sniffer-image-188.png)

Tien hanh May kali lam : vao trang web chuan bi cong cu tao **cer** gia

Ipv4 192.168.0.124

https://github.com/SySS-Research/Seth

![](/images/sniffer-image-189.png)

![](/images/sniffer-image-190.png)

![](/images/sniffer-image-191.png)

Lenh : git clone dung de tai thu vien trong terminal kali linux sau khi tai ve ta giai nen no ra chay:

![](/images/sniffer-image-192.png)

![](/images/sniffer-image-193.png)

![](/images/sniffer-image-194.png)

NHU VAY CHUNG TA DA CHUAN BI CHO MAY KALI LINUX XONG CHO MAY WIN 7 RDP VAO:

Win 7  mo rdp vao server 2012:

Ipv4:192.168.0.123

![](/images/sniffer-image-195.png)

![](/images/sniffer-image-196.png)

![](/images/sniffer-image-197.png)

 TREN KALI LINUX TA THAY DC PASSWORD VA CUNG THAY KEYBROAD

![](/images/sniffer-image-198.png)

**NHUNG LENH CAN :**

**B1: Git clone** [**https://github.com/SySS-Research/Seth.git**](https://github.com/SySS-Research/Seth.git)

**B2: Ls**

**B3: Cd Seth/**

**B4: ./ seth eth0 192.168.0.{124.123.128}**

**(kali linux, win 8, server 2012)**

Thuc hanh cach 2 : ssl strip gia mao htts: Trang : [https://hstspreload.org/](https://hstspreload.org/)

![](/images/sniffer-image-199.png)

![](/images/sniffer-image-200.png)

![](/images/sniffer-image-201.png)

![](/images/sniffer-image-202.png)

Chung ta vao may victim dang nhap me.zing.vn thu nhe.(luu y chi dang nhap khi chung ta go vao thanh dia chi dung domain thi luc do moi hieu luc)

![](/images/sniffer-image-203.png)

Tren kali linux ta xem thu nhe

![](/images/sniffer-image-204.png)

![](/images/sniffer-image-205.png)

![](/images/sniffer-image-206.png)

Phong chong Sniffer :

DHCP snooping tren Cisco:chong dau doc bang ARPSPOOSF

**\* Kiem dia chi mac router dau luu lai bang mac dung bang lenh arp -s, tuy nhien van co the doc bang chieu nguoc lai.**

**\* Phong chong may giua server va client chung ta cau hinh ipsec, vpn**

**\* Doi vs ssl : https, pop3s..**

**\*** **Chong toan ven phai ma hoa + cer (hop le)**

Phan mem canh bao sai dia chi mac

**F:\\07. Sniffing\\- InClass -\\WinARPWatch**

![](/images/sniffer-image-207.png)

Gan **arp –s** gan mac 

![](/images/sniffer-image-208.png)
