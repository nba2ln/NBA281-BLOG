---
title: "ENUMERATION"
date: 2020-06-19
category: "CEH"
excerpt: "Liet ke cac user, group, share... dua vao tang ung dung (application)"
cover: "/images/enumeration-e1baa3nh-18.png"
draft: false
---1. **GIOI THIEU:**

**Liet ke cac user, group, share... dua vao tang ung dung (application)**

1. **Share: lay dc danh sach tai khoan 1 may share va sid cua tai khoan do , administrator co sid 500 (mac dinh)**

**Lenh scan port : nmap –sS <target > -p 445**

- **TCP: port 445,**
- **Account**

2. **SNMP: scan port udp dang mo**

**nmap –sU <target> -p 160,161**

- **UDP: port 160,161**

![](/images/enumeration-e1baa3nh-16.png)

![](/images/enumeration-e1baa3nh-17.png)

**Tool scan ip network brower (scan port snmp)**

![](/images/enumeration-e1baa3nh-18.png)

https://en.wikipedia.org/wiki/Internet\_Information\_Services

**iis vertion**

https://en.wikipedia.org/wiki/Windows\_NT

**nt kernel vertion**

1. **WEB (HTTP):**

**[http://useragentstring.com/](http://useragentstring.com/)add-on useragent switcher thay doi thong tin nguoi dung  trong trinh duyet ko cho may chu luu thong so**

![](/images/enumeration-e1baa3nh-19.png)

**Dang ky host free**

https://www.000webhost.com

[nguoibian281.000webhostapp.com](https://nguoibian281.000webhostapp.com/)

![](/images/enumeration-e1baa3nh-20.png)

![](/images/enumeration-e1baa3nh-21.png)

**Hide ip**

1. **Froxy**

http://aliveproxy.com/

![](/images/enumeration-e1baa3nh-22.png)

**Gioi thieu hide ip, nhanh,....**

1. **HTTP:**

**Attacker(****80,81, 3128,8000,8080****)****à****proxy****à****(****80,443..****)target**

- **protocol: http**
- **port:**
- **application:**

2. **SOCKS**

**Attacker(****1080****)****à****proxy****à** **(any) target**

- **protocol: any**
- **port:**
- **transport:**

https://sockslist.net/

**lay socks ip**

![](/images/enumeration-e1baa3nh-23.png)

**Cai tool socks de dau ip**

![](/images/enumeration-e1baa3nh-24.png)

**Chon file --> new --> chon firefox**

![](/images/enumeration-e1baa3nh-25.png)

![](/images/enumeration-e1baa3nh-26.png)

![](/images/enumeration-e1baa3nh-27.png)

**Kiem tra lai ip tren may**

![](/images/enumeration-e1baa3nh-28.png)

1. **VPN**
2. **Protocol: any**
3. **Network**

https://freevpn.me/accounts/

![](/images/enumeration-e1baa3nh-29.png)

**Cau hinh vpn windows xp**

![](/images/enumeration-e1baa3nh-30.png)

![](/images/enumeration-e1baa3nh-31.png)

![](/images/enumeration-e1baa3nh-32.png)

![](/images/enumeration-e1baa3nh-33.png)

![](/images/enumeration-e1baa3nh-34.png)

**Test lai ip**

![](/images/enumeration-e1baa3nh-35.png)

1. **SERVER**

**Cai dich vu server vpn.**

**Chu y: TOR cong dong an danh (chay socks)**

https://www.torproject.org/download/download-easy.html.en

![](/images/enumeration-e1baa3nh-36.png)

**Tool ultrasuf (chay http proxy)**

![](/images/enumeration-e1baa3nh-37.png)

**Kiem tra lai**

![](/images/enumeration-e1baa3nh-38.png)

**Tool hosspostshield (chay vpn)**

**( chu y: Dung firewall cam dich vu vpn, socks, http proxy. )**

**Trang web :**

https://www.anonymizer.com/

https://2ip.io/anonim/
