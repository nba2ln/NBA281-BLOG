---
title: "Software Defined Networking (SDN)"
date: 2022-05-11
category: "SDN"
excerpt: "1.1 Tổng quan Software Defined Networking (SDN)"
cover: "/images/software-defined-networking-sdn-anh-2.png"
draft: false
---**1.1 Tổng quan Software Defined Networking (SDN)**

Nguyên tắc chính Mạng do phần mềm xác định (SDN), là sự tách biệt vật lý của mặt phẳng điều khiển mạng khỏi mặt phẳng chuyển tiếp, bằng cách thêm một mặt phẳng điều khiển duy nhất điều khiển một số thiết bị. cho phép quản lý tập trung và trạng thái của mạng. SDN với mục tiêu đơn giản hóa việc tạo và quản lý mạng, cung cấp một số lợi ích so với các mạng truyền thống. Một mặt, các phần tử mạng có thể được đơn giản hóa mà không làm giảm hiệu suất. Mặt khác, SDN cải thiện tính linh hoạt và hiệu suất của các tác vụ mạng nhờ tập trung vào một phần tử logic duy nhất, bộ điều khiển.

Mạng do phần mềm xác định là một kiến trúc mới nổi năng động, có thể quản lý, tiết kiệm chi phí và có thể thích ứng; làm cho nó trở nên lý tưởng cho tính chất động và băng thông cao của các ứng dụng ngày nay. Các tính năng chính của SDN:

•  Mạng lập trình được: sự tách rời giữa các mặt phẳng điều khiển và chuyển tiếp cho phép lập trình trực tiếp mạng mà không cần quan tâm đến các chức năng chuyển tiếp.

•  Phát triển linh hoạt: sự tách rời đó cũng cho phép sửa đổi các luồng và chức năng mạng nhanh chóng và thích ứng.

•  Quản lý tập trung: Kiến trúc SDN dựa trên một bộ điều khiển tập trung giữ tầm nhìn toàn cầu về mạng và cũng tương tác với bằng cách thêm, xóa hoặc sửa đổi các luồng.

•  Cho phép tự động hóa lập trình thiết bị: SDN cho phép người quản trị cấu hình các chương trình tự viết (vì SDN không thuộc bất kỳ phần mềm nào) để tăng tốc các thủ tục cấu hình, tối ưu hóa và quản trị tài nguyên mạng.

•  Dựa trên các tiêu chuẩn mở: nó cho phép đơn giản hóa việc quản lý mạng vì nó không phụ thuộc vào bất kỳ nhà cung cấp, thiết bị thích ứng hoặc giao thức cụ thể nào.

**1.2 Nguyên nhân và lịch sử hình thành SDN**

Mạng máy tính rất phức tạp và khó quản lý. Các mạng có nhiều loại thiết bị, từ bộ định tuyến và bộ chuyển mạch đến tường lửa…v. Các bộ định tuyến và phần mềm điều khiển thường được độc quyền. Quản trị viên mạng cấu hình các thiết bị mạng riêng lẻ bằng cách sử dụng các giao diện cấu hình khác nhau giữa các nhà cung cấp. Các hệ thống mạng vẫn hoạt động ở cấp độ của các giao thức, cơ chế và giao diện cấu hình riêng lẻ. Phương thức hoạt động này đã làm chậm sự đổi mới, tăng độ phức tạp và chi phí hoạt động của việc vận hành một mạng lưới.

Lịch sử thành ba giai đoạn, mỗi giai đoạn có những đóng góp riêng cho lịch sử:

![](/images/software-defined-networking-sdn-anh-5.png)

Các giai đoạn lịch sử hình thành mạng

Giai đoạn 1: Các hoạt động mạng (từ những năm 1990 đến đầu năm 2000), các chức năng có thể lập trình trong mạng để cho phép lớn hơn để đổi mới.

Giai đoạn 2: Điều khiển và tách mặt phẳng dữ liệu (từ khoảng 2001 đến 2007), phát triển các giao diện mở giữa mặt phẳng điều khiển và dữ liệu.

Giai đoạn 3: API OpenFlow và hệ điều hành mạng (từ năm 2007 đến khoảng năm 2010), đại diện cho trường hợp đầu tiên của việc áp dụng rộng rãi giao diện mở và đã phát triển các cách để phân tách mặt phẳng điều khiển dữ liệu có thể mở rộng và thiết thực.

Vào năm 2000, các nhà nghiên cứu và các cơ quan tài trợ đã quan tâm đến ý tưởng thử nghiệm mạng thành công trên quy mô của cơ sở hạ tầng thử nghiệm như PlanetLab và Emulab. Các Lực lượng Đặc nhiệm Kỹ thuật Internet (IETF) bắt đầu xem xét các cách khác nhau để tách các chức năng điều khiển và chuyển tiếp trong tiêu chuẩn giao diện và đề xuất được đề cập vào năm 2004 có tên là phân tách phần tử điều khiển và chuyển tiếp của ForCES. Các nhà nghiên cứu liên ngành tại Đại Học Stanford đã tạo ra chương trình Clean Slate và tập trung vào thử nghiệm ở quy mô cục bộ dễ kiểm soát hơn. Tại dự án này đã cho ra mắt bốn nền tảng:

Cơ sở hạ tầng Internet: OpenFlow.

Internet di động: POMI 2020.

Mạng xã hội di động: Mobi Social.

Trung tâm dữ liệu: Phòng thí nghiệm Trung tâm Dữ liệu.

Trong đó OpenFlow có một bảng các quy tắc xử lý gói, trong đó mỗi quy tắc có một mẫu (khớp với các bit trong tiêu đề gói), danh sách các hành động (ví dụ: thả, chuyển tiếp ra một giao diện cụ thể, sửa đổi trường tiêu đề hoặc gửi gói tin đến bộ điều khiển), một tập hợp các bộ đếm (để theo dõi số byte và gói tin) và mức độ ưu tiên (để phân biệt giữa các quy tắc có các mẫu chồng chéo) khi nhận được một gói tin.

Các nhà nghiên cứu đã phát triển một kiến trúc mạng mà nhiệm vụ điều khiển mạng được xử lý bởi các bộ điều khiển và các bộ điều khiển đó có thể tác động tới phần cứng, bộ nhớ và các chức năng của các thiết bị định tuyến (router), chuyển mạch (switch) cho mạng lưới trở nên linh hoạt hơn, hiệu suất sử dụng cao hơn và dễ quản lý hơn.

Và thuật ngữ Software Defined Networking (SDN) đã được sử dụng lần đầu trong bài báo cáo của dự án OpenFlow tại Đại học Stanford năm 2008. SDN ban đầu có 2 đặc điểm: Một là cách xử lý lưu lượng, hai là chuyển tiếp lưu lượng mà bộ điều khiển đưa ra.

Từ ý tưởng về một mạng có thể lập trình ban đầu dần rõ ràng, OpenFlow và các nhà hệ điều hành mạng đã tạo ra cân bằng phù hợp từ tầm nhìn sang thực tế phù hợp của các ứng dụng và Chipset đã thu hút nhiều nhà cung cấp thiết bị, trung tâm dữ liệu như HP, NEC và Pronto. Vào năm 2009 danh sách các nhà đầu tư nghiên cứu ngày càng mở rộng. Và đã thu hút nhiều công ty công nghệ thông tin lớn nhất thế giới như nhà cung cấp đám mây, nhà quản lý mạng, nhà cung cấp thiết bị và các công ty dịch vụ tài chính đã tham gia vào hiệp hội ngành SDN. Open Networking Foundation được thành lập từ năm 2011 để nghiên cứu phát triển SDN và Dự án OpenDaylight.

Từ đó nhiều nền tảng bộ điều khiển khác nhau đã xuất hiện, lập trình viên đã sử dụng các nền tảng này để tạo ra nhiều ứng dụng, chẳng hạn như kiểm soát truy cập động, cân bằng tải máy chủ, ảo hóa mạng và di chuyển máy ảo.

Những thành công thương mại ban đầu, như hệ thống quản lý lưu lượng trên diện rộng của Google năm 2012 và nền tảng ảo hóa mạng của Nicira.

Ứng dụng SD\_WAN áp dụng công nghệ cho mạng diện rộng WAN.

Như CISCO đã được sử dụng rộng rãi SDN trên các trung tâm dữ liệu (64%), WAN (58%) và mạng truy cập (40%) …

VMware NSX® là giải pháp ảo hóa lớp mạng cho phép chúng ta xây dựng mô hình software-defined networking bên trong một Trung tâm dữ liệu và đang tiếp tụᴄ đầu tư ᴠào NSX như là một nền tảng ảo hóa mạng.

**1.3 Khái niệm SDN**

Mạng do phần mềm xác định là một kiến trúc mới nổi năng động, có thể quản lý, tiết kiệm chi phí và có thể thích ứng; làm cho trở nên lý tưởng do tính chất động và băng thông cao của các ứng dụng ngày nay. Kiến trúc này phân tách chức năng điều khiển mạng (Control Plane) và chức năng vận chuyển dữ liệu (Forwarding Plane/Data Plane), điều này cho phép việc điều khiển mạng có thể lập trình được dễ dàng và hạ tầng mạng vật lý độc lập với các ứng dụng và dịch vụ mạng. OpenFlow là yếu tố nền tảng để xây dựng các giải pháp SDN.

**1.4 Kiến trúc SDN**

Trong SDN có kiến trúc cơ bản chia thành ba lớp chính mà trong đó lớp Controller (Bộ điều khiển) là bộ điều khiển trung tâm bao gồm:

Lớp ứng dụng, bộ điều khiển, lớp hạ tầng

![](/images/software-defined-networking-sdn-anh-6.png)

Lớp ứng dụng SDN là các chương trình giao tiếp với bộ điều khiển SDN thông qua các giao diện lập trình ứng dụng API, cho phép lớp ứng dụng lập trình cấu hình mạng qua lớp điều khiển để tối ưu hoạt động của mạng lưới theo yêu cầu của người quản trị. Ngoài ra các ứng dụng sẽ đưa ra mô hình trực quan về mạng. Các ứng dụng này có thể bao gồm quản lý mạng, phân tích hoặc các ứng dụng kinh doanh được sử dụng để chạy các trung tâm dữ liệu lớn.

Lớp thiết bị hạ tầng bao gồm các thiết bị mạng (thiết bị vật lý hoặc ảo hóa) thực hiện việc chuyển tiếp gói tin dưới sự điều khiển của Lớp điểu khiển. Một thiết bị mạng có thể hoạt động theo sự điều khiển của nhiều controller khác nhau, điều này giúp tăng cường khả năng ảo hóa của mạng.

Bộ điều khiển Là cốt lõi của mạng được đặt ở lớp giữa là khung, là khuôn khổ mà trong đó các phần trừu tượng SDN có thể hiển thị. Bộ điều khiển cung cấp một tập hợp các API chung cho lớp ứng dụng (các API Nortbound), đồng thời triển khai một hoặc nhiều giao thức mạng để điều khiển các thiết bị mạng (giao diện API Sothbound). SDN không chỉ hỗ trợ các giao thức mạng định hướng SDN, trên thực tế, nó còn hỗ trợ các giao thức mạng truyền thống như: Open Shortest Path First (OSPF), MultiProtocol Label Switching (MLPS) hoặc Border Gateway Protocol (BGP).

Bộ điều khiển cũng có bao gồm một tập hợp các mô-đun cho phép thực hiện một tập hợp các nhiệm vụ mạng cơ bản như kiểm kê các thiết bị được kết nối, quản lý thống kê và các chức năng khác. Ngoài ra nhà cung cấp có thể thêm các chức năng mới trong lõi của bộ điều khiển theo nhu cầu, đây là một trong những điểm chính của kiến trúc SDN.

Các API Nortbound: Được sử dụng để giao tiếp bộ điều khiển với các ứng dụng đang chạy qua mạng. Ngoài ra tạo điều kiện cho sự đổi mới và cho phép điều phối và tự động hóa mạng hiệu quả. Các API Nortbound là các API quan trọng nhất trong môi trường SDN, vì phải hỗ trợ nhiều loại ứng dụng khác nhau.

Các API Sothbound: Tạo khả năng giao tiếp giữa bộ điều khiển và các phần tử mạng. API cho phép thực hiện các thay đổi động đối với các phần tử mạng để điều chỉnh theo các yêu cầu tại thời gian thực. Hơn nữa, API Sothbound cũng cho phép sự độc lập giữa các phần tử cơ bản của bộ điều khiển. Điều này là do bộ điều khiển chỉ phải lưu ý về việc gửi hướng dẫn, rằng các API thích ứng sẽ dịch và định tuyến đến phần tử mạng thích hợp.

Ngoài các thành phần cơ bản thì các chức năng mới cũng là cốt lõi của SDN

Ảo hóa các chức năng mạng (NFV) là một quá trình ảo hóa các chức năng dựa trên phần cứng như bộ cân bằng tải, tường lửa và bộ định tuyến — và đóng gói dưới dạng máy ảo (VM). Với NFV, không cần đầu tư vào phần cứng cho từng chức năng mạng riêng lẻ.

Các dịch vụ mạng và bảo mật cho phép các ứng dụng hoạt động hiệu quả và an toàn và có thể bao gồm một loạt các chức năng mạng ảo như ADC, WOC và tường lửa cũng như các khả năng bảo mật như hệ thống phát hiện xâm nhập (IDS), hệ thống bảo vệ xâm nhập (IPS), và bảo vệ từ chối dịch vụ (DDoS) phân tán.

Bộ chuyển mạch (Switch) SDN cơ bản cung cấp tất cả các chức năng điều khiển của một bộ chuyển mạch truyền thống (chẳng hạn như các giao thức định tuyến được sử dụng để xây dựng cơ sở thông tin chuyển tiếp) trong bộ điều khiển trung tâm. Chức năng trong công tắc bị hạn chế hoàn toàn đối với mặt phẳng dữ liệu.

Bộ chuyển mạch mới SDN, có các và các giao thức chuyển mạch cơ bản SDN. Người quản lý mạng có thể định cấu hình bộ điều khiển SDN để khám phá và kiểm soát các luồng lưu lượng nhất định trong khi các giao thức mạng phân tán, truyền thống tiếp tục hướng phần còn lại của lưu lượng trên mạng.

**1.5 Cơ chế hoạt động SDN**

Ban đầu, SDN chỉ tập trung vào việc tách mặt phẳng điều khiển mạng khỏi mặt phẳng dữ liệu. Mặt phẳng điều khiển đưa ra quyết định về cách các gói dữ liệu sẽ truyền qua mạng, mặt phẳng dữ liệu sẽ thực hiện việc di chuyển các gói từ nơi này sang nơi khác.

Một gói tin khi đến bộ chuyển mạch của mạng sẽ được các quy tắc được tích hợp trong phần sụn độc quyền của bộ chuyển mạch định hướng đến nơi chuyển tiếp gói. Các quy tắc xử lý gói này được gửi đến bộ chuyển mạch từ bộ điều khiển tập trung.

Các thiết bị chuyển mạch - thiết bị mặt phẳng dữ liệu - truy vấn bộ điều khiển để nhân các chỉ thị và quy tắc định hướng khi cần thiết và cung cấp cho bộ điều khiển thông tin về lưu lượng mà nó xử lý. Switch sẽ gửi một gói tin đến cùng một đích trên cùng một đường và xử lý tất cả các gói tin khác theo cùng một cách được chỉ định.

Chế độ hoạt động của SDN thường được gọi là thích ứng (adaptive) hoặc động (dynamic), trong đó có một bộ chuyển mạch đưa ra yêu cầu định tuyến tới bộ điều khiển cho gói tin chưa được định tuyến cụ thể. Quá trình này khác với các cơ chế định tuyến thích ứng trong mạng truyền thống.

Trong các mạng truyền thống, switch gửi các yêu cầu định tuyến thông qua các bộ định tuyến và thuật toán định tuyến của bộ định tuyến sẽ hoạt động dựa trên cấu trúc liên kết của mạng (topo mạng) mà không thông qua bộ điều khiển tập trung**.**

**1.6 Xu thế phát triển SDN**

SDN giải quyết một thực tế là kiến trúc tĩnh của các mạng thông thường không phù hợp với khả năng tính toán động và nhu cầu lưu trữ mà ta có ngày nay. Một số điều khiến các mạng thúc đẩy nhu cầu về một mô hình mới là:

Thay đổi mô hình lưu lượng: các ứng dụng thường truy cập vào cơ sở dữ liệu và máy chủ được phân phối theo địa lý, thông qua các đám mây công cộng và riêng tư, yêu cầu quản lý lưu lượng cực kỳ linh hoạt và truy cập băng thông theo yêu cầu.

Xu hướng 'tiêu thụ CNTT': xu hướng Mang theo thiết bị của riêng (BYOD) yêu cầu các mạng phải linh hoạt và an toàn.

Sự gia tăng của các dịch vụ đám mây: người dùng mong đợi quyền truy cập theo yêu cầu vào các ứng dụng, cơ sở hạ tầng và các tài nguyên CNTT khác.

“Dữ liệu lớn” có nghĩa là nhiều băng thông hơn: việc xử lý các bộ dữ liệu lớn ngày nay đòi hỏi quá trình xử lý song song lớn thúc đẩy nhu cầu liên tục về dung lượng bổ sung và kết nối bất kỳ.

Hạn chế của các mạng truyền thống hiện nay:       

Sự phức tạp dẫn đến ngưng trệ: việc thêm hoặc di chuyển thiết bị và thực hiện các chính sách trên toàn mạng rất phức tạp, tốn thời gian và chủ yếu là các nỗ lực thủ công có nguy cơ làm gián đoạn dịch vụ. Sự phức tạp này không khuyến khích thay đổi mạng.

Không có khả năng mở rộng: khả năng mở rộng của các mạng truyền thống không hiệu quả với các mẫu lưu lượng động trong các mạng ảo hóa. Vấn đề này thậm chí còn rõ ràng hơn trong các mạng của nhà cung cấp dịch vụ, đòi hỏi quy mô lớn các thuật toán xử lý song song và các bộ dữ liệu liên quan của nó trên toàn bộ nhóm máy tính.

Phụ thuộc vào nhà cung cấp: thiết bị của nhà cung cấp kéo dài tạo ra các chu kỳ và thiếu các tiêu chuẩn và giao diện mở, hạn chế khả năng của nhà khai thác mạng để điều chỉnh mạng phù hợp với môi trường riêng lẻ của họ.

Lợi ích SDN:

Không phụ thuộc vào sự đổi mới và phát triển chậm của phần cứng, cho phép nó được đổi mới với tốc độ của phần mềm, đặc biệt là trong mặt phẳng điều khiển.

Tối ưu hóa chi phí của cơ sở hạ tầng mạng.

Thực hiện chức năng điều khiển trong phần mềm.

Đơn giản hóa thiết bị mạng.

Cho phép sử dụng các thuật toán mạng phức tạp và tốn kém hơn.

Giảm rào cản đầu vào đối với các nhà đổi mới và nhà nghiên cứu.

Thúc đẩy sự đổi mới của các thuật toán định tuyến và sử dụng tốt hơn các khả năng mạng.

Những lợi ích này đã làm tăng sự quan tâm của các công ty lớn, những công ty đã và đang triển khai các giải pháp dựa trên SDN của riêng họ. Ví dụ: Orange đang sử dụng SDN, cụ thể là nó sử dụng việc triển khai bộ điều khiển được trình bày trong tài liệu này, ODL.

**1.7 Những quan ngại trong bảo mật SDN**

Thực tế việc bảo vệ dữ liệu theo cách thông thường đã lỗi thời. Phương pháp bảo mật đơn giản với việc triển khai tường lửa là không đủ để bảo vệ dữ liệu trong tình hình an ninh hiện nay.

Trong khi nhiều nhà khai thác đang triển khai thành công những ứng dụng bảo mật mới để chống lại các cuộc tấn công không gian mạng, thì tiêu chuẩn OpenFlow không được chỉ định để giải quyết vấn đề này, mà chấp nhận đưa ra các vùng xám nhằm tạo ra vùng không quản lý an ninh trong mạng. Việc thực hiện công tác vận hành hệ thống không tốt có thể tác động tiêu cực trên mọi kiến trúc, trong đó có nhiều thành phần mạng, bao gồm cả mặt phẳng điều khiển (control plane) và mặt phẳng dữ liệu (data plane).

Bằng cách truy cập vào control plane, tin tặc có khả năng cấu hình lại mạng và định tuyến lại các luồng dữ liệu người dùng. Do đó, các nhà khai thác tập trung phân lớp các giải pháp bảo mật từ nhiều nhà cung cấp để giảm các tác động tới mạng lưới hoặc hệ thống khi dữ liệu của một nhà cung cấp bị xâm phạm. Do đó, các phương pháp an ninh mới cần được dựa trên việc thiết lập các quy tắc - như kiểm soát truy cập và tính bí mật của dữ liệu - sử dụng các công cụ bao gồm mã hóa, xác thực và quản lý khóa.

Cần phải liên tục cảnh giác và thực hiện biện pháp an ninh năng động trên tất cả các lớp mạng để bảo đảm an toàn dữ liệu, bảo vệ mạng lưới cho dù có hay không xảy ra một vi phạm dữ liệu.

.......
