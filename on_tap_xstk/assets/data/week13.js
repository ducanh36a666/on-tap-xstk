/* Tuần 13 — Thiết kế so sánh và đánh giá bằng chứng nhân quả */
(window.XSTK_WEEKS = window.XSTK_WEEKS || {})[13] = {
  week: 13,
  title: "Thiết kế so sánh & đánh giá bằng chứng nhân quả",
  shortTitle: "Thiết kế & chứng cứ",
  subtitle: "Chọn mẫu vs gán ngẫu nhiên, hiệu lực trong/ngoài, chồng lấn & cân bằng, phân khối, thử nghiệm A/B và thuần tập vs bệnh–chứng.",
  docs: [
    { kind: "slide", file: "week13", page: 9, label: "week13.pdf · tr. 9–65", note: "Thiết kế so sánh, hiệu lực, phân khối, A/B test, thuần tập và bệnh–chứng." },
    { kind: "gioihan", file: "gioihan", page: 34, label: "Giới hạn ôn thi · Tuần 13 (tr. 34–38)", note: "Mẫu 13.1, 13.2, 13.3, 13.4, 13.5 (13.2a–c và 13.4a–c sẽ điều chỉnh số liệu)." },
    { kind: "ps", file: "ps13", page: 1, label: "problem_set_13.pdf · B1–19", note: "Bài ưu tiên làm tay." }
  ],
  summary: [
    { h: "Hai việc độc lập: chọn mẫu vs gán can thiệp", body: "<p><b>Chọn mẫu ngẫu nhiên</b> (ai vào nghiên cứu) → cơ sở khái quát ra tổng thể (<i>hiệu lực bên ngoài</i>). <b>Gán ngẫu nhiên</b> (ai nhận can thiệp) → cơ sở so sánh nhân quả trong mẫu (<i>hiệu lực nội tại</i>).</p><p>Mẫu tự nguyện + gán ngẫu nhiên: nội tại tốt, ngoài hạn chế. Mẫu ngẫu nhiên + giảng viên tự chọn: ngoài tốt, nội tại yếu (nhiễu). Mẫu ngẫu nhiên <b>và</b> gán ngẫu nhiên mới có cả hai.</p>" },
    { h: "Đơn vị phân bổ vs đơn vị quan sát (cụm)", body: "<p>Gán ở cấp lớp: 8 lớp × 30 sinh viên = 240 quan sát nhưng chỉ <b>8 đơn vị được phân bổ</b>. Sinh viên trong lớp chia sẻ giảng viên/môi trường → quan sát không độc lập; không thể coi mỗi điểm là một lần gán ngẫu nhiên riêng.</p><p>Bỏ qua cụm làm SE bị ước lượng <b>quá nhỏ</b>, $p$ quá nhỏ, khoảng tin cậy quá hẹp. Muốn tăng số đơn vị phân bổ phải thêm lớp mới (cụm mới), không phải thêm sinh viên hay bài kiểm tra.</p>" },
    { h: "Chồng lấn, cân bằng & chuẩn hóa", body: "<p>So sánh trong nghiên cứu quan sát cần <b>chồng lấn</b>: mỗi tầng biến nền có người ở cả hai nhóm (điều kiện để so trong tầng). <b>Cân bằng</b>: cơ cấu tầng giữa hai nhóm giống nhau.</p><p>Mất cân bằng → chênh lệch thô trộn tác động với khác biệt nền (nhiễu). <b>Chuẩn hóa</b>: $\\hat p^{\\text{std}}=\\sum_x w_x\\hat p_x$ với <b>cùng</b> cơ cấu $w_x$ cho cả hai nhóm. Chênh lệch chuẩn hóa có thể khác rất xa chênh lệch thô; khác với chuẩn hóa, chênh lệch chuẩn hóa phụ thuộc cơ cấu mục tiêu khi tác động trong tầng khác nhau.</p>" },
    { h: "Phân khối (block) & ước lượng có trọng số", body: "<p><b>Phân khối:</b> chia đơn vị thành khối đồng nhất theo biến quan trọng (điểm đầu vào) rồi gán ngẫu nhiên <b>trong từng khối</b> → cân bằng biến đó giữa hai nhóm, giảm biến thiên, ước lượng chính xác hơn. <b>Cụm</b> (cluster) là đơn vị được gán; <b>khối</b> (block) là tầng thiết kế — trong mỗi khối có thể có nhiều cụm.</p><p>Tác động cho quần thể tham gia: trung bình chênh lệch từng khối có trọng số theo tỷ trọng (sinh viên) của khối. Đổi cơ cấu quần thể đích (vd. 70% khối cao) → đổi trọng số → đổi ước lượng.</p>" },
    { h: "Thử nghiệm A/B: hai tỷ lệ", body: "<p>Chênh lệch B trừ A theo <b>điểm phần trăm</b> $=$ hiệu tỷ lệ; <b>tăng tương đối</b> $=(\\hat p_B-\\hat p_A)/\\hat p_A$. Kiểm định: gộp $\\hat p=(x_A+x_B)/(n_A+n_B)$; $SE_{\\text{gộp}}=\\sqrt{\\hat p(1-\\hat p)(1/n_A+1/n_B)}$; $z=(\\hat p_B-\\hat p_A)/SE_{\\text{gộp}}$; kiểm tra tần số kỳ vọng mỗi nhóm $\\ge10$ (hoàn tất và không hoàn tất). Hai phía $5\\%$: $|z|\\ge1{,}96$.</p><p>Diễn giải kết quả: chỉ về tác động của giao diện lên tỷ lệ hoàn tất <b>trong thử nghiệm</b> — không suy ra doanh thu, không suy ra năm sau.</p>" },
    { h: "Thuần tập vs bệnh–chứng; RR & OR", body: "<p><b>Thuần tập (cohort):</b> chọn nhóm theo <b>phơi nhiễm</b>, theo dõi ca mới → nguy cơ $p_1,p_0$; hiệu nguy cơ $RD=p_1-p_0$; $RR=p_1/p_0$; $OR=\\frac{p_1/(1-p_1)}{p_0/(1-p_0)}$.</p><p><b>Bệnh–chứng (case-control):</b> chọn theo <b>bệnh</b> (ca bệnh/quen gọi chứng), xác định phơi nhiễm quá khứ → không ước lượng được nguy cơ (số ca & chứng do cơ chế chọn mẫu), chỉ ước lượng $OR=\\frac{ad}{bc}$ (a: ca+phơi nhiễm, b: ca+không, c: chứng+phơi nhiễm, d: chứng+không).</p><p>$OR$ không thay đổi khi nhân đôi số chứng (hoặc số ca) ở cả hai mức phơi nhiễm. Quan hệ: $OR=RR\\cdot\\frac{1-p_0}{1-p_1}$ → <b>bệnh hiếm</b> ($p$ nhỏ) thì $OR\\approx RR$; bệnh phổ biến thì $OR$ lệch xa $RR$.</p>" }
  ],
  traps: [
    "Số đơn vị được phân bổ là số <b>lớp/cụm</b> (8), không phải số sinh viên/điểm (240). Gán ở cấp lớp thì mọi sinh viên trong lớp nhận cùng can thiệp.",
    "Chọn mẫu ngẫu nhiên và gán can thiệp ngẫu nhiên là hai việc khác nhau: thiết kế A gán ngẫu nhiên nhưng mẫu tự nguyện (ngoài yếu); thiết kế B mẫu ngẫu nhiên nhưng giảng viên tự chọn (trong yếu).",
    "Thêm sinh viên hay thêm bài kiểm tra trong lớp cũ <b>không</b> tăng số đơn vị phân bổ; phải thêm lớp mới.",
    "Chồng lấn trong mẫu (mỗi tầng có cả hai nhóm) không có nghĩa hai nhóm cân bằng về cơ cấu; nhìn tỷ lệ tầng trong từng nhóm (vd. 40% so với 76% dưới 50 tuổi).",
    "Chuẩn hóa phải dùng <b>cùng</b> cơ cấu trọng số cho cả hai nhóm; không lấy cơ cấu riêng của từng nhóm (đó là tỷ lệ thô).",
    "Trong 13.2, chênh lệch thô là −21,2 điểm phần trăm nhưng trong từng tầng gần bằng 0 và sau chuẩn hóa chỉ −1,33 điểm phần trăm — hiệu ứng bị đảo do cơ cấu tuổi (Simpson).",
    "Trung bình có trọng số cho người tham gia khác trung bình cộng không trọng số khi số lớp/sinh viên hai khối khác nhau và tác động khác nhau (ở đây 5,2 so với 5,0).",
    "Trong A/B test: chênh lệch tuyệt đối là <b>điểm phần trăm</b> (3 điểm phần trăm), còn tăng tương đối là 40% — đừng nhầm 'tăng 3%' với 'tăng 3 điểm phần trăm'.",
    "Kiểm định hai tỷ lệ dùng <b>tỷ lệ gộp</b> cho SE (không phải SE riêng của từng tỷ lệ); tần số kỳ vọng theo $H_0$: $n_i\\hat p$ và $n_i(1-\\hat p)$ đều $\\ge10$.",
    "Thiết kế bệnh–chứng: tỷ lệ ca trong mẫu phụ thuộc cơ chế chọn mẫu, không phải nguy cơ bệnh tổng thể; OR vẫn ước lượng được. OR không đổi khi nhân đôi số chứng.",
    "RR và OR khác nhau: $OR=RR\\cdot\\frac{1-p_0}{1-p_1}$; chỉ xấp xỉ nhau khi bệnh hiếm. Đừng đồng nhất 'OR = RR' khi tỷ lệ bệnh 20–30%.",
    "Trong bảng $2\\times2$: xếp đúng hàng/cột (a = phơi nhiễm & bệnh; b = phơi nhiễm & không bệnh; c = không phơi nhiễm & bệnh; d = không & không); OR $=ad/(bc)$, không phải $ac/(bd)$ hay hiệu tần số."
  ],
  samples: [
    {
      id: "mau-13.1",
      title: "Mẫu 13.1 · Dạng 1 — Chọn mẫu vs gán ngẫu nhiên; hiệu lực trong/ngoài",
      source: { file: "gioihan", page: 34, text: "Giới hạn ôn thi · tr. 34–35" },
      stem: "<p>Hai thiết kế đánh giá tác động của phương pháp dạy mới so với phương pháp dạy cũ (đối chứng).</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Thiết kế</th><th>Tuyển lớp</th><th>Chia nhóm</th><th>Đo kết quả</th></tr></thead><tbody><tr><td>A</td><td>8 lớp tự nguyện</td><td>Bốc thăm 4 lớp dùng phương pháp mới, 4 lớp dùng phương pháp cũ</td><td>Điểm từng sinh viên</td></tr><tr><td>B</td><td>8 lớp chọn ngẫu nhiên từ toàn trường</td><td>Giảng viên tự chọn phương pháp mới hoặc cũ cho lớp</td><td>Điểm từng sinh viên</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Với mỗi thiết kế, chỉ rõ cách chọn lớp vào nghiên cứu và cách gán phương pháp cho các lớp đã chọn. So sánh cơ sở để diễn giải nhân quả trong mẫu (hiệu lực nội tại) và để khái quát ra toàn trường (hiệu lực bên ngoài).</p>",
          hint: [
            "A: chọn 8 lớp <b>tự nguyện</b>; gán <b>ngẫu nhiên</b> 4/4 lớp bằng bốc thăm.",
            "B: chọn 8 lớp <b>ngẫu nhiên</b> từ toàn trường; gán theo <b>giảng viên tự chọn</b> (không ngẫu nhiên).",
            "Nội tại: A tốt (gán ngẫu nhiên), B kém (tự chọn → nhiễu). Ngoài: B tốt (mẫu ngẫu nhiên), A kém (lớp tự nguyện)."
          ],
          solution: "<div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th></th><th>Chọn lớp vào nghiên cứu</th><th>Gán phương pháp</th></tr></thead><tbody><tr><td><b>A</b></td><td>8 lớp <b>tự nguyện</b> (không ngẫu nhiên)</td><td><b>Bốc thăm ngẫu nhiên</b> 4 lớp mới, 4 lớp cũ</td></tr><tr><td><b>B</b></td><td>8 lớp <b>chọn ngẫu nhiên</b> từ toàn trường</td><td><b>Giảng viên tự chọn</b> phương pháp cho lớp</td></tr></tbody></table></div><p><b>Thiết kế A:</b></p><ul><li><b>Nội tại (nhân quả trong mẫu):</b> mạnh — bốc thăm ngẫu nhiên 4/4 lớp làm nhóm mới và nhóm cũ tương đương về mọi đặc điểm nền (cả không đo được); chênh lệch điểm là ước lượng không thiên lệch cho tác động trên các lớp tham gia.</li><li><b>Ngoài (khái quát ra toàn trường):</b> hạn chế — 8 lớp <b>tự nguyện</b> (giáo viên/lớp có động lực riêng) có thể khác biệt với các lớp còn lại; kết quả không tự động khái quát cho toàn trường.</li></ul><p><b>Thiết kế B:</b></p><ul><li><b>Nội tại:</b> yếu — giảng viên tự chọn phương pháp nên nhóm mới/cũ khác biệt hệ thống (giảng viên chọn phương pháp theo năng lực, động lực, trình độ lớp → nhiễu); không thể quy chênh lệch điểm cho phương pháp.</li><li><b>Ngoài:</b> mạnh — 8 lớp được chọn ngẫu nhiên từ toàn trường nên đại diện cho các lớp, cho phép khái quát sang toàn trường (về mặt chọn mẫu).</li></ul><p>Nhận xét chung: A đánh đổi tính đại diện để lấy nhân quả; B có tính đại diện nhưng mất nhân quả; muốn cả hai cần chọn mẫu ngẫu nhiên <i>và</i> gán ngẫu nhiên.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Ở A, mỗi lớp có $30$ sinh viên và mỗi sinh viên có một điểm. Tính số điểm quan sát và số đơn vị được gán phương pháp. Giải thích vì sao không thể xem mỗi điểm là một lần gán ngẫu nhiên riêng.</p>",
          hint: [
            "Số lớp $=8$ → $8\\times30=240$ điểm quan sát.",
            "Số đơn vị được gán phương pháp $=8$ lớp (4 lớp mới, 4 lớp cũ).",
            "Bốc thăm ở cấp lớp: cả lớp cùng một phương pháp; sinh viên trong lớp chia sẻ giảng viên/môi trường → quan sát không độc lập."
          ],
          solution: "<p><b>Số điểm quan sát:</b> $8\\ \\text{lớp}\\times30\\ \\text{sinh viên/lớp}=\\boxed{240}$ điểm.</p><p><b>Số đơn vị được gán phương pháp:</b> $\\boxed{8}$ lớp (mỗi lớp là một đơn vị phân bổ: 4 lớp vào phương pháp mới, 4 lớp vào phương pháp cũ).</p><p><b>Không thể xem mỗi điểm là một lần gán riêng</b> vì việc gán ngẫu nhiên được thực hiện ở cấp <b>lớp</b>: toàn bộ 30 sinh viên của lớp nhận cùng một phương pháp. Sinh viên trong cùng lớp chia sẻ giảng viên, thời khóa biểu, không khí học tập và ảnh hưởng lẫn nhau → các quan sát trong lớp <b>không độc lập</b>. Coi 240 điểm là 240 lần gán độc lập sẽ đánh giá quá cao lượng thông tin (số đơn vị ngẫu nhiên hóa thực chỉ là 8), làm sai số chuẩn bị ước lượng quá nhỏ; phân tích đúng phải tính đến cấu trúc cụm (cấp lớp).</p>"
        },
        {
          label: "c", kind: "mc",
          prompt: "<p><b>Trắc nghiệm.</b> Nếu muốn tăng khả năng diễn giải nhân quả của thiết kế B mà giữ nguyên cơ chế chọn 8 lớp ngẫu nhiên từ toàn trường, thay đổi nào phù hợp nhất?</p>",
          options: [
            "Để giảng viên tự chọn như cũ, nhưng đo thêm một bài kiểm tra.",
            "Sau khi tuyển lớp, bốc thăm 4 lớp dùng phương pháp mới và 4 lớp dùng phương pháp cũ.",
            "Chỉ tuyển lớp tự nguyện rồi giữ cơ chế tự chọn phương pháp.",
            "Chỉ tăng số sinh viên trong 8 lớp, giữ nguyên cơ chế tự chọn."
          ],
          answer: 1,
          why: "Giữ chọn mẫu ngẫu nhiên (đại diện) và thay gán 'giảng viên tự chọn' bằng <b>bốc thăm ngẫu nhiên 4/4 lớp</b> → hai nhóm tương đương về kỳ vọng, loại nhiễu do tự chọn → tăng hiệu lực nội tại mà vẫn giữ tính đại diện.",
          notes: [
            "Sai: đo thêm một bài kiểm tra không xử lý được nhiễu do giảng viên tự chọn phương pháp.",
            "Đúng: gán ngẫu nhiên các lớp sau khi tuyển mẫu ngẫu nhiên.",
            "Sai: tuyển lớp tự nguyện làm giảm tính đại diện, giữ tự chọn vẫn còn nhiễu.",
            "Sai: tăng số sinh viên trong lớp không xử lý cơ chế tự chọn (nhiễu không giảm đi)."
          ]
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Trong thiết kế A, bổ sung đơn vị nào và thực hiện gán phương pháp ở cấp đơn vị đó mới làm tăng số đơn vị phân bổ?</p>",
          options: [
            "Một sinh viên mới trong lớp cũ.",
            "Một lớp mới.",
            "Một bài kiểm tra thứ hai của cùng sinh viên."
          ],
          answer: 1,
          why: "Đơn vị phân bổ của thiết kế A là <b>lớp</b>. Thêm một lớp mới làm tăng số đơn vị ngẫu nhiên hóa; thêm sinh viên trong lớp cũ hay thêm bài kiểm tra chỉ làm tăng số quan sát trong cùng cụm, không tăng số đơn vị được gán.",
          notes: [
            "Sai: thêm sinh viên trong lớp cũ là thêm quan sát trong cùng một cụm, không tăng số đơn vị phân bổ.",
            "Đúng: thêm lớp mới (một cụm mới) tăng số đơn vị phân bổ.",
            "Sai: đo thêm lần nữa cùng sinh viên chỉ thêm quan sát tương quan, không tăng đơn vị phân bổ."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>df</code> có một hàng mỗi sinh viên và <code>ma_lop</code> nhận diện lớp trên toàn nghiên cứu A. Lệnh sau đếm gì?</p><pre><code>df[\"ma_lop\"].nunique()</code></pre>",
          options: [
            "Số sinh viên, bằng 240.",
            "Số sinh viên trung bình mỗi lớp.",
            "Số phương pháp, bằng 2.",
            "Số đơn vị phân bổ, bằng 8."
          ],
          answer: 3,
          why: "<code>nunique()</code> đếm số giá trị <b>khác nhau</b> của <code>ma_lop</code> = số lớp khác nhau = 8 — cũng chính là số đơn vị được gán phương pháp (cấp lớp) trong thiết kế A.",
          notes: [
            "Sai: 240 là số hàng/sinh viên (<code>len(df)</code> hoặc <code>df.shape[0]</code>), không phải <code>nunique</code>.",
            "Sai: số sinh viên trung bình mỗi lớp $=240/8=30$, cần <code>len(df)/df[\"ma_lop\"].nunique()</code>.",
            "Sai: số phương pháp là số giá trị khác nhau của cột phương pháp, không phải cột mã lớp.",
            "Đúng: 8 lớp = 8 đơn vị phân bổ."
          ]
        }
      ]
    },
    {
      id: "mau-13.2",
      title: "Mẫu 13.2 · Dạng 2 — Chồng lấn, cân bằng biến nền & chuẩn hóa",
      source: { file: "gioihan", page: 35, text: "Giới hạn ôn thi · tr. 35–36" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Kết quả hồi phục được ghi theo nhóm tuổi.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Tuổi</th><th>Mới: khỏi / tổng</th><th>Cũ: khỏi / tổng</th></tr></thead><tbody><tr><td>Dưới 50</td><td>72 / 80</td><td>171 / 190</td></tr><tr><td>Từ 50 trở lên</td><td>40 / 120</td><td>22 / 60</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính tỷ lệ người dưới $50$ tuổi trong từng nhóm điều trị. Kiểm tra mỗi tầng tuổi có người thuộc cả hai nhóm điều trị hay không (chồng lấn trong mẫu), rồi so sánh cơ cấu tuổi của hai nhóm điều trị (cân bằng biến nền).</p>",
          hint: [
            "Mới: tổng $80+120=200$; dưới 50: $80/200=40\\%$.",
            "Cũ: tổng $190+60=250$; dưới 50: $190/250=76\\%$.",
            "Mỗi tầng có cả hai nhóm (dưới 50: 80 mới, 190 cũ; từ 50: 120 mới, 60 cũ) → chồng lấn có; nhưng cơ cấu 40\\% vs 76\\% → không cân bằng."
          ],
          solution: "<p><b>Tỷ lệ dưới 50 tuổi:</b></p><ul><li>Nhóm mới: tổng $80+120=200$ → $\\frac{80}{200}=40\\%$ dưới 50, $60\\%$ từ 50 trở lên.</li><li>Nhóm cũ: tổng $190+60=250$ → $\\frac{190}{250}=76\\%$ dưới 50, $24\\%$ từ 50 trở lên.</li></ul><p><b>Chồng lấn trong mẫu:</b> cả hai tầng tuổi đều có người ở cả hai nhóm điều trị: dưới 50 có 80 (mới) và 190 (cũ); từ 50 có 120 (mới) và 60 (cũ) → có thể so sánh trong từng tầng.</p><p><b>Cân bằng biến nền:</b> không cân bằng — nhóm cũ có $76\\%$ người dưới 50 so với $40\\%$ ở nhóm mới (lệch $36$ điểm phần trăm). Tuổi liên quan đến khả năng hồi phục nên so sánh thô giữa hai nhóm sẽ bị nhiễu bởi tuổi.</p>"
        },
        {
          label: "b", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính tỷ lệ hồi phục chung (chưa điều chỉnh theo tuổi) của mỗi nhóm điều trị và chênh lệch tỷ lệ điều trị mới trừ điều trị cũ. Tính thêm chênh lệch mới trừ cũ riêng trong từng tầng tuổi.</p>",
          hint: [
            "Mới chung: $(72+40)/(80+120)=112/200=56\\%$; Cũ chung: $(171+22)/(190+60)=193/250=77{,}2\\%$.",
            "Chênh lệch thô: $56-77{,}2=-21{,}2$ điểm phần trăm.",
            "Dưới 50: $72/80=90\\%$ vs $171/190=90\\%$ → $0$; từ 50: $40/120=33{,}33\\%$ vs $22/60=36{,}67\\%$ → $-3{,}33$ điểm phần trăm."
          ],
          solution: "<p><b>Tỷ lệ hồi phục chung:</b></p><ul><li>Mới: $\\frac{72+40}{80+120}=\\frac{112}{200}=\\boxed{56\\%}$.</li><li>Cũ: $\\frac{171+22}{190+60}=\\frac{193}{250}=\\boxed{77{,}2\\%}$.</li><li>Chênh lệch thô (mới − cũ): $56-77{,}2=\\boxed{-21{,}2}$ điểm phần trăm (mới thấp hơn).</li></ul><p><b>Chênh lệch trong từng tầng tuổi:</b></p><ul><li>Dưới 50: mới $\\frac{72}{80}=90\\%$; cũ $\\frac{171}{190}=90\\%$ → chênh lệch $\\boxed{0}$ điểm phần trăm.</li><li>Từ 50: mới $\\frac{40}{120}=33{,}33\\%$; cũ $\\frac{22}{60}=36{,}67\\%$ → chênh lệch $\\frac13-\\frac{11}{30}=-\\frac{1}{30}\\approx\\boxed{-3{,}33}$ điểm phần trăm.</li></ul><p>Nhận xét: một khi so trong cùng tầng tuổi, chênh lệch gần như biến mất; chênh lệch thô $-21{,}2$ điểm phần trăm chủ yếu do nhóm cũ có nhiều người trẻ (dưới 50) hơn — nhiễu tuổi (nghịch lý Simpson).</p>"
        },
        {
          label: "c", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính tỷ lệ hồi phục đã chuẩn hóa của từng nhóm điều trị bằng cùng cơ cấu tuổi: $60\\%$ dưới 50 và $40\\%$ từ 50 trở lên. Tính chênh lệch mới trừ cũ sau chuẩn hóa và so sánh với chênh lệch thô ở ý b.</p>",
          hint: [
            "Mới chuẩn hóa: $0{,}6(90\\%)+0{,}4(33{,}33\\%)$.",
            "Cũ chuẩn hóa: $0{,}6(90\\%)+0{,}4(36{,}67\\%)$.",
            "$54+13{,}33=67{,}33\\%$ vs $54+14{,}67=68{,}67\\%$ → chênh lệch $\\approx-1{,}33$ điểm phần trăm."
          ],
          solution: "<p><b>Chuẩn hóa theo cơ cấu $60\\%$ dưới 50 / $40\\%$ từ 50:</b></p><p>$$\\text{Mới}^{\\text{std}}=0{,}60\\cdot90\\%+0{,}40\\cdot33{,}33\\%=54\\%+13{,}33\\%=\\boxed{67{,}33\\%}\\ \\left(=\\frac{101}{150}\\right).$$</p><p>$$\\text{Cũ}^{\\text{std}}=0{,}60\\cdot90\\%+0{,}40\\cdot36{,}67\\%=54\\%+14{,}67\\%=\\boxed{68{,}67\\%}\\ \\left(=\\frac{103}{150}\\right).$$</p><p><b>Chênh lệch sau chuẩn hóa:</b> $67{,}33-68{,}67=\\boxed{-1{,}33}$ điểm phần trăm (đúng $-\\frac{2}{150}=-\\frac{4}{3}$ điểm phần trăm).</p><p><b>So với chênh lệch thô $-21{,}2$ điểm phần trăm:</b> sau khi chuẩn hóa cùng cơ cấu tuổi, chênh lệch chỉ còn $\\approx-1{,}33$ điểm phần trăm — nhỏ hơn nhiều. Phần lớn chênh lệch thô là do nhóm cũ có cơ cấu tuổi trẻ hơn (76\\% dưới 50 so với 40\\%), không phải do phương pháp. Kết luận: sau khi chuẩn hóa, hai phương pháp gần như tương đương (nhóm cũ còn hơi nhỉnh hơn $1{,}33$ điểm phần trăm).</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Hai nhóm điều trị đều có người ở cả hai tầng tuổi cho biết điều gì?</p>",
          options: [
            "Có thể so sánh trong cả hai tầng, nhưng vẫn có thể còn nhiễu.",
            "Điều trị đã được gán ngẫu nhiên.",
            "Tuổi có cùng phân bố."
          ],
          answer: 0,
          why: "Có người ở cả hai tầng trong mỗi tầng = có chồng lấn trong mẫu → so sánh được trong tầng. Tuy nhiên đây là nghiên cứu quan sát: vẫn có thể còn biến gây nhiễu chưa đo khác; chồng lấn không chứng minh đã gán ngẫu nhiên và cũng không có nghĩa tuổi cùng phân bố (40\\% vs 76\\%).",
          notes: [
            "Đúng: chồng lấn trong mẫu cho phép so sánh trong từng tầng, nhưng còn tiềm năng nhiễu.",
            "Sai: không có thông tin về cơ chế gán ngẫu nhiên; đây là so sánh quan sát theo nhóm điều trị.",
            "Sai: cơ cấu tuổi rất khác (40\\% so với 76\\% dưới 50)."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Mỗi hàng của <code>df</code> là một cặp (nhóm tuổi, nhóm điều trị); <code>dieu_tri</code> là tên điều trị, <code>v</code> là số khỏi, <code>n</code> là số người. Tỷ lệ thô theo điều trị được tính bằng gì?</p><pre><code>g = df.groupby(\"dieu_tri\")</code></pre>",
          options: [
            "<code>g[\"n\"].sum()/g[\"v\"].sum()</code>",
            "<code>g[\"v\"].sum()/g[\"n\"].sum()</code>",
            "<code>g[\"v\"].mean()</code>",
            "<code>(df.v/df.n).mean()</code>"
          ],
          answer: 1,
          why: "Tỷ lệ thô theo nhóm = tổng số khỏi / tổng số người trong nhóm = <code>g[\"v\"].sum()/g[\"n\"].sum()</code>: mới $112/200=56\\%$, cũ $193/250=77{,}2\\%$.",
          notes: [
            "Sai: đảo tử mẫu (n/v) — không phải tỷ lệ khỏi.",
            "Đúng: tổng khỏi chia tổng người theo từng điều trị.",
            "Sai: <code>mean()</code> của <code>v</code> lấy trung bình các số khỏi trong hai hàng — không phải tỷ lệ.",
            "Sai: <code>(df.v/df.n).mean()</code> lấy trung bình không trọng số tỷ lệ hai tầng (mỗi hàng một phiếu) — sai cơ cấu."
          ]
        }
      ]
    },
    {
      id: "mau-13.3",
      title: "Mẫu 13.3 · Dạng 3 — Phân khối & ước lượng có trọng số",
      source: { file: "gioihan", page: 36, text: "Giới hạn ôn thi · tr. 36–37" },
      stem: "<p>Mỗi lớp có $30$ sinh viên. Các lớp được chia thành hai khối theo điểm đầu vào (cao và thấp). Trong mỗi khối, một nửa số lớp được gán ngẫu nhiên dùng cách mới. Mỗi số trong bảng là điểm trung bình của một lớp.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Khối</th><th>Điểm các lớp mới</th><th>Điểm các lớp cũ</th></tr></thead><tbody><tr><td>Cao</td><td>84, 86</td><td>80, 82</td></tr><tr><td>Thấp</td><td>72, 74, 76</td><td>66, 68, 70</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Xác định đơn vị phân bổ, đơn vị đo và tổng số lớp. Tính chênh lệch mới trừ cũ trong mỗi khối.</p>",
          hint: [
            "Đơn vị phân bổ = lớp (10 lớp); đơn vị đo = sinh viên (điểm từng sinh viên).",
            "Khối cao: $2+2=4$ lớp; khối thấp: $3+3=6$ lớp; tổng $10$ lớp.",
            "Cao: $\\frac{84+86}{2}-\\frac{80+82}{2}=85-81=4$; Thấp: $\\frac{72+74+76}{3}-\\frac{66+68+70}{3}=74-68=6$."
          ],
          solution: "<p><b>Đơn vị phân bổ:</b> <b>lớp</b> (mỗi lớp được gán ngẫu nhiên cách mới hoặc cũ trong khối của nó). <b>Đơn vị đo:</b> <b>sinh viên</b> (điểm từng sinh viên; mỗi lớp 30 sinh viên).</p><p><b>Tổng số lớp:</b> khối cao: $2+2=4$ lớp; khối thấp: $3+3=6$ lớp → tổng $\\boxed{10}$ lớp ($300$ sinh viên).</p><p><b>Chênh lệch mới trừ cũ trong từng khối:</b></p><ul><li>Khối cao: mới $\\frac{84+86}{2}=85$; cũ $\\frac{80+82}{2}=81$ → chênh lệch $\\boxed{+4}$ điểm.</li><li>Khối thấp: mới $\\frac{72+74+76}{3}=74$; cũ $\\frac{66+68+70}{3}=68$ → chênh lệch $\\boxed{+6}$ điểm.</li></ul>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Ước lượng tác động trung bình (điểm mới trừ cũ) cho toàn bộ sinh viên tham gia, dùng tỷ trọng sinh viên của từng khối làm trọng số. So sánh với trung bình cộng không trọng số của hai chênh lệch ở ý a.</p>",
          hint: [
            "Khối cao: $4$ lớp $\\times30=120$ SV; khối thấp: $6\\times30=180$ SV; tổng $300$ → trọng số $0{,}4$ và $0{,}6$.",
            "Có trọng số: $0{,}4(4)+0{,}6(6)=1{,}6+3{,}6=5{,}2$.",
            "Không trọng số: $(4+6)/2=5{,}0$ — thấp hơn $0{,}2$ vì bỏ qua việc khối thấp chiếm 60% sinh viên."
          ],
          solution: "<p><b>Trọng số theo sinh viên:</b></p><ul><li>Khối cao: $4\\ \\text{lớp}\\times30=120$ sinh viên ($4/10=40\\%$).</li><li>Khối thấp: $6\\ \\text{lớp}\\times30=180$ sinh viên ($6/10=60\\%$).</li></ul><p><b>Ước lượng có trọng số</b> cho sinh viên tham gia:</p><p>$$\\hat\\tau=0{,}4\\times4+0{,}6\\times6=1{,}6+3{,}6=\\boxed{5{,}2\\text{ điểm}}.$$</p><p><b>Trung bình cộng không trọng số:</b> $\\frac{4+6}{2}=\\boxed{5{,}0}$ điểm.</p><p>Khác nhau $0{,}2$ điểm: trung bình không trọng số cho hai khối cùng trọng số $50/50$, trong khi khối thấp (tác động lớn hơn $6>4$) chiếm $60\\%$ sinh viên tham gia → ước lượng đúng cho người tham gia phải nặng trọng số khối thấp hơn → $5{,}2>5{,}0$.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Nếu áp dụng vào quần thể có $70\\%$ sinh viên thuộc khối cao, tính lại trung bình có trọng số, giả sử tác động trong khối giữ nguyên.</p>",
          hint: [
            "Trọng số mới: khối cao $0{,}7$, khối thấp $0{,}3$.",
            "$0{,}7(4)+0{,}3(6)$.",
            "$=2{,}8+1{,}8=4{,}6$ điểm."
          ],
          solution: "<p>Quần thể mục tiêu: $70\\%$ khối cao, $30\\%$ khối thấp. Giả sử tác động trong khối giữ nguyên ($+4$ và $+6$):</p><p>$$\\hat\\tau_{\\text{mục tiêu}}=0{,}7\\times4+0{,}3\\times6=2{,}8+1{,}8=\\boxed{4{,}6\\text{ điểm}}.$$</p><p>(Khác $5{,}2$ ở ý b vì quần thể mục tiêu có nhiều sinh viên khối cao hơn — nơi tác động nhỏ hơn.)</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Vì sao ước lượng có trọng số cho sinh viên tham gia ở ý b và ước lượng cho quần thể mới ở ý c có thể khác nhau?</p>",
          options: [
            "Cùng một phương pháp buộc phải có tác động như nhau ở hai khối.",
            "Cần nhân mỗi chênh lệch với $30$ một lần nữa.",
            "Cơ cấu quần thể đích thay đổi trong khi hai khối có tác động khác nhau."
          ],
          answer: 2,
          why: "Tác động trong khối khác nhau ($4$ vs $6$). Ước lượng có trọng số phụ thuộc cơ cấu khối của quần thể đích: người tham gia có 40% khối cao → 5,2; quần thể mục tiêu 70% khối cao → 4,6. Đổi cơ cấu → đổi trung bình có trọng số.",
          notes: [
            "Sai: chính vì tác động hai khối khác nhau (4 và 6) nên đổi trọng số mới làm đổi kết quả.",
            "Sai: mỗi lớp đã 30 sinh viên; nhân 30 chỉ đổi đơn vị tổng, không đổi cơ cấu trọng số.",
            "Đúng: cơ cấu quần thể đích đổi (40/60 → 70/30) trong khi tác động khối khác nhau."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>a</code> và <code>b</code> là chênh lệch mới trừ cũ ở khối cao và thấp. Lệnh này nhắm đến quần thể nào?</p><pre><code>np.average([a,b], weights=[4,6])</code></pre>",
          options: [
            "Riêng bốn lớp khối cao.",
            "Quần thể có $70\\%$ học sinh khối cao.",
            "Quần thể có hai khối cùng trọng số.",
            "Mười lớp tham gia với sĩ số bằng nhau."
          ],
          answer: 3,
          why: "Trọng số $[4, 6]$ là số lớp của hai khối (4 lớp cao, 6 lớp thấp). Vì mỗi lớp có sĩ số bằng nhau ($30$) nên trọng số theo lớp = trọng số theo sinh viên → ước lượng cho 10 lớp tham gia (quần thể tham gia), tức $5{,}2$ điểm.",
          notes: [
            "Sai: riêng khối cao thì chỉ dùng <code>a</code> (không phải trung bình hai khối).",
            "Sai: quần thể 70% khối cao cần trọng số $[0{,}7, 0{,}3]$ (hay $[7,3]$), không phải $[4,6]$.",
            "Sai: hai khối cùng trọng số là trung bình cộng $[1,1]$, không phải $[4,6]$.",
            "Đúng: $[4,6]$ = số lớp (bằng nhau về sĩ số), ước lượng cho 10 lớp tham gia."
          ]
        }
      ]
    },
    {
      id: "mau-13.4",
      title: "Mẫu 13.4 · Dạng 4 — Kiểm định hai tỷ lệ (thử nghiệm A/B)",
      source: { file: "gioihan", page: 37, text: "Giới hạn ôn thi · tr. 37–38" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Mỗi người dùng được gán ngẫu nhiên vào đúng một giao diện và chỉ tham gia một lần. Giả sử mọi người tuân thủ phân bổ, không ảnh hưởng lẫn nhau và các kết quả độc lập trong mô hình kiểm định hai tỷ lệ.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Giao diện</th><th>Số người</th><th>Hoàn tất</th></tr></thead><tbody><tr><td>A</td><td>1200</td><td>90</td></tr><tr><td>B</td><td>1200</td><td>126</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính tỷ lệ hoàn tất của mỗi giao diện. Tính chênh lệch B trừ A theo điểm phần trăm và mức tăng tương đối so với tỷ lệ hoàn tất của A theo phần trăm.</p>",
          hint: [
            "$\\hat p_A=90/1200=0{,}075=7{,}5\\%$; $\\hat p_B=126/1200=0{,}105=10{,}5\\%$.",
            "Chênh lệch: $10{,}5-7{,}5=3$ điểm phần trăm.",
            "Tăng tương đối: $\\frac{3}{7{,}5}=0{,}4=40\\%$."
          ],
          solution: "<p><b>Tỷ lệ hoàn tất:</b></p><p>$$\\hat p_A=\\frac{90}{1200}=0{,}075=\\boxed{7{,}5\\%},\\qquad \\hat p_B=\\frac{126}{1200}=0{,}105=\\boxed{10{,}5\\%}.$$</p><p><b>Chênh lệch B trừ A:</b> $10{,}5\\%-7{,}5\\%=\\boxed{3}$ điểm phần trăm.</p><p><b>Mức tăng tương đối so với A:</b></p><p>$$\\frac{0{,}105-0{,}075}{0{,}075}=\\frac{0{,}03}{0{,}075}=0{,}40=\\boxed{40\\%}.$$</p><p>(B có tỷ lệ hoàn tất cao hơn A 3 điểm phần trăm, tương đương tăng 40% so với nền 7,5% của A.)</p>"
        },
        {
          label: "b", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Gọi $p_A$ và $p_B$ là tỷ lệ hoàn tất tổng thể của hai giao diện. Viết giả thuyết không và đối thuyết hai phía; tính tỷ lệ hoàn tất gộp dưới giả thuyết không. Tính số người kỳ vọng hoàn tất và không hoàn tất ở từng nhóm theo giả thuyết không để kiểm tra điều kiện xấp xỉ chuẩn.</p>",
          hint: [
            "$H_0: p_A=p_B$ vs $H_A: p_A\\ne p_B$.",
            "$\\hat p_{\\text{gộp}}=\\frac{90+126}{1200+1200}=\\frac{216}{2400}=0{,}09$.",
            "Kỳ vọng mỗi nhóm: hoàn tất $1200(0{,}09)=108$; không hoàn tất $1200(0{,}91)=1092$ — đều $\\ge10$."
          ],
          solution: "<p><b>Giả thuyết:</b> $H_0: p_A=p_B$ (không khác nhau) vs $H_A: p_A\\ne p_B$ (hai phía).</p><p><b>Tỷ lệ gộp dưới $H_0$:</b></p><p>$$\\hat p=\\frac{90+126}{1200+1200}=\\frac{216}{2400}=\\boxed{0{,}09}.$$</p><p><b>Tần số kỳ vọng theo $H_0$</b> (mỗi nhóm 1200 người, cùng tỷ lệ 0,09):</p><ul><li>Hoàn tất: $1200\\times0{,}09=\\boxed{108}$ người mỗi nhóm.</li><li>Không hoàn tất: $1200\\times0{,}91=\\boxed{1092}$ người mỗi nhóm.</li></ul><p>Tất cả tần số kỳ vọng $\\ge10$ → điều kiện xấp xỉ chuẩn thỏa mãn (cũng có $n_A\\hat p_A,n_A(1-\\hat p_A),n_B\\hat p_B,n_B(1-\\hat p_B)$ đều lớn).</p>"
        },
        {
          label: "c", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính sai số chuẩn gộp, thống kê $z$ và kết luận ở mức $5\\%$ với ngưỡng $1{,}96$. Gợi ý: căn bậc hai của $0{,}0001365$ xấp xỉ $0{,}01168$.</p>",
          hint: [
            "$SE_{\\text{gộp}}=\\sqrt{\\hat p(1-\\hat p)(1/n_A+1/n_B)}=\\sqrt{0{,}09\\cdot0{,}91\\cdot2/1200}$.",
            "$=\\sqrt{0{,}0001365}\\approx0{,}01168$.",
            "$z=\\frac{0{,}105-0{,}075}{0{,}01168}\\approx2{,}57>1{,}96$ → bác bỏ $H_0$."
          ],
          solution: "<p><b>Sai số chuẩn gộp:</b></p><p>$$SE_{\\text{gộp}}=\\sqrt{\\hat p(1-\\hat p)\\left(\\frac1{n_A}+\\frac1{n_B}\\right)}=\\sqrt{0{,}09\\times0{,}91\\times\\left(\\frac1{1200}+\\frac1{1200}\\right)}$$</p><p>$$=\\sqrt{0{,}09\\times0{,}91\\times\\frac{2}{1200}}=\\sqrt{0{,}0001365}\\approx\\boxed{0{,}01168}.$$</p><p><b>Thống kê $z$:</b></p><p>$$z=\\frac{\\hat p_B-\\hat p_A}{SE_{\\text{gộp}}}=\\frac{0{,}105-0{,}075}{0{,}01168}=\\frac{0{,}03}{0{,}01168}\\approx\\boxed{2{,}57}.$$</p><p><b>Kết luận:</b> $|z|\\approx2{,}57>1{,}96$ → <b>bác bỏ $H_0$</b> ở mức $5\\%$ (hai phía): có bằng chứng tỷ lệ hoàn tất của hai giao diện khác nhau; giao diện B có tỷ lệ hoàn tất cao hơn A.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Kết quả nào được phép diễn giải từ thiết kế và biến đã đo?</p>",
          options: [
            "Tác động của giao diện lên tỷ lệ hoàn tất trong thử nghiệm.",
            "Phần trăm tăng doanh thu bằng mức tăng tương đối của tỷ lệ hoàn tất.",
            "Tác động lên doanh thu năm sau."
          ],
          answer: 0,
          why: "Gán ngẫu nhiên từng người + đo biến kết quả là tỷ lệ hoàn tất → được phép kết luận nhân quả về tác động của giao diện lên tỷ lệ hoàn tất trong phạm vi thử nghiệm. Không có dữ liệu doanh thu, và không suy rộng sang năm sau.",
          notes: [
            "Đúng: kết luận nhân quả cho đúng biến kết quả đã đo và phạm vi thử nghiệm.",
            "Sai: tỷ lệ hoàn tất tăng 40% không có nghĩa doanh thu tăng 40% — cần đo doanh thu.",
            "Sai: thử nghiệm không đo doanh thu năm sau; không suy rộng thời gian."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Mảng <code>k</code> và <code>n</code> theo thứ tự A, B. Kết quả trả về là gì?</p><pre><code>k = np.array([90,126])\nn = np.array([1200,1200])\nprint(100*np.diff(k/n)[0])</code></pre>",
          options: [
            "Chênh lệch tỷ lệ hoàn tất của giao diện B trừ giao diện A bằng $3$ điểm phần trăm.",
            "Tỷ lệ gộp $3\\%$.",
            "Giá trị $p$ là $0{,}03$.",
            "Mức tăng tương đối $3\\%$."
          ],
          answer: 0,
          why: "<code>k/n</code> $=[0{,}075;\\ 0{,}105]$; <code>np.diff</code> $=[0{,}03]$; nhân 100 → $3$ = chênh lệch B − A theo điểm phần trăm (không phải tỷ lệ gộp, không phải $p$-giá trị hay tăng tương đối).",
          notes: [
            "Đúng: 3 điểm phần trăm = $(10{,}5\\%-7{,}5\\%)$.",
            "Sai: tỷ lệ gộp là $216/2400=9\\%$, không phải 3\\%.",
            "Sai: $p$-giá trị không tính bằng hiệu tỷ lệ; với $z\\approx2{,}57$ thì $p\\approx0{,}010$.",
            "Sai: tăng tương đối là $0{,}03/0{,}075=40\\%$, không phải 3\\%."
          ]
        }
      ]
    },
    {
      id: "mau-13.5",
      title: "Mẫu 13.5 · Dạng 5 — Thuần tập vs bệnh–chứng; RR, OR",
      source: { file: "gioihan", page: 38, text: "Giới hạn ôn thi · tr. 38" },
      stem: "<p>Hai nghiên cứu về bụi và bệnh hô hấp có thiết kế khác nhau. Ở nghiên cứu I, hai nhóm được theo dõi trong cùng một khoảng thời gian để ghi nhận ca mắc mới. Ở nghiên cứu II, người chứng là người không mắc bệnh.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Nghiên cứu</th><th>Nhóm chọn ban đầu</th><th>Kết quả ghi nhận</th></tr></thead><tbody><tr><td>I</td><td>100 người phơi nhiễm</td><td>20 mắc mới</td></tr><tr><td>I</td><td>200 người không phơi nhiễm</td><td>20 mắc mới</td></tr><tr><td>II</td><td>40 ca bệnh</td><td>24 từng phơi nhiễm</td></tr><tr><td>II</td><td>80 người chứng</td><td>24 từng phơi nhiễm</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Gọi tên thiết kế của từng nghiên cứu. Với mỗi nghiên cứu, lập một bảng tần số liên hợp $2\\times2$: hàng là có/không phơi nhiễm bụi, cột là có/không mắc bệnh, điền số người vào bốn ô và bổ sung tổng hàng, tổng cột. Giả sử ở I mọi người đều chưa mắc bệnh lúc ban đầu.</p>",
          hint: [
            "I: chọn theo phơi nhiễm, theo dõi ca mới → thuần tập (cohort).",
            "II: chọn theo bệnh (ca bệnh/người chứng), hỏi phơi nhiễm quá khứ → bệnh–chứng (case-control).",
            "Bảng I: phơi nhiễm 20 bệnh/80 không; không phơi nhiễm 20/180. Bảng II: ca bệnh 24 phơi nhiễm/16 không; chứng 24/56."
          ],
          solution: "<p><b>Nghiên cứu I — thuần tập (cohort):</b> chọn nhóm theo <b>phơi nhiễm</b> rồi theo dõi ghi ca mắc mới.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Nghiên cứu I</th><th>Có bệnh</th><th>Không bệnh</th><th>Tổng</th></tr></thead><tbody><tr><td>Có phơi nhiễm</td><td>20</td><td>80</td><td>100</td></tr><tr><td>Không phơi nhiễm</td><td>20</td><td>180</td><td>200</td></tr><tr><td>Tổng</td><td>40</td><td>260</td><td>300</td></tr></tbody></table></div><p><b>Nghiên cứu II — bệnh–chứng (case-control):</b> chọn nhóm theo <b>bệnh</b> (ca bệnh và người chứng không bệnh), xác định phơi nhiễm trong quá khứ.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Nghiên cứu II</th><th>Có bệnh (ca)</th><th>Không bệnh (chứng)</th><th>Tổng</th></tr></thead><tbody><tr><td>Từng phơi nhiễm</td><td>24</td><td>24</td><td>48</td></tr><tr><td>Chưa từng phơi nhiễm</td><td>16</td><td>56</td><td>72</td></tr><tr><td>Tổng</td><td>40</td><td>80</td><td>120</td></tr></tbody></table></div>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Với nghiên cứu I, tính nguy cơ mắc bệnh trong từng nhóm phơi nhiễm, hiệu nguy cơ (phơi nhiễm trừ không phơi nhiễm), tỷ số nguy cơ (RR) và tỷ số odds mắc bệnh (OR), đều so sánh nhóm phơi nhiễm với nhóm không phơi nhiễm. Giải thích vì sao RR và OR có thể khác nhau từ cùng một bảng.</p>",
          hint: [
            "Nguy cơ: phơi nhiễm $20/100=0{,}2$; không phơi nhiễm $20/200=0{,}1$.",
            "RD $=0{,}1$; RR $=0{,}2/0{,}1=2$.",
            "OR $=\\frac{20/80}{20/180}=\\frac{0{,}25}{0{,}1111}=2{,}25$; khác RR vì odds $=p/(1-p)$ phóng đại khi $p$ không nhỏ."
          ],
          solution: "<p><b>Nguy cơ mắc bệnh:</b></p><ul><li>Phơi nhiễm: $p_1=\\frac{20}{100}=\\boxed{0{,}20}$ ($20\\%$).</li><li>Không phơi nhiễm: $p_0=\\frac{20}{200}=\\boxed{0{,}10}$ ($10\\%$).</li></ul><p><b>Hiệu nguy cơ:</b> $RD=p_1-p_0=0{,}20-0{,}10=\\boxed{0{,}10}$ (tăng $10$ điểm phần trăm).</p><p><b>Tỷ số nguy cơ:</b></p><p>$$RR=\\frac{p_1}{p_0}=\\frac{0{,}20}{0{,}10}=\\boxed{2{,}0}.$$</p><p><b>Tỷ số odds:</b> odds phơi nhiễm $=\\frac{20}{80}=0{,}25$; odds không phơi nhiễm $=\\frac{20}{180}=0{,}1111$:</p><p>$$OR=\\frac{20/80}{20/180}=\\frac{0{,}25}{0{,}1111}=\\boxed{2{,}25}.$$</p><p><b>Vì sao RR và OR khác nhau:</b> RR so sánh nguy cơ $p$, còn OR so sánh odds $\\frac{p}{1-p}$. Ở đây $OR=RR\\cdot\\frac{1-p_0}{1-p_1}=2\\cdot\\frac{0{,}90}{0{,}80}=2{,}25$ — khi bệnh không hiếm ($p$ cỡ 10–20\\%), odds khác xa nguy cơ nên OR lệch xa 1 hơn RR. Chỉ khi bệnh hiếm ($p$ nhỏ, $1-p\\approx1$) thì $OR\\approx RR$.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Với nghiên cứu II, tính tỷ số odds từng phơi nhiễm ở ca bệnh so với người chứng (OR). Nếu nhân đôi số người chứng ở cả hai mức phơi nhiễm và giữ nguyên số ca bệnh, OR thay đổi thế nào?</p>",
          hint: [
            "$OR=\\frac{24\\cdot56}{16\\cdot24}=\\frac{1344}{384}$.",
            "$=3{,}5$.",
            "Nhân đôi chứng: 48 và 112 → $\\frac{24\\cdot112}{16\\cdot48}=3{,}5$ — không đổi."
          ],
          solution: "<p><b>OR từ bảng nghiên cứu II:</b></p><p>$$OR=\\frac{a\\,d}{b\\,c}=\\frac{24\\times56}{16\\times24}=\\frac{1344}{384}=\\boxed{3{,}5}.$$</p><p>(Odds phơi nhiễm ở ca bệnh $=24/16=1{,}5$; ở người chứng $=24/56\\approx0{,}429$; tỷ số $=1{,}5/0{,}429=3{,}5$.)</p><p><b>Nhân đôi số người chứng</b> (từ 24→48 phơi nhiễm, 56→112 không phơi nhiễm), giữ nguyên ca bệnh:</p><p>$$OR'=\\frac{24\\times112}{16\\times48}=\\frac{2688}{768}=3{,}5=\\boxed{\\text{không đổi}}.$$</p><p>Lý do: $OR=\\frac{\\text{odds phơi nhiễm ở ca}}{\\text{odds phơi nhiễm ở chứng}}$; nhân cả tử và mẫu của odds ở nhóm chứng với cùng hệ số (ở đây $2$) thì tỷ số giữ nguyên. Vì vậy OR ước lượng được từ thiết kế bệnh–chứng mà không phụ thuộc tỷ lệ lấy mẫu ca/chứng.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Vì sao tỷ lệ ca bệnh trong mẫu II không cho trực tiếp nguy cơ bệnh tổng thể?</p>",
          options: [
            "Vì OR luôn bằng $1$.",
            "Vì số chứng lớn hơn số ca.",
            "Vì số ca và số chứng được xác định qua cơ chế chọn mẫu."
          ],
          answer: 2,
          why: "Trong nghiên cứu bệnh–chứng, số ca (40) và số chứng (80) do nhà nghiên cứu chọn theo thiết kế, không phải tỷ lệ bệnh trong tổng thể; vì vậy tỷ lệ ca trong mẫu (40/120) phụ thuộc cách chọn, không phải nguy cơ bệnh tổng thể. OR thì bất biến với cách chọn ca/chứng nên ước lượng được.",
          notes: [
            "Sai: OR ở đây $=3{,}5\\ne1$; 'OR luôn bằng 1' là phát biểu sai.",
            "Sai: cỡ chứng lớn hơn ca không phải lý do; thay đổi tỷ lệ chứng vẫn không cho nguy cơ tổng thể.",
            "Đúng: số ca/chứng do cơ chế chọn mẫu quyết định (chọn theo bệnh), không đại diện tỷ lệ bệnh của tổng thể."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>case</code> và <code>ctrl</code> là hai danh sách số người trong nhóm ca bệnh và nhóm chứng ở nghiên cứu II; mỗi danh sách theo thứ tự đã từng phơi nhiễm, chưa từng phơi nhiễm. Lệnh nào tính OR của phơi nhiễm ở ca bệnh so với người chứng?</p><pre><code>case = [24,16]\nctrl = [24,56]</code></pre>",
          options: [
            "<code>(24/40)/(24/80)</code>",
            "<code>(case[0]*ctrl[1])/(case[1]*ctrl[0])</code>",
            "<code>(24+24)/(16+56)</code>",
            "<code>(case[1]*ctrl[0])/(case[0]*ctrl[1])</code>"
          ],
          answer: 1,
          why: "OR $=a\\,d/(b\\,c)$ với $a=$ ca+phơi nhiễm (24), $b=$ ca+không phơi nhiễm (16), $c=$ chứng+phơi nhiễm (24), $d=$ chứng+không phơi nhiễm (56) → <code>(case[0]*ctrl[1])/(case[1]*ctrl[0])</code> $=(24\\times56)/(16\\times24)=3{,}5$.",
          notes: [
            "Sai: $(24/40)/(24/80)$ so sánh <b>tỷ lệ phơi nhiễm</b> ở ca (24/40) với chứng (24/80) — không phải odds, và bằng $2$ không phải $3{,}5$.",
            "Đúng: OR $=a\\,d/(b\\,c)=3{,}5$.",
            "Sai: $(24+24)/(16+56)=48/72\\approx0{,}667$ — tỷ lệ phơi nhiễm chung, không phải OR.",
            "Sai: nghịch đảo OR $=1/3{,}5\\approx0{,}286$."
          ]
        }
      ]
    }
  ],
  extras: [
    {
      id: "extra-13.1",
      title: "Luyện thêm 13.1 · Phân biệt Block vs Cluster & xấp xỉ OR ≈ RR khi bệnh hiếm (PS13 B9–11, B19)",
      source: { file: "ps13", page: 1, text: "Tự soạn theo dạng PS13 · B9–11, B19" },
      stem: "<p>Một trường có $10$ lớp, mỗi lớp $30$ sinh viên, muốn so sánh hai phương pháp học. Có hai cách bố trí: <b>(A)</b> chia lớp thành hai khối theo điểm đầu vào (cao/thấp), trong mỗi khối bốc thăm một nửa số lớp dùng phương pháp mới, nửa còn lại dùng phương pháp cũ; <b>(B)</b> bốc thăm $5$ trong $10$ lớp để cả lớp dùng phương pháp mới, $5$ lớp còn lại dùng phương pháp cũ, không phân khối.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Trong hai cách (A) và (B), đơn vị được phân bổ (cluster) là gì? Phân khối (block) trong (A) là gì? Giải thích sự khác nhau giữa block và cluster trong bố trí này.</p>",
          hint: [
            "Cả A và B: đơn vị được gán = lớp (cụm), vì cả lớp cùng một phương pháp.",
            "Block trong A = nhóm các lớp đồng nhất theo điểm đầu vào (cao/thấp).",
            "Cluster = đơn vị phân bổ (lớp); block = tầng thiết kế để bốc thăm trong từng tầng → block không phải đơn vị ngẫu nhiên hóa."
          ],
          solution: "<p><b>Cluster (đơn vị phân bổ):</b> cả hai cách đều gán phương pháp cho <b>lớp</b> — mỗi lớp là một cụm (cluster); toàn bộ 30 sinh viên trong lớp nhận cùng phương pháp. Có 10 đơn vị phân bổ (lớp), 300 quan sát (sinh viên).</p><p><b>Block (khối):</b> trong (A), các lớp được chia thành hai <b>khối theo điểm đầu vào</b> (cao, thấp) — mỗi khối là một nhóm lớp đồng nhất hơn về năng lực đầu vào. Bốc thăm diễn ra <b>trong từng khối</b>.</p><p><b>Khác nhau:</b></p><ul><li><b>Cluster</b> là đơn vị được gán can thiệp (lớp) — quyết định cấu trúc phụ thuộc của dữ liệu và số đơn vị ngẫu nhiên hóa.</li><li><b>Block</b> là tầng thiết kế theo biến nền (điểm đầu vào) để cân bằng biến này giữa nhóm mới/cũ; block không phải là đơn vị nhận can thiệp (sinh viên/lớp vẫn được gán). Phân khối giúp loại biến thiên do khác biệt giữa khối → ước lượng chính xác hơn.</li></ul><p>Ở (B) chỉ có cluster (lớp), không có block; bốc thăm 5/10 có thể cho hai nhóm lệch nhau về điểm đầu vào.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Nếu bỏ qua cấu trúc cụm và tính sai số chuẩn như thể 300 sinh viên là 300 quan sát độc lập, sai số chuẩn bị ước lượng quá nhỏ hay quá lớn? Giải thích và nêu hệ quả.</p>",
          hint: [
            "Sinh viên cùng lớp chia sẻ giảng viên, bạn học, môi trường → kết quả tương quan dương trong cụm.",
            "Cỡ mẫu hiệu quả nhỏ hơn 300; bỏ qua cụm làm $SE$ quá nhỏ (đánh giá quá cao độ chính xác).",
            "Hệ quả: khoảng tin cậy quá hẹp, $p$ quá nhỏ, dễ 'bác bỏ' $H_0$ sai (sai lầm loại I tăng)."
          ],
          solution: "<p><b>Sai số chuẩn bị ước lượng quá nhỏ.</b> Sinh viên trong cùng lớp chia sẻ giảng viên, thời khóa biểu, bạn bè, không khí học tập nên kết quả của họ <b>tương quan dương</b> (không độc lập). Khi bỏ qua cấu trúc cụm:</p><ul><li>Công thức $SE=s/\\sqrt{n}$ với $n=300$ giả định 300 quan sát độc lập, trong khi lượng thông tin độc lập thực gần với <b>số lớp</b> (10) hơn → $SE$ thực lớn hơn nhiều.</li><li>Hệ số thiết kế (design effect) $\\approx1+(m-1)\\rho$ với $m=30$ sinh viên/lớp, $\\rho>0$ là tương quan trong cụm → $SE$ thực $\\approx\\sqrt{1+29\\rho}$ lần lớn hơn.</li><li>Hệ quả: khoảng tin cậy quá hẹp, $p$-giá trị quá nhỏ, dễ bác bỏ $H_0$ khi không nên (tăng sai lầm loại I); cần phân tích cấp lớp (lớp là đơn vị) hoặc mô hình hiệu ứng hỗn hợp.</li></ul>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Một nghiên cứu thuần tập về bệnh hiếm: trong $8000$ người phơi nhiễm có $40$ người mắc bệnh; trong $8000$ người không phơi nhiễm có $20$ người mắc bệnh. Tính nguy cơ mỗi nhóm, RR và OR (phơi nhiễm so với không phơi nhiễm). Nhận xét về xấp xỉ $OR\\approx RR$.</p>",
          hint: [
            "$p_1=40/8000=0{,}005$; $p_0=20/8000=0{,}0025$.",
            "$RR=0{,}005/0{,}0025=2$.",
            "$OR=\\frac{40/7960}{20/7980}\\approx\\frac{0{,}005025}{0{,}002506}\\approx2{,}005$ — rất gần $RR=2$."
          ],
          solution: "<p><b>Nguy cơ:</b> $p_1=\\frac{40}{8000}=0{,}005$ ($0{,}5\\%$); $p_0=\\frac{20}{8000}=0{,}0025$ ($0{,}25\\%$) — bệnh hiếm.</p><p><b>RR:</b> $RR=\\frac{0{,}005}{0{,}0025}=\\boxed{2{,}0}$.</p><p><b>OR:</b> $a=40$, $b=8000-40=7960$, $c=20$, $d=8000-20=7980$:</p><p>$$OR=\\frac{40\\times7980}{7960\\times20}=\\frac{319\\,200}{159\\,200}\\approx\\boxed{2{,}005}.$$</p><p><b>Nhận xét:</b> $OR\\approx2{,}005\\approx RR=2{,}0$ — xấp xỉ rất tốt. Vì bệnh hiếm ($p_1=0{,}5\\%$, $p_0=0{,}25\\%$ nhỏ), $1-p\\approx1$ nên $OR=RR\\cdot\\frac{1-p_0}{1-p_1}\\approx RR\\cdot\\frac{0{,}9975}{0{,}995}\\approx RR$. Đây là lý do trong case-control (không tính được RR) người ta dùng OR như xấp xỉ RR khi bệnh hiếm.</p>"
        },
        {
          label: "d", kind: "essay",
          prompt: "<p>Một nghiên cứu khác về bệnh phổ biến: trong $1000$ người phơi nhiễm có $300$ người mắc bệnh; trong $1000$ người không phơi nhiễm có $200$ người mắc bệnh. Tính RR và OR; xấp xỉ $OR\\approx RR$ còn đúng không?</p>",
          hint: [
            "Nguy cơ: $0{,}30$ và $0{,}20$.",
            "$RR=0{,}30/0{,}20=1{,}5$.",
            "$OR=\\frac{300/700}{200/800}=\\frac{0{,}4286}{0{,}25}=1{,}714$ — lệch khỏi $RR$."
          ],
          solution: "<p><b>Nguy cơ:</b> $p_1=\\frac{300}{1000}=0{,}30$; $p_0=\\frac{200}{1000}=0{,}20$ (bệnh không hiếm).</p><p><b>RR:</b> $RR=\\frac{0{,}30}{0{,}20}=\\boxed{1{,}5}$.</p><p><b>OR:</b> $a=300$, $b=700$, $c=200$, $d=800$:</p><p>$$OR=\\frac{300\\times800}{700\\times200}=\\frac{240\\,000}{140\\,000}=\\boxed{1{,}714}.$$</p><p><b>Nhận xét:</b> $OR=1{,}714$ lệch $14\\%$ so với $RR=1{,}5$ — xấp xỉ $OR\\approx RR$ <b>không còn tốt</b>. Kiểm tra: $OR=RR\\cdot\\frac{1-p_0}{1-p_1}=1{,}5\\cdot\\frac{0{,}80}{0{,}70}=1{,}714$ ✓. Khi bệnh phổ biến, $(1-p_0)/(1-p_1)$ khác $1$ đáng kể nên OR phóng đại RR; không được dùng OR thay RR.</p>"
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Cho bảng nghiên cứu bệnh hiếm ở ý c: <code>a=40, b=7960, c=20, d=7980</code> (a: phơi nhiễm+có bệnh; b: phơi nhiễm+không bệnh; c: không phơi nhiễm+có bệnh; d: không phơi nhiễm+không bệnh). Biểu thức nào tính OR?</p>",
          options: [
            "<code>(a*d)/(b*c)</code>",
            "<code>(a/(a+b))/(c/(c+d))</code>",
            "<code>(a*c)/(b*d)</code>",
            "<code>(a+b)/(c+d)</code>"
          ],
          answer: 0,
          why: "OR $=\\frac{a\\,d}{b\\,c}=(40\\times7980)/(7960\\times20)\\approx2{,}005$. Biểu thức B là RR $=\\frac{a/(a+b)}{c/(c+d)}=2{,}0$; C và D không phải OR.",
          notes: [
            "Đúng: OR $=a\\,d/(b\\,c)\\approx2{,}005$.",
            "Sai: đây là RR $=\\frac{a/(a+b)}{c/(c+d)}=2{,}0$ — nguy cơ tương đối, không phải odds.",
            "Sai: $(a\\,c)/(b\\,d)$ trộn hai ô bệnh với hai ô không bệnh — không phải OR (giá trị rất nhỏ).",
            "Sai: $(a+b)/(c+d)=8000/8000=1$ — tỷ lệ cỡ nhóm phơi nhiễm/không phơi nhiễm."
          ]
        }
      ]
    }
  ]
};
