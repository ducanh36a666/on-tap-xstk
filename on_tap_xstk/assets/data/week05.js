/* Tuần 5 — Biến cố và xác suất có điều kiện */
(function () {
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function frac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    if (n === 0) return "0";
    var g = gcd(Math.abs(n), Math.abs(d));
    return (n / g) + (d / g === 1 ? "" : "/" + (d / g));
  }
  function pct(n, d) { return (n / d * 100).toFixed(2).replace(".", ",") + "%"; }
  function dec(n, d) { return (n / d).toFixed(4).replace(".", ","); }

  (window.XSTK_WEEKS = window.XSTK_WEEKS || {})[5] = {
    week: 5,
    title: "Biến cố và xác suất có điều kiện",
    shortTitle: "Xác suất có điều kiện & Bayes",
    subtitle: "Xung khắc vs độc lập, quy tắc cộng–nhân, cây xác suất, xác suất toàn phần và công thức Bayes.",
    docs: [
      { kind: "slide", file: "week05", page: 17, label: "week05.pdf · tr. 17–72", note: "Biến cố, xác suất có điều kiện, toàn phần, Bayes." },
      { kind: "gioihan", file: "gioihan", page: 13, label: "Giới hạn ôn thi · Tuần 5 (tr. 13–16)", note: "Mẫu 5.1, 5.2, 5.3 (3 ý a–c có tham số d)." },
      { kind: "ps", file: "ps05", page: 10, label: "problem_set_05.pdf · B10–25", note: "Bài ưu tiên làm tay." }
    ],
    summary: [
      { h: "Quy tắc cộng & xung khắc", body: "<p>$$P(A\\cup B)=P(A)+P(B)-P(A\\cap B).$$</p><p>$A,B$ <b>xung khắc</b> (rời nhau) khi $A\\cap B=\\varnothing$, tức $P(A\\cap B)=0$; khi đó $P(A\\cup B)=P(A)+P(B)$. Với hai biến cố xung khắc có xác suất dương, biết một biến cố xảy ra làm xác suất của biến cố kia bằng 0 → không thể độc lập.</p>" },
      { h: "Độc lập & nhân xác suất", body: "<p>$A,B$ <b>độc lập</b> khi $P(A\\cap B)=P(A)P(B)$, tương đương $P(A\\mid B)=P(A)$ (khi $P(B)>0$). Quy tắc nhân tổng quát: $P(A\\cap B)=P(A\\mid B)P(B)=P(B\\mid A)P(A)$. Xung khắc và độc lập là hai khái niệm khác nhau (xung khắc với xác suất dương luôn <i>phụ thuộc</i>).</p>" },
      { h: "Xác suất có điều kiện & cây", body: "<p>$$P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)},\\quad P(B)>0.$$</p><p>Trên cây: nhân dọc theo nhánh ($P(A\\cap B)=P(B)P(A\\mid B)$), cộng các nhánh cho cùng biến cố. Rút <b>không hoàn lại</b> làm mẫu số và tử số cùng giảm ở lượt sau; rút <b>có hoàn lại</b> giữ nguyên xác suất mỗi lượt (các lượt độc lập).</p>" },
      { h: "Toàn phần & Bayes", body: "<p>Nhóm đầy đủ $A_1,\\dots,A_k$ xung khắc khắp không gian (tổng xác suất bằng 1):</p><p>$$P(F)=\\sum_i P(A_i)P(F\\mid A_i),\\qquad P(A_i\\mid F)=\\frac{P(A_i)P(F\\mid A_i)}{P(F)}.$$</p><p>Xác suất hậu nghiệm $P(A_i\\mid F)$ tỷ lệ với <b>tỷ trọng trước × xác suất phát hiện</b> tại nguồn. Muốn so sánh hai hậu nghiệm cùng mẫu số $P(F)$ thì chỉ cần so sánh hai tử số.</p>" },
      { h: "Bảng 2×2 và chọn mẫu số", body: "<p>Với 2 biến cố, lập bảng 4 ô (cả hai, chỉ A, chỉ B, không ai) kèm tổng hàng/cột. Xác suất 'đúng một' = tổng hai ô chỉ A và chỉ B chia tổng. 'Ít nhất một' = 1 − ô không ai. Sàng lọc/bayes: dương tính thật = tỷ lệ mắc × độ nhạy; dương tính giả = (1 − tỷ lệ mắc) × (1 − độ đặc hiệu).</p>" }
    ],
    traps: [
      "Xung khắc $\\ne$ độc lập: xung khắc với $P(A),P(B)>0$ thì $P(A\\cap B)=0\\ne P(A)P(B)$ → phụ thuộc",
      "$P(A\\mid B)$ khác $P(B\\mid A)$; mẫu số là xác suất của biến cố đã biết xảy ra (biến cố điều kiện).",
      "Công thức Bayes: mẫu số là $P(F)$ của <b>mọi nguồn</b> (kể cả nguồn C), không phải $P(A\\cap F)$ hay $P(F\\mid A)$.",
      "Rút không hoàn lại: xác suất lượt sau phụ thuộc kết quả lượt trước; nhưng xác suất biên của lượt thứ hai vẫn có thể bằng xác suất lượt đầu (đối xứng vị trí) — đừng nhầm với điều kiện.",
      "Có hoàn lại: các lượt độc lập, $P(\\text{trắng}\\mid\\text{trắng lượt 1})=P(\\text{trắng})=2/5$; không hoàn lại: $5/14<2/5$.",
      "Bayes sàng lọc: PPV nhỏ dù độ nhạy cao vì tỷ lệ nền thấp — 'tỷ lệ dương tính trong người không mắc' (1 − độ đặc hiệu) khác 'tỷ lệ người không mắc trong số dương tính'.",
      "Hai biến cố xảy ra có thể đồng thời nhưng phép giao xác suất dùng $P(A\\cap B)$, không dùng $P(A)+P(B)$."
    ],
    samples: [
      {
        id: "mau-5.1",
        title: "Mẫu 5.1 · Dạng 1 — Xung khắc và độc lập",
        source: { file: "gioihan", page: 13, text: "Giới hạn ôn thi · tr. 13–14" },
        stem: "<p>Hai người kiểm tra A và B đánh dấu các mối hàn. Trong 100 mối hàn, A đánh dấu 20, B đánh dấu 30 và có 6 mối hàn được cả hai đánh dấu. Chọn ngẫu nhiên một trong 100 mối hàn, mỗi mối hàn có xác suất được chọn như nhau.</p>",
        parts: [
          {
            label: "a", kind: "essay",
            prompt: "<p>Lập bảng tần số liên hợp $2\\times 2$ cho 100 mối hàn: hàng biểu thị A có đánh dấu hay không, cột biểu thị B có đánh dấu hay không. Điền số mối hàn vào bốn ô và bổ sung tổng từng hàng, từng cột. Tính xác suất mối hàn được chọn được đúng một trong hai người đánh dấu.</p>",
            hint: [
              "Ô 'A có, B có' = 6; A có tổng 20 → 'A có, B không' = 20 − 6 = 14.",
              "B có tổng 30 → 'A không, B có' = 30 − 6 = 24.",
              "Còn lại: 100 − (6 + 14 + 24) = 56 ('không ai đánh dấu').",
              "Đúng một người = hai ô (14) + (24) → 38/100."
            ],
            solution: "<div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th></th><th>B đánh dấu</th><th>B không</th><th>Tổng</th></tr></thead><tbody><tr><th>A đánh dấu</th><td>6</td><td>14</td><td>20</td></tr><tr><th>A không</th><td>24</td><td>56</td><td>80</td></tr><tr><th>Tổng</th><td>30</td><td>70</td><td>100</td></tr></tbody></table></div><p>Hai ô 'đúng một người đánh dấu' là 14 và 24 → tổng 38 mối hàn:</p><p>$$P(\\text{đúng một})=\\frac{14+24}{100}=\\frac{38}{100}=\\boxed{0{,}38}.$$</p>"
          },
          {
            label: "b", kind: "essay",
            prompt: "<p>Gọi $A$ và $B$ lần lượt là biến cố mối hàn được chọn được người A và người B đánh dấu. Kiểm tra riêng hai biến cố có độc lập không và có xung khắc không; dùng xác suất để giải thích từng kết luận.</p>",
            hint: [
              "$P(A)=20/100=0{,}2$; $P(B)=30/100=0{,}3$; $P(A\\cap B)=6/100=0{,}06$.",
              "So $P(A\\cap B)$ với $P(A)P(B)=0{,}06$ → bằng nhau → độc lập.",
              "Xung khắc đòi hỏi $P(A\\cap B)=0$; ở đây 0,06 > 0 → không xung khắc."
            ],
            solution: "<p>$P(A)=\\frac{20}{100}=0{,}2$; $P(B)=\\frac{30}{100}=0{,}3$; $P(A\\cap B)=\\frac{6}{100}=0{,}06$.</p><ul><li><b>Độc lập:</b> $P(A)P(B)=0{,}2\\cdot0{,}3=0{,}06=P(A\\cap B)$ → $A$ và $B$ <b>độc lập</b>. Tương đương $P(A\\mid B)=\\frac{6/100}{30/100}=0{,}2=P(A)$: biết B đã đánh dấu không đổi xác suất A đánh dấu.</li><li><b>Xung khắc:</b> $P(A\\cap B)=0{,}06\\ne0$ → $A$ và $B$ <b>không xung khắc</b> (có 6 mối hàn được cả hai đánh dấu).</li></ul><p>Vậy hai biến cố độc lập nhưng không xung khắc — hai khái niệm hoàn toàn khác nhau.</p>"
          },
          {
            label: "c", kind: "essay",
            prompt: "<p>Giả sử vẫn có 100 mối hàn, A đánh dấu 20 và B đánh dấu 30, nhưng không có mối hàn nào được cả hai đánh dấu. Tính lại xác suất được ít nhất một người đánh dấu và xét xem $A,B$ còn độc lập không.</p>",
            hint: [
              "Không có cả hai → $P(A\\cap B)=0$; $A,B$ xung khắc.",
              "$P(A\\cup B)=P(A)+P(B)=0{,}2+0{,}3$.",
              "Độc lập cần $P(A\\cap B)=P(A)P(B)=0{,}06\\ne0$ → không."
            ],
            solution: "<p>Theo công thức cộng với $P(A\\cap B)=0$:</p><p>$$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)=0{,}2+0{,}3-0=\\boxed{0{,}5}.$$</p><p><b>Độc lập:</b> $P(A)P(B)=0{,}06$ nhưng $P(A\\cap B)=0\\ne0{,}06$ → $A,B$ <b>không độc lập</b>. Hơn nữa $P(A\\mid B)=0\\ne0{,}2=P(A)$: biết B đánh dấu thì A chắc chắn không đánh dấu.</p><p>Bài học: khi xung khắc (và xác suất dương), hai biến cố luôn <i>phụ thuộc</i>.</p>"
          },
          {
            label: "d", kind: "mc",
            prompt: "<p>Với hai biến cố có xác suất dương, khi chúng xung khắc thì điều gì xảy ra?</p>",
            options: ["Xác suất hợp luôn bằng 1.", "Biết một biến cố xảy ra làm xác suất biến cố kia bằng 0.", "Hai biến cố độc lập."],
            answer: 1,
            why: "Xung khắc: $A\\cap B=\\varnothing$. Với $P(B)>0$, $P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}=\\frac{0}{P(B)}=0$: biết $B$ xảy ra thì $A$ không thể xảy ra. Hợp bằng 1 chỉ khi hai biến cố phủ kín không gian; còn độc lập thì mâu thuẫn vì $P(A\\cap B)=0\\ne P(A)P(B)>0$.",
            notes: ["Chỉ đúng khi hai biến cố bù nhau phủ kín không gian mẫu.", "Đúng: $P(A\\mid B)=0$.", "Ngược lại: xung khắc với xác suất dương → phụ thuộc."]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> <code>A</code> và <code>B</code> là hai mảng Boolean của 100 mối hàn (<code>True</code> nếu người tương ứng đánh dấu). Đoạn mã sau in ra giá trị nào?</p><pre><code>print((A &amp; B).mean())</code></pre>",
            options: ["44/100.", "6/30.", "6/100.", "6/20."],
            answer: 2,
            why: "<code>A &amp; B</code> là mảng Boolean chỉ <code>True</code> ở các mối hàn được cả hai đánh dấu (6 trong 100). <code>.mean()</code> của mảng Boolean = số <code>True</code> / tổng phần tử = $6/100=0{,}06$.",
            notes: ["44/100 là số mối hàn đúng một người đánh dấu.", "6/30 là $P(A\\mid B)$ — chia cho số B đánh dấu, không phải 100.", "Đúng: 6 ô cùng đánh dấu chia 100 mối hàn.", "6/20 là $P(B\\mid A)$."]
          }
        ]
      },
      {
        id: "mau-5.2",
        title: "Mẫu 5.2 · Dạng 2 — Cây xác suất, không hoàn lại vs có hoàn lại",
        source: { file: "gioihan", page: 14, text: "Giới hạn ôn thi · tr. 14–15" },
        stem: "<p>Hộp có 6 bi trắng và 9 bi đen (tổng 15 bi). Rút hai bi liên tiếp, không hoàn lại; ở mỗi lượt, mọi viên bi còn trong hộp có khả năng được chọn như nhau.</p>",
        parts: [
          {
            label: "a", kind: "essay",
            prompt: "<p>Vẽ cây xác suất cho hai lượt rút, mỗi nhánh ghi màu bi và xác suất tương ứng tại lượt đó. Tính xác suất trong hai bi rút được có đúng một bi trắng.</p>",
            hint: [
              "Lượt 1: $P(T)=6/15=2/5$, $P(Đ)=9/15=3/5$.",
              "Lượt 2 không hoàn lại: sau T còn 5T/9Đ trên 14 → $P(T\\mid T)=5/14$; sau Đ còn 6T/8Đ → $P(T\\mid Đ)=6/14=3/7$.",
              "Đúng một trắng = TĐ hoặc ĐT: $(6/15)(9/14)+(9/15)(6/14)$."
            ],
            solution: "<p><b>Cây xác suất:</b></p><ul><li>Lượt 1: $T_1$: $6/15$; $Đ_1$: $9/15$.</li><li>Sau $T_1$ (còn 5T, 9Đ, tổng 14): $T_2$: $5/14$; $Đ_2$: $9/14$.</li><li>Sau $Đ_1$ (còn 6T, 8Đ, tổng 14): $T_2$: $6/14$; $Đ_2$: $8/14$.</li></ul><p>Các nhánh đầy đủ: $TT=\\frac{6}{15}\\cdot\\frac{5}{14}=\\frac{30}{210}=\\frac{1}{7}$; $TĐ=\\frac{6}{15}\\cdot\\frac{9}{14}=\\frac{54}{210}=\\frac{9}{35}$; $ĐT=\\frac{9}{15}\\cdot\\frac{6}{14}=\\frac{54}{210}=\\frac{9}{35}$; $ĐĐ=\\frac{9}{15}\\cdot\\frac{8}{14}=\\frac{72}{210}=\\frac{12}{35}$.</p><p>$$P(\\text{đúng một trắng})=P(TĐ)+P(ĐT)=\\frac{9}{35}+\\frac{9}{35}=\\boxed{\\frac{18}{35}}\\approx0{,}514.$$</p>"
          },
          {
            label: "b", kind: "essay",
            prompt: "<p>Biết có ít nhất một bi trắng, tính xác suất cả hai bi trắng.</p>",
            hint: [
              "$P(\\ge1\\ T)=1-P(ĐĐ)=1-12/35=23/35$.",
              "$P(TT\\mid \\ge1\\ T)=\\dfrac{P(TT)}{P(\\ge1\\ T)}$.",
              "= (1/7)/(23/35)=5/23."
            ],
            solution: "<p>$$P(\\ge1\\ T)=1-P(ĐĐ)=1-\\frac{12}{35}=\\frac{23}{35}.$$</p><p>$$P(TT\\mid \\ge1\\ T)=\\frac{P(TT\\cap\\{\\ge1\\ T\\})}{P(\\ge1\\ T)}=\\frac{P(TT)}{P(\\ge1\\ T)}=\\frac{1/7}{23/35}=\\frac{5}{35}\\cdot\\frac{35}{23}=\\boxed{\\frac{5}{23}}\\approx0{,}217.$$</p>"
          },
          {
            label: "c", kind: "essay",
            prompt: "<p>Nếu hoàn lại bi thứ nhất rồi trộn đều trước khi rút bi thứ hai, tính lại xác suất đúng một bi trắng ở ý a và xác suất có điều kiện ở ý b. Chỉ ra các xác suất trên nhánh của cây thay đổi so với cách rút không hoàn lại.</p>",
            hint: [
              "Có hoàn lại: mỗi lượt độc lập, $P(T)=2/5$, $P(Đ)=3/5$ ở cả hai lượt.",
              "Đúng một trắng $=2\\cdot(2/5)(3/5)$.",
              "$P(\\ge1T)=1-(3/5)^2=16/25$; $P(TT)=4/25$ → $P(TT\\mid\\ge1T)=(4/25)/(16/25)=1/4$.",
              "Nhánh thay đổi: $P(T_2\\mid T_1)$ từ $5/14$ lên $2/5$; $P(T_2\\mid Đ_1)$ từ $6/14=3/7$ lên $2/5$ (tương tự các nhánh Đ)."
            ],
            solution: "<p>Khi hoàn lại, hai lượt độc lập và mỗi lượt có $P(T)=6/15=\\frac{2}{5}$, $P(Đ)=\\frac{3}{5}$.</p><p><b>Đúng một bi trắng:</b></p><p>$$P(TĐ)+P(ĐT)=2\\cdot\\frac{2}{5}\\cdot\\frac{3}{5}=\\frac{12}{25}=\\boxed{0{,}48}.$$</p><p><b>Có điều kiện:</b> $P(TT)=\\frac{4}{25}$; $P(\\ge1\\ T)=1-\\left(\\frac{3}{5}\\right)^2=\\frac{16}{25}$ →</p><p>$$P(TT\\mid \\ge1\\ T)=\\frac{4/25}{16/25}=\\frac{1}{4}=\\boxed{0{,}25}.$$</p><p><b>Nhánh thay đổi:</b> không hoàn lại có $P(T_2\\mid T_1)=\\frac{5}{14}\\approx0{,}357$ và $P(T_2\\mid Đ_1)=\\frac{6}{14}=\\frac{3}{7}\\approx0{,}429$; có hoàn lại cả hai đều bằng $\\frac{2}{5}=0{,}4$. Tương tự $P(Đ_2\\mid T_1)=\\frac{9}{14}$ và $P(Đ_2\\mid Đ_1)=\\frac{8}{14}$ đổi thành $\\frac{3}{5}$; $P(T_1),P(Đ_1)$ không đổi.</p>"
          },
          {
            label: "d", kind: "mc",
            prompt: "<p>Trong phép rút không hoàn lại, biết bi thứ nhất trắng sẽ làm xác suất bi thứ hai trắng thế nào?</p>",
            options: ["Giữ nguyên vì hai vị trí đối xứng.", "Tăng vì đã thấy bi trắng.", "Giảm vì tỷ lệ trắng còn lại giảm."],
            answer: 2,
            why: "Ban đầu $P(T_1)=6/15=0{,}4$. Biết $T_1$ đã xảy ra, hộp còn 5 trắng / 14 bi → $P(T_2\\mid T_1)=5/14\\approx0{,}357<0{,}4$. Tỷ lệ trắng giảm nên xác suất lượt sau giảm (phụ thuộc âm). Lưu ý xác suất <i>biên</i> $P(T_2)=6/15$ vẫn bằng $P(T_1)$ do đối xứng, nhưng đó không phải xác suất có điều kiện.",
            notes: ["Đối xứng chỉ đúng cho xác suất biên $P(T_2)=P(T_1)$, không cho $P(T_2\\mid T_1)$.", "Ngược lại: thấy trắng làm số trắng còn lại giảm.", "Đúng: $5/14 < 6/15$."]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> <code>rng</code> là bộ sinh số ngẫu nhiên NumPy. Hộp là danh sách 15 mã bi khác nhau. Lệnh nào mô phỏng đúng việc rút hai bi liên tiếp, không hoàn lại?</p><pre><code>hop = np.arange(15)</code></pre>",
            options: [
              "rng.choice(hop, 1, replace=False)",
              "rng.choice(hop, 2, replace=False)",
              "rng.choice(hop, 2, replace=True)",
              "rng.choice([0, 1], 2, replace=True)"
            ],
            answer: 1,
            why: "Rút 2 bi liên tiếp không hoàn lại tương đương chọn ngẫu nhiên 2 phần tử khác nhau từ 15 mã: <code>rng.choice(hop, 2, replace=False)</code> (không lặp lại). Mọi cặp được chọn đều nhau nên tương đương rút lần lượt.",
            notes: ["Chỉ rút 1 bi.", "Đúng: 2 bi, không hoàn lại (<code>replace=False</code>).", "<code>replace=True</code> là có hoàn lại (có thể trùng mã).", "Chọn từ [0,1] không phải mã bi và có hoàn lại."]
          }
        ]
      },
      {
        id: "mau-5.3",
        title: "Mẫu 5.3 · Dạng 3 — Công thức toàn phần & Bayes theo tham số d",
        source: { file: "gioihan", page: 15, text: "Giới hạn ôn thi · tr. 15–16" },
        stem: "<p>Kho có 20 phiếu cấu hình. Chọn ngẫu nhiên một phiếu (mỗi phiếu có xác suất được chọn như nhau), sau đó kiểm tra đúng một linh kiện theo nguồn ghi trên phiếu. $d$ là chữ số hàng đơn vị ngày sinh ($d\\in\\{0,\\dots,9\\}$), đổi ở thanh trên.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Nguồn</th><th>Số phiếu</th><th>Xác suất phát hiện lỗi</th></tr></thead><tbody><tr><td>A</td><td>$d+1$</td><td>$1/2$</td></tr><tr><td>B</td><td>$9$</td><td>$1/3$</td></tr><tr><td>C</td><td>$10-d$</td><td>$1/4$</td></tr></tbody></table></div>",
        parts: [
          {
            label: "a", kind: "essay",
            prompt: "<p>Nêu ba biến cố xung khắc (tương ứng ba nguồn) có hợp là biến cố $F$ “phát hiện lỗi”. Tính xác suất của từng biến cố đó theo $d$.</p>",
            hint: [
              "Đặt $E_A$ = “chọn phiếu nguồn A và phát hiện lỗi”, tương tự $E_B$, $E_C$.",
              "$P(E_A)=P(A)P(F\\mid A)=\\dfrac{d+1}{20}\\cdot\\dfrac12$.",
              "$P(E_B)=\\dfrac{9}{20}\\cdot\\dfrac13$; $P(E_C)=\\dfrac{10-d}{20}\\cdot\\dfrac14$.",
              "Ba biến cố xung khắc (chọn đúng một nguồn) và $E_A\\cup E_B\\cup E_C=F$."
            ],
            solution: "<p>Gọi $E_A,E_B,E_C$ lần lượt là biến cố “chọn phiếu nguồn A (B, C) <i>và</i> phát hiện lỗi”. Vì mỗi phiếu thuộc đúng một nguồn nên $E_A,E_B,E_C$ đôi một xung khắc, và $F=E_A\\cup E_B\\cup E_C$.</p><p>Với $d\\in\\{0,\\dots,9\\}$:</p><p>$$P(E_A)=\\frac{d+1}{20}\\cdot\\frac12=\\frac{d+1}{40}=\\frac{2(d+1)}{80},$$</p><p>$$P(E_B)=\\frac{9}{20}\\cdot\\frac13=\\frac{3}{20}=\\frac{12}{80},$$</p><p>$$P(E_C)=\\frac{10-d}{20}\\cdot\\frac14=\\frac{10-d}{80}.$$</p><p><i>Công thức tổng quát theo d — thay số cụ thể ở lời giải từng bước/đáp số bên dưới.</i></p>",
            dyn: function (d) {
              var nA = d + 1, nC = 10 - d;
              return {
                solution: "<p>Gọi $E_A,E_B,E_C$ lần lượt là biến cố “chọn phiếu nguồn A (B, C) <i>và</i> phát hiện lỗi”. Vì mỗi phiếu thuộc đúng một nguồn nên $E_A,E_B,E_C$ đôi một xung khắc, và $F=E_A\\cup E_B\\cup E_C$.</p><p>Với $d\\in\\{0,\\dots,9\\}$:</p><p>$$P(E_A)=\\frac{d+1}{20}\\cdot\\frac12=\\frac{d+1}{40}=\\frac{2(d+1)}{80},$$</p><p>$$P(E_B)=\\frac{9}{20}\\cdot\\frac13=\\frac{3}{20}=\\frac{12}{80},$$</p><p>$$P(E_C)=\\frac{10-d}{20}\\cdot\\frac14=\\frac{10-d}{80}.$$</p><p><b>Với $d=" + d + "$:</b> nguồn A có $n_A=" + nA + "$ phiếu, B có 9, C có $n_C=" + nC + "$ phiếu.</p><p>$$P(E_A)=\\frac{" + nA + "}{40}=" + frac(nA, 40) + "=" + dec(nA, 40) + ",\\quad P(E_B)=\\frac{3}{20}=" + dec(3, 20) + ",\\quad P(E_C)=\\frac{" + nC + "}{80}=" + frac(nC, 80) + "=" + dec(nC, 80) + ".$$</p><p>Kiểm tra: tổng $=\\frac{" + nA + "}{40}+\\frac{3}{20}+\\frac{" + nC + "}{80}=\\frac{" + (2 * nA + 12 + nC) + "}{80}=\\frac{" + (d + 24) + "}{80}=P(F)$.</p>"
              };
            }
          },
          {
            label: "b", kind: "essay",
            prompt: "<p>Tính $P(F)$ và $P(A\\mid F)$ theo $d$, trong đó $A$ là biến cố chọn phiếu nguồn A. Giải thích vì sao mẫu số trong $P(A\\mid F)$ phải là xác suất phát hiện lỗi từ mọi nguồn.</p>",
            hint: [
              "$P(F)=P(E_A)+P(E_B)+P(E_C)=\\dfrac{2(d+1)+12+(10-d)}{80}=\\dfrac{d+24}{80}$.",
              "$P(A\\mid F)=\\dfrac{P(A\\cap F)}{P(F)}=\\dfrac{(d+1)/40}{(d+24)/80}=\\dfrac{2(d+1)}{d+24}$.",
              "Mẫu số là $P(F)$ — biến cố đã biết xảy ra; $F$ có thể đến từ A, B hoặc C."
            ],
            solution: "<p>$$P(F)=P(E_A)+P(E_B)+P(E_C)=\\frac{2(d+1)}{80}+\\frac{12}{80}+\\frac{10-d}{80}=\\frac{d+24}{80}.$$</p><p>Vì $A\\cap F=E_A$:</p><p>$$P(A\\mid F)=\\frac{P(A\\cap F)}{P(F)}=\\frac{(d+1)/40}{(d+24)/80}=\\boxed{\\frac{2(d+1)}{d+24}}.$$</p><p><b>Vì sao mẫu số là $P(F)$:</b> điều kiện “biết đã phát hiện lỗi” nghĩa là ta đang thu hẹp không gian mẫu về toàn bộ biến cố $F$. Lỗi có thể được phát hiện từ nguồn A, B hoặc C, nên xác suất của biến cố đã biết xảy ra là tổng của cả ba nguồn $P(F)=\\frac{d+24}{80}$, không phải chỉ phần của A. Chia cho $P(A\\cap F)$ hay $P(E_A)$ sẽ bỏ sót các trường hợp lỗi từ nguồn khác.</p>",
            dyn: function (d) {
              return {
                solution: "<p>$$P(F)=P(E_A)+P(E_B)+P(E_C)=\\frac{2(d+1)}{80}+\\frac{12}{80}+\\frac{10-d}{80}=\\frac{d+24}{80}.$$</p><p>Vì $A\\cap F=E_A$:</p><p>$$P(A\\mid F)=\\frac{P(A\\cap F)}{P(F)}=\\frac{(d+1)/40}{(d+24)/80}=\\boxed{\\frac{2(d+1)}{d+24}}.$$</p><p><b>Với $d=" + d + "$:</b></p><p>$$P(F)=\\frac{" + (d + 24) + "}{80}=" + frac(d + 24, 80) + "=" + dec(d + 24, 80) + ",\\qquad P(A\\mid F)=\\frac{" + (2 * (d + 1)) + "}{" + (d + 24) + "}=" + frac(2 * (d + 1), d + 24) + "\\approx" + dec(2 * (d + 1), d + 24) + ".$$</p><p><b>Vì sao mẫu số là $P(F)$:</b> điều kiện “biết đã phát hiện lỗi” thu hẹp không gian mẫu về toàn bộ $F$. Lỗi có thể từ A, B hoặc C nên xác suất của biến cố đã biết xảy ra là tổng cả ba nguồn $P(F)=\\frac{" + (d + 24) + "}{80}$, không phải chỉ phần của A.</p>"
              };
            }
          },
          {
            label: "c", kind: "essay",
            prompt: "<p>Tìm tất cả giá trị nguyên $d$ từ 0 đến 9 sao cho $P(A\\mid F)>P(C\\mid F)$, trong đó $C$ là biến cố chọn phiếu nguồn C. Giải thích vì sao có thể so sánh trực tiếp hai tử số trong công thức Bayes.</p>",
            hint: [
              "$P(C\\mid F)=\\dfrac{P(E_C)}{P(F)}=\\dfrac{(10-d)/80}{(d+24)/80}=\\dfrac{10-d}{d+24}$.",
              "Hai hậu nghiệm cùng mẫu số $d+24>0$ → so sánh $2(d+1)$ với $10-d$.",
              "$2(d+1)>10-d\\iff 3d>8\\iff d\\ge3$ (nguyên) → $d\\in\\{3,4,5,6,7,8,9\\}$."
            ],
            solution: "<p>Tương tự ý b:</p><p>$$P(C\\mid F)=\\frac{P(E_C)}{P(F)}=\\frac{(10-d)/80}{(d+24)/80}=\\frac{10-d}{d+24}.$$</p><p>Vì $P(F)>0$, ta có</p><p>$$P(A\\mid F)>P(C\\mid F)\\iff \\frac{2(d+1)}{d+24}>\\frac{10-d}{d+24}\\iff 2(d+1)>10-d.$$</p><p>Hai phân số có cùng mẫu số dương $d+24$ (bằng $P(F)$) nên chỉ cần so sánh tử số: đây là điều kiện “cùng mẫu số trong công thức Bayes”.</p><p>$$3d>8\\iff d>\\frac{8}{3}.$$</p><p>Vì $d\\in\\{0,\\dots,9\\}$ nguyên: $\\boxed{d\\in\\{3,4,5,6,7,8,9\\}}$.</p>",
            dyn: function (d) {
              var ok = 2 * (d + 1) > 10 - d;
              return {
                solution: "<p>Tương tự ý b:</p><p>$$P(C\\mid F)=\\frac{P(E_C)}{P(F)}=\\frac{(10-d)/80}{(d+24)/80}=\\frac{10-d}{d+24}.$$</p><p>Vì $P(F)>0$, ta có</p><p>$$P(A\\mid F)>P(C\\mid F)\\iff \\frac{2(d+1)}{d+24}>\\frac{10-d}{d+24}\\iff 2(d+1)>10-d.$$</p><p>Hai phân số có cùng mẫu số dương $d+24$ (bằng $P(F)$) nên chỉ cần so sánh tử số: đây là điều kiện “cùng mẫu số trong công thức Bayes”.</p><p>$$3d>8\\iff d>\\frac{8}{3}.$$</p><p>Vì $d\\in\\{0,\\dots,9\\}$ nguyên: $\\boxed{d\\in\\{3,4,5,6,7,8,9\\}}$.</p><p><b>Với $d=" + d + "$:</b> $P(A\\mid F)=" + frac(2 * (d + 1), d + 24) + "\\approx" + dec(2 * (d + 1), d + 24) + "$ và $P(C\\mid F)=" + frac(10 - d, d + 24) + "\\approx" + dec(10 - d, d + 24) + "$ → " + (ok ? "$P(A\\mid F)>P(C\\mid F)$ (thỏa điều kiện)." : "$P(A\\mid F)<P(C\\mid F)$ (không thỏa điều kiện).") + "</p>"
              };
            }
          },
          {
            label: "d", kind: "mc",
            prompt: "<p>Biết linh kiện đã phát hiện lỗi, phát biểu nào đúng?</p>",
            options: [
              "Nguồn A luôn có xác suất hậu nghiệm bằng 1/2.",
              "Nguồn có nhiều phiếu nhất luôn đóng góp nhiều lỗi nhất.",
              "Xác suất hậu nghiệm của từng nguồn tỷ lệ với tích của tỷ trọng nguồn và xác suất lỗi tại nguồn đó.",
              "Cả ba nguồn có xác suất như nhau vì chỉ kiểm tra một linh kiện."
            ],
            answer: 2,
            why: "Theo Bayes, $P(A_i\\mid F)=\\frac{P(A_i)P(F\\mid A_i)}{P(F)}$: mẫu số chung $P(F)$ nên hậu nghiệm tỷ lệ với $P(A_i)P(F\\mid A_i)$ — tích giữa tỷ trọng nguồn (số phiếu/tổng phiếu) và xác suất phát hiện lỗi của nguồn. Nguồn vừa nhiều phiếu vừa dễ phát hiện lỗi mới có hậu nghiệm lớn.",
            notes: ["$P(A\\mid F)=\\frac{2(d+1)}{d+24}$ phụ thuộc $d$, không luôn bằng 1/2.", "Nguồn nhiều phiếu nhất chỉ có tỷ trọng lớn; còn xác suất lỗi tại nguồn cũng quan trọng (B có 9 phiếu, xác suất 1/3).", "Đúng: hậu nghiệm $\\propto$ tỷ trọng × xác suất lỗi.", "Ba nguồn có tỷ trọng và xác suất lỗi khác nhau nên hậu nghiệm khác nhau."]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> <code>p</code> là mảng tỷ trọng ba nguồn A, B, C và <code>q</code> là xác suất lỗi theo nguồn. Biểu thức trả về gì?</p><pre><code>w = p*q\nprint(w[0]/w.sum())</code></pre>",
            options: ["P(lỗi).", "P(lỗi khi biết A).", "P(A khi biết linh kiện lỗi).", "P(A và lỗi)."],
            answer: 2,
            why: "<code>w = p*q</code> là mảng các xác suất đồng thời $P(\\text{nguồn }i\\cap F)$. <code>w.sum()</code> = $P(F)$ (toàn phần). <code>w[0]/w.sum()</code> = $P(A\\cap F)/P(F)=P(A\\mid F)$ — xác suất nguồn A khi biết đã phát hiện lỗi.",
            notes: ["$P(F)=w.sum()$, không phải thương số.", "$P(F\\mid A)$ là <code>q[0]</code>.", "Đúng: hậu nghiệm Bayes của nguồn A.", "$P(A\\cap F)$ là <code>w[0]</code> (chưa chia)."]
          }
        ]
      }
    ],
    extras: [
      {
        id: "extra-5.1",
        title: "Luyện thêm 5.1 · Độ tin cậy hệ nối tiếp–song song & xác suất hậu nghiệm",
        source: { file: "gk2", page: 5, text: "Đề mẫu 902 · Câu 6 · tr. 5; 903 Bài 1 · tr. 11" },
        stem: "<p>Một hệ gồm hai máy chủ A, B và bộ điều khiển C hoạt động độc lập với xác suất lần lượt là $0{,}9$; $0{,}6$; $0{,}95$. Hệ hoạt động khi C hoạt động <b>và</b> ít nhất một trong A, B hoạt động.</p>",
        parts: [
          {
            label: "a", kind: "essay",
            prompt: "<p>Tính xác suất hệ hoạt động. Chỉ rõ hai bước: xác suất ít nhất một trong A, B hoạt động và xác suất C hoạt động.</p>",
            hint: [
              "$P(A\\cup B)=1-P(\\bar A\\cap\\bar B)=1-(0{,}1)(0{,}4)$.",
              "$P(A\\cup B)=0{,}96$.",
              "Hệ = $C\\cap(A\\cup B)$; do C độc lập với A, B: $P(\\text{hệ})=0{,}95\\cdot0{,}96$."
            ],
            solution: "<p>$$P(A\\cup B)=1-P(\\bar A)P(\\bar B)=1-0{,}1\\cdot0{,}4=0{,}96.$$</p><p>Do C độc lập với A, B (và với $A\\cup B$):</p><p>$$P(\\text{hệ hoạt động})=P(C\\cap(A\\cup B))=0{,}95\\cdot0{,}96=\\boxed{0{,}912}=\\frac{114}{125}=91{,}2\\%.$$</p>"
          },
          {
            label: "b", kind: "essay",
            prompt: "<p>Biết hệ đang hoạt động, tính xác suất máy chủ A hoạt động (đơn vị %).</p>",
            hint: [
              "Khi hệ hoạt động thì chắc chắn C hoạt động; sự kiện B có hoạt động hay không không ảnh hưởng đến việc chọn A.",
              "$P(A\\mid\\text{hệ})=\\dfrac{P(A\\cap C\\cap(A\\cup B))}{P(\\text{hệ})}=\\dfrac{0{,}9\\cdot0{,}95}{0{,}95\\cdot0{,}96}$.",
              "= 0,9/0,96 = 15/16."
            ],
            solution: "<p>Biến cố $A\\cap\\{\\text{hệ hoạt động}\\}=A\\cap C$ (vì nếu A hoạt động thì $A\\cup B$ tự động đúng). Do độc lập:</p><p>$$P(A\\mid\\text{hệ})=\\frac{P(A\\cap C)}{P(\\text{hệ})}=\\frac{0{,}9\\cdot0{,}95}{0{,}95\\cdot0{,}96}=\\frac{0{,}9}{0{,}96}=\\frac{15}{16}=\\boxed{93{,}75\\%}.$$</p><p>Kiểm tra bằng cách khác: $P(A\\mid A\\cup B)=\\frac{P(A)}{P(A\\cup B)}=\\frac{0{,}9}{0{,}96}=\\frac{15}{16}$ — biết hệ chạy thì ta chỉ còn điều kiện $A\\cup B$ (vì C coi như đã chắc chắn chạy).</p>"
          },
          {
            label: "c", kind: "mc",
            prompt: "<p>Nếu bộ điều khiển C bị hỏng, xác suất hệ hoạt động bằng bao nhiêu?</p>",
            options: ["0,96", "0,912", "0", "0,05"],
            answer: 2,
            why: "Hệ hoạt động chỉ khi C hoạt động <b>và</b> ít nhất một trong A, B hoạt động. C hỏng → $C\\cap(A\\cup B)=\\varnothing$ → xác suất bằng 0, bất kể A, B thế nào (nối tiếp với C).",
            notes: ["0,96 chỉ là $P(A\\cup B)$, chưa kể C.", "0,912 là xác suất hệ hoạt động không điều kiện.", "Đúng: hỏng C là hệ mất kết nối.", "0,05 là xác suất C hỏng, không phải xác suất hệ chạy."]
          },
          {
            label: "d", kind: "mc",
            prompt: "<p>Giả sử thay C bằng <b>hai</b> bộ điều khiển giống hệt C, hoạt động độc lập với nhau, chỉ cần ít nhất một bộ chạy thì phần điều khiển hoạt động. Nhận định “xác suất hệ hoạt động khi đó vượt 90%” đúng hay sai?</p>",
            options: ["Đúng, vì xác suất tăng lên 0,9216.", "Sai, vì hai bộ điều khiển làm giảm độ tin cậy.", "Đúng, vì xác suất tăng lên 0,9975.", "Không xác định được."],
            answer: 0,
            why: "$P(\\text{ít nhất một trong hai C})=1-(1-0{,}95)^2=1-0{,}0025=0{,}9975$. Hệ = (cụm điều khiển) $\\cap(A\\cup B)$ → $P=0{,}9975\\cdot0{,}96=0{,}9576 > 0{,}9$. Nếu dùng số $P(A\\cup B)=0{,}96$ từ bộ số của 903 ($0{,}6;0{,}9;0{,}8$): $1-0{,}2^2=0{,}96$, $P=0{,}96\\cdot0{,}96=0{,}9216$ cũng > 0,85/0,90. Ở bộ số đang dùng, kết quả là 0,9576 > 90% → Đúng.",
            notes: ["Đúng: 0,9975 × 0,96 = 0,9576 > 0,9 (với bộ số 0,9; 0,6; 0,95).", "Sai: song song làm tăng độ tin cậy.", "0,9975 mới chỉ là xác suất cụm điều khiển, chưa nhân $P(A\\cup B)=0,96$.", "Tính được hoàn toàn từ giả thiết độc lập."]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> Biết A, B độc lập với <code>p = np.array([0.9, 0.6])</code>. Biểu thức <code>1 - (1-p[0])*(1-p[1])</code> tính gì?</p>",
            options: [
              "Xác suất cả A và B cùng hoạt động.",
              "Xác suất ít nhất một trong A, B hoạt động.",
              "Xác suất hệ hoạt động (có cả C).",
              "Xác suất A hoạt động khi biết B không hoạt động."
            ],
            answer: 1,
            why: "$(1-p[0])(1-p[1])=P(\\bar A)P(\\bar B)=P(\\bar A\\cap\\bar B)$ (do độc lập). Lấy 1 trừ đi là xác suất phần bù: $1-P(\\bar A\\cap\\bar B)=P(A\\cup B)$ — ít nhất một trong A, B hoạt động.",
            notes: ["Cả hai cùng hoạt động là $p[0]*p[1]=0{,}54$.", "Đúng: $P(A\\cup B)=0{,}96$.", "Hệ còn cần nhân với $P(C)=0{,}95$ → 0,912.", "Đó là $p[0]=0{,}9$ do độc lập."]
          }
        ]
      },
      {
        id: "extra-5.2",
        title: "Luyện thêm 5.2 · Bayes kiểm tra sàng lọc & chi phí kỳ vọng",
        source: { file: "gk2", page: 3, text: "Đề mẫu 901 · Bài 1 · tr. 3" },
        stem: "<p>Tỉ lệ linh kiện lỗi là $10\\%$. Máy kiểm tra báo dương với $80\\%$ số linh kiện lỗi và $5\\%$ số linh kiện không lỗi. Dùng một linh kiện lỗi gây thiệt hại 80 nghìn đồng; loại bỏ một linh kiện tốn 10 nghìn đồng.</p>",
        parts: [
          {
            label: "a", kind: "essay",
            prompt: "<p>Một linh kiện báo dương. Tính xác suất linh kiện này bị lỗi (đơn vị %).</p>",
            hint: [
              "Đặt $L$ = lỗi, $D$ = báo dương. $P(L)=0{,}1$, $P(D\\mid L)=0{,}8$, $P(D\\mid\\bar L)=0{,}05$.",
              "$P(D)=0{,}1\\cdot0{,}8+0{,}9\\cdot0{,}05=0{,}08+0{,}045=0{,}125$.",
              "$P(L\\mid D)=\\dfrac{0{,}08}{0{,}125}$."
            ],
            solution: "<p>$$P(D)=P(L)P(D\\mid L)+P(\\bar L)P(D\\mid\\bar L)=0{,}1\\cdot0{,}8+0{,}9\\cdot0{,}05=0{,}08+0{,}045=0{,}125.$$</p><p>$$P(L\\mid D)=\\frac{P(L\\cap D)}{P(D)}=\\frac{0{,}08}{0{,}125}=\\frac{64}{100}=\\boxed{64\\%}.$$</p><p>Dù độ nhạy 80%, tỉ lệ lỗi nền chỉ 10% nên trong số báo dương vẫn có 36% là dương tính giả.</p>"
          },
          {
            label: "b", kind: "essay",
            prompt: "<p>Quy tắc: loại bỏ linh kiện báo dương, dùng linh kiện báo âm. Tính chi phí kỳ vọng cho một linh kiện chọn ngẫu nhiên (nghìn đồng).</p>",
            hint: [
              "Báo dương (xác suất 0,125): bị loại → tốn 10 nghìn.",
              "Báo âm (xác suất 0,875): dùng; chỉ tốn nếu thực sự lỗi — lỗi & báo âm có xác suất $0{,}1\\cdot0{,}2=0{,}02$ → 80 nghìn.",
              "Chi phí kỳ vọng $=10\\cdot0{,}125+80\\cdot0{,}02$."
            ],
            solution: "<p>Chi phí phát sinh ở hai trường hợp:</p><ul><li>Báo dương → loại bỏ: xác suất $P(D)=0{,}125$, chi phí 10.</li><li>Báo âm mà vẫn lỗi (âm tính giả) → dùng và gây thiệt hại: xác suất $P(L\\cap\\bar D)=0{,}1\\cdot(1-0{,}8)=0{,}02$, chi phí 80.</li></ul><p>Chi phí kỳ vọng:</p><p>$$E[\\text{chi phí}]=10\\cdot P(D)+80\\cdot P(L\\cap\\bar D)=10(0{,}125)+80(0{,}02)=1{,}25+1{,}6=\\boxed{2{,}85}\\text{ (nghìn đồng)}.$$</p><p>Cách khác: $10\\cdot0{,}125+80\\cdot0{,}1\\cdot0{,}2=1{,}25+1{,}6=2{,}85$.</p>"
          },
          {
            label: "c", kind: "mc",
            prompt: "<p>“Riêng với một linh kiện đã báo dương, dùng tiếp có chi phí kỳ vọng thấp hơn loại bỏ.” Nhận định này đúng hay sai?</p>",
            options: ["Sai, vì dùng tiếp tốn kỳ vọng 51,2 nghìn đồng còn loại bỏ chỉ tốn 10 nghìn đồng.", "Đúng, vì đã báo dương nên chắc chắn lỗi, dùng tiếp mới hợp lý.", "Đúng, vì chi phí loại bỏ 10 lớn hơn thiệt hại 80×0,64.", "Không so sánh được vì thiếu thông tin."],
            answer: 0,
            why: "Điều kiện đã báo dương: $P(L\\mid D)=0{,}64$. <b>Dùng tiếp:</b> chi phí kỳ vọng $=0{,}64\\cdot80+0{,}36\\cdot0=51{,}2$ nghìn đồng. <b>Loại bỏ:</b> chi phí chắc chắn 10 nghìn đồng. Vì $10<51{,}2$, loại bỏ rẻ hơn → nhận định Sai.",
            notes: ["Đúng: dùng tiếp 51,2 nghìn > loại bỏ 10 nghìn.", "Sai: báo dương chỉ cho 64% khả năng lỗi, không chắc chắn.", "Sai: 10 < 51,2 nên loại bỏ mới rẻ hơn.", "Đủ thông tin: xác suất hậu nghiệm 64%, chi phí 80 và 10 đã biết."]
          },
          {
            label: "d", kind: "mc",
            prompt: "<p>Với một linh kiện <b>báo âm</b>, tỷ lệ linh kiện thực sự tốt (không lỗi) bằng bao nhiêu?</p>",
            options: ["0,95", "0,90", "0,9771 (xấp xỉ)", "0,80"],
            answer: 2,
            why: "$P(\\bar L\\mid\\bar D)=\\frac{P(\\bar L)P(\\bar D\\mid\\bar L)}{P(\\bar D)}=\\frac{0{,}9\\cdot0{,}95}{0{,}9\\cdot0{,}95+0{,}1\\cdot0{,}2}=\\frac{0{,}855}{0{,}855+0{,}02}=\\frac{0{,}855}{0{,}875}=\\frac{171}{175}\\approx97{,}71\\%$. Xác suất lỗi khi báo âm chỉ $\\frac{0{,}02}{0{,}875}=\\frac{4}{175}\\approx2{,}29\\%$.",
            notes: ["0,95 là độ đặc hiệu $P(\\bar D\\mid\\bar L)$, không phải hậu nghiệm.", "0,90 là $P(\\bar L)$ trước khi có kết quả.", "Đúng: 171/175 ≈ 97,71%.", "0,80 là độ nhạy $P(D\\mid L)$."]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> Đoạn mã sau in ra giá trị nào?</p><pre><code>pL = 0.10\nsens = 0.80\nfpr = 0.05\na = pL*sens\nb = (1-pL)*fpr\nprint(b/(a+b))</code></pre>",
            options: [
              "Độ nhạy của xét nghiệm.",
              "Xác suất linh kiện báo dương trên toàn bộ.",
              "Tỷ lệ dương tính giả trong số các linh kiện báo dương.",
              "Xác suất linh kiện lỗi khi báo dương."
            ],
            answer: 2,
            why: "<code>a = P(Lệch và báo dương) = 0,08</code>; <code>b = P(tốt và báo dương) = 0,045</code>. <code>b/(a+b)</code> = xác suất <i>không lỗi</i> (dương tính giả) trong số các ca báo dương $=0{,}045/0{,}125=36\\%$. Đây là phần bù của PPV $=a/(a+b)=64\\%$.",
            notes: ["Độ nhạy là <code>sens=0,80</code>.", "Xác suất báo dương toàn bộ là <code>a+b=0,125</code>.", "Đúng: 0,045/0,125 = 36% dương tính giả.", "Xác suất lỗi khi báo dương là <code>a/(a+b)=64%</code>."]
          }
        ]
      }
    ]
  };
})();
