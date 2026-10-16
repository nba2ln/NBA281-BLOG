---
title: "FOOTPRINTING"
date: 2020-07-04
category: "CEH"
excerpt: "Buoc dau tien trong qua trinh hack la thu thap thong tin cac du lieu ma cac tuong cong khai tren internet ."
cover: "/images/footprinting-e1baa3nh-104.png"
draft: false
---Buoc dau tien trong qua trinh hack la thu thap thong tin cac du lieu ma cac tuong cong khai tren internet .

1. **Tong quan**

\+ LAN(cung trong noi bo,truc tiep va gian tiep)

- file server
- DC
- Internet ( connect truc tiep tren internet)
- server web
- Mail

\+ Domain:

                        whois:

                                    -top level domain(tldc)

                                    IANA.org(quan ly domain

                                    -list record

                                    \*A record ten-> ip

                                                www -> IP (co 2 cach)

                                                            -Ten thong dung

                                                            -Doan :ftp,vpn,doanload,support,....

chay tool co san nslookup:

lenh :

**set type=a (tim kiem lien ket mot hostname voi dia chi ip )**

![](/images/footprinting-e1baa3nh-98.png)

**Set type=soa** (xac dinh may chu DNS chiu trach nhiem phan giai )

![](/images/footprinting-e1baa3nh-99.png)

**Set type=cname** (xac dinh ten bi danh)

![](/images/footprinting-e1baa3nh-100.png)

**Set type=mx** (xac dinh may chu email)

![](/images/footprinting-e1baa3nh-101.png)

**Set type=ns** (xac dinh cac may chu phan giai ten khac cua domain)

![](/images/footprinting-e1baa3nh-102.png)

\*MX recort:

                                                set type=mx (domain)

                                                set type=a ()

            \*name server record:

                                                set type=ns

![](/images/footprinting-e1baa3nh-103.png)

\--> zone transfer (sau khi lenh server ip nao do xong ta se tra ve server 8.8.8.8 de

co the transfer ip khac)

            ls -d (domain)

**FOOTPRINTING**

**II > IP**

**1.WHOIS:**

**[https://www.iana.org/](https://www.iana.org/)trang chu ten mien tren the gioi va chi co mot, va kiem tra nhung dai ly chinh thuc goi la dai ly cap 1 , va chi co dai ly cap 1 moi co quyen chinh thuc**

![](/images/footprinting-e1baa3nh-104.png)

https://www.iana.org/numbers

**trang kiem tra  theo khu vuc tren toan the gioi .**

![](/images/footprinting-e1baa3nh-105.png)

![](/images/footprinting-e1baa3nh-106.png)

![](/images/footprinting-e1baa3nh-107.png)

2\. reverse domain lookup

**3\. tracert:**

La mot Thu thuat trong mang xem di qua bao nhieu R

![](/images/footprinting-e1baa3nh-108.png)

Ping  -1 2<  [www.domain](http://www.domain).>

![](/images/footprinting-e1baa3nh-109.png)

III. KHAC:

1. EMAIL:
2. khai thac

\+ website,

\+ search,

\+ check. Tool Xem dia chi

![](/images/footprinting-e1baa3nh-110.png)

Tool Web Data Extractor thu thap thong tin website, Phone, ....

![](/images/footprinting-e1baa3nh-111.png)

1. **work:**

- **google hacking:**

**thu thap bang tu khoa**

**nhap keyword +, -**

**ket hop +, -**

![](/images/footprinting-e1baa3nh-112.png)

**\+ tim tu khoa bang : tim kiem tat ca cac trang web chua cum tu url.**

**Inurl:tailieu**

**La thu thap lienquan den tu khoa**

![](/images/footprinting-e1baa3nh-113.png)

**\+ intitle: tim kiem du theo tieu de trang web, tim trong tieu de**

**intitle:"trang quan tri"**

**ta se thay trang quan tri**

![](/images/footprinting-e1baa3nh-114.png)

![](/images/footprinting-e1baa3nh-115.png)

**\+ tim trong noi dung**

**intext:**

**\+ Tim trong pham vi**

**Site:**

**\+ tim trang dang nhap bi an di bang cach them phiasau:**

**robots.txt**

https://tinhte.vn/robots.txt

![](/images/footprinting-e1baa3nh-116.png)

![](/images/footprinting-e1baa3nh-117.png)

**+          Tim tu khoa lien quan den ket qua mot chu de nao do hay tap tin dinh dang xac dinh:filetype:pdf site:nhatnghe.com**

![](/images/footprinting-e1baa3nh-118.png)

**\+ tim file iso theo trang download bang index**

**"index of"win98**

![](/images/footprinting-e1baa3nh-119.png)

![](/images/footprinting-e1baa3nh-120.png)

**Trang cong dong hacking**

https://www.exploit-db.com

![](/images/footprinting-e1baa3nh-121.png)

**Tim theo cache tim ban luu tru cua google.com**

**cache:vnexpress.net**

**tim theo thong tin luu tru lau dai:**

https://archive.org/

![](/images/footprinting-e1baa3nh-122.png)

- **tim** kiem voi tuy chon site se cho ket qua truc tiep den website:

**“site:domain name”**

![](/images/footprinting-e1baa3nh-123.png)
