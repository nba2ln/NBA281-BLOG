---
title: "SYSTEM HACKING"
date: 2020-06-19
category: "CEH"
excerpt: "Cac kieu tan cong nhu Dictionary, hybrid, va brute-force."
cover: "/images/system-hacking-e1baa3nh-39.png"
draft: false
---1. **OFFLINE:**

Cac kieu tan cong nhu Dictionary, hybrid, va brute-force.

- Dictinary: la cach tan cong don gian va nhanh nhat, su dung mat khau tu tu dien.

Vd:

password : administrator

- Hybrid : la cap do tiep theo cua hacker mat khau duoc Thay the vai so cua mat khau

Vd:

password : adm1n1strator

- Brute-force: La tan cong bang thuat toan brute-force, mat cua co chua chu hoa, chu thuong, so, bieu tuong. Thay doi bo ky tu cua mat khau

Vd:

password: Ms!tr245@F5a

![](/images/system-hacking-e1baa3nh-39.png)

- Password duoc luu :

\+ Windows : \\system32\\config\\sam

\+ Kali linux: /ete/password, /ete/shadm

\+ Web         : table

- Bao ve password: Ma hoa

\+ Hash (bam): Du lieu truoc khi hash lon , sau khi hash rat nho co cac bit, 128 bit, 256 bit.

Dac diem kiem tra dc , dau du lieu goc,

H (p)à H (128 bit , 256 bit)

Trang kiem tra ma bam online:

http://onlinemd5.com/

![](/images/system-hacking-e1baa3nh-40.png)

\+ Windows: Hash bang LM, NTLM

\+ Kali linux: Hash bang MD5, SHA

\+ App: Hash bang MD5, SHA, SHA-256

- Crack:

\+ xay dung tap (p)

Vd1: 1013  (so) toc do giai thuat: 100.000 h/s.

Vd2: 7 ki tu.

            So: 107 = 1s

            So+chu : 367(78 ti)= 9 day

- Tang toc: Bam + luu (CHAIN)
- Cach su dung hien nay RAINBOW TABLE (giai thuat ma bam)

TRANG : RAINBOW TABLE online (giai thuat nguoc)[https://project-rainbowcrack.com/table.htm](https://project-rainbowcrack.com/table.htm)

![](/images/system-hacking-e1baa3nh-41.png)

\+ Encrypt (ma hoa)

- Chuan bi tool cho system hacking:
- Cac buoc chuan bi Tool opcack, lophtcack, ca\_setup:
- **Tool lophtcack :**
- là ứng dụng thường được đề cập trong các câu hỏi của kì thi lấy  
    chứng chỉ CEH, L0pht Crack (còn gọi tắt với các tên LC5 hay LC6 tùy theo phiên  
    bản của ứng dụng) . dung de lay file hash (ma hoa) LM, NTLM tren windows .
- tien hanh cai dat: Z:\\E\\05. System Hacking\\- InClass -\\ lc6setup\_v6.0.11a

![](/images/system-hacking-e1baa3nh-42.png)

![](/images/system-hacking-e1baa3nh-43.png)

![](/images/system-hacking-e1baa3nh-44.png)

![](/images/system-hacking-e1baa3nh-45.png)

![](/images/system-hacking-e1baa3nh-46.png)

![](/images/system-hacking-e1baa3nh-47.png)

![](/images/system-hacking-e1baa3nh-48.png)

![](/images/system-hacking-e1baa3nh-49.png)

![](/images/system-hacking-e1baa3nh-50.png)

![](/images/system-hacking-e1baa3nh-51.png)

![](/images/system-hacking-e1baa3nh-52.png)

Nhu vay chung ta da lay dc ma LM hash va NTLM hash cua windows, co duoc hash chung ta tiep tuc giai thuat . chung ta se expot session ra file \*.txt

![](/images/system-hacking-e1baa3nh-53.png)

![](/images/system-hacking-e1baa3nh-54.png)

Nhu vay hng ta da co ket qua file sam , ta tien hanh giai thuat nao, nhung truoc tien can cai opcack.

1.  **Tool Opcack.**

dung de giai thuat LM va NTLM chung ta tien hanh cain dat

Z:\\E\\05. System Hacking\\- InClass -\\Rainbow Tables\\ ophcrack-win32-installer-3.3.1

![](/images/system-hacking-e1baa3nh-55.png)

![](/images/system-hacking-e1baa3nh-56.png)

![](/images/system-hacking-e1baa3nh-57.png)

Sau khi chung ta cai o phien ban nay thieu file DLL nen chung ta phai chep file cho no

Z:\\E\\05. System Hacking\\- InClass -\\Bruter\\DLL

![](/images/system-hacking-e1baa3nh-58.png)

Thuat ngu single hash chung ta da biet ma hash LM va NTLM chung ta se nhap vao

![](/images/system-hacking-e1baa3nh-59.png)

![](/images/system-hacking-e1baa3nh-60.png)

Ta nap file **rainbow table** o day vao opcrack nhe, neu chung ta chu co **rainbow table** co the vao trang

https://project-rainbowcrack.com/table.htm

![](/images/system-hacking-e1baa3nh-61.png)

Chung ta download rainbow table phu hop muc dich cua minh nhe

![](/images/system-hacking-e1baa3nh-62.png)

![](/images/system-hacking-e1baa3nh-63.png)

![](/images/system-hacking-e1baa3nh-64.png)

1. **Cai tool ca\_setup**

Co nhieu chuc nang o day toi su dung de xem ket qua giai thuat (hash) thoi gian bao lau.

![](/images/system-hacking-e1baa3nh-65.png)

![](/images/system-hacking-e1baa3nh-66.png)

![](/images/system-hacking-e1baa3nh-67.png)

1. **Tool Bruter:**
2. Crack pass online chung ta chi bruter neu chung biet dc user name. O day ta se thu FTP, HTTP (FORM)

F:\\05. System Hacking\\- InClass -\\Bruter

![](/images/system-hacking-e1baa3nh-68.png)

![](/images/system-hacking-e1baa3nh-69.png)
