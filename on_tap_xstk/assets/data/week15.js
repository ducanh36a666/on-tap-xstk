/* Tuần 15 — Sai số dự đoán, quá khớp và hồi quy logistic */
(window.XSTK_WEEKS = window.XSTK_WEEKS || {})[15] = {
  week: 15,
  title: "Sai số dự đoán, quá khớp & hồi quy logistic",
  shortTitle: "Sai số & logistic",
  subtitle: "Đánh giá sai số ngoài mẫu, nhận diện quá khớp, xác suất từ hồi quy logistic, ngưỡng phân loại (precision, recall, F1) và tổn thất.",
  docs: [
    { kind: "slide", file: "week15", page: 5, label: "week15.pdf · tr. 5–41", note: "Sai số dự đoán ngoài mẫu, quá khớp, hồi quy logistic và phân loại theo ngưỡng." },
    { kind: "gioihan", file: "gioihan", page: 42, label: "Giới hạn ôn thi · Tuần 15 (tr. 42–44)", note: "Mẫu 15.1, 15.2, 15.3 (15.2a–c sẽ điều chỉnh số liệu)." },
    { kind: "ps", file: "ps15", page: 1, label: "problem_set_15.pdf · B1–14", note: "Bài ưu tiên làm tay: B1–14." }
  ],
  summary: [
    { h: "Sai số huấn luyện vs sai số ngoài mẫu", body: "<p>$$RMSE=\\sqrt{\\frac{1}{n}\\sum_{i=1}^n(y_i-\\hat y_i)^2}=\\sqrt{\\frac{RSS}{n}},$$ cùng đơn vị với $y$ (giây, ...). Khi tăng độ phức tạp mô hình (bậc đa thức):</p><ul><li>RMSE <b>huấn luyện</b> luôn giảm hoặc không tăng — mô hình linh hoạt hơn khớp được cả dữ liệu đã có.</li><li>RMSE <b>ngoài mẫu</b> (tập không dùng để khớp) thường giảm lúc đầu rồi tăng ⇒ <b>quá khớp</b> (overfitting).</li></ul><p><b>Dấu hiệu quá khớp:</b> khoảng cách $RMSE_{\\text{ngoài}}-RMSE_{\\text{huấn luyện}}$ lớn dần; có bước tăng bậc mà RMSE huấn luyện vẫn giảm nhưng RMSE ngoài mẫu tăng. Chọn mô hình theo sai số <b>ngoài mẫu</b> (hoặc CV), không theo RMSE huấn luyện.</p>" },
    { h: "Từ RMSE sang RSS", body: "<p>Trên cùng một tập đánh giá gồm $n$ quan sát: $$RSS=\\sum_{i=1}^n(y_i-\\hat y_i)^2=n\\cdot RMSE^2.$$</p><p>Ví dụ $n=100$: $RMSE=0{,}25\\Rightarrow RSS=100\\cdot0{,}25^2=100\\cdot0{,}0625=6{,}25$; $RMSE=1{,}90\\Rightarrow RSS=100\\cdot3{,}61=361$. RMSE cùng đơn vị $y$ nên <b>trực tiếp</b> so được giữa hai mô hình ($1{,}90-0{,}25=1{,}65$ giây); còn RSS có đơn vị $y^2$ và tăng theo bình phương tỷ lệ ($361/6{,}25=57{,}76$ lần).</p>" },
    { h: "Hồi quy logistic: log-odds, odds và xác suất", body: "<p>$$\\eta=\\ln\\frac{p}{1-p}=b_0+b_1x,\\qquad p=\\frac{1}{1+e^{-\\eta}}=\\frac{e^{\\eta}}{1+e^{\\eta}},\\qquad \\text{odds}=e^{\\eta}=\\frac{p}{1-p}.$$</p><p>$\\eta$ là log-odds (có thể âm/dương); odds $>0$; $p\\in(0,1)$. Mỗi đơn vị $x$ tăng thêm làm <b>log-odds</b> tăng thêm $b_1$ và <b>nhân odds</b> với $e^{b_1}$ — tỷ số odds giữa hai mức $x$ cách nhau $\\Delta$ là $e^{b_1\\Delta}$, không phụ thuộc $x$. Xác suất $p$ là đường cong S: hiệu ứng của $x$ lên $p$ lớn nhất quanh $p=0{,}5$ và nhỏ dần ở hai đuôi, nên $b_1$ <b>không</b> phải \"số điểm phần trăm xác suất tăng thêm\" mỗi đơn vị $x$.</p>" },
    { h: "Ngưỡng phân loại, ma trận nhầm lẫn, precision & recall", body: "<p>Gán $\\hat y=1$ khi $p\\ge t$ (\"đạt hoặc vượt ngưỡng\"), ngược lại $\\hat y=0$. Ma trận nhầm lẫn $2\\times2$:</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th></th><th>Dự đoán 0</th><th>Dự đoán 1</th></tr></thead><tbody><tr><td>Thật 0</td><td>TN</td><td>FP (dương tính giả)</td></tr><tr><td>Thật 1</td><td>FN (âm tính giả)</td><td>TP</td></tr></tbody></table></div><p>$$\\text{Tỷ lệ sai}=\\frac{FP+FN}{N},\\quad \\text{Precision}=\\frac{TP}{TP+FP},\\quad \\text{Recall}=\\frac{TP}{TP+FN},$$</p><p>$$F_1=\\frac{2\\cdot\\text{Precision}\\cdot\\text{Recall}}{\\text{Precision}+\\text{Recall}}=\\frac{2TP}{2TP+FP+FN}.$$</p><p><b>Hạ ngưỡng</b> làm điều kiện $p\\ge t$ lỏng hơn ⇒ số giao dịch được gán lớp 1 <b>không giảm</b> (có thể tăng). Recall thường tăng; precision <b>không</b> luôn tăng (có thể tăng hoặc giảm); tổng tổn thất <b>không</b> luôn giảm. $F_1=0$ nếu precision $=0$ hoặc recall $=0$.</p>" },
    { h: "Mất cân bằng lớp & tổn thất theo chi phí", body: "<p>Khi lớp 1 hiếm (vd. $20/1000$ dương), dự đoán tất cả là lớp 0 cho accuracy $=980/1000=98\\%$ nhưng recall $=0$, $F_1=0$ — <b>nghịch lý accuracy</b>. Vì vậy phải xem precision, recall, $F_1$ hoặc tổng tổn thất. Tổng tổn thất $=c_{FP}\\cdot FP+c_{FN}\\cdot FN$ (phân loại đúng không tốn); thử mọi ngưỡng và chọn ngưỡng cho tổng tổn thất nhỏ nhất. Khi FN đắt hơn FP nhiều lần, ngưỡng thấp hơn có thể thắng dù precision giảm.</p>" },
    { h: "Cross-validation $K$ fold", body: "<p>Chia dữ liệu thành $K$ phần; mỗi phần lần lượt làm tập kiểm định, $K-1$ phần còn lại làm tập huấn luyện ⇒ $K$ giá trị sai số $e_1,\\dots,e_K$. Ước lượng sai số ngoài mẫu: $$\\bar e=\\frac1K\\sum_{k=1}^K e_k,\\qquad s=\\sqrt{\\frac{\\sum_{k=1}^K(e_k-\\bar e)^2}{K-1}}.$$</p><p>$s$ (chia $K-1$, độ lệch chuẩn mẫu) đo <b>độ ổn định</b> giữa các fold; sai số chuẩn của trung bình là $s/\\sqrt K$. So sánh mô hình theo $\\bar e$ nhưng phải xét cả $s$: chênh lệch trung bình nhỏ hơn biến thiên giữa các fold thì chưa kết luận chắc chắn.</p>" }
  ],
  traps: [
    { title: "Chọn mô hình theo RMSE huấn luyện", body: "RMSE huấn luyện giảm khi bậc tăng (thậm chí về 0) nhưng đó có thể là quá khớp. Chọn theo RMSE <b>ngoài mẫu</b> (hoặc CV)." },
    { title: "Đổi đơn vị/diện tích khi so RMSE và RSS", body: "$RSS=n\\cdot RMSE^2$ (đơn vị $y^2$); RMSE cùng đơn vị $y$. RSS tăng theo bình phương tỷ lệ sai số và theo $n$, nên không so RSS giữa hai tập khác cỡ." },
    { title: "Đọc nhầm odds và xác suất", body: "$b_1$ là mức tăng <b>log-odds</b> mỗi đơn vị $x$ và nhân <b>odds</b> với $e^{b_1}$; nó <b>không</b> phải số điểm phần trăm xác suất tăng thêm. $p$ là đường cong S." },
    { title: "Ngưỡng và chiều tác động", body: "Hạ ngưỡng ⇒ số dự đoán lớp 1 không giảm ⇒ recall thường tăng, precision có thể giảm. Không có kết luận \"luôn tăng/luôn giảm\" cho precision hay tổng tổn thất." },
    { title: "Nhầm hàng/cột ma trận nhầm lẫn", body: "Hàng = nhãn thật (0,1), cột = nhãn dự đoán (0,1). $FP$: thật 0 dự đoán 1; $FN$: thật 1 dự đoán 0. Viết nhầm hàng/cột sẽ đảo precision và recall." },
    { title: "Accuracy cao vì mất cân bằng", body: "Dự đoán tất cả lớp 0 có thể cho accuracy rất cao khi lớp 1 hiếm, nhưng recall=0. Phải báo precision/recall/$F_1$ hoặc tổn thất." }
  ],
  samples: [
    {
      id: "mau-15.1",
      title: "Mẫu 15.1 · Dạng 1 — RMSE huấn luyện/ngoài mẫu, RSS và dấu hiệu quá khớp",
      source: { file: "gioihan", page: 42, text: "Giới hạn ôn thi · tr. 42" },
      stem: "<p>Các mô hình đa thức được đánh giá trên cùng một tập huấn luyện và cùng một tập ngoài mẫu không dùng để khớp mô hình; biến kết quả $y$ đo bằng giây.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Bậc</th><th>1</th><th>2</th><th>4</th><th>8</th><th>12</th></tr></thead><tbody><tr><td>RMSE huấn luyện</td><td>0,80</td><td>0,41</td><td>0,22</td><td>0,09</td><td>0,02</td></tr><tr><td>RMSE ngoài mẫu</td><td>0,84</td><td>0,47</td><td>0,25</td><td>1,90</td><td>9,70</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính khoảng cách $RMSE_{\\text{ngoài mẫu}} - RMSE_{\\text{huấn luyện}}$ của từng bậc.</p>",
          hint: [
            "Trừ theo từng cột: $0{,}84-0{,}80$; $0{,}47-0{,}41$; $0{,}25-0{,}22$; $1{,}90-0{,}09$; $9{,}70-0{,}02$.",
            "Đơn vị của chênh lệch vẫn là giây (cùng đơn vị $y$)."
          ],
          solution: "<p>Khoảng cách $\\Delta = RMSE_{\\text{ngoài}} - RMSE_{\\text{huấn luyện}}$ (giây):</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Bậc</th><th>1</th><th>2</th><th>4</th><th>8</th><th>12</th></tr></thead><tbody><tr><td>$\\Delta$ (giây)</td><td>$0{,}84-0{,}80=\\mathbf{0{,}04}$</td><td>$0{,}47-0{,}41=\\mathbf{0{,}06}$</td><td>$0{,}25-0{,}22=\\mathbf{0{,}03}$</td><td>$1{,}90-0{,}09=\\mathbf{1{,}81}$</td><td>$9{,}70-0{,}02=\\mathbf{9{,}68}$</td></tr></tbody></table></div><p>Nhận xét: ở bậc 1–4 khoảng cách nhỏ ($0{,}03$–$0{,}06$ giây); ở bậc 8 và 12 nó vọt lên ($1{,}81$ rồi $9{,}68$ giây) — mô hình khớp rất sát tập huấn luyện nhưng sai rất lớn ngoài mẫu.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Xác định bậc đa thức có RMSE huấn luyện nhỏ nhất và bậc có RMSE ngoài mẫu nhỏ nhất trong các bậc đã cho. Khi xét lần lượt bậc 1, 2, 4, 8, 12, chỉ ra bước tăng bậc đầu tiên mà RMSE huấn luyện giảm nhưng RMSE ngoài mẫu tăng.</p>",
          hint: [
            "Đọc trực tiếp từng hàng: min huấn luyện là giá trị nhỏ nhất trên hàng huấn luyện; min ngoài mẫu là giá trị nhỏ nhất trên hàng ngoài mẫu.",
            "So sánh theo từng bước tăng bậc: 1→2, 2→4, 4→8, 8→12 (mỗi bước xem huấn luyện giảm/tăng? ngoài mẫu giảm/tăng?).",
            "Bước \"xấu\" đầu tiên là bước đầu tiên có huấn luyện giảm nhưng ngoài mẫu tăng."
          ],
          solution: "<p><b>Nhỏ nhất theo từng hàng:</b></p><ul><li>RMSE huấn luyện nhỏ nhất: $0{,}02$ tại <b>bậc 12</b>.</li><li>RMSE ngoài mẫu nhỏ nhất: $0{,}25$ tại <b>bậc 4</b>.</li></ul><p><b>Xét từng bước tăng bậc:</b></p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Bước</th><th>RMSE huấn luyện</th><th>RMSE ngoài mẫu</th><th>Nhận xét</th></tr></thead><tbody><tr><td>1→2</td><td>$0{,}80\\to0{,}41$ (giảm)</td><td>$0{,}84\\to0{,}47$ (giảm)</td><td>cả hai cùng giảm</td></tr><tr><td>2→4</td><td>$0{,}41\\to0{,}22$ (giảm)</td><td>$0{,}47\\to0{,}25$ (giảm)</td><td>cả hai cùng giảm</td></tr><tr><td><b>4→8</b></td><td>$0{,}22\\to0{,}09$ (giảm)</td><td>$0{,}25\\to1{,}90$ (<b>tăng</b>)</td><td><b>bước đầu tiên huấn luyện giảm nhưng ngoài mẫu tăng</b></td></tr><tr><td>8→12</td><td>$0{,}09\\to0{,}02$ (giảm)</td><td>$1{,}90\\to9{,}70$ (tăng)</td><td>quá khớp nặng hơn</td></tr></tbody></table></div><p>Vậy bước tăng bậc đầu tiên cho dấu hiệu quá khớp là <b>bậc 4 → bậc 8</b>. Từ đây nên chọn bậc 4 (RMSE ngoài mẫu nhỏ nhất) chứ không chọn bậc 12.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Tập ngoài mẫu có $100$ quan sát. Tính tổng bình phương sai số dự đoán (RSS) trên tập này của bậc 4 và bậc 8. Dùng RMSE ngoài mẫu để nêu sai số tăng bao nhiêu giây khi chuyển từ bậc 4 sang bậc 8.</p>",
          hint: [
            "$RSS = n\\cdot RMSE^2$ với $n=100$.",
            "Bậc 4: $100\\cdot(0{,}25)^2 = 100\\cdot0{,}0625$.",
            "Bậc 8: $100\\cdot(1{,}90)^2 = 100\\cdot3{,}61$.",
            "Chênh lệch RMSE (đơn vị giây) là phép trừ trực tiếp $1{,}90-0{,}25$."
          ],
          solution: "<p>Với $n=100$, $RSS = n\\cdot RMSE^2$:</p><ul><li>Bậc 4: $RSS_4 = 100\\times(0{,}25)^2 = 100\\times 0{,}0625 = \\boxed{6{,}25}\\ \\text{giây}^2$.</li><li>Bậc 8: $RSS_8 = 100\\times(1{,}90)^2 = 100\\times 3{,}61 = \\boxed{361}\\ \\text{giây}^2$.</li></ul><p><b>So sánh bằng RMSE (cùng đơn vị giây):</b> chuyển từ bậc 4 sang bậc 8 làm RMSE ngoài mẫu tăng $1{,}90 - 0{,}25 = \\boxed{1{,}65}$ giây (tức sai số điển hình tăng thêm $1{,}65$ giây trên mỗi quan sát ngoài mẫu).</p><p>(Tương ứng RSS tăng $361-6{,}25=354{,}75$ giây$^2$, gấp $361/6{,}25=57{,}76$ lần — nhưng RSS có đơn vị bình phương và khó diễn giải trực tiếp bằng giây; vì vậy nên dùng RMSE khi muốn nói \"tăng bao nhiêu giây\".)</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Dựa vào cả hai hàng RMSE huấn luyện và RMSE ngoài mẫu trong bảng, nhận định nào về mô hình bậc 12 được hỗ trợ?</p>",
          options: [
            "Đây là mô hình nên chọn cho người dùng mới.",
            "Nhiễu đo lường đã biến mất.",
            "Đường khớp rất sát dữ liệu huấn luyện; bảng cho thấy sai số lớn trên dữ liệu ngoài mẫu."
          ],
          answer: 2,
          why: "Bậc 12 có RMSE huấn luyện cực nhỏ ($0{,}02$ giây, gần như khớp hoàn hảo tập huấn luyện) nhưng RMSE ngoài mẫu rất lớn ($9{,}70$ giây) — dấu hiệu quá khớp điển hình: mô hình học cả nhiễu của tập huấn luyện nên dự đoán kém trên dữ liệu mới.",
          notes: [
            "Sai: bậc 12 có RMSE ngoài mẫu lớn nhất ($9{,}70$ giây), tệ nhất cho người dùng mới; nên chọn bậc 4.",
            "Sai: nhiễu không \"biến mất\"; RMSE huấn luyện nhỏ chỉ vì mô hình bậc cao uốn theo cả nhiễu.",
            "Đúng: khớp rất sát huấn luyện ($0{,}02$) nhưng sai số ngoài mẫu rất lớn ($9{,}70$) — quá khớp."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>bac</code> chứa bậc đa thức, <code>loi</code> chứa RMSE ngoài mẫu; các phần tử có cùng thứ tự như bảng. Đoạn mã in gì?</p><pre><code>bac = np.array([1,2,4,8,12])\nloi = np.array([.84,.47,.25,1.90,9.70])\nprint(bac[loi.argmin()])</code></pre>",
          options: [
            "4",
            "0,25",
            "12",
            "2"
          ],
          answer: 0,
          why: "<code>loi.argmin()</code> trả về chỉ số của phần tử nhỏ nhất trong <code>loi</code>: giá trị nhỏ nhất là $0{,}25$ ở vị trí chỉ số 2 (0-based). Do đó <code>bac[2]</code> là $4$. Đoạn mã chọn <b>bậc</b> có RMSE ngoài mẫu nhỏ nhất, không in giá trị RMSE.",
          notes: [
            "Đúng: <code>argmin()</code> cho chỉ số 2, suy ra <code>bac[2]=4</code>.",
            "Sai: $0{,}25$ là giá trị RMSE nhỏ nhất (<code>loi.min()</code>), không phải bậc; mã in <code>bac[...]</code>.",
            "Sai: 12 là bậc có RMSE ngoài mẫu <b>lớn nhất</b> (<code>argmax</code>), ngược lại.",
            "Sai: bậc 2 có RMSE ngoài mẫu $0{,}47$, không phải nhỏ nhất."
          ]
        }
      ]
    },
    {
      id: "mau-15.2",
      title: "Mẫu 15.2 · Dạng 2 — Hồi quy logistic: log-odds, odds, xác suất và ngưỡng",
      source: { file: "gioihan", page: 43, text: "Giới hạn ôn thi · tr. 43" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Mô hình hồi quy logistic cho log-odds của biến cố hoàn tất tác vụ bằng $\\eta = -4 + 0{,}08x$, với $x$ là điểm kỹ năng. Cho $\\exp(0{,}8)\\approx 2{,}23$ và $\\ln(3)\\approx 1{,}10$ (có thể giữ đáp số chính xác theo hàm mũ).</p>",
      parts: [
        {
          label: "a", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Lập bảng gồm điểm kỹ năng $x$, log-odds hoàn tất, odds hoàn tất và xác suất hoàn tất do mô hình dự đoán tại $x = 40, 50$ và $60$.</p>",
          hint: [
            "Tính $\\eta=-4+0{,}08x$ cho từng $x$.",
            "$\\text{odds}=e^{\\eta}$; dùng $e^{0}=1$, $e^{0{,}8}\\approx2{,}23$, $e^{-0{,}8}=1/e^{0{,}8}$.",
            "$p=e^{\\eta}/(1+e^{\\eta})$ (hoặc $1/(1+e^{-\\eta})$); tại $\\eta=0$ thì $p=0{,}5$."
          ],
          solution: "<p>Tính lần lượt $\\eta=-4+0{,}08x$, odds $=e^{\\eta}$, $p=e^{\\eta}/(1+e^{\\eta})$:</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>$x$</th><th>$\\eta=-4+0{,}08x$</th><th>odds $=e^{\\eta}$</th><th>$p$ (xác suất hoàn tất)</th></tr></thead><tbody><tr><td>40</td><td>$-4+3{,}2=\\mathbf{-0{,}8}$</td><td>$e^{-0{,}8}=1/2{,}2255\\approx \\mathbf{0{,}4493}$</td><td>$0{,}4493/1{,}4493\\approx \\mathbf{0{,}3100}$</td></tr><tr><td>50</td><td>$-4+4{,}0=\\mathbf{0}$</td><td>$e^{0}=\\mathbf{1}$</td><td>$1/2=\\mathbf{0{,}5}$</td></tr><tr><td>60</td><td>$-4+4{,}8=\\mathbf{0{,}8}$</td><td>$e^{0{,}8}\\approx \\mathbf{2{,}2255}$</td><td>$2{,}2255/3{,}2255\\approx \\mathbf{0{,}6900}$</td></tr></tbody></table></div><p>Kiểm tra nhanh: $\\eta=0 \\Leftrightarrow$ odds $=1 \\Leftrightarrow p=0{,}5$ (tại $x=50$). Cặp $x=40$ và $x=60$ đối xứng quanh $x=50$: odds nghịch đảo nhau ($0{,}4493\\cdot2{,}2255\\approx1$), xác suất đối xứng quanh $0{,}5$ ($0{,}31$ và $0{,}69$).</p>"
        },
        {
          label: "b", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính tỷ số odds sau và trước mỗi lần tăng $10$ điểm ($40\\to50$, $50\\to60$, $60\\to70$), và tính chênh lệch xác suất hoàn tất tương ứng. Đại lượng nào trong hai loại kết quả giữ nguyên qua các bước?</p>",
          hint: [
            "Mỗi bước tăng $10$ điểm làm $\\eta$ tăng $0{,}08\\times10=0{,}8$, nên tỷ số odds $=e^{0{,}8}\\approx2{,}2255$ (không đổi).",
            "Cần thêm $x=70$: $\\eta=-4+5{,}6=1{,}6$, odds $=e^{1{,}6}=(e^{0{,}8})^2\\approx4{,}9530$, $p=4{,}9530/5{,}9530\\approx0{,}8320$.",
            "Tính $\\Delta p$ cho từng bước: $p(50)-p(40)$, $p(60)-p(50)$, $p(70)-p(60)$."
          ],
          solution: "<p>Giá trị bổ sung tại $x=70$: $\\eta=-4+0{,}08\\cdot70=1{,}6$, odds $=e^{1{,}6}=(e^{0{,}8})^2\\approx4{,}9530$, $p=4{,}9530/5{,}9530\\approx0{,}8320$.</p><p><b>Tỷ số odds (sau / trước) mỗi bước +10 điểm:</b></p><ul><li>$40\\to50$: $1/0{,}4493 = e^{0{,}8} \\approx \\mathbf{2{,}2255}$.</li><li>$50\\to60$: $2{,}2255/1 = e^{0{,}8} \\approx \\mathbf{2{,}2255}$.</li><li>$60\\to70$: $4{,}9530/2{,}2255 = e^{0{,}8} \\approx \\mathbf{2{,}2255}$.</li></ul><p>Tỷ số odds <b>giữ nguyên</b> $=e^{0{,}08\\times10}=e^{0{,}8}$ ở mọi bước (tính chất nhân của logistic trên thang odds).</p><p><b>Chênh lệch xác suất:</b></p><ul><li>$40\\to50$: $0{,}5000-0{,}3100 = \\mathbf{0{,}1900}$ (tăng $19{,}00$ điểm phần trăm).</li><li>$50\\to60$: $0{,}6900-0{,}5000 = \\mathbf{0{,}1900}$.</li><li>$60\\to70$: $0{,}8320-0{,}6900 = \\mathbf{0{,}1420}$.</li></ul><p>Chênh lệch xác suất <b>không giữ nguyên</b>: hai bước quanh $p=0{,}5$ tăng khoảng $0{,}19$, nhưng bước $60\\to70$ (đã ở vùng xác suất cao) chỉ tăng $0{,}142$. Vì vậy đại lượng giữ nguyên là <b>tỷ số odds</b> (nhân $e^{0{,}8}$), còn xác suất tăng theo đường cong S chứ không tăng tuyến tính.</p>"
        },
        {
          label: "c", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Nếu hệ thống chỉ gán nhãn hoàn tất khi xác suất ít nhất $0{,}75$, tìm điểm nguyên nhỏ nhất đáp ứng ngưỡng.</p>",
          hint: [
            "Điều kiện $p\\ge 0{,}75 \\Leftrightarrow \\text{odds}\\ge 0{,}75/0{,}25=3 \\Leftrightarrow \\eta\\ge \\ln 3$.",
            "Dùng $\\ln(3)\\approx1{,}10$: $-4+0{,}08x \\ge 1{,}10$.",
            "Giải ra $x$ rồi lấy số nguyên nhỏ nhất thỏa; kiểm tra lại tại $x-1$ và $x$."
          ],
          solution: "<p>Ta có $p\\ge 0{,}75 \\Leftrightarrow \\frac{p}{1-p}\\ge \\frac{0{,}75}{0{,}25}=3 \\Leftrightarrow \\eta = \\ln\\frac{p}{1-p} \\ge \\ln(3) \\approx 1{,}0986$.</p><p>Giải bất phương trình:</p><p>$$-4 + 0{,}08x \\ge \\ln(3) \\approx 1{,}0986 \\implies 0{,}08x \\ge 5{,}0986 \\implies x \\ge \\frac{5{,}0986}{0{,}08} = 63{,}7325.$$</p><p>Điểm nguyên nhỏ nhất là $\\boxed{x=64}$.</p><p><b>Kiểm tra:</b> $x=63 \\Rightarrow \\eta=-4+5{,}04=1{,}04$, $p=1/(1+e^{-1{,}04})\\approx0{,}7389 &lt; 0{,}75$ (chưa đạt). $x=64 \\Rightarrow \\eta=-4+5{,}12=1{,}12$, $p=1/(1+e^{-1{,}12})\\approx0{,}7540 \\ge 0{,}75$ (đạt). ✓</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Hệ số $0{,}08$ diễn giải thế nào?</p>",
          options: [
            "Mỗi điểm tăng xác suất thêm đúng 8 điểm phần trăm.",
            "Mỗi điểm làm log-odds tăng $0{,}08$ và nhân odds với $\\exp(0{,}08)$.",
            "Mỗi điểm làm odds tăng thêm đúng $0{,}08$."
          ],
          answer: 1,
          why: "Trong $\\eta=b_0+b_1x$, hệ số $b_1=0{,}08$ là mức tăng của log-odds khi $x$ tăng 1 đơn vị; tương đương odds nhân với $e^{b_1}=e^{0{,}08}$ (nhân, không cộng). Xác suất $p$ thay đổi theo đường cong S nên không tăng cố định 8 điểm phần trăm.",
          notes: [
            "Sai: xác suất không tăng tuyến tính; ở ý b tăng 10 điểm cho $\\Delta p$ bằng $0{,}19$ rồi $0{,}142$ (không cố định), càng không phải $8$ điểm phần trăm mỗi 1 điểm.",
            "Đúng: $b_1=0{,}08$ tăng log-odds thêm $0{,}08$ và nhân odds với $e^{0{,}08}\\approx1{,}0833$ mỗi điểm.",
            "Sai: odds bị <b>nhân</b> với $e^{0{,}08}$, không bị cộng thêm $0{,}08$."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>x</code> là điểm kỹ năng (một số hoặc mảng NumPy), <code>eta</code> là log-odds. Biểu thức nào cho xác suất hoàn tất đúng theo mô hình?</p><pre><code>eta = -4+0.08*x</code></pre>",
          options: [
            "<code>1/(1+np.exp(eta))</code>",
            "<code>np.log(eta)</code>",
            "<code>1/(1+np.exp(-eta))</code>",
            "<code>np.exp(eta)</code>"
          ],
          answer: 2,
          why: "Từ $\\eta=\\ln\\frac{p}{1-p}$ suy ra $p=\\frac{1}{1+e^{-\\eta}}$. Trong NumPy viết là <code>1/(1+np.exp(-eta))</code> (chú ý dấu trừ trước <code>eta</code>).",
          notes: [
            "Sai: thiếu dấu trừ — đây là $1/(1+e^{\\eta})$, cho $1-p$ (xác suất của lớp 0).",
            "Sai: <code>np.log(eta)</code> không phải sigmoid và còn lỗi khi $\\eta\\le 0$.",
            "Đúng: $p=1/(1+e^{-\\eta})$ — đúng công thức sigmoid/logistic.",
            "Sai: <code>np.exp(eta)</code> là odds $=e^{\\eta}$, không phải xác suất (có thể lớn hơn 1)."
          ]
        }
      ]
    },
    {
      id: "mau-15.3",
      title: "Mẫu 15.3 · Dạng 3 — Ngưỡng phân loại, ma trận nhầm lẫn và tổn thất",
      source: { file: "gioihan", page: 43, text: "Giới hạn ôn thi · tr. 43–44" },
      stem: "<p>Mỗi cột là một giao dịch; hàng xác suất ghi xác suất dự đoán giao dịch thuộc lớp 1 (lớp dương). Gán nhãn dự đoán 1 khi xác suất đạt hoặc vượt ngưỡng, và 0 nếu thấp hơn ngưỡng.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Giao dịch</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr></thead><tbody><tr><td>Xác suất $p$</td><td>0,12</td><td>0,33</td><td>0,45</td><td>0,52</td><td>0,60</td><td>0,71</td><td>0,28</td><td>0,88</td></tr><tr><td>Nhãn thật $y$</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Với mỗi ngưỡng $0{,}5$ và $0{,}4$, xác định nhãn dự đoán của cả tám giao dịch và lập một ma trận nhầm lẫn $2\\times 2$ chứa số giao dịch, hàng là nhãn thật $(0,1)$, cột là nhãn dự đoán $(0,1)$.</p>",
          hint: [
            "Quy tắc: $\\hat y=1$ nếu $p\\ge t$, ngược lại $\\hat y=0$. So từng $p$ với $0{,}5$ rồi với $0{,}4$.",
            "Ngưỡng $0{,}5$: $0{,}52;0{,}60;0{,}71;0{,}88$ đạt ngưỡng → nhãn 1; các giá trị còn lại $&lt;0{,}5$.",
            "Ngưỡng $0{,}4$: thêm $0{,}45$ đạt ngưỡng ($0{,}45\\ge0{,}4$) → gd3 đổi nhãn.",
            "Đếm TN/FP/FN/TP theo (thật, dự đoán): (0,0)=TN, (0,1)=FP, (1,0)=FN, (1,1)=TP."
          ],
          solution: "<p><b>Ngưỡng $t=0{,}5$:</b> $\\hat y = [0,0,0,1,1,1,0,1]$ (các gd có $p\\ge0{,}5$ là 4,5,6,8).</p><p><b>Ngưỡng $t=0{,}4$:</b> $\\hat y = [0,0,1,1,1,1,0,1]$ (thêm gd3 vì $0{,}45\\ge0{,}4$).</p><p><b>Ma trận nhầm lẫn</b> (hàng = nhãn thật, cột = nhãn dự đoán):</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Ngưỡng $0{,}5$</th><th>Dự đoán 0</th><th>Dự đoán 1</th></tr></thead><tbody><tr><td>Thật 0</td><td>TN = 2 (gd1,2)</td><td>FP = 1 (gd4)</td></tr><tr><td>Thật 1</td><td>FN = 2 (gd3,7)</td><td>TP = 3 (gd5,6,8)</td></tr></tbody></table></div><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Ngưỡng $0{,}4$</th><th>Dự đoán 0</th><th>Dự đoán 1</th></tr></thead><tbody><tr><td>Thật 0</td><td>TN = 2 (gd1,2)</td><td>FP = 1 (gd4)</td></tr><tr><td>Thật 1</td><td>FN = 1 (gd7)</td><td>TP = 4 (gd3,5,6,8)</td></tr></tbody></table></div><p>(Kiểm tra tổng: mỗi ma trận cộng đúng $8$.)</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Với mỗi ngưỡng ở ý a, tính tỷ lệ phân loại sai, precision (độ chính xác trong các dự đoán lớp 1) và recall (tỷ lệ phát hiện đúng trong các giao dịch thật sự thuộc lớp 1). Khi hạ ngưỡng từ $0{,}5$ xuống $0{,}4$, giao dịch nào đổi nhãn dự đoán và vì sao?</p>",
          hint: [
            "Tỷ lệ sai $=(FP+FN)/N$; Precision $=TP/(TP+FP)$; Recall $=TP/(TP+FN)$.",
            "Ngưỡng $0{,}5$: $TP=3,FP=1,FN=2,TN=2$.",
            "Ngưỡng $0{,}4$: $TP=4,FP=1,FN=1,TN=2$.",
            "Tìm giao dịch có $0{,}4 \\le p &lt; 0{,}5$."
          ],
          solution: "<p><b>Ngưỡng $0{,}5$</b> ($TN=2,FP=1,FN=2,TP=3$, $N=8$):</p><ul><li>Tỷ lệ sai $=\\frac{FP+FN}{N}=\\frac{1+2}{8}=\\frac{3}{8}=\\mathbf{0{,}375}$ ($37{,}5\\%$).</li><li>Precision $=\\frac{TP}{TP+FP}=\\frac{3}{3+1}=\\frac{3}{4}=\\mathbf{0{,}75}$.</li><li>Recall $=\\frac{TP}{TP+FN}=\\frac{3}{3+2}=\\frac{3}{5}=\\mathbf{0{,}60}$.</li></ul><p><b>Ngưỡng $0{,}4$</b> ($TN=2,FP=1,FN=1,TP=4$):</p><ul><li>Tỷ lệ sai $=\\frac{1+1}{8}=\\frac{2}{8}=\\mathbf{0{,}25}$ ($25\\%$).</li><li>Precision $=\\frac{4}{4+1}=\\frac{4}{5}=\\mathbf{0{,}80}$.</li><li>Recall $=\\frac{4}{4+1}=\\frac{4}{5}=\\mathbf{0{,}80}$.</li></ul><p><b>Giao dịch đổi nhãn khi hạ ngưỡng $0{,}5\\to0{,}4$:</b> chỉ <b>giao dịch 3</b> ($p=0{,}45$, nhãn thật $1$) đổi từ dự đoán $0$ sang dự đoán $1$, vì $0{,}45 &lt; 0{,}5$ (bị loại ở ngưỡng $0{,}5$) nhưng $0{,}45 \\ge 0{,}4$ (được nhận ở ngưỡng $0{,}4$). Đây là một FN trở thành TP, nên recall tăng; đồng thời không tạo thêm FP nào.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Xét thêm ngưỡng $0{,}3$, dùng cùng quy tắc gán nhãn. Mỗi dương tính giả tốn $2$ đơn vị, mỗi âm tính giả tốn $10$ đơn vị, phân loại đúng không tốn chi phí. Tính tổng tổn thất trên tám giao dịch cho từng ngưỡng $0{,}5; 0{,}4; 0{,}3$ và chọn ngưỡng có tổn thất nhỏ nhất.</p>",
          hint: [
            "Với ngưỡng $0{,}3$: kiểm tra thêm các giao dịch có $0{,}3\\le p &lt; 0{,}4$ — đó là gd2 ($p=0{,}33$, thật 0).",
            "Ngưỡng $0{,}3$: $\\hat y=[0,1,1,1,1,1,0,1]$ → đếm lại TN,FP,FN,TP.",
            "Tổng tổn thất $=2\\cdot FP + 10\\cdot FN$."
          ],
          solution: "<p><b>Ngưỡng $0{,}3$:</b> các giao dịch có $p\\ge0{,}3$ là gd2($0{,}33$), gd3($0{,}45$), gd4($0{,}52$), gd5($0{,}60$), gd6($0{,}71$), gd8($0{,}88$) → $\\hat y=[0,1,1,1,1,1,0,1]$.</p><p>So với ngưỡng $0{,}4$, gd2 ($p=0{,}33$, nhãn thật $0$) đổi từ dự đoán $0$ sang $1$ → một TN trở thành FP. Ma trận: $TN=1$ (gd1), $FP=2$ (gd2,4), $FN=1$ (gd7), $TP=4$ (gd3,5,6,8).</p><p><b>Tổng tổn thất</b> $= 2\\cdot FP + 10\\cdot FN$:</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Ngưỡng</th><th>FP</th><th>FN</th><th>Tổn thất $=2\\cdot FP+10\\cdot FN$</th></tr></thead><tbody><tr><td>$0{,}5$</td><td>1</td><td>2</td><td>$2\\cdot1 + 10\\cdot2 = \\mathbf{22}$</td></tr><tr><td>$0{,}4$</td><td>1</td><td>1</td><td>$2\\cdot1 + 10\\cdot1 = \\mathbf{12}$</td></tr><tr><td>$0{,}3$</td><td>2</td><td>1</td><td>$2\\cdot2 + 10\\cdot1 = \\mathbf{14}$</td></tr></tbody></table></div><p>Ngưỡng có tổn thất nhỏ nhất là <b>$t=0{,}4$</b> (tổn thất $12$). Hạ từ $0{,}5$ xuống $0{,}4$ có lợi vì cứu được 1 FN (tiết kiệm $10$) mà không thêm FP. Hạ tiếp xuống $0{,}3$ thì không cứu thêm FN nào nhưng tạo thêm 1 FP (tốn thêm $2$), nên tổn thất tăng lại — minh họa rằng tổng tổn thất <b>không</b> luôn giảm khi hạ ngưỡng.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Điều gì luôn đúng khi hạ ngưỡng trên cùng tập dữ liệu?</p>",
          options: [
            "Số giao dịch được gán lớp 1 không giảm.",
            "Precision luôn tăng.",
            "Tổng tổn thất luôn giảm."
          ],
          answer: 0,
          why: "Hạ ngưỡng làm điều kiện $p\\ge t$ lỏng hơn: mọi điểm đã đạt ngưỡng cao vẫn đạt ngưỡng thấp, và có thể có thêm điểm được gán lớp 1. Vì vậy số dự đoán lớp 1 không giảm. Precision và tổng tổn thất có thể tăng hoặc giảm tùy dữ liệu (ở ý b,c precision tăng $0{,}75\\to0{,}80$ rồi giảm $0{,}80\\to0{,}6667$; tổn thất giảm $22\\to12$ rồi tăng $12\\to14$).",
          notes: [
            "Đúng: điều kiện lỏng hơn ⇒ tập điểm được gán 1 là tập con mở rộng, không bao giờ giảm.",
            "Sai: precision có thể giảm khi hạ ngưỡng (vd. $0{,}4\\to0{,}3$ ở bài này: $0{,}80$ xuống $0{,}6667$ do thêm 1 FP).",
            "Sai: tổng tổn thất có thể tăng khi hạ ngưỡng (vd. $0{,}4\\to0{,}3$: $12$ lên $14$)."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>p</code> và <code>y</code> là mảng xác suất dự đoán và nhãn thật. Biểu thức cuối tính đại lượng nào?</p><pre><code>nhan = p >= 0.4\nprint(((nhan==1) &amp; (y==0)).sum())</code></pre>",
          options: [
            "Tỷ lệ sai.",
            "Số âm tính giả.",
            "Số dương tính thật.",
            "Số dương tính giả."
          ],
          answer: 3,
          why: "<code>nhan==1</code> chọn các điểm được dự đoán lớp 1; <code>y==0</code> chọn các điểm thật sự thuộc lớp 0. Giao của hai điều kiện là các điểm dự đoán 1 nhưng thật 0 — tức dương tính giả (FP). <code>.sum()</code> đếm số lượng (True=1).",
          notes: [
            "Sai: tỷ lệ sai là $(FP+FN)/N$, cần cả FN và chia cho $N$.",
            "Sai: âm tính giả (FN) là <code>(nhan==0) &amp; (y==1)</code>.",
            "Sai: dương tính thật (TP) là <code>(nhan==1) &amp; (y==1)</code>.",
            "Đúng: dự đoán 1 nhưng thật 0 = FP (dương tính giả)."
          ]
        }
      ]
    }
  ],
  extras: [
    {
      id: "extra-15.1",
      title: "Luyện thêm 15.1 · Accuracy/F1 trong mất cân bằng lớp & chọn mô hình theo CV (PS15 B10–12)",
      source: { file: "ps15", page: 3, text: "Tự soạn theo dạng PS15 · B10–12, 3" },
      stem: "<p>Một bộ kiểm tra có $N=100$ quan sát với $20$ quan sát thuộc lớp 1 (dương) và $80$ thuộc lớp 0. Hai mô hình phân loại cho kết quả sau (lớp 1 là lớp cần phát hiện):</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Mô hình</th><th>TP</th><th>FP</th><th>FN</th><th>TN</th></tr></thead><tbody><tr><td>M1: luôn dự đoán lớp 0</td><td>0</td><td>0</td><td>20</td><td>80</td></tr><tr><td>M2</td><td>15</td><td>45</td><td>5</td><td>35</td></tr></tbody></table></div><p>Ngoài ra, hai mô hình A, B được đánh giá bằng kiểm định chéo 5-fold (RMSE trên từng fold, đơn vị điểm): A cho $1{,}1; 1{,}3; 1{,}2; 1{,}0; 1{,}4$; B cho $0{,}9; 1{,}2; 1{,}6; 1{,}5; 1{,}3$.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính Accuracy, Precision, Recall và $F_1$ của M1 và M2. Mô hình nào có Accuracy cao hơn? Mô hình nào hữu ích hơn để phát hiện lớp 1?</p>",
          hint: [
            "Accuracy $=(TP+TN)/N$; Precision $=TP/(TP+FP)$; Recall $=TP/(TP+FN)$; $F_1=2PR/(P+R)$.",
            "M1: không có dự đoán dương nào ($TP+FP=0$) → quy ước Precision $=0$, và $F_1=0$.",
            "M2: $TP+FP=60$, $TP+FN=20$."
          ],
          solution: "<p><b>M1 (luôn dự đoán 0):</b></p><ul><li>Accuracy $=\\frac{TP+TN}{N}=\\frac{0+80}{100}=\\mathbf{0{,}80}$ ($80\\%$).</li><li>Precision $=\\frac{TP}{TP+FP}=\\frac{0}{0}$ — không có dự đoán dương, quy ước $=\\mathbf{0}$.</li><li>Recall $=\\frac{TP}{TP+FN}=\\frac{0}{0+20}=\\mathbf{0}$.</li><li>$F_1 = \\mathbf{0}$.</li></ul><p><b>M2:</b></p><ul><li>Accuracy $=\\frac{15+35}{100}=\\frac{50}{100}=\\mathbf{0{,}50}$ ($50\\%$).</li><li>Precision $=\\frac{15}{15+45}=\\frac{15}{60}=\\mathbf{0{,}25}$.</li><li>Recall $=\\frac{15}{15+5}=\\frac{15}{20}=\\mathbf{0{,}75}$.</li><li>$F_1 = \\frac{2\\cdot 0{,}25\\cdot 0{,}75}{0{,}25+0{,}75}=\\frac{0{,}375}{1{,}00}=\\mathbf{0{,}375}$.</li></ul><p><b>So sánh:</b> M1 có Accuracy cao hơn ($0{,}80 > 0{,}50$) nhưng <b>vô dụng</b> để phát hiện lớp 1 (Recall $=0$, bỏ sót toàn bộ 20 ca dương). M2 tuy Accuracy thấp hơn nhưng phát hiện được $75\\%$ ca dương ($F_1=0{,}375$). Đây là <b>nghịch lý accuracy</b> khi mất cân bằng lớp (lớp 0 chiếm $80\\%$).</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính RMSE trung bình $\\bar e$ và độ lệch chuẩn $s$ (chia $K-1$) của 5 fold cho mỗi mô hình A, B. Theo tiêu chí này nên chọn mô hình nào để dự đoán dữ liệu mới?</p>",
          hint: [
            "$\\bar e = (e_1+\\cdots+e_5)/5$; $s=\\sqrt{\\sum (e_k-\\bar e)^2/(5-1)}$.",
            "A: trung bình $1{,}2$; độ lệch mỗi fold là $-0{,}1,0{,}1,0,-0{,}2,0{,}2$.",
            "B: trung bình $1{,}3$; độ lệch là $-0{,}4,-0{,}1,0{,}3,0{,}2,0$."
          ],
          solution: "<p><b>Mô hình A</b> ($1{,}1;1{,}3;1{,}2;1{,}0;1{,}4$):</p><p>$$\\bar e_A = \\frac{1{,}1+1{,}3+1{,}2+1{,}0+1{,}4}{5}=\\frac{6{,}0}{5}=\\mathbf{1{,}2}.$$</p><p>Độ lệch: $-0{,}1;\\,0{,}1;\\,0;\\,-0{,}2;\\,0{,}2$. Bình phương: $0{,}01;0{,}01;0;0{,}04;0{,}04$, tổng $0{,}10$.</p><p>$$s_A=\\sqrt{\\frac{0{,}10}{4}}=\\sqrt{0{,}025}\\approx \\mathbf{0{,}1581}.$$</p><p><b>Mô hình B</b> ($0{,}9;1{,}2;1{,}6;1{,}5;1{,}3$):</p><p>$$\\bar e_B = \\frac{0{,}9+1{,}2+1{,}6+1{,}5+1{,}3}{5}=\\frac{6{,}5}{5}=\\mathbf{1{,}3}.$$</p><p>Độ lệch: $-0{,}4;\\,-0{,}1;\\,0{,}3;\\,0{,}2;\\,0$. Bình phương: $0{,}16;0{,}01;0{,}09;0{,}04;0$, tổng $0{,}30$.</p><p>$$s_B=\\sqrt{\\frac{0{,}30}{4}}=\\sqrt{0{,}075}\\approx \\mathbf{0{,}2739}.$$</p><p><b>Kết luận:</b> A có $\\bar e_A=1{,}2 &lt; 1{,}3=\\bar e_B$ (sai số trung bình nhỏ hơn) và $s_A=0{,}158 &lt; 0{,}274=s_B$ (ổn định hơn giữa các fold). Nên chọn <b>mô hình A</b>. (B có một fold rất tốt $0{,}9$ nhưng cũng có fold xấu $1{,}6$, cho thấy kém ổn định.)</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Nếu chỉ nhìn vào fold tốt nhất của mỗi mô hình (A: $1{,}0$; B: $0{,}9$), ta sẽ chọn nhầm mô hình nào? Vì sao cách so sánh đó sai?</p>",
          hint: [
            "So sánh giá trị nhỏ nhất đơn lẻ của hai mảng.",
            "Một fold có thể \"may\" với một cách chia dữ liệu; CV cần đánh giá cả trung bình và độ biến thiên."
          ],
          solution: "<p>Fold tốt nhất: A cho $1{,}0$ (fold 4), B cho $0{,}9$ (fold 1). Nếu chỉ nhìn fold tốt nhất sẽ chọn <b>mô hình B</b> ($0{,}9 &lt; 1{,}0$).</p><p>Đây là cách so sánh sai vì: (1) nó \"chọn lọc\" kết quả thuận lợi, bỏ qua 4 fold còn lại (B còn có $1{,}6$); (2) một fold tốt có thể do may mắn cách chia dữ liệu, không phản ánh hiệu năng điển hình. CV dùng $\\bar e$ để ước lượng sai số ngoài mẫu trung bình và $s$ để đo độ ổn định; theo cả hai thì A ($1{,}2 \\pm$ dao động nhỏ) tốt hơn B ($1{,}3$ và dao động lớn).</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Vì sao accuracy có thể gây hiểu nhầm khi lớp dương hiếm?</p>",
          options: [
            "Vì accuracy không dùng mẫu kiểm tra.",
            "Vì mô hình dự đoán tất cả là lớp 0 vẫn có accuracy cao nhưng bỏ sót hoàn toàn lớp cần phát hiện.",
            "Vì accuracy luôn nhỏ hơn precision."
          ],
          answer: 1,
          why: "Khi lớp 0 chiếm đa số, dự đoán mọi thứ là 0 cho accuracy = tỷ lệ lớp 0 (rất cao) nhưng recall = 0, không phát hiện được ca dương nào. Accuracy không phân biệt loại lỗi (FP vs FN).",
          notes: [
            "Sai: accuracy có thể tính trên tập kiểm tra; vấn đề nằm ở mất cân bằng lớp, không phải ở tập dữ liệu.",
            "Đúng: đây chính là nghịch lý accuracy (M1 trong bài: accuracy $80\\%$ nhưng recall $0$).",
            "Sai: accuracy có thể lớn hơn hoặc nhỏ hơn precision tùy dữ liệu; không có bất đẳng thức cố định như vậy."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Với <code>y</code> là nhãn thật và <code>pred</code> là nhãn dự đoán (mảng 0/1 cùng độ dài), đoạn mã nào tính accuracy?</p><pre><code># y và pred là np.array các giá trị 0/1</code></pre>",
          options: [
            "<code>((pred==1) &amp; (y==1)).sum() / (pred==1).sum()</code>",
            "<code>(pred==y).mean()</code>",
            "<code>((pred==1) &amp; (y==1)).sum() / (y==1).sum()</code>",
            "<code>((pred!=y)).sum()</code>"
          ],
          answer: 1,
          why: "<code>(pred==y)</code> là mảng True/False tại các vị trí dự đoán đúng; <code>.mean()</code> cho tỷ lệ True = (TP+TN)/N = accuracy. Các lựa chọn khác lần lượt là precision, recall, và số lỗi (chưa chia $N$).",
          notes: [
            "Sai: đây là precision $=TP/(TP+FP)$.",
            "Đúng: tỷ lệ dự đoán đúng trên toàn bộ = accuracy.",
            "Sai: đây là recall $=TP/(TP+FN)$.",
            "Sai: đây là số điểm phân loại sai ($FP+FN$), chưa chia cho $N$."
          ]
        }
      ]
    }
  ]
};
