/* Tuần 3 — Thiết kế, diễn giải biểu đồ và điều kiện hóa */
(window.XSTK_WEEKS = window.XSTK_WEEKS || {})[3] = {
  week: 3,
  title: "Thiết kế, diễn giải biểu đồ và điều kiện hóa",
  shortTitle: "Biểu đồ, điều kiện hóa & Simpson",
  subtitle: "Ngữ pháp đồ họa (plotnine), đặc tả biểu đồ, cắt trục, tỷ lệ theo tầng và nghịch lý Simpson.",
  docs: [
    { kind: "slide", file: "week03", page: 8, label: "week03_plotnine.pdf · tr. 8–75", note: "Ngữ pháp đồ họa, aes, geom, facet, thang đo, biểu đồ điều kiện hóa." },
    { kind: "gioihan", file: "gioihan", page: 8, label: "Giới hạn ôn thi · Tuần 3 (tr. 8–10)", note: "Mẫu 3.1, 3.2, 3.3." },
    { kind: "ps", file: "ps03", page: 1, label: "problem_set_03.pdf · B1, 2, 5", note: "Bài ưu tiên làm tay." }
  ],
  summary: [
    { h: "Ngữ pháp đồ họa (plotnine / ggplot)", body: "<p>Một biểu đồ = <b>dữ liệu</b> + <b>aes</b> (ánh xạ biến → trục, màu, ký hiệu, <code>group</code>) + <b>geom</b> + <b>facet</b> + <b>labs</b>. Thuộc tính cố định đặt <i>ngoài</i> <code>aes()</code>; ánh xạ theo biến đặt <i>trong</i> <code>aes()</code>. Đường theo thời gian cho từng cảm biến cần <code>aes(group = \"sensor_id\")</code>.</p>" },
    { h: "Chọn biểu đồ & đặc tả", body: "<p>Biểu đồ cột (bar) cho đếm/tỷ lệ — trục giá trị phải bắt đầu từ 0. Biểu đồ điểm (dot plot) hoặc boxplot khi cần so sánh vị trí và độ phân tán giữa các nhóm. Biểu đồ phân tán cho hai biến số. Đường (line) chỉ dùng khi trục hoành có thứ tự liên tục. Đặc tả bằng chữ gồm: biến + đơn vị mỗi trục, ký hiệu/màu phân biệt nhóm, chú giải, tọa độ các điểm, chú thích chính.</p>" },
    { h: "Cắt trục & so sánh trực quan", body: "<p>Đặt <code>ylim(h, …)</code> với $h$ gần đỉnh cột làm chiều cao <i>nhìn thấy</i> là $y_i - h$ thay vì $y_i$. Tỷ số phần nhìn thấy $= (y_2-h)/(y_1-h)$ → phóng đại sai lệch khi $h$ lớn. Biểu đồ cột đúng quy tắc: trục tung bắt đầu từ 0.</p>" },
    { h: "Điều kiện hóa & nghịch lý Simpson", body: "<p>Tỷ lệ trong nhóm X = (số thỏa X) / (tổng của X). Tỷ lệ thô = bình quân gia quyền của tỷ lệ từng tầng; khi cơ cấu tầng giữa hai nhóm khác nhau, tỷ lệ thô có thể đảo chiều so với so sánh trong từng tầng (Simpson). Chuẩn hóa: dùng chung một cơ cấu tầng (cùng trọng số) rồi cộng tỷ lệ tầng × trọng số.</p>" },
    { h: "Đọc mã Python", body: "<p><code>df.query(\"…\")</code> <b>lọc hàng</b> trước khi nhóm; <code>groupby(...).size()</code> đếm hàng theo nhóm; <code>groupby(...)[\"x\"].mean()</code> tính tỷ lệ (với biến 0/1) theo nhóm. <code>facet_wrap(\"~ nhom\", ncol = 4)</code> xếp 13 mức vào $\\lceil 13/4\\rceil = 4$ hàng ô; <code>scales = \"free_y\"</code> cho mỗi ô một thang y riêng.</p>" }
  ],
  traps: [
    "Cắt trục tung không đổi dữ liệu nhưng đổi chiều cao <i>nhìn thấy</i>: tỷ số phần cột = (giá trị − đáy trục), không phải tỷ số giá trị.",
    "Tỷ lệ gian lận theo (vùng, thiết bị) phải chia cho tổng giao dịch của <b>cặp đó</b>, không chia cho tổng của cả vùng.",
    "Lọc bỏ giao dịch hợp lệ trước khi nhóm làm mất mẫu số: chỉ còn đếm được số vụ gian lận, không tính được tỷ lệ.",
    "Không nối các điểm theo thứ tự nhập dữ liệu khi đó không phải quá trình liên tục theo trục x.",
    "Biến phân loại đổi tỷ lệ thô: cơ cấu tầng khác nhau giữa hai nhóm → so sánh gộp có thể ngược với so sánh từng tầng.",
    "facet với scales=\"free_y\": cột cao bằng nhau ở hai ô không có nghĩa giá trị bằng nhau — phải đọc thang y từng ô.",
    "facet_wrap 13 mức, ncol=4 → 4 hàng (hàng cuối chỉ 1 ô), không phải 13 hàng hay 4 cột × 13."
  ],
  samples: [
    {
      id: "mau-3.1",
      title: "Mẫu 3.1 · Dạng 1 — Cắt trục tung và mức tăng",
      source: { file: "gioihan", page: 8, text: "Giới hạn ôn thi · tr. 8" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Doanh thu hai năm là 98 và 102 tỷ đồng. Báo cáo dùng biểu đồ cột có đáy ở 97 tỷ.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính phần trăm tăng doanh thu từ năm thứ nhất sang năm thứ hai và tỷ số chiều cao phần cột nhìn thấy của năm thứ hai so với năm thứ nhất khi trục tung bắt đầu tại 97 tỷ đồng.</p>",
          hint: [
            "Phần trăm tăng = (mới − cũ) / cũ × 100%.",
            "Chiều cao nhìn thấy = giá trị − đáy trục: năm 1 là 98 − 97, năm 2 là 102 − 97.",
            "Lập tỷ số hai chiều cao nhìn thấy rồi so với 4/98."
          ],
          solution: "<p>Mức tăng thật: $102 - 98 = 4$ tỷ đồng, tức</p><p>$$\\frac{102-98}{98} = \\frac{4}{98} = \\frac{2}{49} \\approx 4{,}08\\%.$$</p><p>Với đáy trục 97: chiều cao nhìn thấy năm 1 là $98-97 = 1$, năm 2 là $102-97 = 5$ → tỷ số $5/1 = \\mathbf{5}$ lần.</p><p>Trong khi dữ liệu chỉ tăng khoảng 4,08%, biểu đồ trông như tăng gấp 5 lần.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Mô tả đặc tả biểu đồ cột đúng bằng giấy bút: nêu biến trên mỗi trục, đơn vị, giới hạn dưới của trục tung, chiều cao hai cột và một câu chú thích về mức tăng doanh thu. Có thể vẽ phác thay cho mô tả nếu thể hiện đủ các thành phần.</p>",
          hint: [
            "Trục hoành: năm (phân loại); trục tung: doanh thu, đơn vị tỷ đồng.",
            "Đáy trục tung phải là 0; chiều cao hai cột bằng đúng giá trị 98 và 102.",
            "Chú thích nêu mức tăng tuyệt đối và tương đối.",
            "Ghi nhãn trục, tiêu đề và chú giải."
          ],
          solution: "<p><b>Đặc tả biểu đồ cột đúng:</b></p><ul><li><b>Trục hoành:</b> Năm (biến phân loại: Năm 1, Năm 2).</li><li><b>Trục tung:</b> Doanh thu (tỷ đồng), bắt đầu từ <b>0</b>, thang tuyến tính.</li><li><b>Cột:</b> Năm 1 cao 98 (tỷ đồng), Năm 2 cao 102 (tỷ đồng) — đúng tỷ lệ 98 : 102.</li><li><b>Nhãn dữ liệu / chú thích:</b> “Doanh thu tăng 4 tỷ đồng (+4,08%) so với năm trước”.</li><li><b>Tiêu đề & nguồn:</b> “Doanh thu theo năm (tỷ đồng)”; ghi nguồn dữ liệu.</li></ul>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Tìm giá trị $h < 98$ (tỷ đồng) làm giới hạn dưới của trục tung sao cho phần cột nhìn thấy của năm thứ hai cao gấp ba phần cột nhìn thấy của năm thứ nhất, giữ nguyên số liệu.</p>",
          hint: [
            "Chiều cao nhìn thấy lần lượt: $98 - h$ và $102 - h$.",
            "Giải phương trình $102 - h = 3(98 - h)$.",
            "Kiểm tra $h < 98$."
          ],
          solution: "<p>Yêu cầu $\\dfrac{102-h}{98-h} = 3$ với $h<98$:</p><p>$$102 - h = 294 - 3h \\iff 2h = 192 \\iff h = \\mathbf{96}.$$</p><p>Kiểm tra: chiều cao nhìn thấy là $98-96 = 2$ và $102-96 = 6$ → $6/2 = 3$. Vậy đáy trục $h = 96$ tỷ đồng.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Điều nào giải thích sự phóng đại?</p>",
          options: ["Cắt trục thay đổi phần chiều cao dùng làm mẫu số.", "Đổi tỷ đồng sang triệu đồng luôn khắc phục được.", "Dữ liệu đã tăng gấp ba."],
          answer: 0,
          why: "Khi đáy trục là $h$, chiều cao nhìn thấy là $y-h$, nên tỷ số hiển thị là $(102-h)/(98-h)$ thay vì $102/98$. Đáy trục 97 làm mẫu số chỉ còn 1 → tỷ số 5. Đổi đơn vị (cả hai giá trị cùng nhân 1000) không đổi tỷ số; dữ liệu chỉ tăng 4,08%.",
          notes: ["Đúng: mẫu số của tỷ số nhìn thấy bị thu nhỏ do cắt trục.", "Đổi đơn vị là phép nhân cả hai giá trị với 1000 → đáy 97000, tỷ số vẫn 5.", "Dữ liệu tăng từ 98 lên 102, tức 4/98 ≈ 4,08%, không phải gấp ba."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Biểu đồ sau thể hiện dữ liệu thế nào?</p><pre><code>plt.bar([1, 2], [98, 102])\nplt.ylim(97, 103)</code></pre>",
          options: [
            "Phần cột nhìn thấy có chiều cao 1 và 5 dù doanh thu chỉ tăng 4 tỷ.",
            "Dữ liệu đã được chuẩn hóa về phần trăm.",
            "Lệnh đã đổi hai giá trị doanh thu thành 97 và 103.",
            "Chiều cao nhìn thấy có tỷ số 102/98."
          ],
          answer: 0,
          why: "<code>plt.bar</code> vẽ cột từ 0 đến 98 và 102; <code>plt.ylim(97, 103)</code> chỉ cắt khung nhìn, nên phần cột nhìn thấy cao $98-97=1$ và $102-97=5$, tỷ số 5 dù dữ liệu chỉ tăng 4 tỷ.",
          notes: ["Đúng: 1 và 5 là chiều cao phần cột lọt vào khung nhìn.", "<code>ylim</code> chỉ đổi giới hạn trục, không chuẩn hóa dữ liệu.", "Dữ liệu gốc 98, 102 giữ nguyên; 97, 103 là giới hạn trục.", "Tỷ số nhìn thấy là (102−97)/(98−97) = 5, không phải 102/98."]
        }
      ]
    },
    {
      id: "mau-3.2",
      title: "Mẫu 3.2 · Dạng 2 — Biểu đồ phân tán nhiều nhóm",
      source: { file: "gioihan", page: 8, text: "Giới hạn ôn thi · tr. 8–9" },
      stem: "<p>Sáu cá thể chim có số đo sau.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Loài</th><th>Chiều dài cánh (mm)</th><th>Khối lượng (g)</th></tr></thead><tbody><tr><td>A</td><td>181</td><td>3750</td></tr><tr><td>A</td><td>190</td><td>3800</td></tr><tr><td>B</td><td>196</td><td>3900</td></tr><tr><td>B</td><td>202</td><td>4100</td></tr><tr><td>C</td><td>215</td><td>5000</td></tr><tr><td>C</td><td>225</td><td>5400</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Nêu đặc tả biểu đồ phân tán của sáu cá thể: biến và đơn vị trên mỗi trục, dấu hiệu phân biệt ba loài (ký hiệu hình học), chú giải và sáu tọa độ điểm theo loài. Không bắt buộc vẽ đúng tỷ lệ trên giấy.</p>",
          hint: [
            "Trục hoành: chiều dài cánh (mm); trục tung: khối lượng (g).",
            "Mỗi loài một ký hiệu/màu (vd: A tròn, B vuông, C tam giác) + chú giải.",
            "Liệt kê 6 tọa độ theo bảng."
          ],
          solution: "<p><b>Đặc tả:</b> biểu đồ phân tán 6 điểm; trục hoành = chiều dài cánh (mm), trục tung = khối lượng (g); ký hiệu phân biệt loài: A = hình tròn, B = hình vuông, C = hình tam giác (kèm chú giải “Loài”).</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Loài</th><th>Tọa độ (cánh, khối lượng)</th></tr></thead><tbody><tr><td>A</td><td>(181; 3750), (190; 3800)</td></tr><tr><td>B</td><td>(196; 3900), (202; 4100)</td></tr><tr><td>C</td><td>(215; 5000), (225; 5400)</td></tr></tbody></table></div>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính chiều dài cánh trung bình và khối lượng trung bình riêng cho từng loài. Ghi ba cặp tọa độ trung bình vào bảng có cột loài, chiều dài cánh trung bình (mm) và khối lượng trung bình (g). Không cần đánh dấu lên hình.</p>",
          hint: ["Mỗi loài có đúng 2 cá thể → trung bình là trung điểm hai điểm.", "A: (181+190)/2 và (3750+3800)/2.", "B: (196+202)/2 và (3900+4100)/2; C: (215+225)/2 và (5000+5400)/2."],
          solution: "<div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Loài</th><th>Chiều dài cánh TB (mm)</th><th>Khối lượng TB (g)</th></tr></thead><tbody><tr><td>A</td><td>$185{,}5$</td><td>$3775$</td></tr><tr><td>B</td><td>$199$</td><td>$4000$</td></tr><tr><td>C</td><td>$220$</td><td>$5200$</td></tr></tbody></table></div>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Giả sử chỉ giữ lại ba điểm trung bình và bỏ sáu điểm cá thể. Nêu một câu hỏi cụ thể về mức biến thiên của chiều dài cánh hoặc khối lượng trong một loài mà bảng rút gọn không trả lời được. Minh họa bằng dữ liệu loài C.</p>",
          hint: ["Bảng rút gọn chỉ còn 3 trung bình, mất mọi thông tin phân tán.", "Với loài C: hai cá thể có cánh 215 và 225 mm → chênh 10 mm; khối lượng 5000 và 5400 → chênh 400 g.", "Bảng trung bình chỉ ghi (220; 5200), không thấy các độ lệch này."],
          solution: "<p>Câu hỏi: “Trong loài C, chiều dài cánh (hoặc khối lượng) của các cá thể dao động bao nhiêu quanh giá trị trung bình?”</p><p><b>Minh họa:</b> loài C có hai cá thể (215 mm; 5000 g) và (225 mm; 5400 g): cánh chênh nhau $10$ mm, khối lượng chênh $400$ g. Bảng rút gọn chỉ còn điểm trung bình (220 mm; 5200 g) nên không thể biết mức dao động này (khoảng biến thiên, độ lệch chuẩn…).</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Có nên nối sáu cá thể bằng đường theo thứ tự nhập dữ liệu?</p>",
          options: ["Có vì cánh là biến số.", "Có vì đã mã hóa loài bằng màu.", "Không, thứ tự nhập không biểu thị một quá trình liên tục."],
          answer: 2,
          why: "Đường nối ngụ ý giá trị thay đổi liên tục theo trục hoành. Thứ tự nhập dữ liệu chỉ là thứ tự ghi nhận, không phải biến liên tục có ý nghĩa → nối điểm sẽ tạo ra xu hướng giả. Khi cần thể hiện xu hướng nên dùng đường hồi quy theo trục x, không nối theo thứ tự hàng.",
          notes: ["Biến số không đủ để nối: cần thứ tự liên tục có ý nghĩa theo trục x.", "Màu chỉ để phân nhóm, không biến thứ tự hàng thành trục liên tục.", "Đúng: thứ tự nhập không mang tính quá trình."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>df</code> chứa sáu cá thể, các cột <code>loai</code>, <code>canh</code>, <code>khoi_luong</code> lần lượt là loài, chiều dài cánh và khối lượng theo bảng. Kết quả của lệnh sau có bao nhiêu hàng và mỗi hàng đại diện cho gì?</p><pre><code>df.groupby(\"loai\")[[\"canh\", \"khoi_luong\"]].mean()</code></pre>",
          options: ["Ba hàng, mỗi hàng là độ lệch chuẩn trong loài.", "Sáu hàng, mỗi hàng là một cá thể.", "Ba hàng, mỗi hàng chứa tọa độ trung bình của một loài.", "Hai hàng, mỗi hàng là một biến."],
          answer: 2,
          why: "<code>groupby(\"loai\")</code> tạo 3 nhóm; <code>.mean()</code> trên hai cột số trả về mỗi nhóm một hàng gồm trung bình cánh và trung bình khối lượng — đúng ba tọa độ trung bình ở ý b: A (185,5; 3775), B (199; 4000), C (220; 5200).",
          notes: ["Sai: <code>mean()</code> không phải <code>std()</code>.", "Sai: gom theo loài nên còn 3 nhóm, không còn 6 hàng.", "Đúng: 3 hàng = 3 loài, mỗi hàng là trung bình (canh, khoi_luong).", "Sai: trục hàng là loài, trục cột là 2 biến."]
        }
      ]
    },
    {
      id: "mau-3.3",
      title: "Mẫu 3.3 · Dạng 3 — Tỷ lệ theo tầng và nghịch lý Simpson",
      source: { file: "gioihan", page: 9, text: "Giới hạn ôn thi · tr. 9–10" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Bảng thống kê giao dịch, mỗi ô là số gian lận trên tổng số giao dịch.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Phạm vi</th><th>Điện thoại</th><th>Máy tính</th></tr></thead><tbody><tr><td>Toàn bộ</td><td>24 trên 800</td><td>4 trên 400</td></tr><tr><td>Miền Bắc</td><td>2 trên 200</td><td>2 trên 100</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Khôi phục số trường hợp gian lận và tổng giao dịch ngoài miền Bắc cho từng thiết bị.</p>",
          hint: ["Ngoài miền Bắc = Toàn bộ − Miền Bắc (cả tử số lẫn mẫu số).", "Điện thoại: 24 − 2 gian lận trên 800 − 200 giao dịch.", "Máy tính: 4 − 2 gian lận trên 400 − 100 giao dịch."],
          solution: "<div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Phạm vi</th><th>Điện thoại</th><th>Máy tính</th></tr></thead><tbody><tr><td>Miền Bắc</td><td>2 / 200</td><td>2 / 100</td></tr><tr><td>Ngoài miền Bắc</td><td>$24-2 = \\mathbf{22}$ / $800-200 = \\mathbf{600}$</td><td>$4-2 = \\mathbf{2}$ / $400-100 = \\mathbf{300}$</td></tr><tr><td>Toàn bộ</td><td>24 / 800</td><td>4 / 400</td></tr></tbody></table></div>"
        },
        {
          label: "b", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính tỷ lệ gian lận của từng thiết bị trong miền Bắc, ngoài miền Bắc và trên toàn bộ dữ liệu. Với mỗi phạm vi, xác định thiết bị có tỷ lệ cao hơn và chỉ ra phạm vi nào có hướng so sánh khác.</p>",
          hint: [
            "Mỗi tỷ lệ = gian lận / tổng giao dịch của chính ô đó (cặp phạm vi × thiết bị).",
            "Miền Bắc: 2/200 và 2/100. Ngoài: 22/600 và 2/300. Toàn bộ: 24/800 và 4/400.",
            "So sánh và tìm phạm vi có chiều ngược lại."
          ],
          solution: "<div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Phạm vi</th><th>Điện thoại</th><th>Máy tính</th><th>Cao hơn</th></tr></thead><tbody><tr><td>Miền Bắc</td><td>$2/200 = 1\\%$</td><td>$2/100 = 2\\%$</td><td><b>Máy tính</b></td></tr><tr><td>Ngoài miền Bắc</td><td>$22/600 \\approx 3{,}67\\%$</td><td>$2/300 \\approx 0{,}67\\%$</td><td><b>Điện thoại</b></td></tr><tr><td>Toàn bộ</td><td>$24/800 = 3\\%$</td><td>$4/400 = 1\\%$</td><td><b>Điện thoại</b></td></tr></tbody></table></div><p>Trong <b>miền Bắc</b>, máy tính có tỷ lệ gian lận cao hơn ($2\\% > 1\\%$); ngoài miền Bắc và toàn bộ, điện thoại cao hơn → hướng so sánh <b>đảo chiều</b> ở miền Bắc. Lý do: cơ cấu thiết bị khác nhau giữa hai vùng — miền Bắc có tỷ trọng máy tính lớn hơn (100/300 so với 300/900 ngoài miền Bắc) và máy tính chung có tỷ lệ gian lận thấp hơn → nghịch lý Simpson.</p>"
        },
        {
          label: "c", kind: "mc",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Giả sử bảng gốc có một hàng mỗi giao dịch, vùng (miền Bắc/ngoài miền Bắc), thiết bị và trạng thái gian lận. Để so sánh tỷ lệ gian lận giữa hai thiết bị trong từng vùng bằng biểu đồ cột, đặc tả nào đúng?</p>",
          options: [
            "Chỉ giữ giao dịch gian lận; chiều cao cột là số gian lận chia số giao dịch còn lại.",
            "Giữ toàn bộ giao dịch; tính tỷ lệ gian lận theo thiết bị trên cả nước và dùng cùng hai tỷ lệ cho cả hai vùng.",
            "Giữ toàn bộ giao dịch; trong mỗi cặp (vùng, thiết bị), chia số gian lận cho tổng giao dịch của cặp đó; vẽ hai ô theo vùng, trục hoành là thiết bị, trục tung là tỷ lệ (%) dùng chung thang bắt đầu từ 0.",
            "Giữ toàn bộ giao dịch; trong mỗi vùng, chia số gian lận của từng thiết bị cho tổng giao dịch của cả hai thiết bị trong vùng."
          ],
          answer: 2,
          why: "Tỷ lệ gian lận trong một ô (vùng, thiết bị) = số gian lận / tổng số giao dịch <b>của ô đó</b>. Giữ toàn bộ giao dịch để mẫu số đầy đủ, tách hai ô theo vùng, dùng chung thang % từ 0 để so sánh công bằng giữa hai vùng.",
          notes: ["Lọc bỏ giao dịch hợp lệ làm mất mẫu số; tỷ lệ kiểu này vô nghĩa.", "Dùng tỷ lệ cả nước cho cả hai vùng bỏ mất sự khác nhau giữa hai tầng — không trả lời câu hỏi 'trong từng vùng'.", "Đúng: mẫu số là tổng giao dịch của cặp (vùng, thiết bị), hai ô theo vùng, thang chung từ 0.", "Chia cho tổng cả hai thiết bị trong vùng là cơ cấu thiết bị trong vùng, không phải tỷ lệ gian lận theo thiết bị."]
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Một người lọc bỏ tất cả giao dịch hợp lệ trước khi nhóm. Kết quả nào còn tính được trực tiếp?</p>",
          options: ["Nguy cơ gian lận theo thiết bị.", "Số vụ gian lận theo thiết bị và vùng.", "Tỷ lệ gian lận trên toàn bộ giao dịch của mỗi vùng."],
          answer: 1,
          why: "Sau khi chỉ giữ giao dịch gian lận, mỗi nhóm (vùng, thiết bị) vẫn đếm được số vụ gian lận (còn nguyên tử số). Mọi tỷ lệ cần tổng giao dịch (mẫu số) đã bị xoá → không tính được nguy cơ hay tỷ lệ.",
          notes: ["Nguy cơ cần mẫu số là tổng giao dịch — đã mất.", "Đúng: số gian lận vẫn đếm được theo nhóm.", "Cần tổng giao dịch của vùng — đã mất."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>df</code> có một hàng mỗi giao dịch, <code>vung</code> là vùng, <code>thiet_bi</code> là thiết bị, <code>gian_lan</code> bằng 1 nếu gian lận và 0 nếu hợp lệ. Chọn đoạn tính tỷ lệ cần vẽ theo vùng và thiết bị.</p><pre><code>g = [\"vung\", \"thiet_bi\"]</code></pre>",
          options: [
            "df[df.gian_lan == 1].groupby(g)[\"gian_lan\"].mean()",
            "df.groupby(g)[\"gian_lan\"].sum()",
            "df.groupby(g)[\"gian_lan\"].mean()",
            "df.groupby(g).size()"
          ],
          answer: 2,
          why: "<code>gian_lan</code> là biến 0/1 → trung bình của nó theo nhóm = số gian lận / tổng giao dịch của nhóm = tỷ lệ gian lận theo cặp (vùng, thiết bị), dùng đủ toàn bộ giao dịch làm mẫu số.",
          notes: ["Sau khi lọc chỉ còn gian lận, <code>mean()</code> luôn bằng 1 — mất mẫu số.", "Chỉ cho số vụ gian lận (tử số), không chia tổng.", "Đúng: trung bình biến 0/1 theo nhóm = tỷ lệ.", "Cho tổng số giao dịch của nhóm (mẫu số)."]
        }
      ]
    }
  ],
  extras: [
    {
      id: "extra-3.1",
      title: "Luyện thêm 3.1 · Thứ tự pipeline lọc–nhóm & facet_wrap",
      source: { file: "gk2", page: 5, text: "Đề mẫu 902 · Câu 3 · tr. 5; 904 · Câu 3 · tr. 13" },
      stem: "<p>Một bảng <code>gd</code> có một hàng mỗi giao dịch với cột <code>cua_hang</code> (1–4) và <code>gia_tri</code> (triệu đồng). Quy trình A: giữ giao dịch có <code>gia_tri &gt; 11</code> rồi đếm theo cửa hàng. Quy trình B: đếm mọi giao dịch theo cửa hàng rồi giữ cửa hàng có số đếm &gt; 2. Số giao dịch (tổng / trên 11 triệu): cửa hàng 1: 5 / 3; cửa hàng 2: 8 / 1; cửa hàng 3: 2 / 2; cửa hàng 4: 6 / 0.</p>",
      parts: [
        {
          label: "a", kind: "mc",
          prompt: "<p>Nhận xét nào đúng khi so sánh quy trình A và B?</p>",
          options: [
            "A đếm giao dịch vượt ngưỡng tiền; B chọn cửa hàng vượt ngưỡng số giao dịch.",
            "B lọc theo giá trị tiền của từng giao dịch.",
            "A và B luôn cho cùng bảng.",
            "A chỉ sắp xếp hàng, không loại hàng."
          ],
          answer: 0,
          why: "A lọc <i>hàng</i> (giao dịch có giá trị &gt; 11 triệu) rồi mới nhóm/đếm → còn lại số giao dịch lớn theo từng cửa hàng. B nhóm trước, đếm <i>tổng</i> giao dịch mọi giá trị rồi lọc <i>nhóm</i> (cửa hàng) có đếm &gt; 2. Hai thao tác lọc ở hai cấp khác nhau nên kết quả khác nhau.",
          notes: ["Đúng: lọc hàng theo tiền (A) vs lọc nhóm theo số đếm (B).", "B không nhìn tới <code>gia_tri</code>.", "Với bảng đã cho, A giữ cửa hàng 1, 2, 3; B giữ cửa hàng 1, 2, 4 — khác nhau.", "A loại 8 giao dịch có giá trị ≤ 11 triệu."]
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Từ bảng số liệu trong đề, tính số giao dịch còn lại theo từng cửa hàng ở quy trình A và danh sách cửa hàng được giữ lại ở quy trình B. Giải thích vì sao hai danh sách khác nhau.</p>",
          hint: [
            "A: với mỗi cửa hàng lấy số giao dịch &gt; 11 triệu (bỏ cửa hàng có 0).",
            "B: dùng tổng số giao dịch của từng cửa hàng, giữ cửa hàng có tổng &gt; 2.",
            "So sánh hai danh sách và lí do: lọc hàng trước hay lọc nhóm sau."
          ],
          solution: "<p><b>Quy trình A</b> (lọc giao dịch &gt; 11 triệu rồi đếm theo cửa hàng): cửa hàng 1 → $3$; cửa hàng 2 → $1$; cửa hàng 3 → $2$; cửa hàng 4 → $0$ (không còn hàng nào nên biến mất) → giữ <b>cửa hàng 1, 2, 3</b> với số đếm lần lượt $3, 1, 2$.</p><p><b>Quy trình B</b> (đếm mọi giao dịch rồi giữ đếm &gt; 2): tổng theo cửa hàng là $5, 8, 2, 6$ → giữ <b>cửa hàng 1, 2, 4</b>.</p><p>Hai danh sách khác nhau vì A lọc ở cấp <b>giao dịch</b> (theo tiền) trước khi nhóm, còn B lọc ở cấp <b>nhóm</b> (theo tổng số đếm) sau khi nhóm — thứ tự và tiêu chí lọc khác nhau.</p>"
        },
        {
          label: "c", kind: "mc",
          prompt: "<p>Hai ô facet dùng <code>scales=\"free_y\"</code>: ô A có y từ 17 đến 29, ô B từ 170 đến 220. Cột cao bằng nhau trên màn hình cho phép kết luận nào?</p>",
          options: [
            "Ô có ít quan sát luôn có y nhỏ hơn.",
            "Chưa thể suy ra hai giá trị bằng nhau; cần đọc thang y từng ô.",
            "Hai giá trị chắc chắn bằng nhau.",
            "Dữ liệu đã được chuẩn hóa thành z-score."
          ],
          answer: 1,
          why: "<code>scales=\"free_y\"</code> cho mỗi ô một thang y riêng (ô A: 17–29, ô B: 170–220). Cột chiếm cùng tỷ lệ chiều cao ô nhưng độ dài 1 đơn vị trên hình khác nhau giữa hai ô → phải đọc giá trị theo thang của từng ô, không so chiều cao hình.",
          notes: ["Số quan sát không quyết định thang y.", "Đúng: thang y khác nhau nên chiều cao hình không so sánh được.", "Cùng tỷ lệ so với thang riêng ≠ cùng giá trị (29 so với 220).", "Không có chuẩn hóa nào; chỉ là thang trục riêng."]
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Biến <code>nhom</code> có 13 mức đều xuất hiện. Plotnine dùng <code>facet_wrap(\"~ nhom\", ncol = 4)</code>. Lưới ô cần bao nhiêu hàng?</p>",
          options: ["5", "13", "52", "4"],
          answer: 3,
          why: "Với 13 ô xếp tối đa 4 ô mỗi hàng: $\\lceil 13/4 \\rceil = 4$ hàng (3 hàng đủ 4 ô + 1 hàng cuối 1 ô).",
          notes: ["5 hàng cần tới 17–20 ô.", "13 là số ô (mức), không phải số hàng.", "52 = 13 × 4 — nhân nhầm số mức với ncol.", "Đúng: ceil(13/4) = 4 hàng."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Với <code>gd</code> như đề, biểu thức sau trả về gì?</p><pre><code>gd.query(\"gia_tri &gt; 11\").groupby(\"cua_hang\").size()</code></pre>",
          options: [
            "Số giao dịch trên 11 triệu của từng cửa hàng (chỉ cửa hàng còn giao dịch).",
            "Tổng số giao dịch của từng cửa hàng.",
            "Tổng giá trị giao dịch trên 11 triệu của từng cửa hàng.",
            "Tỷ lệ giao dịch trên 11 triệu trong từng cửa hàng."
          ],
          answer: 0,
          why: "<code>query</code> giữ các hàng có <code>gia_tri &gt; 11</code>; <code>groupby(\"cua_hang\").size()</code> đếm số hàng còn lại của mỗi cửa hàng → cửa hàng 1: 3; 2: 1; 3: 2 (cửa hàng 4 không còn hàng nên không xuất hiện).",
          notes: ["Đúng: đây chính là quy trình A.", "Tổng mọi giao dịch phải bỏ <code>query</code>.", "<code>size()</code> đếm số hàng, không cộng <code>gia_tri</code> (muốn cộng dùng <code>.sum()</code>).", "Không chia cho tổng nhóm nên không phải tỷ lệ."]
        }
      ]
    }
  ]
};
