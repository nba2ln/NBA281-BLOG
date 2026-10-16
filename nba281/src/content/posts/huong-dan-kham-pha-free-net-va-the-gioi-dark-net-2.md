---
title: "Hướng dẫn khám phá Free Net và thế giới Dark Net (2)"
date: 2020-06-19
category: "nghien-cuu"
excerpt: "Tiếp nối bài đăng lần trước về Hướng dẫn cách khám phá Onion Web và thế giới Dark Net"
cover: "/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-133.png"
draft: false
---Tiếp nối bài đăng lần trước về Hướng dẫn cách khám phá Onion Web và thế giới Dark Net  
Link : [Hướng dẫn cách khám phá Onion Web và thế giới Dark Net (Phần 1)](https://nguoibian281.wordpress.com/2020/06/19/huong-dan-cach-kham-pha-onion-web-va-thoi-gioi-dark-net/)  
Mình tiếp tục với bài đăng này.  
Nếu bạn đã chán Onion và mún chuyển sang một mạng Dark Net mới mẻ hơn thì có lẽ mình sẽ gợi ý cho bạn  
…  
Đó là : Free Net  
So với Onion thì Free Net ít phổ biến hơn ,tuy nhiên so với các mạng Dark Net khác thì Free Net vẫn đông  
người và nội dung cũng phong phú không kém .  
Đầu tiên,để truy cập vào Free Net chúng ta cần cài đặt Free Net Software  
Link : https://freenetproject.org/download.html  
Đối với hệ Điều hành Windows các bạn chỉ việc Next và Next thôi  
Còn đối với Linux các bạn Run lần lượt các câu lệnh sau trên Terminal :  
wget 'https://freenetproject.org/assets/jnlp/freenet\_installer.jar' -O  
new\_installer\_offline.jar java -jar new\_installer\_offline.jar  
Lệnh cài đặt Java cho hệ điều hành Ubuntu :  
apt-get update sudo apt-get install sun-java\*

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-133.png)

Một số thiết lập cơ bản :  
1.Đầu tiên nó sẽ hỏi bạn muốn sử dụng mức bảo mật cấp độ mấy .  
Các bạn Chọn Low Security (Mức bảo mật thấp )  
Vì sao ư : Nếu chọn High Security (Mức bảo mật cao ) thì site load sẽ rất chậm và thậm chí là k thể load nổi  
bất cứ cái gì ! Chính vì vậy, muốn trải nghiệm Free Net thì hãy làm theo lời khuyên của mình .Chọn Low  
Security

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-134.png)

2.DataStore Size  
Các bạn chọn dung lượng phù hợp để Free Net dùng làm nơi lưu trữ dữ liệu,tùy vào ổ cứng của các bạn là  
bao nhiêu mà các bạn set cho hợp lý là được

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-135.png)

3.Bandwidth Limits  
Các bạn chọn No

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-136.png)

4.Transfer Rate Limit  
Các bạn chọn tốc độ đường truyền phù hợp với tốc độ mạng của bạn !  
Lưu ý : Để FreeNet load với tốc độ nhanh nhất có thể các bạn set càng cao càng tốt nhưng k được set quá  
mức mà đường truyền Internet nhà bạn hoặc địa điểm bạn truy cập Internet bạn sử dụng có thể tải  
Vì như thế có thể gây crash phần mềm Free Net

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-137.png)

Sau đó thì chờ một tý để nó kết nối đến mạng Free Net (Khoảng 15-33 phút )

Tùy thuộc vào tốc độ kết nối Internet của bạn

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-138.png)

Đến phần quan trọng rồi  
Lưu ý quan trọng :  
Các trang Web có thể chứa các đoạn mã độc và phần mềm độc hại.Chính vì vậy bạn nên dùng một máy tính  
Linux để truy cập .  
Tất nhiên ,nếu bạn không dùng Linux mà dùng Windows cũng đc ! Miễn vào đc là đc  
Mình khuyên các bạn nhỏ dưới 18 tuổi không nên truy cập Free Net vì nội dung Lolita và Child Porn ở đây rất  
nhiều .  
Nó có thể khiến các bạn bị lệch lạc về giới tính hoặc dính hội chứng Ấu dâm ( Pedo )  
Các bạn trên 18 tuổi thì tâm lý và giới tính đã hoàn thiện rồi nên vào hay không là tùy ở các bạn.  
OK ! Nếu các bạn đã sẵn sàng thì chúng ta bắt đầu nào  
Phần 1 .Duyệt Key  
Khác với Onion Web mình đã giới thiệu ở phần trước các site đều có Địa chỉ là các tên miền riêng thì ở Free  
Net lại ngược lại  
Các site sẽ không có tên miền riêng mà thay vào đó là các Public Key .Và chúng ta sẽ duyệt các Public Key  
này để tiến hành duyệt Web .  
Ví dụ :  
Bạn truy cập vào trang Candy Doll  
Link : http://127.0.0.1:8888/freenet:USK@0W39MlDxbXvUpHF7RwY5ZjwdGii-UKJ2yLreDuEJrE,FYADJCqC4lBB~tOrhxh~Hgk-d7Qe5bHjzk~6TwEnhbs,AQACAAE/candydoll/93/  
Bạn copy lấy 1 Public Key rồi thêm vào trc nó dòng này : http://127.0.0.1:8888/  
Ví dụ mình có một Key là : USK@E5W70UxbeLAguZTR2t936phv4EWQoaqn7- 
WZOLqXFsk,pv2wNA~8BVNPuGgPX2LbesXss2rwsrGgvuLCU57uHgE,AQACAAE/tvtorrents/353/  
Và mình sẽ thêm trc nó là : http://127.0.0.1:8888/  
Nó sẽ thành như này :  
http://127.0.0.1:8888/USK@E5W70UxbeLAguZTR2t936phv4EWQoaqn7- 
WZOLqXFsk,pv2wNA~8BVNPuGgPX2LbesXss2rwsrGgvuLCU57uHgE,AQACAAE/tvtorrents/353/  
Bạn hãy chép đoạn link có đc đó vào Google Chrome và xem thử nó là gì nào

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-139.png)

Đợi 1 chút để nó load và chúng ta sẽ thấy thành quả ngay bây giờ

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-140.png)

Một site Vô thưởng ,vô phạt  
Phần 2 : Tải và lưu trữ tập tin  
Khi chúng ta lượn lờ trên các site Free Net thì sẽ gặp rất nhiều Link download phim và Hình ảnh .  
Phần Download của nó hơi khác thường 1 chút nên mình sẽ hướng dẫn các bạn một chút :  
Đối với các File ảnh :  
Đối với các file ảnh thì các bạn chỉ cần paste nó lên Google Chrome và đợi nó load !  
Sau khi tải xong bạn nhấn vào tùy chọn Display và ảnh sẽ hiện lên cho bạn xem  
Ví dụ :  
Link : http://localhost:8888/freenet:CHK@raFhjAtHRPA2tpQFNv6~olwYfa49wVvcH0tPsNXHC8,ZCJXV3bor22jPHN6Zvlmo1FArPhTMUlilm8JIemIo~0,  
AAMC--8/fisheye\_placebo\_01.jpg  
Nhấn vào chữ Display mà mình khoanh đỏ

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-141.png)

Sau khi tải xong nó sẽ hiện lên cho bạn xem …  
Đối với các tập tin khác :  
Bạn nhấn vào một liên kết nào đó để tải về thì danh sách các tập tin tải về sẽ đc lưu ở đây :  
http://localhost:8888/downloads/

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-142.png)

Các bạn cần kiên nhẫn đợi 1 chút vì tốc độ mạng rất chậm nên tốc độ tải về rất lâu.  
Thỉnh thoảng, các bạn F5 để xem tiến trình tải đc bao nhiêu rồi  
Các tập tin sau khi tải về sẽ đc lưu ở :  
C:\\Users\\Administrator\\AppData\\Local\\Freenet\\downloads  
Ở máy tính của bạn ,có thể sẽ đc lưu ở 1 nơi khác .  
Các bạn check ở http://localhost:8888/downloads/ Xem thử của bạn ở đâu .

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-143.png)

Các bạn chú ý phần khoan đỏ ý ,nó chính là đường dẫn đến thư mục chứa tập tin ,Bạn cũng có thể thay đổi nó  
nếu k thích đường dẫn lưu trữ mặc định .  
Phần 3: Share Link  
Tuy nhiên,Mình nói trước là các liên kết có thể chứa Virut hoặc phần mềm độc hại chính vì vậy hãy : Cẩn thận  
.  
1.Enzo’s Index  
Link : http://127.0.0.1:8888/freenet:USK@XJZAi25dd5y7lrxE3cHMmM-xZc-hlPpKLYeLC0YG5I,8XTbR1bd9RBXlX6j-OZNednsJ8Cl6EAeBBebC3jtMFU,AQACAAE/index/642/

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-144.png)

Giống như Hiddeen Wiki ở Onion Web ! Trang này tổng hợp liên kết đến các site Dark Net và Free Net khác  
nhau ,đc sắp xếp theo từng chủ đề cụ thể .Bạn có thể sẽ tìm thấy Site bạn yêu thích ở trang này .  
2.Xarlrax’s Freesite of Child Love  
Link : http://127.0.0.1:8888  
/freenet:USK@ahSw8iD~foVmQIcnYB0jxvbasse4uxhmmWxuDy2yo2A,LsBAlB8h2KjPNTq4CKS8uGASs  
zDWzghHE1J3mXACXio,AQACAAE/xarlrax/2/index.html  
Giải thích các từ khóa " nóng " ở Frost

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-145.png)

3 . NERDAGEDDON  
Link: http://127.0.0.1:8888  
/USK@tiYrPDh~fDeH5V7NZjpp~QuubaHwgks88iwlRXXLLWA,yboLMwX1dChz8fWKjmbdtl38HR5uiCOdI  
UT86ohUyRg,AQACAAE/nerdageddon/218/

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-146.png)

Giống như mấy trang Onion List mình giới thiệu lần trc ,trang này tổng hợp liên kết đến nhiều site khác nhau  
.Được cái , site này k tổng hợp các trang Dark Net có nội dung bậy bạ nên bạn có thể truy cập thoải mái.  
Nhấn Ctrl+F và nhập từ khóa mình cần tìm và check thử  
4\. ゆるゆり  
Link : http://localhost:8888/USK@2oY-8vwvOdpHjugwWK-HM7ApKNt4bpDqBZGBBJq3Ic,OSWSFhqHtxAWpz3byOIYuZie31Gc7Xgl5eoZx35LCjM,AQACAAE/yuruyuri/3/

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-147.png)

Một ít Anime cho các bạn tải tạm  
5.Bookworm’s Library  
Link : http://127.0.0.1:8888/freenet:USK@hipPJSR~CdnIzUXjHAFWgGiBEIeko72ckDTRoslZ7w,3UNC8EEGt0UG5P0wtjUHKbpIkZNvUtR8xqx9yWbCQLU,AQACAAE/BookwormsPhotos/12/

![](/images/huong-dan-kham-pha-free-net-va-the-gioi-dark-net-2-e1baa3nh-148.png)

Một ít sách linh tinh về mọi chủ đề để các bạn đọc cho đỡ buồn  
Share thêm các bác cái này để đọc :  
PHẢN TRỌNG LỰC Ở DÃY HIMALAYA  
Vietsub :  
https://drive.google.com/file/d/0BxN2AMZGgs-WNjcxdk81X1BrY1k/view?pref=2&pli=1  
Non-Vietsub (File gốc) : https://drive.google.com/file/d/0BxN2AMZGgs-WZzVQSlY3bGhkWlU  
/view?pref=2&pli=1  
Dịch bởi : naW  
Lưu ý : Các site ở Free Net tồn tại khá dai ,không chập trờn như các Site Onion hay I2P khi vào đc khi không  
,nên các bác cứ từ từ mà thưởng thức .  
Các nội dung ở Free Net cũng rất phong phú và nhiều nhất là Lolita và Child Porn của Nga (Tràn lan luôn ).  
Mình k chịu trách nhiệm pháp lý với các hành động tai hại do các bạn gây ra đâu nên hãy cẩn thận vào  
!!  
Tác giả : Kulteam/The Wind/[Dạy Nhau Học](https://daynhauhoc.com/)
