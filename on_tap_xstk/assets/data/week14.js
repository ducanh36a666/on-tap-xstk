/* Tuần 14 — Dự đoán bằng hồi quy tuyến tính và đánh giá mô hình */
(window.XSTK_WEEKS = window.XSTK_WEEKS || {})[14] = {
  week: 14,
  title: "Dự đoán & đánh giá mô hình hồi quy tuyến tính",
  shortTitle: "Đánh giá mô hình",
  subtitle: "Kiểm định hệ số tương quan tổng thể, hệ số xác định R², sai số chuẩn phần dư RSE, R² hiệu chỉnh, VIF và bẫy diễn giải mô hình.",
  docs: [
    { kind: "slide", file: "week14", page: 6, label: "week14.pdf · tr. 6–63", note: "Kiểm định tương quan, R², RSE, R² hiệu chỉnh, đa cộng tuyến và mô hình có tương tác." },
    { kind: "gioihan", file: "gioihan", page: 39, label: "Giới hạn ôn thi · Tuần 14 (tr. 39–41)", note: "Mẫu 14.1, 14.2, 14.3 (14.1a–c và 14.2a,b sẽ điều chỉnh số liệu)." },
    { kind: "ps", file: "ps14", page: 1, label: "problem_set_14.pdf · B1–15", note: "Bài ưu tiên làm tay: B1–15." }
  ],
  summary: [
    { h: "Kiểm định hệ số tương quan tổng thể ($H_0:\\rho=0$)", body: "<p>Giả thuyết hai phía: $H_0:\\rho=0$ vs $H_A:\\rho\\ne0$. Thống kê</p><p>$$t=\\frac{r\\sqrt{n-2}}{\\sqrt{1-r^2}},\\qquad df=n-2.$$</p><p>Bác bỏ $H_0$ ở mức $\\alpha$ khi $|t|>t_{\\alpha/2;\\,n-2}$ (với $n=12$: $df=10$, $t_{0{,}025;10}=2{,}228$). <b>Cỡ mẫu $n$ là số quan sát (số người, tổng tần số)</b> — không phải số hàng của bảng tần số. Bác bỏ $H_0$ chỉ cho biết có bằng chứng về liên hệ tuyến tính; không chứng minh nhân quả và không nói mô hình dự đoán chính xác từng người.</p>" },
    { h: "Hệ số xác định $R^2$", body: "<p>$$R^2=1-\\frac{RSS}{TSS}=1-\\frac{\\sum(y_i-\\hat y_i)^2}{\\sum(y_i-\\bar y)^2},\\qquad 0\\le R^2\\le1.$$</p><p>Là tỷ phần biến thiên của $y$ được mô hình giải thích so với dự đoán hằng $\\bar y$. Dự đoán hằng $\\hat y_i=\\bar y$ cho $RSS=TSS\\Rightarrow R^2=0$. $R^2$ <b>không đơn vị</b>, bất biến khi đổi thang đo tuyến tính của $y$. Trên cùng dữ liệu: $R^2$ cao hơn $\\Leftrightarrow$ $RSS$ nhỏ hơn; <b>không</b> suy ra quan hệ nhân quả hay dự báo tốt hơn ngoài mẫu.</p>" },
    { h: "Sai số chuẩn phần dư RSE", body: "<p>Với hồi quy tuyến tính đơn có hệ số chặn:</p><p>$$RSE=\\sqrt{\\frac{RSS}{n-2}}=\\sqrt{\\frac{\\sum(y_i-\\hat y_i)^2}{n-2}}.$$</p><p>$RSE$ có <b>đơn vị của $y$</b> (giây, kg, …); $RSE^2$ có đơn vị $y^2$. Mẫu số là bậc tự do $n-2$ (không phải $n$). $RSE$ là căn của tổng bình phương trung bình mỗi bậc tự do → so sánh được mức phân tán phần dư giữa các mẫu khác cỡ; còn $RSS$ là tổng nên lớn theo cỡ mẫu, thứ tự theo $RSS$ có thể ngược thứ tự theo $RSE$.</p>" },
    { h: "Đổi đơn vị & tính bất biến", body: "<p>Nhân $y$ (và dự đoán) với $c$: phần dư $\\times c$, $RSS\\times c^2$, $TSS\\times c^2$, $RSE\\times|c|$, còn $R^2$ <b>không đổi</b>. Đổi đơn vị $x$: $r$, $R^2$, $t$ không đổi; độ dốc $b_1$ thay đổi theo tỷ lệ đơn vị. Hệ số chặn có đơn vị của $y$, độ dốc có đơn vị $y$/$x$.</p>" },
    { h: "Mô hình đa biến: $R^2_{\\text{adj}}$, VIF, tương tác", body: "<p>$$R^2_{\\text{adj}}=1-(1-R^2)\\frac{n-1}{n-k-1}.$$</p><p>Thêm biến vô ích làm $R^2$ tăng nhưng $R^2_{\\text{adj}}$ giảm (chỉ tăng khi $F=t^2>1$). $VIF_j=\\frac{1}{1-R^2_j}$ với $R^2_j$ là tỷ phần biến thiên của $x_j$ giải thích bởi các biến còn lại: đa cộng tuyến <b>không làm chệch</b> hệ số ước lượng nhưng phóng đại $SE$ lên $\\sqrt{VIF}$ lần. Partial $F=\\frac{(R^2_{\\text{full}}-R^2_{\\text{red}})/(k_f-k_r)}{(1-R^2_{\\text{full}})/(n-k_f-1)}$. Trong Python: <code>y ~ x * C(g)</code> $=$ hiệu ứng chính $+$ tương tác (chặn và độ dốc riêng theo nhóm); <code>y ~ x + C(g)</code> chỉ cho khác hệ số chặn.</p>" }
  ],
  traps: [
    "Trong bảng tần số, cỡ mẫu $n=\\sum f$ (ở 14.1 là $12$ người), không phải số hàng ($4$). Mọi tổng $S_{xx}, S_{yy}, S_{xy}$ phải nhân với tần số $f$.",
    "Kiểm định $\\rho=0$ dùng $n$ người và $df=n-2$; không dùng số hàng bảng tần số.",
    "Bác bỏ $H_0:\\rho=0$ không chứng minh nhân quả và không có nghĩa mô hình dự đoán chính xác từng người — chỉ có bằng chứng về liên hệ tuyến tính.",
    "Trên cùng bộ dữ liệu, $R^2$ cao hơn chỉ có nghĩa $RSS$ nhỏ hơn trên dữ liệu đó; không đảm bảo tốt hơn ngoài mẫu hay nhân quả.",
    "$R^2=1-\\frac{RSS}{TSS}$; dự đoán hằng $\\bar y$ cho $RSS=TSS$ nên $R^2=0$ (không phải 1).",
    "Đổi đơn vị $y$ (kg→g): $RSS\\times10^6$ (bình phương hệ số đổi), $RSE\\times1000$, $R^2$ không đổi.",
    "$RSE$ có đơn vị của $y$, còn $R^2$ không đơn vị; $RSE$ phụ thuộc thang đo, $R^2$ thì không.",
    "Cùng $R^2$ không kéo theo cùng $RSE$: $RSE$ còn phụ thuộc quy mô $y$ ($TSS$) và bậc tự do $n-2$ — 14.3 là phản ví dụ ($R^2=0{,}8$ cho cả hai nhưng $RSE=2$ và $3$ giây).",
    "Thứ tự theo $RSS$ và theo $RSE$ có thể ngược nhau: $RSS$ là tổng nên lớn theo cỡ mẫu; $RSE$ chia $n-2$ nên so sánh được giữa các mẫu.",
    "$RSE$ chia $n-2$ (hồi quy đơn có chặn), không chia $n$; $RSE^2$ có đơn vị bình phương của $y$.",
    "Với bảng tần số: <code>df.loc[idx]</code> với <code>idx = df.index.repeat(df[\"f\"])</code> mới là dữ liệu cá nhân; <code>corr()</code> trên $4$ hàng tần số cho $r$ sai (ở 14.1 là $0$), còn <code>corr()</code> giữa $x$ và $f$ là sai biến.",
    "$R^2_{\\text{adj}}$ phạt số biến: thêm biến chỉ tăng $R^2_{\\text{adj}}$ khi $F=t^2>1$ (p nhỏ); $VIF=1/(1-R^2_j)$ không làm chệch hệ số nhưng nhân $SE$ lên $\\sqrt{VIF}$ lần.",
    "Trong công thức statsmodels: <code>y ~ x * C(g)</code> gồm cả tương tác (chặn và độ dốc riêng); <code>y ~ x + C(g)</code> chỉ khác chặn (hai đường song song)."
  ],
  samples: [
    {
      id: "mau-14.1",
      title: "Mẫu 14.1 · Dạng 1 — Bảng tần số, Pearson r và kiểm định t cho hệ số tương quan tổng thể",
      source: { file: "gioihan", page: 39, text: "Giới hạn ôn thi · tr. 39–40" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Bảng tần số cho điểm tốt nghiệp $x$ và lương $y$ (triệu đồng/tháng) của $12$ người được chọn độc lập. Giả sử các điều kiện để áp dụng kiểm định $t$ cho hệ số tương quan Pearson được thỏa mãn ở mức xấp xỉ cần thiết.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>$x$</th><th>$y$</th><th>Số người $f$</th></tr></thead><tbody><tr><td>2</td><td>10</td><td>3</td></tr><tr><td>2</td><td>14</td><td>1</td></tr><tr><td>4</td><td>10</td><td>1</td></tr><tr><td>4</td><td>14</td><td>7</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính trung bình của $x$ và $y$, các tổng bình phương độ lệch $S_{xx}, S_{yy}$ và tổng tích độ lệch $S_{xy}$ trên $12$ người (tính mỗi cặp theo số người tương ứng trong bảng). Suy ra hệ số tương quan Pearson $r$.</p>",
          hint: [
            "Cỡ mẫu $n=\\sum f=3+1+1+7=12$; $\\bar x=\\frac{\\sum f x}{n}=\\frac{2\\cdot3+2\\cdot1+4\\cdot1+4\\cdot7}{12}=\\frac{40}{12}$; $\\bar y=\\frac{\\sum f y}{n}=\\frac{152}{12}$.",
            "Dùng $\\sum f x^2=144$, $\\sum f y^2=1968$, $\\sum f xy=520$: $S_{xx}=\\sum f x^2-n\\bar x^2$; $S_{yy}=\\sum f y^2-n\\bar y^2$; $S_{xy}=\\sum f xy-n\\bar x\\bar y$.",
            "$r=\\frac{S_{xy}}{\\sqrt{S_{xx}\\,S_{yy}}}$."
          ],
          solution: "<p><b>Cỡ mẫu:</b> $n=\\sum f=3+1+1+7=12$ người.</p><p><b>Trung bình:</b></p><ul><li>$\\bar x=\\frac{2\\cdot3+2\\cdot1+4\\cdot1+4\\cdot7}{12}=\\frac{6+2+4+28}{12}=\\frac{40}{12}=\\frac{10}{3}\\approx\\boxed{3{,}333}$.</li><li>$\\bar y=\\frac{10\\cdot3+14\\cdot1+10\\cdot1+14\\cdot7}{12}=\\frac{30+14+10+98}{12}=\\frac{152}{12}=\\frac{38}{3}\\approx\\boxed{12{,}667}$.</li></ul><p><b>Các tổng:</b> $\\sum f x^2=4\\cdot3+4\\cdot1+16\\cdot1+16\\cdot7=12+4+16+112=144$; $\\sum f y^2=100\\cdot3+196\\cdot1+100\\cdot1+196\\cdot7=300+196+100+1372=1968$; $\\sum f xy=20\\cdot3+28\\cdot1+40\\cdot1+56\\cdot7=60+28+40+392=520$.</p><ul><li>$S_{xx}=144-12\\left(\\frac{10}{3}\\right)^2=144-\\frac{400}{3}=\\frac{432-400}{3}=\\boxed{\\frac{32}{3}}\\approx10{,}667$.</li><li>$S_{yy}=1968-12\\left(\\frac{38}{3}\\right)^2=1968-\\frac{5776}{3}=\\frac{5904-5776}{3}=\\boxed{\\frac{128}{3}}\\approx42{,}667$.</li><li>$S_{xy}=520-12\\cdot\\frac{10}{3}\\cdot\\frac{38}{3}=520-\\frac{1520}{3}=\\frac{1560-1520}{3}=\\boxed{\\frac{40}{3}}\\approx13{,}333$.</li></ul><p><b>Hệ số tương quan:</b></p><p>$$r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}=\\frac{40/3}{\\sqrt{(32/3)(128/3)}}=\\frac{40/3}{\\sqrt{4096/9}}=\\frac{40/3}{64/3}=\\frac{40}{64}=\\boxed{\\frac58=0{,}625}.$$</p><p>Diễn giải: liên hệ tuyến tính dương mức trung bình — điểm tốt nghiệp cao đi kèm lương cao.</p>"
        },
        {
          label: "b", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Dùng các tổng ở ý a để tìm phương trình đường hồi quy bình phương tối thiểu dự đoán lương $y$ theo điểm $x$, có hệ số chặn. Dự đoán lương khi $x=3$.</p>",
          hint: [
            "$b_1=\\frac{S_{xy}}{S_{xx}}$; $b_0=\\bar y-b_1\\bar x$.",
            "Phương trình $\\hat y=b_0+b_1x$; thay $x=3$ để dự đoán."
          ],
          solution: "<p><b>Độ dốc:</b> $b_1=\\frac{S_{xy}}{S_{xx}}=\\frac{40/3}{32/3}=\\frac{40}{32}=\\frac54=\\boxed{1{,}25}$ (triệu đồng/tháng tăng thêm trung bình cho mỗi điểm tốt nghiệp tăng 1).</p><p><b>Hệ số chặn:</b> $b_0=\\bar y-b_1\\bar x=\\frac{38}{3}-\\frac54\\cdot\\frac{10}{3}=\\frac{38}{3}-\\frac{50}{12}=\\frac{152-50}{12}=\\frac{102}{12}=\\boxed{\\frac{17}{2}=8{,}5}$.</p><p><b>Phương trình:</b> $\\hat y=8{,}5+1{,}25x$.</p><p><b>Dự đoán khi $x=3$:</b> $\\hat y=8{,}5+1{,}25\\cdot3=8{,}5+3{,}75=\\boxed{12{,}25}$ triệu đồng/tháng.</p>"
        },
        {
          label: "c", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Kiểm định hai phía giả thuyết hệ số tương quan tổng thể bằng $0$ ở mức ý nghĩa $5\\%$, dùng $t=\\frac{r\\sqrt{n-2}}{\\sqrt{1-r^2}}$ và ngưỡng tới hạn $2{,}228$. Xác định cỡ mẫu $n$ và giải thích vì sao $n$ không bằng số hàng của bảng; nêu quyết định và kết luận.</p>",
          hint: [
            "$n$ = số người = tổng tần số $=12$ (bảng có $4$ hàng tần số, mỗi hàng $f$ người); $df=n-2=10$.",
            "$t=\\frac{0{,}625\\sqrt{10}}{\\sqrt{1-0{,}625^2}}$; chú ý $1-0{,}625^2=1-0{,}390625=0{,}609375$.",
            "So $|t|$ với $2{,}228$: nếu lớn hơn thì bác bỏ $H_0$."
          ],
          solution: "<p><b>Giả thuyết:</b> $H_0:\\rho=0$ (không có liên hệ tuyến tính) vs $H_A:\\rho\\ne0$. Mức $\\alpha=5\\%$, hai phía.</p><p><b>Cỡ mẫu:</b> $n=\\sum f=3+1+1+7=\\boxed{12}$ người. Bảng chỉ có $4$ <b>hàng tần số</b> — mỗi hàng đại diện cho $f$ người có cùng cặp $(x,y)$; kiểm định cần số quan sát độc lập (số người), nên $n=12$, không phải $4$. Bậc tự do $df=n-2=10$.</p><p><b>Thống kê kiểm định:</b></p><p>$$t=\\frac{r\\sqrt{n-2}}{\\sqrt{1-r^2}}=\\frac{0{,}625\\sqrt{10}}{\\sqrt{1-0{,}390625}}=\\frac{0{,}625\\sqrt{10}}{\\sqrt{0{,}609375}}=\\frac{5\\sqrt{10}}{\\sqrt{39}}\\approx\\boxed{2{,}532}.$$</p><p>Kiểm tra tương đương: $t^2=\\frac{(n-2)r^2}{1-r^2}=\\frac{10\\cdot0{,}390625}{0{,}609375}=6{,}410\\Rightarrow t\\approx2{,}532$.</p><p><b>Quyết định:</b> $|t|=2{,}532>2{,}228$ (ngưỡng $t_{0{,}025;10}$) → <b>bác bỏ $H_0$</b>.</p><p><b>Kết luận:</b> Ở mức ý nghĩa $5\\%$, có bằng chứng thống kê về liên hệ tuyến tính giữa điểm tốt nghiệp và lương trong tổng thể (theo các giả định đã nêu). Không kết luận về nhân quả hay khả năng dự đoán chính xác từng người.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Nếu bác bỏ giả thuyết không, kết luận nào phù hợp?</p>",
          options: [
            "Có bằng chứng về liên hệ tuyến tính trong tổng thể theo các giả định đã nêu.",
            "Tăng điểm chắc chắn làm tăng lương.",
            "Mô hình dự đoán chính xác từng người."
          ],
          answer: 0,
          why: "Bác bỏ $H_0:\\rho=0$ chỉ cho thấy dữ liệu cung cấp bằng chứng về liên hệ tuyến tính khác $0$ trong tổng thể (dưới các giả định của kiểm định). Kiểm định không chứng minh quan hệ nhân quả và không nói mô hình dự đoán chính xác từng cá nhân.",
          notes: [
            "Đúng: kết luận kiểm định dừng ở mức 'có bằng chứng liên hệ tuyến tính' trong tổng thể theo các giả định đã nêu.",
            "Sai: kiểm định tương quan không chứng minh nhân quả — còn có thể do biến khác, hoặc chiều ngược lại, hoặc ngẫu nhiên.",
            "Sai: $R^2=0{,}3906$ nên còn khoảng $61\\%$ biến thiên lương chưa được giải thích; mô hình chỉ dự đoán trung bình có điều kiện, không chính xác từng người."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>df</code> chứa bốn hàng tần số của đề, các cột <code>x</code>, <code>y</code>, <code>f</code> lần lượt là điểm, lương và số người; chỉ số hàng là duy nhất. Bước nào khôi phục đúng dữ liệu cá nhân để tính Pearson $r$?</p><pre><code>idx = df.index.repeat(df[\"f\"])</code></pre>",
          options: [
            "<code>df[[\"x\",\"f\"]].corr()</code>",
            "<code>df[[\"x\",\"y\"]].corr()</code>",
            "<code>df.drop_duplicates()[[\"x\",\"y\"]].corr()</code>",
            "<code>df.loc[idx, [\"x\",\"y\"]].corr()</code>"
          ],
          answer: 3,
          why: "<code>idx = df.index.repeat(df[\"f\"])</code> lặp mỗi hàng tần số đúng $f$ lần ($3,1,1,7$) → 12 hàng. <code>df.loc[idx, [\"x\",\"y\"]]</code> là dữ liệu cá nhân của 12 người; <code>.corr()</code> trên 12 cặp đó cho $r=0{,}625$.",
          notes: [
            "Sai: <code>corr()</code> giữa $x$ và $f$ tính tương quan giữa điểm với số người — sai biến.",
            "Sai: <code>df[[\"x\",\"y\"]].corr()</code> xem 4 hàng tần số như 4 quan sát mỗi hàng trọng số 1 → ở đây $r=0$ (các cặp đối xứng), không phải $0{,}625$.",
            "Sai: <code>drop_duplicates()</code> không tạo thêm quan sát; vẫn chỉ 4 hàng nên trọng số vẫn sai.",
            "Đúng: <code>df.loc[idx, [\"x\",\"y\"]].corr()</code> tính trên 12 người, mỗi cặp lặp đúng theo $f$ → $r=0{,}625$."
          ]
        }
      ]
    },
    {
      id: "mau-14.2",
      title: "Mẫu 14.2 · Dạng 2 — Phần dư, RSS, TSS và hệ số xác định R²",
      source: { file: "gioihan", page: 40, text: "Giới hạn ôn thi · tr. 40" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Hai mô hình cho dự đoán trên cùng năm quan sát.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Quan sát</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody><tr><td>Khối lượng thật (kg)</td><td>3</td><td>5</td><td>4</td><td>6</td><td>7</td></tr><tr><td>Mô hình A</td><td>2,6</td><td>5,4</td><td>4,3</td><td>5,5</td><td>7,2</td></tr><tr><td>Mô hình B</td><td>4</td><td>5</td><td>5</td><td>5</td><td>6</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Lập bảng phần dư (khối lượng thật trừ khối lượng dự đoán) của từng quan sát cho cả hai mô hình. Tính tổng bình phương phần dư (RSS) của mỗi mô hình.</p>",
          hint: [
            "Phần dư $e=y-\\hat y$. Mô hình A: $3-2{,}6=0{,}4$; $5-5{,}4=-0{,}4$; $4-4{,}3=-0{,}3$; $6-5{,}5=0{,}5$; $7-7{,}2=-0{,}2$.",
            "Mô hình B: $3-4=-1$; $5-5=0$; $4-5=-1$; $6-5=1$; $7-6=1$.",
            "Bình phương từng phần dư rồi cộng: $RSS=\\sum e_i^2$."
          ],
          solution: "<p><b>Bảng phần dư $e_i=y_i-\\hat y_i$:</b></p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Quan sát</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>RSS</th></tr></thead><tbody><tr><td>Thật $y$</td><td>3</td><td>5</td><td>4</td><td>6</td><td>7</td><td></td></tr><tr><td>Mô hình A $\\hat y$</td><td>2,6</td><td>5,4</td><td>4,3</td><td>5,5</td><td>7,2</td><td></td></tr><tr><td>Phần dư A</td><td>0,4</td><td>−0,4</td><td>−0,3</td><td>0,5</td><td>−0,2</td><td></td></tr><tr><td>$e_A^2$</td><td>0,16</td><td>0,16</td><td>0,09</td><td>0,25</td><td>0,04</td><td><b>0,70</b></td></tr><tr><td>Mô hình B $\\hat y$</td><td>4</td><td>5</td><td>5</td><td>5</td><td>6</td><td></td></tr><tr><td>Phần dư B</td><td>−1</td><td>0</td><td>−1</td><td>1</td><td>1</td><td></td></tr><tr><td>$e_B^2$</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td><b>4</b></td></tr></tbody></table></div><p>$$RSS_A=\\sum e_{A,i}^2=0{,}16+0{,}16+0{,}09+0{,}25+0{,}04=\\boxed{0{,}70}\\ \\text{kg}^2.$$</p><p>$$RSS_B=\\sum e_{B,i}^2=1+0+1+1+1=\\boxed{4}\\ \\text{kg}^2.$$</p><p>Mô hình A có tổng bình phương phần dư nhỏ hơn nhiều ($0{,}70$ so với $4$).</p>"
        },
        {
          label: "b", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính tổng bình phương độ lệch của khối lượng thật so với trung bình mẫu (TSS), rồi tính $R^2$ của mỗi mô hình trên năm quan sát. Tính thêm RSS nếu dùng trung bình khối lượng thật làm dự đoán hằng cho cả năm quan sát.</p>",
          hint: [
            "$\\bar y=(3+5+4+6+7)/5=5$.",
            "$TSS=\\sum(y_i-\\bar y)^2=(-2)^2+0^2+(-1)^2+1^2+2^2=10$.",
            "$R^2=1-\\frac{RSS}{TSS}$; dự đoán hằng $\\bar y$ có $RSS=\\sum(y_i-\\bar y)^2=TSS$."
          ],
          solution: "<p><b>Trung bình mẫu:</b> $\\bar y=\\frac{3+5+4+6+7}{5}=\\boxed{5}$ kg.</p><p><b>TSS:</b> $$TSS=\\sum_{i=1}^5(y_i-\\bar y)^2=(-2)^2+0^2+(-1)^2+1^2+2^2=4+0+1+1+4=\\boxed{10}\\ \\text{kg}^2.$$</p><p><b>Hệ số xác định:</b></p><ul><li>Mô hình A: $R^2_A=1-\\frac{RSS_A}{TSS}=1-\\frac{0{,}70}{10}=1-0{,}07=\\boxed{0{,}93}$.</li><li>Mô hình B: $R^2_B=1-\\frac{RSS_B}{TSS}=1-\\frac{4}{10}=1-0{,}40=\\boxed{0{,}60}$.</li></ul><p>Diễn giải: mô hình A giải thích $93\\%$ biến thiên khối lượng thật quanh trung bình; mô hình B chỉ $60\\%$.</p><p><b>Dự đoán hằng $\\hat y_i=\\bar y=5$ cho cả năm quan sát:</b> $$RSS=\\sum(y_i-5)^2=(-2)^2+0^2+(-1)^2+1^2+2^2=\\boxed{10}=TSS.$$</p><p>Do đó mô hình dự đoán hằng có $R^2=1-10/10=0$ — đúng nghĩa $R^2$ đo mức cải thiện so với mốc dự đoán bằng trung bình $\\bar y$.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Nếu đổi toàn bộ số đo và dự đoán từ kg sang g ($1\\ \\text{kg}=1000\\ \\text{g}$), RSS và $R^2$ thay đổi như thế nào?</p>",
          hint: [
            "Mỗi phần dư nhân $1000$ → bình phương nhân $1000^2=10^6$.",
            "$RSS$ nhân $10^6$: A $0{,}70\\cdot10^6=700\\,000$; B $4\\cdot10^6=4\\,000\\,000$ (g²).",
            "Tử và mẫu của $R^2$ cùng nhân $10^6$ → $R^2$ không đổi ($0{,}93$ và $0{,}60$)."
          ],
          solution: "<p>Đổi đơn vị: $y'=1000y$; dự đoán $\\hat y'=1000\\hat y$; phần dư $e'=1000e$.</p><p><b>RSS:</b> $RSS'=\\sum(e')^2=1000^2\\sum e^2=10^6\\,RSS$:</p><ul><li>$RSS_A'=0{,}70\\times10^6=\\boxed{700\\,000}\\ \\text{g}^2$.</li><li>$RSS_B'=4\\times10^6=\\boxed{4\\,000\\,000}\\ \\text{g}^2$.</li></ul><p>(Tương tự $TSS'=10\\times10^6=10\\,000\\,000\\ \\text{g}^2$.)</p><p><b>$R^2$:</b> $$R^{2'}=1-\\frac{RSS'}{TSS'}=1-\\frac{10^6\\,RSS}{10^6\\,TSS}=1-\\frac{RSS}{TSS}=R^2,$$ nên $R^2_A=0{,}93$ và $R^2_B=0{,}60$ <b>không đổi</b>.</p><p>Lý do: $R^2$ không đơn vị (tỷ số hai đại lượng cùng đơn vị); còn $RSS$ phụ thuộc thang đo (nhân $10^6$; $RSE$ thì nhân $10^3$: $RSE_A$ từ $0{,}483$ kg thành $483$ g).</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>$R^2$ cao hơn trên cùng bộ dữ liệu cho biết điều gì?</p>",
          options: [
            "Mô hình đã nhận diện quan hệ nhân quả.",
            "Dự báo người mới luôn tốt hơn.",
            "RSS nhỏ hơn trên bộ dữ liệu đó."
          ],
          answer: 2,
          why: "$R^2=1-\\frac{RSS}{TSS}$; trên cùng bộ dữ liệu $TSS$ cố định nên $R^2$ cao hơn $\\Leftrightarrow$ $RSS$ nhỏ hơn $\\Leftrightarrow$ tổng bình phương sai số trên chính dữ liệu đó nhỏ hơn. Điều này không nói gì về nhân quả hay khả năng dự báo ngoài mẫu.",
          notes: [
            "Sai: $R^2$ trong mẫu không phải bằng chứng nhân quả — cần thiết kế phù hợp để suy luận nhân quả.",
            "Sai: $R^2$ cao trên dữ liệu đã dùng không bảo đảm dự báo tốt cho người mới (có thể quá khớp — xem Tuần 15).",
            "Đúng: cùng $TSS$, $R^2$ cao hơn tương đương $RSS$ nhỏ hơn trên bộ dữ liệu đó."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>y</code> là mảng khối lượng thật của năm quan sát, <code>pred</code> là mảng dự đoán của một trong hai mô hình trên cùng năm quan sát. Biểu thức sau tính đại lượng nào?</p><pre><code>1-((y-pred)**2).sum()/((y-y.mean())**2).sum()</code></pre>",
          options: [
            "RSE đo bằng kg.",
            "$R^2$ so với dự đoán hằng bằng trung bình của $y$.",
            "Tỷ lệ điểm được dự đoán chính xác tuyệt đối.",
            "Tương quan Pearson giữa $y$ và $pred$."
          ],
          answer: 1,
          why: "Tử là $RSS=\\sum(y-\\widehat{pred})^2$, mẫu là $TSS=\\sum(y-\\bar y)^2$; biểu thức $1-\\frac{RSS}{TSS}=R^2$ — tỷ phần biến thiên của $y$ được mô hình giải thích so với dự đoán hằng $\\bar y$.",
          notes: [
            "Sai: $RSE=\\sqrt{\\frac{RSS}{n-2}}$ có căn, chia bậc tự do và có đơn vị của $y$ (kg).",
            "Đúng: $1-\\frac{RSS}{TSS}=R^2$.",
            "Sai: hồi quy không có khái niệm 'tỷ lệ dự đoán chính xác tuyệt đối'; lệch $0{,}4$ kg vẫn là sai khác thực.",
            "Sai: Pearson $r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}$ có thể âm; biểu thức này luôn là $R^2\\ge0$ (bình phương tương quan trong hồi quy đơn)."
          ]
        }
      ]
    },
    {
      id: "mau-14.3",
      title: "Mẫu 14.3 · Dạng 3 — So sánh RSE và R² giữa hai mẫu hồi quy",
      source: { file: "gioihan", page: 41, text: "Giới hạn ôn thi · tr. 41" },
      stem: "<p>Hai mô hình hồi quy tuyến tính đơn có hệ số chặn, cùng biến kết quả là thời gian xử lý (giây), được khớp trên hai mẫu khác nhau. RSS là tổng bình phương phần dư, TSS là tổng bình phương độ lệch của kết quả quan sát so với trung bình mẫu.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Mẫu</th><th>$n$</th><th>RSS (giây²)</th><th>TSS (giây²)</th></tr></thead><tbody><tr><td>A</td><td>32</td><td>120</td><td>600</td></tr><tr><td>B</td><td>12</td><td>90</td><td>450</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính sai số chuẩn phần dư $RSE=\\sqrt{RSS/(n-2)}$ và $R^2$ trên từng mẫu. Ghi đơn vị của các đại lượng.</p>",
          hint: [
            "Mẫu A: $n-2=30$ → $RSE_A=\\sqrt{120/30}=\\sqrt4$; $R^2_A=1-120/600$.",
            "Mẫu B: $n-2=10$ → $RSE_B=\\sqrt{90/10}=\\sqrt9$; $R^2_B=1-90/450$.",
            "Đơn vị: $RSE$ mang đơn vị của $y$ (giây); $R^2$ không đơn vị."
          ],
          solution: "<p><b>Mẫu A</b> ($n=32$, $df=32-2=30$):</p><p>$$RSE_A=\\sqrt{\\frac{RSS_A}{n-2}}=\\sqrt{\\frac{120}{30}}=\\sqrt4=\\boxed{2\\ \\text{giây}}.$$</p><p>$$R^2_A=1-\\frac{RSS_A}{TSS_A}=1-\\frac{120}{600}=1-0{,}20=\\boxed{0{,}80}.$$</p><p><b>Mẫu B</b> ($n=12$, $df=12-2=10$):</p><p>$$RSE_B=\\sqrt{\\frac{90}{10}}=\\sqrt9=\\boxed{3\\ \\text{giây}}.$$</p><p>$$R^2_B=1-\\frac{90}{450}=1-0{,}20=\\boxed{0{,}80}.$$</p><p><b>Đơn vị:</b> $RSE$ có đơn vị của biến kết quả — <b>giây</b> (vì $RSE$ là căn của trung bình bình phương phần dư; $RSE^2$ có đơn vị giây²). $R^2$ là tỷ số hai tổng bình phương cùng đơn vị (giây²/giây²) nên <b>không đơn vị</b>.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Dựa vào RSE, xác định mẫu nào có mức phân tán phần dư quanh đường hồi quy lớn hơn (theo thang đo giây). Hai giá trị $R^2$ có đưa đến cùng cách xếp hạng không? Giải thích.</p>",
          hint: [
            "$RSE_B=3>RSE_A=2$ (giây) → mẫu B phân tán hơn.",
            "$R^2_A=R^2_B=0{,}80$ → $R^2$ không phân biệt được hai mẫu.",
            "$R^2$ là tỷ phần biến thiên giải thích; $RSE$ là độ lớn sai số điển hình (cùng đơn vị $y$)."
          ],
          solution: "<p><b>Theo RSE:</b> $RSE_B=3$ giây $>RSE_A=2$ giây → <b>mẫu B</b> có mức phân tán phần dư quanh đường hồi quy lớn hơn (sai số dự đoán điển hình $3$ giây so với $2$ giây).</p><p><b>Theo $R^2$:</b> $R^2_A=R^2_B=0{,}80$ — hai mẫu <b>bằng nhau</b>, nên $R^2$ <b>không</b> đưa ra cùng cách xếp hạng với RSE (không phân biệt được A hay B tốt hơn theo sai số tuyệt đối).</p><p><b>Giải thích:</b> $R^2$ là <i>tỷ phần biến thiên</i> của $y$ được giải thích ($1-RSS/TSS$), không đơn vị: cả hai mẫu có $RSS/TSS=0{,}20$ nên cùng $R^2$. Còn $RSE=\\sqrt{RSS/(n-2)}$ là <i>độ lớn tuyệt đối</i> của sai số điển hình, phụ thuộc thang đo $y$ và bậc tự do $n-2$; mẫu B có tổng biến thiên nhỏ hơn ($TSS=450$ so với $600$) nhưng cũng ít quan sát hơn ($n=12$ so với $32$; $df=10$ so với $30$) nên chia ra mỗi bậc tự do thì sai số lớn hơn ($3$ so với $2$ giây). Một mô hình có thể có $R^2$ cao nhờ tổng biến thiên lớn trong khi sai số tuyệt đối vẫn lớn.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Dùng RSE ở ý a và cỡ mẫu để tính lại RSS cho mỗi mẫu. So sánh thứ tự của hai mẫu theo RSS với thứ tự theo RSE và giải thích vì sao chúng khác nhau.</p>",
          hint: [
            "Từ $RSE=\\sqrt{RSS/(n-2)}$ suy ra $RSS=RSE^2(n-2)$.",
            "A: $2^2\\cdot30=120$; B: $3^2\\cdot10=90$.",
            "Theo RSS: A (120) > B (90); theo RSE: B (3) > A (2) — ngược nhau.",
            "Vì RSS là tổng (tỉ lệ với bậc tự do), còn RSE là căn của bình phương trung bình mỗi bậc tự do."
          ],
          solution: "<p>Từ $RSE=\\sqrt{RSS/(n-2)}$ suy ra $RSS=RSE^2\\,(n-2)$:</p><ul><li>Mẫu A: $RSS_A=2^2\\cdot(32-2)=4\\cdot30=\\boxed{120}$ giây² ✓ (khớp bảng).</li><li>Mẫu B: $RSS_B=3^2\\cdot(12-2)=9\\cdot10=\\boxed{90}$ giây² ✓ (khớp bảng).</li></ul><p><b>Thứ tự:</b></p><ul><li>Theo <b>RSE</b>: B ($3$ giây) > A ($2$ giây) → B phân tán sai số lớn hơn.</li><li>Theo <b>RSS</b>: A ($120$) > B ($90$) → A có tổng phần dư bình phương lớn hơn.</li></ul><p>Hai thứ tự <b>ngược nhau</b>.</p><p><b>Giải thích:</b> $RSS=\\sum e_i^2$ là <b>tổng</b> trên toàn mẫu → tăng theo cỡ mẫu (tuyến tính với bậc tự do $n-2$ nếu RSE giữ nguyên); $RSE^2=RSS/(n-2)$ là <b>trung bình mỗi bậc tự do</b>. Mẫu A có $n=32$ ($df=30$) gấp $3$ lần mẫu B ($n=12$, $df=10$); dù sai số mỗi bậc tự do nhỏ hơn ($2^2=4$ so với $3^2=9$), tổng $30\\cdot4=120$ vẫn lớn hơn $10\\cdot9=90$. Vì vậy muốn so sánh sai số giữa các mẫu phải dùng RSE (hoặc RMSE), không dùng RSS thô.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Cùng $R^2$ có bảo đảm cùng sai số chuẩn phần dư không?</p>",
          options: [
            "Không, $R^2$ đo tỷ phần biến thiên, còn RSE phụ thuộc quy mô sai số và bậc tự do.",
            "Có vì đều là hồi quy đơn.",
            "Có nếu cùng đơn vị đo."
          ],
          answer: 0,
          why: "Như 14.3: $R^2_A=R^2_B=0{,}80$ nhưng $RSE_A=2$ giây, $RSE_B=3$ giây. $R^2$ là tỷ số không đơn vị ($1-RSS/TSS$); $RSE=\\sqrt{RSS/(n-2)}$ còn phụ thuộc độ lớn tuyệt đối của RSS (quy mô biến thiên của $y$ trong mẫu) và bậc tự do $n-2$.",
          notes: [
            "Đúng: cùng $R^2$ không suy ra cùng RSE — phản ví dụ A/B ngay trong bài (cùng $0{,}80$ nhưng RSE $2$ và $3$ giây).",
            "Sai: hồi quy đơn vẫn có $df$ khác nhau khi cỡ mẫu khác và thang đo $y$ khác.",
            "Sai: cùng đơn vị đo (cả hai đều giây) vẫn khác RSE ($2$ và $3$ giây)."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Từ bảng ở đầu bài, tạo hai mảng <code>n</code> (cỡ mẫu) và <code>rss</code> (tổng bình phương phần dư) theo thứ tự A, B. Cả hai mô hình là hồi quy tuyến tính đơn có hệ số chặn; <code>nu</code> là mảng bậc tự do phần dư. Biểu thức nào tính RSE của cả hai mô hình theo đúng thứ tự A, B?</p><pre><code>n = np.array([32, 12])\nrss = np.array([120, 90])\nnu = n - 2</code></pre>",
          options: [
            "<code>1-rss/nu</code>",
            "<code>np.sqrt(rss/n)</code>",
            "<code>rss/nu</code>",
            "<code>np.sqrt(rss/nu)</code>"
          ],
          answer: 3,
          why: "$RSE=\\sqrt{RSS/(n-2)}=\\sqrt{RSS/\\text{nu}}$ → <code>np.sqrt(rss/nu)</code> cho $[\\sqrt{120/30},\\ \\sqrt{90/10}]=[2,\\ 3]$. Chia cho <code>nu</code> (không chia $n$) và phải lấy căn.",
          notes: [
            "Sai: $1-RSS/\\nu$ cho $[-3,-8]$ — không phải RSE (và cũng không phải $R^2$ vì $R^2$ dùng $TSS$ không dùng $\\nu$).",
            "Sai: chia $n$ thay vì $\\nu=n-2$ → $[\\sqrt{120/32},\\ \\sqrt{90/12}]\\approx[1{,}94;\\ 2{,}74]$ sai bậc tự do.",
            "Sai: thiếu căn bậc hai → ra $RSE^2$: $[4,\\ 9]$.",
            "Đúng: $\\sqrt{RSS/(n-2)}\\to[2,\\ 3]$ giây."
          ]
        }
      ]
    }
  ],
  extras: [
    {
      id: "extra-14.1",
      title: "Luyện thêm 14.1 · Đọc VIF, R² hiệu chỉnh, chọn biến lùi & mô hình có tương tác (PS14 B8–15)",
      source: { file: "ps14", page: 1, text: "Tự soạn theo dạng PS14 · B8–15" },
      stem: "<p>Một nghiên cứu có $n=80$ quan sát, biến kết quả $y$. Mô hình <b>đầy đủ</b> có $k=5$ biến giải thích (không kể hệ số chặn) với $R^2=0{,}72$. Mô hình <b>rút gọn</b> bỏ một biến, còn $k=4$ biến, có $R^2=0{,}70$. Trong mô hình đầy đủ, hệ số phóng đại phương sai của $x_1$ là $VIF(x_1)=5$. Một biến khác được đề xuất thêm vào có $p$-giá trị kiểm định $t$ hai phía bằng $0{,}40$ ($t\\approx0{,}85$). Coi các giả định hồi quy tuyến tính được thỏa mãn.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính $R^2_{\\text{adj}}$ của mô hình đầy đủ và mô hình rút gọn. Theo tiêu chí $R^2_{\\text{adj}}$, nên giữ mô hình nào?</p>",
          hint: [
            "$R^2_{\\text{adj}}=1-(1-R^2)\\frac{n-1}{n-k-1}$; $k$ là số biến giải thích (không kể chặn).",
            "Đầy đủ: $k=5$ → mẫu số $n-k-1=80-5-1=74$; rút gọn: $k=4$ → mẫu số $75$.",
            "So hai giá trị $R^2_{\\text{adj}}$; giá trị lớn hơn được ưu tiên."
          ],
          solution: "<p><b>Mô hình đầy đủ</b> ($k=5$, $n-k-1=74$):</p><p>$$R^2_{\\text{adj}}=1-(1-0{,}72)\\cdot\\frac{80-1}{80-5-1}=1-0{,}28\\cdot\\frac{79}{74}=1-0{,}2989=\\boxed{0{,}7011}.$$</p><p><b>Mô hình rút gọn</b> ($k=4$, $n-k-1=75$):</p><p>$$R^2_{\\text{adj}}=1-(1-0{,}70)\\cdot\\frac{79}{75}=1-0{,}30\\cdot1{,}0533=1-0{,}3160=\\boxed{0{,}6840}.$$</p><p>Vì $0{,}7011>0{,}6840$, theo $R^2_{\\text{adj}}$ nên <b>giữ mô hình đầy đủ</b> (5 biến): biến thứ năm đóng góp đủ để vượt mức phạt số biến. Mức chênh $0{,}7011-0{,}6840=0{,}0171$ tuy không lớn nhưng nhất quán với kiểm định ở ý b.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Kiểm định sự cần thiết của biến thứ năm bằng thống kê $F$ phần (so mô hình đầy đủ với rút gọn). Biết $F_{0{,}05;1,74}\\approx3{,}98$ (xấp xỉ $3{,}98$), kết luận ở mức $5\\%$. Liên hệ với $t$ và $p$-giá trị hai phía.</p>",
          hint: [
            "$$F=\\frac{(R^2_{\\text{full}}-R^2_{\\text{red}})/(k_f-k_r)}{(1-R^2_{\\text{full}})/(n-k_f-1)}.$$",
            "Tử: $(0{,}72-0{,}70)/1=0{,}02$; mẫu: $(1-0{,}72)/74=0{,}28/74\\approx0{,}003784$.",
            "$F=0{,}02/0{,}003784\\approx5{,}286$; so với $3{,}98$.",
            "Với 1 bậc tự do, $t=\\sqrt{F}\\approx2{,}30$; $p$ hai phía ứng với $t=2{,}30$ ở $df=74$ vào khoảng $0{,}024$."
          ],
          solution: "<p><b>Giả thuyết:</b> $H_0:\\beta_5=0$ (biến thứ năm không cần thiết) vs $H_A:\\beta_5\\ne0$.</p><p><b>Thống kê $F$ phần:</b></p><p>$$F=\\frac{(R^2_f-R^2_r)/(k_f-k_r)}{(1-R^2_f)/(n-k_f-1)}=\\frac{(0{,}72-0{,}70)/(5-4)}{(1-0{,}72)/(80-5-1)}=\\frac{0{,}02}{0{,}28/74}=\\frac{0{,}02\\cdot74}{0{,}28}=\\frac{1{,}48}{0{,}28}=\\boxed{5{,}2857}.$$</p><p>Bậc tự do $(1;\\,74)$; $F_{0{,}05;1,74}\\approx3{,}98$.</p><p><b>Quyết định:</b> $F=5{,}286>3{,}98$ → <b>bác bỏ $H_0$</b>: ở mức $5\\%$, biến thứ năm có đóng góp có ý nghĩa thống kê khi đã kiểm soát 4 biến còn lại → nên giữ biến (phù hợp kết luận ý a).</p><p><b>Liên hệ $t$ và $p$:</b> kiểm định $F$ với $1$ bậc tự do ở tử tương đương kiểm định $t$ hai phía: $|t|=\\sqrt{F}=\\sqrt{5{,}2857}=\\boxed{2{,}299}$. Với $df=74$, $|t|=2{,}299>t_{0{,}025;74}\\approx1{,}993$; $p$-giá trị hai phía $\\approx\\boxed{0{,}024}&lt;0{,}05$ → cùng kết luận bác bỏ $H_0$. (Và $t^2=2{,}299^2=5{,}286=F$ ✓.) Lưu ý $t$ chỉ tương đương khi xét thêm/bỏ đúng một biến; $F$ phần tổng quát dùng cho nhiều biến cùng lúc.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Từ $VIF(x_1)=5$, suy ra $R^2_j$ của hồi quy phụ $x_1$ theo các biến còn lại và mức phóng đại sai số chuẩn của hệ số $x_1$. Đa cộng tuyến có làm chệch (biased) hệ số ước lượng không? Tiếp theo, nếu thêm một biến vô ích có $p=0{,}40$ làm $R^2$ tăng lên $0{,}722$ (từ $0{,}72$, vẫn $n=80$), $R^2_{\\text{adj}}$ thay đổi thế nào?</p>",
          hint: [
            "$VIF=\\frac{1}{1-R^2_j}\\Rightarrow R^2_j=1-\\frac{1}{VIF}=1-\\frac15=0{,}8$.",
            "$SE$ bị nhân lên $\\sqrt{VIF}=\\sqrt5\\approx2{,}236$ lần.",
            "Đa cộng tuyến không gây chệch hệ số (OLS vẫn không thiên lệch dưới giả định), chỉ làm $SE$ lớn, khoảng tin cậy rộng, khó có ý nghĩa.",
            "Thêm biến: $R^2_{\\text{adj}}=1-(1-0{,}722)\\cdot\\frac{79}{80-6-1}=1-0{,}278\\cdot\\frac{79}{73}$; so với $0{,}7011$."
          ],
          solution: "<p><b>Từ VIF:</b> $$VIF(x_1)=\\frac{1}{1-R_1^2}=5\\Rightarrow 1-R_1^2=\\frac15=0{,}2\\Rightarrow R_1^2=\\boxed{0{,}8}.$$ Nghĩa là $80\\%$ biến thiên của $x_1$ được giải thích bởi các biến giải thích còn lại — mức cộng tuyến mạnh.</p><p><b>Phóng đại sai số chuẩn:</b> $SE(\\hat\\beta_1)$ bị nhân lên $\\sqrt{VIF}=\\sqrt5\\approx\\boxed{2{,}236}$ lần so với nếu $x_1$ trực giao với các biến khác. Hệ quả: khoảng tin cậy rộng $\\sqrt5$ lần, kiểm định $t$ kém hiệu lực hơn (dễ không bác bỏ $H_0$ ngay cả khi hệ số thực khác $0$).</p><p><b>Chệch hay không:</b> đa cộng tuyến <b>không làm chệch</b> ước lượng OLS ($E[\\hat\\beta]=\\beta$ vẫn đúng dưới các giả định Gauss–Markov; không mất tính không thiên lệch). Nó chỉ làm tăng phương sai (mất hiệu quả), gây dấu/độ lớn hệ số khó diễn giải và có thể đổi dấu khi thêm/bớt biến. Vì vậy không nên 'sửa' đa cộng tuyến vì lo chệch.</p><p><b>Thêm biến không có ý nghĩa ($p=0{,}40$):</b> $R^2$ tăng từ $0{,}72$ lên $0{,}722$ (luôn tăng khi thêm biến), nhưng $k=6$, $n-k-1=73$:</p><p>$$R^2_{\\text{adj, mới}}=1-(1-0{,}722)\\cdot\\frac{79}{73}=1-0{,}278\\cdot1{,}0822=1-0{,}3008\\approx\\boxed{0{,}6992}<0{,}7011.$$</p><p>Vậy $R^2_{\\text{adj}}$ <b>giảm</b>: biến mới không đóng góp đủ so với mức phạt một bậc tự do (đúng như $|t|=0{,}85&lt;1$, tức $F=t^2&lt;1$). Quy tắc: thêm biến chỉ làm $R^2_{\\text{adj}}$ tăng khi $t^2>1$ (tương đương $|t|>1$). Kết luận: không thêm biến này.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p><b>Trắc nghiệm.</b> Trong <code>statsmodels</code>, mô hình <code>smf.ols(\"y ~ x * C(g)\", data=df)</code> với <code>g</code> là biến phân loại hai nhóm có bao nhiêu hệ số (kể cả chặn) và chúng là gì?</p>",
          options: [
            "3 hệ số: chặn, $x$, chỉ báo $g$.",
            "4 hệ số: chặn, $x$, chỉ báo $g$, tương tác $x\\times g$.",
            "2 hệ số: chặn và $x$.",
            "5 hệ số: chặn, $x$, $g$, $x\\times g$, $x^2$."
          ],
          answer: 1,
          why: "Toán tử <code>*</code> trong công thức R/statsmodels khai triển thành hiệu ứng chính <i>và</i> tương tác: <code>x * C(g)</code> $=$ <code>x + C(g) + x:C(g)</code>. Với <code>g</code> hai nhóm, <code>C(g)</code> cho 1 cột chỉ báo → tổng cộng 4 hệ số: chặn, $x$, chỉ báo nhóm, và tương tác $x\\times g$. Tương tác cho phép mỗi nhóm có độ dốc riêng (hai đường hồi quy khác cả chặn lẫn độ dốc).",
          notes: [
            "Sai: thiếu tương tác — đó là <code>y ~ x + C(g)</code> (hai đường song song, chỉ khác chặn).",
            "Đúng: <code>x * C(g)</code> = 4 hệ số: chặn, $x$, chỉ báo nhóm, tương tác $x\\times g$.",
            "Sai: đó là mô hình chỉ có $x$ (<code>y ~ x</code>), bỏ qua cả nhóm lẫn tương tác.",
            "Sai: không có số hạng bình phương $x^2$ nào được sinh ra bởi <code>*</code>; muốn có bình phương phải viết <code>I(x**2)</code>."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Với số liệu ở đầu bài (mô hình đầy đủ $n=80$, $k=5$, $R^2=0{,}72$), kết quả in ra của đoạn mã sau là gì?</p><pre><code>r2 = 0.72\nn = 80\nk = 5\nprint(1 - (1-r2)*(n-1)/(n-k-1))</code></pre>",
          options: [
            "0.72",
            "0.684",
            "0.7011",
            "0.70"
          ],
          answer: 2,
          why: "Đoạn mã tính đúng $R^2_{\\text{adj}}=1-(1-R^2)\\frac{n-1}{n-k-1}=1-0{,}28\\cdot\\frac{79}{74}=1-0{,}29892=0{,}70108\\approx0{,}7011$ — giá trị $R^2_{\\text{adj}}$ của mô hình đầy đủ ở ý a.",
          notes: [
            "Sai: $R^2=0{,}72$ chưa hiệu chỉnh số biến; công thức có thừa số $(n-1)/(n-k-1)>1$ nên kết quả phải nhỏ hơn $0{,}72$.",
            "Sai: $0{,}684$ là $R^2_{\\text{adj}}$ của mô hình rút gọn ($k=4$), không phải mô hình $k=5$ trong mã.",
            "Đúng: $1-0{,}28\\cdot79/74=0{,}70108\\approx0{,}7011$.",
            "Sai: $0{,}70$ là $R^2$ (chưa hiệu chỉnh) của mô hình rút gọn."
          ]
        }
      ]
    }
  ]
};
