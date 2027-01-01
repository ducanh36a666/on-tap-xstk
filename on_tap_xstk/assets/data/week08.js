/* Tuần 8 — Ôn tích hợp kiến thức tuần 1–7 */
(function () {
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function frac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    if (n === 0) return "0";
    var g = gcd(Math.abs(n), Math.abs(d));
    return (n / g) + (d / g === 1 ? "" : "/" + (d / g));
  }
  function dec4(n, d) { return (n / d).toFixed(4).replace(".", ","); }
  function pct2(n, d) { return (n / d * 100).toFixed(2).replace(".", ",") + "%"; }
  function comb2(m) { return m * (m - 1) / 2; }

  (window.XSTK_WEEKS = window.XSTK_WEEKS || {})[8] = {
    week: 8,
    title: "Ôn tích hợp kiến thức tuần 1–7",
    shortTitle: "Ôn tích hợp tuần 1–7",
    subtitle: "Từ dữ liệu quan sát đến thống kê mô tả và xác suất thực nghiệm; Bayes theo bảng 2×2; phân phối lợi nhuận và tổng của nhiều lần độc lập.",
    docs: [
      { kind: "gioihan", file: "gioihan", page: 20, label: "Giới hạn ôn thi · Tuần 8 (tr. 20–23)", note: "Mẫu 8.1, 8.2, 8.3 — ôn tích hợp tuần 1–7." },
      { kind: "ps", file: "ps07", page: 1, label: "problem_set_07.pdf · B1–27", note: "Ôn lại bài tập xác suất, biến ngẫu nhiên (không có PS riêng cho tuần 8)." }
    ],
    summary: [
      { h: "Từ bảng tần số đến thống kê mẫu", body: "<p>Với bảng tần số (giá trị $x_i$, tần số $f_i$), cỡ mẫu $n=\\sum f_i$; $\\bar x=\\dfrac{\\sum x_i f_i}{n}$. Trung vị: sắp xếp đủ $n$ quan sát (kể cả tần số 0) rồi lấy vị trí giữa; $n$ chẵn là trung bình hai quan sát thứ $n/2$ và $n/2+1$. Phương sai mẫu $s^2=\\dfrac{\\sum (x_i-\\bar x)^2 f_i}{n-1}$.</p><p>Xác suất thực nghiệm: $P(A)=\\dfrac{\\text{số quan sát thuận}}{n}$; có điều kiện: $P(A\\mid B)=\\dfrac{\\text{số quan sát }A\\cap B}{\\text{số quan sát }B}$ (mẫu số thu hẹp theo điều kiện).</p>" },
      { h: "Bayes qua bảng 2×2 (10.000 người)", body: "<p>Nhân tỷ lệ nền với cỡ giả định để có số người kỳ vọng: $n\\times\\text{prevalence}$. Hàng = có/không tình trạng; cột = dương/âm. Số dương thật $= n\\cdot p\\cdot Se$; số dương giả $= n(1-p)(1-Sp)$.</p><p>$$PPV=P(\\text{có}\\mid +)=\\frac{Se\\cdot p}{Se\\cdot p+(1-Sp)(1-p)}=\\frac{\\text{dương thật}}{\\text{tổng dương}}.$$</p><p>$$\\text{Tỷ lệ không có tình trạng trong số dương tính}=1-PPV=\\frac{\\text{dương giả}}{\\text{tổng dương}}.$$</p><p>Đây là mẫu số khác với $(1-Sp)$: $1-Sp=P(+\\mid\\text{không tình trạng})=\\frac{\\text{dương giả}}{\\text{không tình trạng}}$.</p>" },
      { h: "Phân phối lợi nhuận & tổng nhiều máy độc lập", body: "<p>Mỗi máy: $X$ nhận $a$ (tốt) hoặc $b$ (lỗi, $b<0$) với xác suất $1-p$ và $p$. $E(X)=(1-p)a+pb$; $\\text{Var}(X)=E(X^2)-[E(X)]^2$.</p><p>Tổng $n$ máy, $K$ = số máy lỗi $\\sim\\text{Bin}(n,p)$: $S=(n-K)a+Kb=na-(a-b)K$. Do đó $E(S)=nE(X)$, $\\text{Var}(S)=n\\,\\text{Var}(X)=(a-b)^2\\text{Var}(K)$ (dùng $K_i$ độc lập).</p>" },
      { h: "CLT cho tổng", body: "<p>$S=\\sum_{i=1}^n X_i$ độc lập cùng phân phối: $E(S)=n\\mu$, $\\text{SD}(S)=\\sqrt n\\,\\sigma$. Với $n$ đủ lớn:</p><p>$$P(S\\le s)\\approx\\Phi\\left(\\frac{s-n\\mu}{\\sqrt n\\,\\sigma}\\right)$$ (bỏ hiệu chỉnh liên tục nếu đề cho phép). Lưu ý $\\text{SD}(S)=\\sqrt n\\,\\sigma$ khác $\\text{SD}(\\bar X)=\\sigma/\\sqrt n$.</p>" },
      { h: "Vì sao rút không hoàn lại làm các thẻ phụ thuộc", body: "<p>Rút 2 thẻ không hoàn lại từ $N$ thẻ có $K$ thẻ 'đặc biệt': $K_2$ (số thẻ đặc biệt trong 2 thẻ) $\\sim\\text{Siêu bội}(N,K,2)$:</p><p>$$P(K_2=0)=\\frac{\\binom{N-K}{2}}{\\binom N2},\\quad P(K_2=1)=\\frac{K(N-K)}{\\binom N2},\\quad P(K_2=2)=\\frac{\\binom K2}{\\binom N2}.$$</p><p>Hai thẻ không độc lập: xác suất thẻ sau đặc biệt phụ thuộc kết quả thẻ trước ($\\frac{K-1}{N-1}$ so với $\\frac{K}{N-1}$), nên $P(\\text{cả hai})\\ne(K/N)^2$.</p>" }
    ],
    traps: [
      "Trung vị từ bảng tần số: cộng dồn tần số để tìm vị trí $(n+1)/2$ (hoặc hai vị trí giữa); không được bỏ các ngày có tần số 0 phút hay 4 phút.",
      "Trung bình có trọng số: $\\bar x=\\frac{\\sum x_i f_i}{\\sum f_i}$ — nhớ chia cho tổng tần số, không phải số giá trị khác nhau.",
      "Bảng 2×2: 'tỷ lệ không có tình trạng trong số dương tính' $=\\frac{\\text{dương giả}}{\\text{tổng dương}}$; còn $8\\%$ của đề là $\\frac{\\text{dương giả}}{\\text{không có tình trạng}}$ — hai mẫu số khác nhau.",
      "PPV phụ thuộc tỷ lệ nền: cùng độ nhạy, độ đặc hiệu nhưng prevalence 2% vs 10% cho PPV 19,67% vs 57,14%.",
      "Rút không hoàn lại: dùng Siêu bội, không dùng Nhị thức; 'cả hai thẻ' có xác suất $\\frac{\\binom K2}{\\binom N2}\\ne(K/N)^2$.",
      "Tổng lợi nhuận: máy lỗi làm giảm $3$ so với máy tốt (từ $+1$ xuống $-2$): $S=100-3K$, không phải $100-2K$.",
      "CLT cho tổng dùng $\\text{SD}(S)=\\sqrt n\\,\\sigma$; nhầm sang $\\sigma/\\sqrt n$ (dành cho trung bình mẫu) là sai bản chất.",
      "Dự báo từ mẫu quan sát sang tương lai cần giả định tính đại diện/exchangeability — không phải điều kiện trung vị bằng trung bình hay $n$ chẵn."
    ],
    samples: [
      {
        id: "mau-8.1",
        title: "Mẫu 8.1 · Dạng 1 — Từ bảng tần số đến xác suất thực nghiệm",
        source: { file: "gioihan", page: 20, text: "Giới hạn ôn thi · tr. 20–21" },
        stem: "<p>Bảng ghi số phút gián đoạn dịch vụ mỗi ngày.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Số phút</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr></thead><tbody><tr><th>Số ngày</th><td>5</td><td>2</td><td>2</td><td>1</td><td>0</td><td>2</td></tr></tbody></table></div>",
        parts: [
          {
            label: "a", kind: "essay",
            prompt: "<p>Tính tổng số ngày quan sát (cỡ mẫu), trung vị và trung bình của thời gian gián đoạn mỗi ngày, kể cả những ngày không gián đoạn.</p>",
            hint: [
              "$n=5+2+2+1+0+2=12$ ngày.",
              "Sắp xếp 12 quan sát: $0,0,0,0,0,1,1,2,2,3,5,5$ → vị trí 6 và 7 đều là $1$ → trung vị $=1$.",
              "$\\bar x=\\dfrac{0\\cdot5+1\\cdot2+2\\cdot2+3\\cdot1+4\\cdot0+5\\cdot2}{12}=\\dfrac{19}{12}\\approx1{,}583$."
            ],
            solution: "<p><b>Cỡ mẫu:</b></p><p>$$n=5+2+2+1+0+2=\\boxed{12}\\text{ ngày}.$$</p><p><b>Trung vị:</b> viết đủ 12 quan sát theo thứ tự (kể cả ngày 0 phút):</p><p>$$0,\\ 0,\\ 0,\\ 0,\\ 0,\\ \\underbrace{1}_{\\text{thứ }6},\\ \\underbrace{1}_{\\text{thứ }7},\\ 2,\\ 2,\\ 3,\\ 5,\\ 5.$$</p><p>$n=12$ chẵn → trung vị là trung bình hai giá trị thứ 6 và 7: $\\text{Med}=\\dfrac{1+1}{2}=\\boxed{1}$ phút.</p><p><b>Trung bình:</b></p><p>$$\\bar x=\\frac{\\sum x_i f_i}{n}=\\frac{0(5)+1(2)+2(2)+3(1)+4(0)+5(2)}{12}=\\frac{0+2+4+3+0+10}{12}=\\boxed{\\frac{19}{12}}\\approx1{,}583\\text{ phút}.$$</p><p>Trung vị (1) nhỏ hơn trung bình (1,583) vì hai ngày 5 phút kéo trung bình lên.</p>"
          },
          {
            label: "b", kind: "essay",
            prompt: "<p>Chọn ngẫu nhiên một ngày trong bảng, mỗi ngày có xác suất được chọn như nhau. Tính xác suất ngày đó gián đoạn ít nhất $2$ phút. Sau đó tính xác suất gián đoạn ít nhất $2$ phút khi biết ngày được chọn có gián đoạn (số phút $>0$).</p>",
            hint: [
              "Số ngày có $\\ge2$ phút: $2+1+0+2=5$ → $P(\\ge2)=\\frac{5}{12}$.",
              "Số ngày có gián đoạn ($>0$): $12-5=7$ → $P(>0)=\\frac{7}{12}$.",
              "$P(\\ge2\\mid >0)=\\dfrac{P(\\ge2\\cap >0)}{P(>0)}=\\dfrac{5/12}{7/12}=\\frac57$."
            ],
            solution: "<p><b>Vô điều kiện:</b> ngày có $\\ge2$ phút là các ngày 2, 3, 5 phút: $2+1+0+2=5$ ngày trong 12:</p><p>$$P(\\ge2)=\\frac{5}{12}\\approx0{,}4167.$$</p><p><b>Có điều kiện:</b> biết ngày được chọn có gián đoạn ⇔ số phút $>0$; số ngày như vậy là $2+2+1+0+2=7$ (hay $12-5$). Do $\\{\\ge2\\}\\subset\\{>0\\}$:</p><p>$$P(\\ge2\\mid >0)=\\frac{P(\\ge2\\cap >0)}{P(>0)}=\\frac{5/12}{7/12}=\\boxed{\\frac57}\\approx0{,}7143.$$</p><p>Điều kiện 'có gián đoạn' loại 5 ngày 0 phút nên xác suất tăng từ $5/12$ lên $5/7$.</p>"
          },
          {
            label: "c", kind: "essay",
            prompt: "<p>Đặt một thẻ cho mỗi ngày trong bảng và bổ sung $d$ thẻ mới, mỗi thẻ ghi $0$ phút gián đoạn ($d$ là chữ số đang chọn ở thanh đầu trang). Rút lần lượt hai thẻ, chọn ngẫu nhiên không hoàn lại, mỗi thẻ còn lại có xác suất được chọn như nhau ở mỗi lượt. Gọi $K$ là số thẻ trong hai thẻ ghi ít nhất $2$ phút gián đoạn. Xác định các giá trị có thể của $K$, lập bảng hàm khối xác suất gồm $k$ và $P(K=k)$ theo $d$, kiểm tra tổng xác suất bằng $1$ và tính $F_K(1)=P(K\\le1)$. Giải thích vì sao trạng thái gián đoạn ít nhất $2$ phút của hai thẻ rút được không độc lập.</p>",
            hint: [
              "Tổng thẻ $N=12+d$; thẻ 'đạt' ($\\ge2$ phút): $5$; thẻ còn lại: $7+d$. $K\\in\\{0,1,2\\}$.",
              "Không hoàn lại → siêu bội: $P(K=k)=\\dfrac{\\binom{5}{k}\\binom{7+d}{2-k}}{\\binom{12+d}{2}}$.",
              "$P(K=0)=\\dfrac{\\binom{7+d}{2}}{\\binom N2}$; $P(K=1)=\\dfrac{5(7+d)}{\\binom N2}$; $P(K=2)=\\dfrac{10}{\\binom N2}$; $F_K(1)=1-\\dfrac{10}{\\binom N2}$."
            ],
            solution: "<p>Tổng số thẻ: $N=12+d$. Thẻ ghi $\\ge2$ phút gồm các ngày 2, 3, 5 phút: $2+1+2=5$ thẻ. Thẻ còn lại (0, 1 phút và $d$ thẻ mới): $7+d$ thẻ. Rút 2 thẻ không hoàn lại nên</p><p>$$K\\sim\\text{Siêu bội}(N=12+d,\\ K_0=5,\\ n=2),\\qquad K\\in\\{0,1,2\\}.$$</p><p>$$P(K=k)=\\frac{\\binom{5}{k}\\binom{7+d}{2-k}}{\\binom{12+d}{2}},\\qquad \\binom{12+d}{2}=\\frac{(12+d)(11+d)}{2}.$$</p><p>$$P(K=0)=\\frac{\\binom{7+d}{2}}{\\binom{12+d}{2}},\\quad P(K=1)=\\frac{5(7+d)}{\\binom{12+d}{2}},\\quad P(K=2)=\\frac{\\binom52}{\\binom{12+d}{2}}=\\frac{10}{\\binom{12+d}{2}}.$$</p><p><b>Tổng xác suất:</b> tử số $=\\binom{7+d}{2}+5(7+d)+10=\\binom{5+7+d}{2}=\\binom{12+d}{2}$ (đẳng thức Vandermonde) → tổng $=1$ ✓.</p><p>$$F_K(1)=P(K\\le1)=1-P(K=2)=1-\\frac{10}{\\binom{12+d}{2}}.$$</p><p><b>Vì sao không độc lập:</b> rút thẻ đầu làm thay đổi thành phần của bộ thẻ còn lại ($N\\to N-1$). Biết thẻ đầu ghi $\\ge2$ phút thì xác suất thẻ sau cũng vậy là $\\frac{4}{N-1}$; biết thẻ đầu không ghi $\\ge2$ phút thì là $\\frac{5}{N-1}$ — hai giá trị khác nhau. Do đó $P(\\text{cả hai}\\ge2)=\\frac{10}{\\binom N2}=\\frac{20}{N(N-1)}\\ne\\left(\\frac5N\\right)^2$.</p>",
            dyn: function (d) {
              var N = 12 + d, c2 = comb2(N), p0n = comb2(7 + d), p1n = 5 * (7 + d), p2n = 10;
              return {
                solution: "<p><b>Với $d=" + d + "$:</b> tổng số thẻ $N=12+" + d + "=" + N + "$; thẻ ghi $\\ge2$ phút: $5$; thẻ còn lại: $7+" + d + "=" + (7 + d) + "$; số cặp thẻ $\\binom{" + N + "}{2}=" + c2 + "$.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>k</th><td>0</td><td>1</td><td>2</td></tr></thead><tbody><tr><th>P(K = k)</th><td>$\\frac{" + p0n + "}{" + c2 + "}=" + frac(p0n, c2) + "\\approx" + dec4(p0n, c2) + "$</td><td>$\\frac{" + p1n + "}{" + c2 + "}=" + frac(p1n, c2) + "\\approx" + dec4(p1n, c2) + "$</td><td>$\\frac{" + p2n + "}{" + c2 + "}=" + frac(p2n, c2) + "\\approx" + dec4(p2n, c2) + "$</td></tr></tbody></table></div><p>Tổng kiểm tra: $\\frac{" + (p0n + p1n + p2n) + "}{" + c2 + "}=1$ ✓. Suy ra</p><p>$$F_K(1)=P(K\\le1)=1-\\frac{10}{" + c2 + "}=\\frac{" + (c2 - p2n) + "}{" + c2 + "}=" + frac(c2 - p2n, c2) + "\\approx" + dec4(c2 - p2n, c2) + ".$$</p><p><b>Không độc lập:</b> nếu thẻ đầu ghi $\\ge2$ phút, xác suất thẻ sau cũng vậy là $\\frac{4}{" + (N - 1) + "}$; nếu thẻ đầu không ghi $\\ge2$ phút thì là $\\frac{5}{" + (N - 1) + "}$ — khác nhau và khác xác suất biên $\\frac{5}{" + N + "}$. So sánh: $P(K=2)=\\frac{10}{" + c2 + "}\\approx" + dec4(10, c2) + "$ còn nếu độc lập phải là $\\left(\\frac5{" + N + "}\\right)^2=" + dec4(25, N * N) + "$ — không bằng nhau.</p>"
              };
            }
          },
          {
            label: "d", kind: "mc",
            prompt: "<p>Muốn dùng tỷ lệ ngày có ít nhất $2$ phút gián đoạn trong toàn bộ bảng để dự báo tỷ lệ tương ứng ở tuần tới, cần giả định gì?</p>",
            options: [
              "Dữ liệu phải có trung vị bằng trung bình.",
              "Các ngày quan sát đại diện hợp lý cho điều kiện vận hành sắp tới.",
              "Chỉ cần tổng tần số là số chẵn."
            ],
            answer: 1,
            why: "Tỷ lệ trong quá khứ ($5/12$) chỉ dự báo được tỷ lệ tương lai nếu mẫu ngày quan sát là đại diện/exchangeable với điều kiện vận hành sắp tới (không có mùa vụ, thay đổi hệ thống, chọn mẫu thiên lệch). Trung vị bằng trung bình hay $n$ chẵn không liên quan.",
            notes: [
              "Sai: không có điều kiện nào buộc trung vị bằng trung bình; dữ liệu này lệch phải nên chúng khác nhau.",
              "Đúng: giả định tính đại diện cho tương lai.",
              "Sai: $n$ chẵn chỉ tiện cho phép tính trung vị, không đảm bảo khái quát hóa."
            ]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> Mảng <code>f</code> chứa số ngày tương ứng với số phút gián đoạn từ $0$ đến $5$. Biểu thức sau tính tỷ lệ nào?</p><pre><code>f = np.array([5,2,2,1,0,2])\nprint(f[2:].sum()/f.sum())</code></pre>",
            options: [
              "Tỷ lệ ngày có ít nhất hai phút gián đoạn.",
              "Tỷ lệ ngày gián đoạn trong ít nhất hai ngày.",
              "Số phút gián đoạn trung bình.",
              "Tỷ lệ ngày có đúng hai phút gián đoạn."
            ],
            answer: 0,
            why: "<code>f[2:]</code> lấy tần số của các mức 2, 3, 4, 5 phút $=[2,1,0,2]$, tổng 5; <code>f.sum()</code> $=12$ → $5/12=0{,}4167$: tỷ lệ ngày gián đoạn từ 2 phút trở lên.",
            notes: [
              "Đúng: $f[2:].sum()/f.sum()=(2+1+0+2)/12=5/12$.",
              "Sai: mảng đếm số ngày theo mức phút, không phải số ngày gián đoạn; tổng tần số đã tính cả ngày 0 phút.",
              "Trung bình phút $=\\sum x_i f_i/\\sum f_i=19/12$.",
              "Đúng hai phút là $f[2]/f.sum()=2/12=1/6$."
            ]
          }
        ]
      },
      {
        id: "mau-8.2",
        title: "Mẫu 8.2 · Dạng 2 — Bayes qua bảng 2×2 & tỷ lệ nền",
        source: { file: "gioihan", page: 21, text: "Giới hạn ôn thi · tr. 21–22" },
        flags: ["Sẽ điều chỉnh số liệu khi thi"],
        stem: "<p>Trong một quần thể, $2\\%$ người có tình trạng cần phát hiện. Phép kiểm tra dương tính ở $96\\%$ người có tình trạng và ở $8\\%$ người còn lại.</p>",
        parts: [
          {
            label: "a", kind: "essay",
            flags: ["Sẽ điều chỉnh số liệu khi thi"],
            prompt: "<p>Giả sử có $10.000$ người thuộc quần thể thứ nhất. Lập bảng $2\\times2$ về số người kỳ vọng: hàng là có/không có tình trạng, cột là kết quả kiểm tra dương/âm. Bổ sung tổng hàng và cột. Tính xác suất một người có tình trạng khi biết kết quả kiểm tra của người đó dương tính.</p>",
            hint: [
              "Tỷ lệ nền $2\\%$: $0{,}02\\cdot10000=200$ người có tình trạng; $9800$ người không có.",
              "Dương thật: $200\\cdot0{,}96=192$; dương giả: $9800\\cdot0{,}08=784$.",
              "$P(\\text{có}\\mid +)=\\dfrac{192}{192+784}=\\dfrac{192}{976}=\\dfrac{12}{61}\\approx19{,}67\\%$."
            ],
            solution: "<p><b>Bảng $2\\times2$ số người kỳ vọng (trên $10.000$ người):</b></p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th></th><th>Dương tính</th><th>Âm tính</th><th>Tổng</th></tr></thead><tbody><tr><th>Có tình trạng</th><td>192</td><td>8</td><td>200</td></tr><tr><th>Không có tình trạng</th><td>784</td><td>9016</td><td>9800</td></tr><tr><th>Tổng</th><td>976</td><td>9024</td><td>10000</td></tr></tbody></table></div><p>Chi tiết: $200\\cdot0{,}04=8$ âm tính giả (bỏ sót); $9800\\cdot0{,}92=9016$ âm tính thật.</p><p><b>Xác suất có tình trạng khi dương tính (PPV):</b></p><p>$$P(\\text{có}\\mid +)=\\frac{P(\\text{có}\\cap +)}{P(+)}=\\frac{192}{976}=\\boxed{\\frac{12}{61}}\\approx19{,}67\\%.$$</p>"
          },
          {
            label: "b", kind: "essay",
            flags: ["Sẽ điều chỉnh số liệu khi thi"],
            prompt: "<p>Trong quần thể thứ hai, tỷ lệ có tình trạng là $10\\%$ còn hai đặc tính kiểm tra giữ nguyên. Tính lại xác suất trên.</p>",
            hint: [
              "$1000$ người có tình trạng, $9000$ người không có (trên $10.000$).",
              "Dương thật $1000\\cdot0{,}96=960$; dương giả $9000\\cdot0{,}08=720$; tổng dương $1680$.",
              "$P(\\text{có}\\mid +)=\\dfrac{960}{1680}=\\dfrac47\\approx57{,}14\\%$."
            ],
            solution: "<p>Trên $10.000$ người: $1000$ có tình trạng, $9000$ không có.</p><ul><li>Có tình trạng: $1000\\cdot0{,}96=960$ dương, $40$ âm.</li><li>Không có tình trạng: $9000\\cdot0{,}08=720$ dương, $8280$ âm.</li><li>Tổng dương tính: $960+720=1680$.</li></ul><p>$$P(\\text{có}\\mid +)=\\frac{960}{1680}=\\boxed{\\frac47}\\approx57{,}14\\%.$$</p><p>So với quần thể 1 ($19{,}67\\%$), PPV tăng mạnh dù độ nhạy và độ đặc hiệu không đổi — vì tỷ lệ nền tăng từ $2\\%$ lên $10\\%$.</p>"
          },
          {
            label: "c", kind: "essay",
            flags: ["Sẽ điều chỉnh số liệu khi thi"],
            prompt: "<p>Trong hai quần thể, quần thể nào có tỷ lệ người không có tình trạng trong số những người nhận kết quả dương tính cao hơn? Tính tỷ lệ này ở mỗi quần thể và giải thích vì sao mẫu số khác với mẫu số của tỷ lệ $8\\%$ trong đề.</p>",
            hint: [
              "Quần thể 1: $\\dfrac{784}{976}=\\dfrac{49}{61}\\approx80{,}33\\%$; quần thể 2: $\\dfrac{720}{1680}=\\dfrac37\\approx42{,}86\\%$.",
              "So sánh: quần thể 1 cao hơn ($1-12/61=49/61$ so với $1-4/7=3/7$).",
              "$8\\%=\\frac{\\text{dương giả}}{\\text{không có tình trạng}}=\\frac{784}{9800}$ (hoặc $\\frac{720}{9000}$); còn tỷ lệ cần tính có mẫu số là tổng số dương tính ($976$ hoặc $1680$)."
            ],
            solution: "<p><b>Quần thể 1:</b> $\\dfrac{784}{976}=\\boxed{\\dfrac{49}{61}}\\approx80{,}33\\%$ (cũng $=1-\\frac{12}{61}$).</p><p><b>Quần thể 2:</b> $\\dfrac{720}{1680}=\\boxed{\\dfrac37}\\approx42{,}86\\%$ (cũng $=1-\\frac47$).</p><p>→ Quần thể <b>thứ nhất</b> có tỷ lệ người không có tình trạng trong số dương tính cao hơn ($80{,}33\\%>42{,}86\\%$).</p><p><b>Vì sao mẫu số khác $8\\%$:</b></p><p>$$8\\%=P(+\\mid\\text{không tình trạng})=\\frac{784}{9800}=\\frac{\\text{dương giả}}{\\text{tổng không có tình trạng}};$$</p><p>còn tỷ lệ cần tính là $P(\\text{không tình trạng}\\mid +)=\\frac{\\text{dương giả}}{\\text{tổng dương tính}}=\\frac{784}{976}$. Hai xác suất có điều kiện đảo chiều nhau: mẫu số của $8\\%$ là nhóm không có tình trạng ($9800$), mẫu số của tỷ lệ sau là nhóm dương tính ($976$) — đúng bẫy $P(A\\mid B)\\ne P(B\\mid A)$.</p>"
          },
          {
            label: "d", kind: "mc",
            prompt: "<p>Vì sao một kết quả dương ở hai nơi có giá trị thông tin khác nhau?</p>",
            options: [
              "Tỷ lệ ban đầu khác nhau.",
              "Mỗi lần xét nghiệm chỉ có hai kết quả.",
              "Độ nhạy tự động tăng ở nơi có nhiều ca."
            ],
            answer: 0,
            why: "Theo Bayes, $P(\\text{có}\\mid +)$ phụ thuộc cả tỷ lệ nền $P(\\text{có})$: $PPV=\\frac{p\\,Se}{p\\,Se+(1-p)(1-Sp)}$. Cùng $Se=0{,}96$, $Sp=0{,}92$ nhưng $p=2\\%$ cho $PPV=19{,}67\\%$ còn $p=10\\%$ cho $PPV=57{,}14\\%$.",
            notes: [
              "Đúng: tỷ lệ nền (prevalence) khác nhau.",
              "Sai: kết quả nhị phân không làm thay đổi giá trị thông tin giữa hai nơi.",
              "Sai: độ nhạy là đặc tính của phép kiểm tra, không tự tăng theo số ca."
            ]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> Kết quả sau ứng với đại lượng nào trong quần thể thứ nhất?</p><pre><code>a = 0.02*0.96\nb = 0.98*0.08\nprint(b/(a+b))</code></pre>",
            options: [
              "Độ nhạy.",
              "Tỷ lệ người không có tình trạng trong số người dương tính.",
              "Tỷ lệ dương tính trong số người không có tình trạng.",
              "Tỷ lệ dương tính toàn quần thể."
            ],
            answer: 1,
            why: "<code>a</code> $=0{,}0192=P(\\text{có}\\cap+)$ (dương thật, tỷ lệ); <code>b</code> $=0{,}0784=P(\\text{không}\\cap+)$ (dương giả). <code>b/(a+b)</code> $=\\frac{0{,}0784}{0{,}0976}=\\frac{784}{976}=\\frac{49}{61}\\approx80{,}33\\%$ — tỷ lệ không có tình trạng trong số dương tính ($1-PPV$).",
            notes: [
              "Độ nhạy là $0{,}96=P(+\\mid\\text{có})$.",
              "Đúng: dương giả / tổng dương $=49/61$.",
              "Tỷ lệ dương trong số không có tình trạng là $0{,}08$ (<code>b/0.98</code>).",
              "Tỷ lệ dương toàn quần thể là <code>a+b</code> $=0{,}0976$."
            ]
          }
        ]
      },
      {
        id: "mau-8.3",
        title: "Mẫu 8.3 · Dạng 3 — Phân phối lợi nhuận & tổng nhiều máy",
        source: { file: "gioihan", page: 22, text: "Giới hạn ôn thi · tr. 22" },
        stem: "<p>Mỗi điện thoại tốt mang lại lãi $1$ triệu đồng, máy lỗi gây lỗ $2$ triệu đồng. Xác suất lỗi $0{,}1$ và các máy độc lập.</p>",
        parts: [
          {
            label: "a", kind: "essay",
            prompt: "<p>Gọi $X$ là lợi nhuận từ một máy (triệu đồng). Lập bảng hàm khối xác suất gồm các giá trị của $X$ và xác suất tương ứng. Tính kỳ vọng, phương sai và ghi đơn vị.</p>",
            hint: [
              "Máy tốt (xác suất $0{,}9$): $X=1$; máy lỗi ($0{,}1$): $X=-2$.",
              "$E(X)=1(0{,}9)+(-2)(0{,}1)=0{,}7$ (triệu đồng).",
              "$E(X^2)=1^2(0{,}9)+(-2)^2(0{,}1)=1{,}3$ → $\\text{Var}(X)=1{,}3-0{,}7^2=0{,}81$ (triệu đồng)$^2$."
            ],
            solution: "<p><b>Bảng PMF của $X$ (triệu đồng):</b></p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>x</th><td>1 (máy tốt)</td><td>−2 (máy lỗi)</td></tr></thead><tbody><tr><th>P(X = x)</th><td>0,9</td><td>0,1</td></tr></tbody></table></div><p>$$E(X)=1\\cdot0{,}9+(-2)\\cdot0{,}1=0{,}9-0{,}2=\\boxed{0{,}7}\\text{ triệu đồng}.$$</p><p>$$E(X^2)=1^2\\cdot0{,}9+(-2)^2\\cdot0{,}1=0{,}9+0{,}4=1{,}3.$$</p><p>$$\\text{Var}(X)=E(X^2)-[E(X)]^2=1{,}3-(0{,}7)^2=1{,}3-0{,}49=\\boxed{0{,}81}\\ (\\text{triệu đồng})^2.$$</p><p>Độ lệch chuẩn $\\sigma_X=\\sqrt{0{,}81}=0{,}9$ triệu đồng.</p>"
          },
          {
            label: "b", kind: "essay",
            prompt: "<p>Gọi $K$ là số máy lỗi trong $100$ máy và $S$ là tổng lợi nhuận (triệu đồng). Biểu diễn $S$ theo $K$, rồi tính kỳ vọng và độ lệch chuẩn của $S$ theo hai cách: từ tổng lợi nhuận từng máy và từ phân phối của $K$.</p>",
            hint: [
              "$100$ máy: $100-K$ máy tốt, $K$ máy lỗi → $S=(100-K)(1)+K(-2)=100-3K$.",
              "$K\\sim\\text{Bin}(100;0{,}1)$: $E(K)=10$, $\\text{Var}(K)=100(0{,}1)(0{,}9)=9$ → $E(S)=100-3(10)=70$; $\\text{SD}(S)=3\\sqrt9=9$.",
              "Cách 2: $E(S)=100E(X)=70$; $\\text{Var}(S)=100\\,\\text{Var}(X)=81$ (độc lập) → $\\text{SD}(S)=9$."
            ],
            solution: "<p><b>Biểu diễn $S$ theo $K$:</b> $100-K$ máy tốt lãi $1$, $K$ máy lỗi lỗ $2$:</p><p>$$S=(100-K)\\cdot1+K\\cdot(-2)=100-3K.$$</p><p><b>Cách 1 — từ phân phối của $K$:</b> $K\\sim\\text{Bin}(100;0{,}1)$ nên $E(K)=100(0{,}1)=10$, $\\text{Var}(K)=100(0{,}1)(0{,}9)=9$. Do $S=100-3K$:</p><p>$$E(S)=100-3E(K)=100-30=\\boxed{70}\\text{ triệu đồng},$$</p><p>$$\\text{Var}(S)=(-3)^2\\text{Var}(K)=9\\cdot9=81\\;\\Longrightarrow\\;\\text{SD}(S)=\\boxed{9}\\text{ triệu đồng}.$$</p><p><b>Cách 2 — từ tổng lợi nhuận từng máy:</b> $S=X_1+\\dots+X_{100}$, các $X_i$ độc lập cùng phân phối như $X$ ($E(X)=0{,}7$, $\\text{Var}(X)=0{,}81$):</p><p>$$E(S)=100E(X)=100(0{,}7)=70,\\qquad \\text{Var}(S)=100\\,\\text{Var}(X)=81\\;\\Longrightarrow\\;\\text{SD}(S)=9.$$</p><p>Hai cách cho cùng kết quả: $E(S)=70$ triệu đồng, $\\text{SD}(S)=9$ triệu đồng.</p>"
          },
          {
            label: "c", kind: "essay",
            prompt: "<p>Dùng CLT xấp xỉ xác suất tổng lợi nhuận dưới $61$ triệu đồng, bỏ qua hiệu chỉnh liên tục. Cho $\\Phi(-1)=0{,}1587$.</p>",
            hint: [
              "$P(S<61)=P\\left(\\dfrac{S-70}{9}<\\dfrac{61-70}{9}\\right)$.",
              "$z=\\dfrac{-9}{9}=-1$.",
              "$\\approx\\Phi(-1)=0{,}1587$."
            ],
            solution: "<p>CLT cho tổng $S$: $E(S)=70$, $\\text{SD}(S)=9$:</p><p>$$P(S<61)=P\\left(\\frac{S-70}{9}<\\frac{61-70}{9}\\right)\\approx P(Z<-1)=\\Phi(-1)=\\boxed{0{,}1587}.$$</p><p>Khoảng $15{,}87\\%$ khả năng lô 100 máy lỗ dưới $61$ triệu đồng (tức có từ 13 máy lỗi trở lên: $S=100-3K<61\\iff K>13$).</p>"
          },
          {
            label: "d", kind: "mc",
            prompt: "<p>Nếu lỗi thường xuất hiện cùng nhau theo lô, bước nào phải xem lại trước tiên?</p>",
            options: [
              "Phép cộng phương sai dựa trên độc lập.",
              "Tính tuyến tính của kỳ vọng.",
              "Công thức lợi nhuận theo số máy lỗi."
            ],
            answer: 0,
            why: "Lỗi xuất hiện theo lô ⇒ các máy <b>phụ thuộc</b> (tương quan dương). $E(S)=nE(X)$ vẫn đúng (kỳ vọng tuyến tính không cần độc lập) và $S=100-3K$ vẫn đúng; nhưng $\\text{Var}(S)=n\\text{Var}(X)$ không còn đúng — phải cộng thêm các hiệp phương sai, $\\text{Var}(S)=100\\,\\text{Var}(X)+2\\sum_{i<j}\\text{Cov}(X_i,X_j)>81$, nên CLT/độ lệch chuẩn phải tính lại.",
            notes: [
              "Đúng: phép cộng phương sai cần độc lập (không tương quan); lỗi theo lô tạo tương quan dương.",
              "Sai: $E(\\sum X_i)=\\sum E(X_i)$ luôn đúng, không cần độc lập.",
              "Sai: $S=100-3K$ là định nghĩa kế toán, vẫn đúng."
            ]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> <code>rng</code> mô phỏng $10.000$ lô, mỗi lô gồm $100$ máy độc lập; mỗi phần tử của <code>K</code> là số máy lỗi của một lô. Đoạn mã sau xấp xỉ đại lượng nào?</p><pre><code>K = rng.binomial(100, 0.1, size=10000)\nprint(((100-3*K)<61).mean())</code></pre>",
            options: [
              "Lợi nhuận trung bình của một máy.",
              "Xác suất tổng lợi nhuận một lô dưới $61$ triệu.",
              "Xác suất đúng $61$ máy lỗi.",
              "Số máy lỗi kỳ vọng trong $100$ lô."
            ],
            answer: 1,
            why: "<code>K</code> là số máy lỗi mỗi lô $\\sim\\text{Bin}(100;0{,}1)$. <code>100-3*K</code> là tổng lợi nhuận $S$ của từng lô; <code>(...<61)</code> là mảng boolean $S<61$; <code>.mean()</code> = tỷ lệ lô có $S<61$, xấp xỉ $P(S<61)\\approx0{,}1587$.",
            notes: [
              "Lợi nhuận trung bình một máy là $E(X)=0{,}7$.",
              "Đúng: tỷ lệ lô có $100-3K<61$ $\\approx P(S<61)$.",
              "Đúng 61 máy lỗi là <code>(K==61).mean()</code> — không liên quan.",
              "Số máy lỗi kỳ vọng mỗi lô là <code>K.mean()</code> $\\approx10$."
            ]
          }
        ]
      }
    ],
    extras: [
      {
        id: "extra-8.1",
        title: "Luyện thêm 8.1 · Lấy mẫu từ lô hàng, chi phí kỳ vọng & quyết định theo PPV (Đề 902 · Bài 1; 901 · Bài 1)",
        source: { file: "gk2", page: 7, text: "Đề mẫu 902 · Bài 1 · tr. 7 (liên hệ 901 · Bài 1 · tr. 3)" },
        stem: "<p>Một lô có $25$ linh kiện, trong đó $4$ linh kiện lỗi. Lấy ngẫu nhiên $2$ linh kiện không hoàn lại; $X$ là số linh kiện lỗi trong mẫu. Kiểm tra mẫu tốn $5$ nghìn đồng cố định và thêm $30$ nghìn đồng cho mỗi linh kiện lỗi tìm thấy. Nếu $X\\ge1$ thì phải trả lại lô, tốn thêm $50$ nghìn đồng.</p>",
        parts: [
          {
            label: "a", kind: "essay",
            prompt: "<p>Tính xác suất phải trả lại lô, đơn vị $\\%$.</p>",
            hint: [
              "$X\\sim\\text{Siêu bội}(25,4,2)$; trả lại lô khi $X\\ge1$.",
              "$P(X=0)=\\dfrac{\\binom{21}{2}}{\\binom{25}{2}}=\\dfrac{210}{300}=0{,}7$.",
              "$P(X\\ge1)=1-0{,}7=0{,}3=30\\%$."
            ],
            solution: "<p>Lấy 2 không hoàn lại từ lô 25 có 4 lỗi, 21 tốt → $X\\sim\\text{Siêu bội}(N=25,\\ K=4,\\ n=2)$.</p><p>$$P(X=0)=\\frac{\\binom{21}{2}}{\\binom{25}{2}}=\\frac{210}{300}=0{,}7.$$</p><p>$$P(\\text{trả lại lô})=P(X\\ge1)=1-P(X=0)=1-0{,}7=\\boxed{0{,}3}=30\\%.$$</p>"
          },
          {
            label: "b", kind: "essay",
            prompt: "<p>Tính tổng chi phí kỳ vọng (nghìn đồng).</p>",
            hint: [
              "Chi phí $C=5+30X+50\\cdot\\mathbf{1}\\{X\\ge1\\}$.",
              "$E(X)=n\\frac{K}{N}=2\\cdot\\frac{4}{25}=0{,}32$; $P(X\\ge1)=0{,}3$.",
              "$E(C)=5+30(0{,}32)+50(0{,}3)=5+9{,}6+15=29{,}6$."
            ],
            solution: "<p>Chi phí mỗi lần kiểm tra:</p><p>$$C=5+30X+50\\cdot\\mathbf{1}\\{X\\ge1\\}.$$</p><p>$X$ siêu bội nên $E(X)=n\\frac{K}{N}=2\\cdot\\frac{4}{25}=0{,}32$; $P(X\\ge1)=0{,}3$ từ ý a:</p><p>$$E(C)=5+30E(X)+50P(X\\ge1)=5+30(0{,}32)+50(0{,}3)=5+9{,}6+15=\\boxed{29{,}6}\\text{ nghìn đồng}.$$</p><p>Kiểm tra trực tiếp: $P(X=0)=0{,}7$ (chi phí 5), $P(X=1)=\\frac{4\\cdot21}{300}=0{,}28$ (chi phí 85), $P(X=2)=\\frac{\\binom42}{300}=0{,}02$ (chi phí 115); $0{,}7(5)+0{,}28(85)+0{,}02(115)=3{,}5+23{,}8+2{,}3=29{,}6$ ✓.</p>"
          },
          {
            label: "c", kind: "essay",
            prompt: "<p>Nhận định sau đúng hay sai? Giải thích: “Nếu lấy mẫu có hoàn lại thì $P(X\\ge1)$ nhỏ hơn so với cách lấy ở trên.”</p>",
            hint: [
              "Có hoàn lại: 2 lượt độc lập, $X\\sim\\text{Bin}(2;4/25)$.",
              "$P(X\\ge1)=1-\\left(\\frac{21}{25}\\right)^2=1-\\frac{441}{625}=\\frac{184}{625}=0{,}2944$.",
              "So với $0{,}3=\\frac{187{,}5}{625}$ → $0{,}2944<0{,}3$ → Đúng."
            ],
            solution: "<p>Lấy có hoàn lại → 2 lượt độc lập, mỗi lượt lỗi với xác suất $4/25$: $X\\sim\\text{Bin}(2;4/25)$.</p><p>$$P(X\\ge1)=1-P(X=0)=1-\\left(\\frac{21}{25}\\right)^2=1-\\frac{441}{625}=\\frac{184}{625}=0{,}2944.$$</p><p>So với lấy không hoàn lại: $0{,}2944<0{,}3=\\frac{3}{10}$ → nhận định <b>Đúng</b>. $\\boxed{\\text{Đúng}}$</p><p>(Giải thích: khi không hoàn lại, nếu lượt đầu gặp lỗi thì lượt sau <i>ít</i> lỗi hơn ($3/24$), nhưng nếu lượt đầu tốt thì lượt sau <i>nhiều</i> lỗi hơn ($4/24$); kết quả ròng là không hoàn lại cho xác suất 'ít nhất một lỗi' cao hơn chút ít.)</p>"
          },
          {
            label: "d", kind: "mc",
            prompt: "<p><b>Liên hệ Đề 901 · Bài 1.</b> Tỷ lệ linh kiện lỗi là $10\\%$; máy báo dương với $80\\%$ linh kiện lỗi và $5\\%$ linh kiện tốt. Một linh kiện báo dương có xác suất thực sự lỗi (PPV) là $64\\%$. Dùng một linh kiện lỗi gây thiệt hại $80$ nghìn đồng; loại bỏ một linh kiện tốn $10$ nghìn đồng. Riêng với linh kiện đã báo dương, cách nào rẻ hơn về kỳ vọng?</p>",
            options: [
              "Dùng tiếp, vì PPV $64\\%>50\\%$ nên khả năng lỗi thấp hơn khả năng tốt.",
              "Loại bỏ, vì $10<80\\times0{,}64=51{,}2$ nghìn đồng.",
              "Hai cách tốn như nhau vì đều $10$ nghìn đồng.",
              "Không so được vì thiếu độ nhạy của máy."
            ],
            answer: 1,
            why: "Dùng tiếp: lỗi xảy ra với xác suất $0{,}64$ → chi phí kỳ vọng $0{,}64\\cdot80=51{,}2$ nghìn (tốt thì $0$). Loại bỏ: $10$ nghìn. Vì $10<51{,}2$, loại bỏ rẻ hơn — dù PPV $64\\%>50\\%$.",
            notes: [
              "Sai: PPV $>50\\%$ chưa đủ kết luận dùng tiếp rẻ hơn; chi phí lỗi (80) lớn gấp 8 lần chi phí loại bỏ (10) → chỉ dùng tiếp nếu PPV $<10/80=12{,}5\\%$.",
              "Đúng: $0{,}64\\cdot80=51{,}2>10$.",
              "Sai: dùng tiếp không tốn cố định $10$; kỳ vọng $51{,}2$.",
              "Sai: PPV $64\\%$ đã cho, đủ để tính; độ nhạy chỉ dùng khi kiểm tra lại PPV."
            ]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> Lệnh sau mô phỏng việc lấy 2 linh kiện không hoàn lại từ lô 25 (4 lỗi, 21 tốt) trong $100.000$ lần. Giá trị in ra xấp xỉ đại lượng nào?</p><pre><code>X = rng.hypergeometric(4, 21, 2, size=100000)\nprint((5 + 30*X + 50*(X >= 1)).mean())</code></pre>",
            options: [
              "Xác suất phải trả lại lô.",
              "Chi phí kỳ vọng của một lần kiểm tra mẫu (nghìn đồng).",
              "Số linh kiện lỗi kỳ vọng trong mẫu.",
              "Chi phí trung bình của một linh kiện lỗi."
            ],
            answer: 1,
            why: "<code>rng.hypergeometric(4, 21, 2)</code> mô phỏng $X$ = số lỗi trong 2 linh kiện rút không hoàn lại (4 lỗi, 21 tốt). Biểu thức $5+30X+50\\cdot\\mathbf{1}\\{X\\ge1\\}$ là chi phí mỗi lần kiểm tra; lấy trung bình $100.000$ lần $\\approx5+30(0{,}32)+50(0{,}3)=29{,}6$ nghìn đồng.",
            notes: [
              "$P(X\\ge1)$ là <code>(X >= 1).mean()</code> $\\approx0{,}3$.",
              "Đúng: trung bình của biểu thức chi phí $\\approx29{,}6$ nghìn đồng.",
              "$E(X)$ là <code>X.mean()</code> $\\approx0{,}32$.",
              "Không có đại lượng 'chi phí một linh kiện lỗi'; $50\\cdot P(X\\ge1)$ chỉ là phần phạt trả lại lô."
            ]
          }
        ]
      }
    ]
  };
})();
