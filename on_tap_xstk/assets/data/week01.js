/* Tuần 1 — Câu hỏi nghiên cứu, dữ liệu và khẳng định */
(window.XSTK_WEEKS = window.XSTK_WEEKS || {})[1] = {
  week: 1,
  title: "Câu hỏi nghiên cứu, dữ liệu và khẳng định",
  shortTitle: "Câu hỏi nghiên cứu & dữ liệu",
  subtitle: "Đơn vị quan sát, khung dữ liệu, kiểu biến thống kê và 5 loại khẳng định.",
  docs: [
    { kind: "slide", file: "week01", page: 4, label: "week01.pdf · tr. 4–55, 70", note: "Câu hỏi nghiên cứu, đơn vị quan sát, kiểu biến, mẫu tự chọn, các loại khẳng định." },
    { kind: "gioihan", file: "gioihan", page: 2, label: "Giới hạn ôn thi · Tuần 1 (tr. 2–4)", note: "Mẫu 1.1, 1.2, 1.3." },
    { kind: "ps", file: "ps01", page: 1, label: "problem_set_01.pdf · B1–4, 8", note: "Bài ưu tiên làm tay." }
  ],
  summary: [
    { h: "Đơn vị quan sát & khung dữ liệu", body: "<p><b>1 hàng = 1 đơn vị quan sát</b> (một lượt đo, một ca, một giao dịch…), không phải một người/đối tượng nếu đối tượng được đo nhiều lần. Cột hoặc tổ hợp cột (ID) phải nhận diện duy nhất một hàng. Khung tidy: mỗi biến một cột, mỗi quan sát một hàng.</p>" },
    { h: "Kiểu biến thống kê vs kiểu lưu trữ", body: "<p><b>Phân loại</b>: danh nghĩa (mã, nhãn, giới tính) hoặc thứ bậc (học vấn, mức hài lòng). <b>Số</b>: rời rạc (đếm: số phiên) hoặc liên tục (độ trễ, khối lượng). Mã lưu bằng số nguyên <i>không</i> biến nó thành biến số định lượng. Giá trị <b>0</b> là dữ liệu thật; dấu <b>—</b> là ô thiếu.</p>" },
    { h: "5 loại khẳng định", body: "<p><b>Mô tả</b> (chỉ nói về mẫu), <b>khái quát hóa</b> (suy rộng cho tổng thể), <b>liên hệ</b> (hai biến đi kèm nhau), <b>nhân quả</b> (can thiệp làm thay đổi kết quả), <b>dự đoán</b> (giá trị tương lai / đối tượng mới). Dữ liệu quan sát tự chọn chỉ hỗ trợ mô tả và liên hệ trong mẫu.</p>" },
    { h: "Mẫu tự chọn (volunteer) & suy rộng", body: "<p>Người trả lời tự chọn vào mẫu → không đại diện cho toàn bộ tổng thể; cỡ mẫu lớn <i>không</i> sửa được thiên lệch chọn mẫu. Muốn suy rộng cần mẫu xác suất (chọn ngẫu nhiên) và dữ liệu về các đặc trưng nền để kiểm tra tính đại diện.</p>" }
  ],
  traps: [
    "Mã người dùng lưu dạng số nguyên vẫn là biến phân loại danh nghĩa — không tính trung bình mã.",
    "0 phiên ≠ ô thiếu: 0 là quan sát thật, dấu — là chưa có dữ liệu.",
    "Đơn vị quan sát là dòng dữ liệu, không mặc định là người: 40 người × 14 lượt đo = 560 hàng.",
    "Tương quan / hồi quy trên dữ liệu quan sát không chứng minh nhân quả; biến nhiễu chưa đo (hoàn cảnh gia đình…) làm sai lệch so sánh.",
    "Mẫu tự nguyện không cho phép khái quát hóa cho tổng thể, dù mẫu lớn."
  ],
  samples: [
    {
      id: "mau-1.1",
      title: "Mẫu 1.1 · Dạng 1 — Khung dữ liệu cho nhiều lượt đo",
      source: { file: "gioihan", page: 2, text: "Giới hạn ôn thi · tr. 2–3" },
      stem: "<p>Một nhóm đo thời gian phản xạ của 40 người. Theo kế hoạch, mỗi người thực hiện 5 lượt ở từng mức 20, 24 và 28 °C. Dữ liệu thực có đủ 5 lượt ở mỗi mức 20 và 24 °C, nhưng ở 28 °C mỗi người chỉ có 4 lượt đo.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Đề xuất cấu trúc một khung dữ liệu trong đó mỗi hàng là một lượt đo thực có: nêu tên và ý nghĩa của các cột cần thiết, chỉ ra cột hoặc tổ hợp cột nhận diện duy nhất một lượt đo. Phân biệt một lượt đo với một người tham gia. Không cần điền các giá trị thời gian phản xạ chưa được cung cấp.</p>",
          hint: [
            "Mỗi hàng là một lượt đo → mỗi người sẽ xuất hiện ở nhiều hàng.",
            "Cần 3 cột định danh: người, mức nhiệt độ, thứ tự lượt đo (trong cùng mức nhiệt); thêm 1 cột giá trị đo.",
            "Khóa nhận diện duy nhất = tổ hợp (người, nhiệt độ, lượt)."
          ],
          solution: "<p>Khung dữ liệu (dạng dài):</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Cột</th><th>Ý nghĩa</th><th>Ví dụ</th></tr></thead><tbody>" +
            "<tr><td><code>nguoi</code></td><td>Mã người tham gia (1–40)</td><td>17</td></tr>" +
            "<tr><td><code>nhiet_do</code></td><td>Mức nhiệt (°C): 20, 24 hoặc 28</td><td>24</td></tr>" +
            "<tr><td><code>luot</code></td><td>Thứ tự lượt đo trong cùng mức nhiệt (20, 24 °C: 1–5; 28 °C: 1–4)</td><td>3</td></tr>" +
            "<tr><td><code>thoi_gian_px</code></td><td>Thời gian phản xạ đo được (ms)</td><td>…</td></tr></tbody></table></div>" +
            "<p><b>Khóa duy nhất:</b> tổ hợp (<code>nguoi</code>, <code>nhiet_do</code>, <code>luot</code>). Một hàng là <b>một lượt đo</b>; một người tham gia tương ứng với <b>nhiều hàng</b>: $5+5+4=14$ hàng mỗi người.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính số hàng của khung dữ liệu ở ý a. Nếu lập bảng tóm tắt có một hàng cho mỗi cặp (người tham gia, mức nhiệt độ), bảng đó có bao nhiêu hàng?</p>",
          hint: ["Mỗi người có 5 + 5 + 4 = 14 lượt đo thực có.", "Bảng tóm tắt (người, nhiệt độ): mỗi người có đúng 3 mức nhiệt."],
          solution: "<p>Số hàng khung dữ liệu dài: $40 \\times (5+5+4) = 40 \\times 14 = \\mathbf{560}$ hàng.</p><p>Bảng tóm tắt một hàng mỗi cặp (người, mức nhiệt): $40 \\times 3 = \\mathbf{120}$ hàng.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Mô tả cách tính một giá trị thời gian phản xạ trung bình cho mỗi người sao cho ba mức nhiệt độ có trọng số bằng nhau. So sánh với cách lấy trung bình trực tiếp tất cả các lượt đo thực có của người đó.</p>",
          hint: [
            "Tính trung bình riêng cho từng mức nhiệt độ (20, 24, 28 °C).",
            "Lấy trung bình cộng của ba trung bình mức = mỗi mức có trọng số 1/3.",
            "So sánh trọng số: cách trực tiếp cho 28 °C trọng số 4/14 < 1/3."
          ],
          solution: "<p>Gọi $\\bar{x}_{20},\\bar{x}_{24},\\bar{x}_{28}$ lần lượt là trung bình của các lượt đo tại mỗi mức nhiệt. Trung bình <b>trọng số bằng nhau</b>:</p><p>$$\\bar{x}_{\\text{cân}} = \\frac{\\bar{x}_{20}+\\bar{x}_{24}+\\bar{x}_{28}}{3}.$$</p>" +
            "<p>Cách lấy trung bình trực tiếp trên 14 lượt thực có: $\\bar{x}_{\\text{trực tiếp}} = \\frac{5\\bar{x}_{20}+5\\bar{x}_{24}+4\\bar{x}_{28}}{14}$, tức mức 28 °C chỉ có trọng số $4/14 = 0{,}286$ thay vì $1/3 \\approx 0{,}333$. Hai cách chỉ bằng nhau nếu $\\bar{x}_{28}$ trùng với trung bình chung; nói chung <b>khác nhau</b>.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Hai cách tính có thể khác nhau vì đâu?</p>",
          options: ["Nhiệt độ được lưu bằng số.", "Mỗi người có cùng số mức nhiệt.", "Số lượt ở ba mức khác nhau."],
          answer: 2,
          why: "Cách trọng số bằng nhau cho mỗi mức nhiệt trọng số $1/3$, còn trung bình trực tiếp cho mức 28 °C trọng số $4/14$ vì mức này chỉ có 4 lượt so với 5 lượt ở hai mức kia. Khác nhau chỉ vì <b>số lượt ở ba mức không bằng nhau</b>.",
          notes: ["Kiểu lưu trữ (số) của biến nhiệt độ không ảnh hưởng tới trọng số.", "Mọi người đều có đủ 3 mức nhiệt — đây là điểm giống nhau, không phải nguyên nhân gây khác biệt.", "Đúng: 5, 5, 4 lượt → trọng số trực tiếp là 5/14, 5/14, 4/14."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Bảng gốc <code>df</code> có một hàng cho mỗi lượt đo thực có và năm cột. Dòng sau cho kết quả nào?</p><pre><code>df.shape</code></pre>",
          options: ["(120, 5)", "(560, 5)", "(40, 5)", "(600, 5)"],
          answer: 1,
          why: "<code>df.shape</code> trả về (số hàng, số cột). Số hàng bằng tổng số lượt đo thực có: $40(5+5+4)=560$; đề cho biết bảng có 5 cột → (560, 5).",
          notes: ["(120, 5) là kích thước bảng tóm tắt (người, nhiệt độ) chứ không phải bảng gốc.", "Đúng: 560 hàng thực có × 5 cột.", "40 là số người, không phải số hàng.", "600 = 40 × 15 là số lượt theo <i>kế hoạch</i>, nhưng thực tế thiếu 40 lượt ở 28 °C."]
        }
      ]
    },
    {
      id: "mau-1.2",
      title: "Mẫu 1.2 · Dạng 2 — Kiểu biến và ô thiếu",
      source: { file: "gioihan", page: 3, text: "Giới hạn ôn thi · tr. 3–4" },
      stem: "<p>Một ứng dụng lưu mã người dùng, gói dịch vụ, số phiên, độ trễ trung bình và trạng thái gia hạn. Bảng là trích đoạn của tháng 11.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Mã</th><th>Gói</th><th>Số phiên</th><th>Độ trễ (ms)</th><th>Gia hạn</th></tr></thead><tbody><tr><td>101</td><td>free</td><td>3</td><td>120</td><td>có</td></tr><tr><td>102</td><td>pro</td><td>8</td><td>80</td><td>có</td></tr><tr><td>103</td><td>pro</td><td>0</td><td>—</td><td>không</td></tr><tr><td>104</td><td>free</td><td>1</td><td>150</td><td>không</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Phân loại từng biến trong năm cột theo ý nghĩa thống kê (phân loại hoặc số; với biến phân loại, nêu danh nghĩa/thứ bậc; với biến số, nêu rời rạc/liên tục). Giải thích sự khác nhau giữa số 0 ở cột số phiên và dấu thiếu ở cột độ trễ.</p>",
          hint: ["Hỏi: giá trị của biến là <i>nhãn để phân biệt</i> hay <i>con số đo được</i>?", "Mã người dùng lưu bằng số nhưng chỉ là nhãn định danh.", "0 phiên là một giá trị đo thật; dấu — nghĩa là không có dữ liệu."],
          solution: "<div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Biến</th><th>Loại thống kê</th><th>Giải thích</th></tr></thead><tbody>" +
            "<tr><td>Mã</td><td>Phân loại — danh nghĩa</td><td>Chỉ là nhãn định danh người dùng, dù được lưu bằng số nguyên.</td></tr>" +
            "<tr><td>Gói</td><td>Phân loại — danh nghĩa</td><td>Hai nhóm free / pro, không thứ tự.</td></tr>" +
            "<tr><td>Số phiên</td><td>Số — rời rạc</td><td>Đếm số lần, giá trị nguyên không âm.</td></tr>" +
            "<tr><td>Độ trễ</td><td>Số — liên tục</td><td>Thời gian đo bằng ms, có thể nhận mọi giá trị thực.</td></tr>" +
            "<tr><td>Gia hạn</td><td>Phân loại — danh nghĩa (nhị phân)</td><td>có / không.</td></tr></tbody></table></div>" +
            "<p><b>0 phiên</b> là một giá trị quan sát thật (người dùng không mở phiên nào) nên đi vào mọi phép tính. <b>Dấu —</b> ở cột độ trễ là <b>ô thiếu</b> (không ghi nhận được dữ liệu), không phải độ trễ bằng 0; phải xử lý riêng (loại hàng hoặc điền khuyết có lập luận).</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Trong bảng đã cho, tính tỷ lệ gia hạn riêng cho mỗi gói. Tính số phiên trung bình của người dùng pro trước và sau khi loại mọi hàng có ô thiếu.</p>",
          hint: ["free: hàng 101 (có), 104 (không); pro: hàng 102 (có), 103 (không).", "Trước khi loại: trung bình (8 + 0)/2. Sau khi loại hàng 103: chỉ còn 8."],
          solution: "<p><b>Tỷ lệ gia hạn (mẫu số = số người dùng của từng gói):</b></p><ul><li>free: $1/2 = 50\\%$ (101 có, 104 không).</li><li>pro: $1/2 = 50\\%$ (102 có, 103 không).</li></ul>" +
            "<p><b>Số phiên trung bình của pro:</b> trước khi loại hàng thiếu: $(8+0)/2 = 4$ phiên; sau khi loại hàng 103 (độ trễ thiếu): $8/1 = 8$ phiên.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Nếu dùng bảng sau khi loại hàng thiếu để mô tả toàn bộ người dùng pro, loại người dùng nào có thể bị bỏ sót? Dựa vào hàng bị loại trong bảng để giải thích.</p>",
          hint: ["Hàng bị loại là 103: pro, 0 phiên, độ trễ thiếu, không gia hạn.", "Người có độ trễ thiếu có thể chính là người ít/không hoạt động."],
          solution: "<p>Hàng bị loại là <b>người dùng pro mã 103</b>: có 0 phiên, độ trễ thiếu và không gia hạn. Vì vậy sau khi loại hàng thiếu, nhóm pro còn lại chỉ gồm người <b>có hoạt động và ghi được độ trễ</b> — những người <b>không hoạt động / không phát sinh dữ liệu độ trễ</b> (và có thể không gia hạn) bị bỏ sót. Mô tả trên bảng đã lọc vì thế không đại diện cho toàn bộ người dùng pro: trung bình phiên bị kéo lên (8 thay vì 4), tỷ lệ gia hạn cũng bị lệch.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Nếu đổi mã 101–104 thành A–D, kết quả nào thay đổi?</p>",
          options: ["Số người dùng pro.", "Tỷ lệ gia hạn.", "Giá trị trung bình số học của cột mã không còn tính được."],
          answer: 2,
          why: "Mã người dùng là biến <b>định danh</b>, không mang ý nghĩa số. Đổi sang chữ chỉ làm phép tính trung bình cộng trên cột mã không thực hiện được (vốn cũng vô nghĩa), còn số người dùng pro và tỷ lệ gia hạn không đổi.",
          notes: ["Số người dùng pro đếm theo giá trị 'pro' — không liên quan nhãn mã.", "Tỷ lệ gia hạn phụ thuộc cột Gia hạn và gói.", "Đúng: 'mean' của cột ký tự không tính được; trung bình một mã định danh vốn đã vô nghĩa."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>df</code> là bảng bốn người dùng trong đề, cột mã người dùng được lưu bằng số nguyên. Kết quả sau cho biết điều gì?</p><pre><code>df.dtypes</code></pre>",
          options: [
            "Kiểu lưu trữ của từng cột; vai trò thống kê của mã cần suy từ mô tả biến.",
            "Trung bình mã là đặc trưng số của người dùng.",
            "Mã người dùng tự động là biến thứ bậc.",
            "Số giá trị phân biệt mỗi cột."
          ],
          answer: 0,
          why: "<code>df.dtypes</code> chỉ cho biết kiểu lưu trữ trên máy (int64, object…). Nó không nói mã định danh là biến định lượng hay thứ bậc — vai trò thống kê phải suy từ ý nghĩa của biến.",
          notes: ["Đúng: kiểu lưu trữ ≠ kiểu biến thống kê.", "Kiểu int không biến mã định danh thành đại lượng định lượng.", "Không có thông tin thứ tự nào từ dtype.", "Số giá trị phân biệt dùng <code>nunique()</code>, không phải <code>dtypes</code>."]
        }
      ]
    },
    {
      id: "mau-1.3",
      title: "Mẫu 1.3 · Dạng 3 — Bảng tự nguyện và khẳng định",
      source: { file: "gioihan", page: 4, text: "Giới hạn ôn thi · tr. 4" },
      stem: "<p>Một trường thu dữ liệu tự nguyện về tự học và GPA.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Giờ tự học mỗi tuần</th><th>Số sinh viên</th><th>GPA trung bình</th></tr></thead><tbody><tr><td>Dưới 8</td><td>80</td><td>2,7</td></tr><tr><td>Từ 8 đến 15</td><td>100</td><td>3,0</td></tr><tr><td>Trên 15</td><td>60</td><td>3,2</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính GPA trung bình của toàn bộ người trả lời theo đúng trọng số.</p>",
          hint: ["Trọng số là số sinh viên của từng nhóm; tổng = 240.", "Trung bình = Σ(số SV × GPA nhóm) / 240."],
          solution: "<p>Tổng số người trả lời: $80+100+60 = 240$.</p><p>$$\\bar{y} = \\frac{80(2{,}7) + 100(3{,}0) + 60(3{,}2)}{240} = \\frac{216 + 300 + 192}{240} = \\frac{708}{240} = \\mathbf{2{,}95}.$$</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Dựa vào bảng, viết một khẳng định mô tả về người trả lời, một khẳng định liên hệ giữa thời gian tự học và GPA, và một câu hỏi dự đoán GPA cho một sinh viên mới.</p>",
          hint: ["Mô tả: chỉ nói về 240 người trả lời (vd: GPA trung bình 2,95).", "Liên hệ: so sánh GPA trung bình giữa các nhóm giờ tự học.", "Dự đoán: một sinh viên mới với số giờ tự học cụ thể."],
          solution: "<ul><li><b>Mô tả:</b> Trong 240 người trả lời, GPA trung bình là 2,95; nhóm tự học trên 15 giờ/tuần có GPA trung bình cao nhất (3,2).</li>" +
            "<li><b>Liên hệ:</b> Trong mẫu, nhóm tự học nhiều giờ hơn có GPA trung bình cao hơn (2,7 → 3,0 → 3,2) — quan hệ dương giữa giờ tự học và GPA; chưa nói gì về nhân quả.</li>" +
            "<li><b>Dự đoán:</b> Một sinh viên mới tự học 10 giờ/tuần được <i>dự đoán</i> GPA khoảng 3,0 (kèm cảnh báo: dự đoán cho cá nhân có sai số, không phải giá trị chắc chắn).</li></ul>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Nêu loại dữ liệu cần bổ sung để có cơ sở suy rộng kết quả về GPA ra toàn trường. Giải thích vì sao bảng tự nguyện hiện có chưa đủ.</p>",
          hint: ["Cần mẫu chọn theo xác suất từ danh sách toàn trường.", "Cần thông tin đặc trưng nền (năm học, ngành, GPA trước) để so sánh người trả lời với người không trả lời."],
          solution: "<p>Cần bổ sung: <b>mẫu xác suất đại diện</b> — chọn ngẫu nhiên sinh viên từ danh sách toàn trường (SRS hoặc phân tầng theo năm/ngành), kèm <b>đặc trưng nền</b> của cả người trả lời và người không trả lời (năm học, ngành, GPA học kỳ trước, thời gian tự học…) để đánh giá độ đại diện.</p><p>Bảng hiện có chưa đủ vì là dữ liệu <b>tự nguyện</b> (volunteer sample): người trả lời tự chọn, có thể khác hệ thống các đặc trưng liên quan đến GPA; người không trả lời không được quan sát nên thiên lệch chọn mẫu không thể đo hay sửa bằng cách tăng cỡ mẫu. Kết quả chỉ mô tả đúng 240 người trả lời.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Kết luận nào được bảng hỗ trợ trực tiếp?</p>",
          options: [
            "Mỗi sinh viên tăng giờ tự học đều tăng GPA.",
            "Trong số người trả lời, GPA trung bình tăng qua ba nhóm.",
            "GPA của người mới ở nhóm giữa chắc chắn bằng 3,0."
          ],
          answer: 1,
          why: "Bảng cho giá trị trung bình GPA của ba nhóm trong số người trả lời: 2,7 < 3,0 < 3,2 — đúng là 'GPA trung bình tăng qua ba nhóm'.",
          notes: ["Khẳng định nhân quả cho từng cá nhân — dữ liệu quan sát không chứng minh.", "'Chắc chắn bằng 3,0' cho một người cụ thể — chỉ là trung bình nhóm.", "Đúng: đây là mô tả dữ liệu người trả lời (mẫu)."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Với <code>df</code> là chính bảng ba nhóm trong đề, kết quả dưới đây cho phép kết luận gì?</p><pre><code>df.head()</code></pre>",
          options: [
            "Xem được GPA cá nhân của năm sinh viên đầu tiên.",
            "Xem được các hàng tóm tắt nhưng không xác định được cơ chế tuyển sinh viên.",
            "Xem được biến nhiễu bị bỏ sót ở từng cá nhân.",
            "Kiểm tra được mẫu có ngẫu nhiên hay không."
          ],
          answer: 1,
          why: "<code>df</code> là bảng tóm tắt 3 nhóm (ít hơn 5 hàng nên <code>head()</code> in cả bảng). Nó cho thấy các hàng tóm tắt (nhóm, số SV, GPA trung bình), không có dữ liệu cá nhân và không cho biết mẫu được tuyển theo cơ chế nào → không kiểm tra được tính ngẫu nhiên hay biến nhiễu.",
          notes: ["Bảng chỉ có 3 hàng tóm tắt theo nhóm — không có GPA từng người.", "Đúng: chỉ thấy hàng tóm tắt, không thấy cơ chế chọn mẫu.", "Biến nhiễu cá nhân không nằm trong bảng tóm tắt.", "<code>head()</code> không phải công cụ kiểm tra tính ngẫu nhiên."]
        }
      ]
    }
  ],
  extras: [
    {
      id: "extra-1.1",
      title: "Luyện thêm 1.1 · Ghép bảng 1–nhiều & mẫu tự chọn",
      source: { file: "gk2", page: 3, text: "Đề mẫu 903 · Câu 1 · tr. 9" },
      stem: "<p>Bảng <code>sinh_vien</code> có 1 hàng mỗi sinh viên (mã SV, năm học, GPA). Bảng <code>hoc_phan</code> ghi mỗi lần đăng ký học phần (mã SV, mã HP, điểm). Một sinh viên có thể học nhiều học phần. Một cuộc khảo sát khác chỉ gửi phiếu qua email nội bộ công ty tới nhân viên có email và nhận được 150 phiếu.</p>",
      parts: [
        {
          label: "a", kind: "mc",
          prompt: "<p>Sau khi ghép (inner join) hai bảng <code>sinh_vien</code> và <code>hoc_phan</code> theo mã SV, mỗi hàng của bảng kết quả là gì?</p>",
          options: ["Một sinh viên.", "Một cặp sinh viên–học phần (một lượt đăng ký).", "Một học phần.", "Một lớp học phần."],
          answer: 1,
          why: "Quan hệ 1–nhiều: một sinh viên có nhiều đăng ký, mỗi đăng ký ứng với một học phần. Sau join, mỗi hàng là một <b>cặp (sinh viên, học phần)</b> — tức một lượt đăng ký; sinh viên có $k$ đăng ký xuất hiện ở $k$ hàng.",
          notes: ["Sai: một sinh viên có thể lặp nhiều hàng.", "Đúng: hàng = lượt đăng ký (cặp SV–HP).", "Mỗi học phần được nhiều sinh viên học nên không phải 1 hàng/học phần.", "Bảng không có thông tin lớp/lịch học."]
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Giả sử có 6 sinh viên, tổng 14 lượt đăng ký học phần, trong đó 2 sinh viên chưa đăng ký học phần nào. Bảng sau inner join có bao nhiêu hàng? Muốn giữ cả 2 sinh viên chưa đăng ký thì dùng phép ghép nào và bảng có bao nhiêu hàng?</p>",
          hint: ["Inner join chỉ giữ các cặp khớp ở cả hai bảng.", "Left join giữ mọi hàng của bảng bên trái (sinh viên), phần thiếu điền NaN."],
          solution: "<p>Inner join chỉ giữ các lượt đăng ký khớp: <b>14 hàng</b> (2 sinh viên chưa đăng ký bị loại vì không có hàng khớp).</p><p>Dùng <b>left join</b> (giữ mọi sinh viên) → $14 + 2 = \\mathbf{16}$ hàng, trong đó 2 hàng của sinh viên chưa đăng ký có các cột học phần bằng <code>NaN</code>.</p>"
        },
        {
          label: "c", kind: "mc",
          prompt: "<p>Với khảo sát chỉ gửi qua email nội bộ công ty và không có thông tin nào khác về tính đại diện, dữ liệu cho phép kết luận về đối tượng nào?</p>",
          options: [
            "Nguyên nhân dẫn đến kết quả đã quan sát.",
            "Quan điểm của toàn bộ lao động thời vụ ngoài hệ thống email.",
            "Không kết luận được gì, vì mẫu không đại diện.",
            "Phản hồi của người có email và trả lời khảo sát."
          ],
          answer: 3,
          why: "Mẫu chỉ gồm những người <b>có email nội bộ</b> và <b>tự nguyện trả lời</b>. Dữ liệu mô tả được đúng nhóm đó; không suy rộng cho lao động ngoài hệ thống, càng không nói về nguyên nhân. Cần phân biệt 'không suy rộng được' với 'không kết luận được gì' — vẫn mô tả được người trả lời.",
          notes: ["Không có thiết kế nhân quả/ngẫu nhiên nào để nói nguyên nhân.", "Lao động thời vụ ngoài hệ thống email không nằm trong khung chọn mẫu.", "Quá mạnh: dữ liệu vẫn mô tả được nhóm người trả lời.", "Đúng: đối tượng đúng là người có email và trả lời khảo sát."]
        }
      ]
    },
    {
      id: "extra-1.2",
      title: "Luyện thêm 1.2 · Sắp xếp riêng hai cột & bẫy nhân quả",
      source: { file: "gk2", page: 5, text: "Đề mẫu 902 · Câu 1 · tr. 5 (và 901 · Câu 4)" },
      stem: "<p>Một nhóm nghiên cứu ghi <code>gio_lam_them</code> (giờ/tuần) và <code>diem_tb</code> của 60 sinh viên; biến <code>hoan_canh_gia_dinh</code> (thu nhập hộ, trình độ bố mẹ) <b>chưa được đo</b>. Một báo cáo đã sắp xếp riêng từng cột tăng dần rồi đặt cạnh nhau để phân tích.</p>",
      parts: [
        {
          label: "a", kind: "mc",
          prompt: "<p>Việc sắp xếp riêng từng cột rồi đặt cạnh nhau gây vấn đề gì?</p>",
          options: [
            "Đặt lại tên cột cho rõ là đủ để phân tích đúng.",
            "Thêm dữ liệu cùng dạng sẽ khắc phục được vấn đề này.",
            "Sắp xếp riêng luôn giữ nguyên mọi cặp dữ liệu.",
            "Quan hệ giữa các biến của cùng một đơn vị có thể bị phá."
          ],
          answer: 3,
          why: "Mỗi hàng phải là một sinh viên với cặp (giờ làm thêm, điểm TB) của chính em đó. Sắp xếp riêng từng cột làm cặp giá trị trên cùng hàng không còn thuộc cùng một sinh viên → quan hệ giữa hai biến bị phá, mọi phân tích tương quan/hồi quy sau đó vô nghĩa.",
          notes: ["Tên cột không sửa được việc ghép sai quan sát.", "Thêm dữ liệu cùng dạng không khôi phục liên kết đúng.", "Ngược lại: sắp xếp riêng thường làm đứt cặp dữ liệu.", "Đúng: mất liên kết trong cùng đơn vị quan sát."]
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Báo cáo viết: “Giờ làm thêm có hệ số hồi quy 0,3 với điểm TB, vậy tăng giờ làm thêm sẽ làm tăng điểm TB.” Chỉ ra hai vấn đề của lập luận và nêu cách xử lý phù hợp hơn.</p>",
          hint: ["Hệ số hồi quy mô tả liên hệ trong mô hình đã fit, không tự động là tác động nhân quả.", "Biến nhiễu chưa đo: hoàn cảnh gia đình ảnh hưởng cả giờ làm thêm lẫn điểm.", "Cách xử lý: thiết kế ngẫu nhiên hóa hoặc giả định ignorability sau khi điều chỉnh đủ biến."],
          solution: "<p><b>Vấn đề 1 — diễn giải nhân quả:</b> hệ số 0,3 chỉ mô tả liên hệ thống kê trong mô hình hồi quy đã fit trên dữ liệu quan sát; dữ liệu quan sát không tự động cho phép kết luận 'tăng giờ làm thêm làm tăng điểm'. Cần giả định không có nhiễu (ignorability) và mô hình đúng.</p><p><b>Vấn đề 2 — biến gây nhiễu:</b> hoàn cảnh gia đình chưa được đo có thể tác động đồng thời đến giờ làm thêm (hoàn cảnh khó phải đi làm) và điểm TB (điều kiện học tập) → hệ số bị lẫn, không phải tác động nhân quả.</p><p><b>Xử lý phù hợp hơn:</b> thử nghiệm ngẫu nhiên hóa mức giờ làm thêm (nếu khả thi), hoặc đo đủ biến nền và điều chỉnh trong mô hình, đồng thời phát biểu kết quả là 'liên hệ theo các giả định đã nêu'. Luôn phân biệt khẳng định mô tả/liên hệ với khẳng định nhân quả.</p>"
        }
      ]
    }
  ]
};
