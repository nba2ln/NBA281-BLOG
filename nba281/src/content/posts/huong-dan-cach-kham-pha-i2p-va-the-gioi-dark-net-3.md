---
title: "Hướng dẫn cách khám phá I2P và thế giới Dark Net (3)"
date: 2020-06-19
category: "nghien-cuu"
excerpt: "Tiếp nối 2 bài đăng trước,lần này mình sẽ trở lại và vẫn tiếp tục hướng dẫn các bạn cách chinh phục các mạng"
cover: "/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-293.png"
draft: false
---![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-293.png)

Tiếp nối 2 bài đăng trước,lần này mình sẽ trở lại và vẫn tiếp tục hướng dẫn các bạn cách chinh phục các mạng  
Dark Net  
Lần này chúng ta sẽ đến với mạng Dark Net mang tên I2P  
Danh sách bài đăng trước :  
[1.Hướng dẫn cách khám phá Onion Web và thế giới Dark Net(Phần 1)](https://nguoibian281.wordpress.com/2020/06/19/huong-dan-cach-kham-pha-onion-web-va-thoi-gioi-dark-net/)  
[2.Hướng dẫn cách khám phá Free Net và thế giới Dark Net (Phần 2 )](https://nguoibian281.wordpress.com/2020/06/19/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2/)

Nếu bạn đã chán ngấy với các site Kinh dị ,đầy máu me ở Onion Web hay thế giới trụy lạc Free Net .  
Vậy thì chúng ta thử đổi gió nhé…  
Lần này chúng ta sẽ đến một nơi khác đó là : I2P  
Giới thiệu một chút về I2P :  
I2P là dự án phần mềm được xây dựng nhằm mục đích tạo ra một mạng máy tính “ẩn danh” trên nền mạng  
Internet. Một mạng được xây dựng trên nền một mạng khác như thế còn được gọi là một overlay network. Mô  
hình phân lớp trong kiến trúc mạng  
Nội dung của các giao thức được trình bày tại www.i2p2.de/protocols.html . Mạng I2P là một mạng đồng  
đẳng, phân tán, tự tổ chức, sử dụng bảng băm phân tán (DHT – Distributed Hash Table) Kademlia cải tiến.  
Ứng dụng của I2P bao gồm lướt web, hosting, viết blog, chat, trao đổi thư điện tử, VoIP, chia sẻ file… ẩn danh.  
Trong đó, hosting ẩn danh (xây dựng các website, các diễn đàn, các server chia sẻ file) là ứng dụng chính. Địa  
chỉ một website trong mạng I2P (gọi là một eepsite) sẽ có dạng “http://example.i2p ”. Ở đây, hosting ẩn danh  
có nghĩa là thành viên của mạng I2P có thể chia sẻ tài nguyên cho mọi người từ máy tính của mình mà không  
để lộ địa chỉ IP.  
Phần 1 : Cài đặt phần mềm  
Để có thể tham gia vào mạng I2P chúng ta cần cài đặt I2P Software.

Các bạn nhấn vào link sau để tải về :  
Link : https://geti2p.net/en/download  
Chọn phiên bản phù hợp với OS của bạn và tải về …  
Khi nhấn vào tải về nó sẽ không tải về lun mà sẽ bắt bạn đợi khoảng 10 giây…thì tiến trình tải về mới bắt đầu  
(Hãy kiên nhẫn 1 chút nhé )  
Sau đó thì các bạn tải thêm Java nữa (Phần này chắc sẽ k cần share link nữa đâu nhỉ )  
Cài đặt rất đơn giản ! Bạn chỉ cần Next và Next là đc…k cần quan tâm đến các tùy chọn  
Sau đó khởi động Start I2P (restartable) ở ngoài Desktop .  
Nó sẽ hiện ra 1 bảng màu đen trông như này ,cùng với nó là 1 cửa sổ trình duyệt dẫn đến trang :  
http://127.0.0.1:7657/

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-294.png)

Còn trình duyệt của bạn sẽ trông giống như này :

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-295.png)

Các bạn để ý sẽ thấy ở dòng Network là Test  
Còn ở dòng Rejecting tunnels là Starting up  
Các bạn nhấn vào chỗ mình khoanh đỏ để xem trạng thái của mình

Bạn cần kiên nhẫn đợi khoảng 30-45 phút để Hệ thống kết nối vào mạng I2P .  
Trong thời gian đợi chờ các bạn có thể xem JAV hay lướt qua các Topic khác trong diễn đàn để giết thời gian .  
Khi kết nối thành công :  
1.Dòng Network : Test sẽ chuyển thành Network : OK hoặc Network : Firewalled  
2.Dòng Rejecting tunnels: Starting up sẽ biến mất mà thay vào đó là : Accepting tunnels  
Ok ! Giờ đã xong phần 1  
Các bạn vẫn chưa thể duyệt các site .i2p ngay lúc này vì các bạn vẫn còn một phần nữa !  
Phần 2 : Cấu hình Proxy  
Các bạn truy cập vào trang này : https://addons.mozilla.org/en-gb/firefox/addon/foxyproxy-standard/  
Trên trình duyệt Fire Fox và cài đặt nó vào trình duyệt  
Sau khi cài đặt FoxyProxy Standard và khởi động lại trình duyệt ! Các bạn nhấn vào biểu tượng con cáo nhỏ…  
nhỏ ở giữa thanh địa chỉ và thanh tìm kiếm trên trình duyệt Fire Fox  
Chỗ mình bôi đỏ :

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-296.png)

Nó sẽ hiện lên một bảng như sau và các bạn thay đổi nó thành như trong hình (Chỗ mình khoanh đỏ )

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-297.png)

Các bạn nhấn tiếp vào Add New Proxy (Chỗ mình khoanh đỏ )

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-298.png)

Điền vào các dòng như trong hình

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-299.png)

Chuyển tiếp qua Tab : URL Pattern  
Điền mọi thứ như trong hình

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-300.png)

Nhấn OK …  
Trông nó sẽ giống như thế này

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-301.png)

Nhấn OK tiếp một lần nữa …để lưu lại  
Tiếp tục nhấn vào Add New Proxy một lần nữa  
Điền các dòng như trong hình dưới

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-302.png)

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-303.png)

Bây giờ bạn đã có thể bắt đầu duyệt các site .i2p trên trình duyệt Fire Fox rồi  
Nhưng nhớ là không đc tắt I2P Service đâu đấy !  
Bạn chỉ có thể truy cập vào mạng I2P khi cả hai I2P Service và Proxy trên Fire Fox đc bật (Nhớ nhé )  
Bạn có thể sẽ cần vô hiệu hóa JavaScript trên trình duyệt Fire Fox (Không làm cũng không sao )  
Lưu ý : Các site .i2p load rất chậm ,chậm hơn các site Onion và Free Net rất nhiều ,chính vì vậy các bạn cần  
kiên nhẫn đợi nó tải site.  
Phần 3 : Thêm site yêu thích để duyệt site  
Ok ! Như vậy là đã gần xong.Bây giờ, mình sẽ hướng dẫn các bạn cách đánh dấu site yêu thích của bạn để  
thêm vào danh sách site yêu thích  
Để đánh dấu site yêu thích …Các bạn làm như sau :  
Ví dụ :  
Bạn truy cập vào Mạng xã hội Visibility  
Link : http://visibility.i2p/  
Các bạn sẽ nhìn thấy một thông báo như sau :

\[code\]Website Not Found in Addressbook The website was not found in your router’s addressbook. Check the link or find a Base 32 or Base 64 address. If you have the Base 64 address, add it to your addressbook. Otherwise, find a Base 32 or address helper link, or use a jump service link below. Seeing this page often? See the FAQ for help in adding some subscriptions to your addressbook. \[/code\]

Ảnh :

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-304.png)

Các bạn nhấn vào : stats.i2p jump service (Chỗ mình khoanh đỏ )

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-305.png)

Sau đó nó sẽ chuyển hướng đến site bạn muốn truy cập …  
Thao tác này phải thực hiện với hầu hết các site I2P mà bạn truy cập lần đầu ! Tuy nhiên, các site đc liệt kê  
trong I2P Router Console thì sẽ không phải làm thao tác này ,do nó đã đc đánh dấu sẵn  
Phần 4 : Share Link  
Ở phần tới này mình sẽ share cho các bạn một số link của một số site để các bạn khám phá thế giới I2P.  
1.I2P Wiki  
Link : http://i2pwiki.i2p/  
2.Trac Wiki  
Link : http://trac.i2p2.i2p/  
3.Git phiên bản I2P  
Link : http://git.repo.i2p/  
4.Mail  
Link : http://127.0.0.1:7657/susimail/susimail  
5.Chatrooms  
Link : http://suddenly.i2p/ (Suddenly is a next-gen IRC bot)  
\-Nếu bạn là người yêu thích download Torrent thì có thể ghé qua PaTracer  
Link : http://tracker2.postman.i2p/  
Bạn có thể tìm thấy ở đây rất nhiều phim và Game để tải về

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-306.png)

Còn đây là một trang mạng xã hội  
Link : http://visibility.i2p/

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-307.png)

\-Nếu bạn là người yêu thích tìm kiếm các tin tình báo mạng thì hãy ghé qua SIN  
Link : http://sin.i2p  
Nếu Link trên k vào đc ,hãy thử Link Onion dưới đây :  
Link : http://4iahqcjrtmxwofr6.onion/

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-308.png)

Bạn cũng có thể ghé thăm Rus Wiki để tìm kiếm liên kết đến các trang của Nga !  
Mỗi tội toàn Tiếng Nga nên k đọc nổi !  
Link : http://rus.i2p (Hên thì mới vào đc )

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-309.png)

Lưu ý : Các site ở I2P vô cùng …vô cùng …chập trờn …Chính vì vậy hãy thử F5 nhiều lần  
Theo yêu cầu của anh @ltd lần này mình sẽ không chia sẻ các site Lolita và nội dung khiêu dâm nữa …  
Mà thay vào đó sẽ chỉ hướng dẫn cách các bạn khám phá I2P và chia sẻ 1 vài site linh tinh thôi  
Nói thật thì mình cũng không tìm thấy nhiều nội dung Child Porn và Lolita ở I2P ,các trang web còn Live ở I2P  
mình tìm đc cũng khá ít ! (Chẳng bù cho Free Net gì cả )  
Ảnh demo :

![](/images/huong-dan-cach-kham-pha-i2p-va-the-gioi-dark-net-3-image-310.png)

Chúc các bác buổi tối vui vẻ  
Tác giả : Kulteam/The Wind/Dạy Nhau Học
