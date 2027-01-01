/* Tuần 6 — Biến ngẫu nhiên rời rạc */
(window.XSTK_WEEKS = window.XSTK_WEEKS || {})[6] = {
  week: 6,
  title: "Biến ngẫu nhiên rời rạc",
  shortTitle: "Biến ngẫu nhiên rời rạc",
  subtitle: "Hàm khối xác suất, hàm phân phối tích lũy, Nhị thức – Siêu bội – Poisson và xác suất có điều kiện.",
  docs: [
    { kind: "slide", file: "week06", page: 16, label: "week06.pdf · tr. 16–71", note: "Biến ngẫu nhiên rời rạc, PMF, CDF, Nhị thức, Siêu bội, Poisson." },
    { kind: "gioihan", file: "gioihan", page: 16, label: "Giới hạn ôn thi · Tuần 6 (tr. 16–18)", note: "Mẫu 6.1, 6.2, 6.3." },
    { kind: "ps", file: "ps06", page: 1, label: "problem_set_06.pdf · B1–23", note: "Bài ưu tiên làm tay." }
  ],
  summary: [
    { h: "PMF, CDF & kỳ vọng", body: "<p>Hàm khối xác suất $p(k)=P(X=k)$ không âm, tổng bằng 1. Hàm phân phối tích lũy $F(k)=P(X\\le k)=\\sum_{j\\le k}p(j)$; $P(a<X\\le b)=F(b)-F(a)$; $P(X=k)=F(k)-F(k-1)$. Kỳ vọng $E(X)=\\sum k\\,p(k)$; $\\text{Var}(X)=E(X^2)-[E(X)]^2$; $E(aX+b)=aE(X)+b$; $\\text{Var}(aX+b)=a^2\\text{Var}(X)$.</p>" },
    { h: "Nhị thức Bin(n, p)", body: "<p>$n$ lần thử độc lập, cùng xác suất $p$, $X$ = số lần thành công (lấy <b>có hoàn lại</b> / độc lập):</p><p>$$P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k},\\quad E(X)=np,\\ \\text{Var}(X)=np(1-p).$$</p><p>$P(X\\ge1)=1-P(X=0)=1-(1-p)^n$ (biến cố bù).</p>" },
    { h: "Siêu bội Hypergeom(N, K, n)", body: "<p>Chọn $n$ phần tử <b>không hoàn lại</b> từ tổng thể $N$ có $K$ phần tử “thành công”:</p><p>$$P(X=k)=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}},\\quad E(X)=n\\frac{K}{N}.$$</p><p>SciPy: <code>hypergeom.pmf(k, M, m, N)</code> = $P(X=k)$ với <code>M</code> = tổng thể $N$, <code>m</code> = số phần tử đặc biệt $K$, <code>N</code> = số lần rút $n$ (đảo thứ tự ký hiệu so với đề!).</p>" },
    { h: "Poisson(λ)", body: "<p>Số lần xuất hiện trong khoảng thời gian/không gian liên tục với tốc độ $\\lambda$ trên mỗi đơn vị:</p><p>$$P(X=k)=e^{-\\lambda}\\frac{\\lambda^k}{k!},\\quad E(X)=\\text{Var}(X)=\\lambda.$$</p><p>Nếu tốc độ $r$ lần/phút, quan sát $t$ phút thì $\\lambda=rt$. Tổng các Poisson độc lập là Poisson cộng tham số: $X+Y\\sim\\text{Poisson}(\\lambda_X+\\lambda_Y)$.</p>" },
    { h: "Chọn mô hình nhanh", body: "<p>Cố định số lần thử, mỗi lần thành công $p$, độc lập → <b>Nhị thức</b>. Rút không hoàn lại từ lô hữu hạn → <b>Siêu bội</b>. Đếm số lần xuất hiện trên một khoảng thời gian/diện tích liên tục, không có số lần thử cố định → <b>Poisson</b>. Khi $N$ rất lớn so với $n$, Siêu bội xấp xỉ Nhị thức với $p=K/N$.</p>" }
  ],
  traps: [
    "Nhị thức cần <b>độc lập, cùng $p$</b> (thường là lấy có hoàn lại); Siêu bội là lấy <b>không hoàn lại</b> — kể cả khi lấy tuần tự, không dùng Nhị thức cho lô 40 sản phẩm rút 5 không hoàn lại.",
    "SciPy <code>hypergeom.pmf(k, M, n, N)</code>: thứ tự tham số là (tổng thể M, số đặc biệt n, số rút N) — không theo thứ tự (N, K, n) của đề.",
    "Poisson: phải đổi đơn vị thời gian về đúng tốc độ: 30 giây với 4 lần/phút → $\\lambda = 4\\cdot0{,}5=2$, không phải 4 hay 120.",
    "<code>cdf(k-1)</code> mới là $P(X<k)$; $P(X\\ge k)=1-\\text{cdf}(k-1)=\\text{sf}(k-1)$, không phải <code>sf(k)</code> (vì <code>sf(k)</code> = $P(X>k)=P(X\\ge k+1)$).",
    "Giá trị $M=k$ của max hai xúc xắc có xác suất $(2k-1)/36$ — tăng dần, không đều nhau dù hai xúc xắc cân đối.",
    "Xác suất có điều kiện với cùng biến cố: $P(X=2\\mid X\\ge2)=P(X=2)/P(X\\ge2)$; mẫu số nhỏ hơn $(X\\ge1)$ nên xác suất có điều kiện lớn hơn — không được dùng lại PMF cũ mà không chia lại.",
    "A và B xung khắc không có nghĩa 'không đồng thời xảy ra khi độc lập' — nhớ $P(A\\cap B)=P(A)P(B)$ cho độc lập.",
    "Với biến cố lấy mẫu không hoàn lại, biết lần đầu trúng lỗi làm tỷ lệ lỗi còn lại giảm: $5/39 < 6/40$."
  ],
  samples: [
    {
      id: "mau-6.1",
      title: "Mẫu 6.1 · Dạng 1 — PMF & CDF của max hai xúc xắc",
      source: { file: "gioihan", page: 16, text: "Giới hạn ôn thi · tr. 16–17" },
      stem: "<p>Gieo hai xúc xắc sáu mặt cân đối, độc lập. $M$ là giá trị lớn nhất của hai mặt trên.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Với mỗi số nguyên $k$ từ 1 đến 6, đếm số cặp kết quả có thứ tự của hai xúc xắc thỏa mãn $M\\le k$. Lập bảng gồm $k$, số cặp thỏa mãn và giá trị hàm phân phối tích lũy $F_M(k)=P(M\\le k)$.</p>",
          hint: [
            "$M\\le k$ khi cả hai xúc xắc đều $\\le k$: có $k$ mặt cho xúc xắc 1 và $k$ mặt cho xúc xắc 2 → $k^2$ cặp.",
            "Tổng số cặp có thứ tự: $6\\cdot6=36$.",
            "$F_M(k)=k^2/36$ với $k=1,\\dots,6$; $F_M(x)=0$ nếu $x<1$; $=1$ nếu $x\\ge6$."
          ],
          solution: "<p>$M\\le k$ ⇔ cả hai mặt đều $\\le k$ → $k\\cdot k=k^2$ cặp trong $36$ cặp đồng khả năng.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>k</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr></thead><tbody><tr><th>Số cặp M ≤ k</th><td>1</td><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td></tr><tr><th>F_M(k) = P(M ≤ k)</th><td>1/36</td><td>4/36</td><td>9/36</td><td>16/36</td><td>25/36</td><td>36/36 = 1</td></tr></tbody></table></div><p>$$F_M(k)=\\frac{k^2}{36}\\ (k=1,\\dots,6),\\qquad F_M(x)=0\\ (x<1),\\quad F_M(x)=1\\ (x\\ge6).$$</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Dùng hàm phân phối tích lũy ở ý a để lập bảng hàm khối xác suất gồm sáu giá trị $k$ và xác suất $P(M=k)$. Kiểm tra tổng sáu xác suất bằng 1.</p>",
          hint: [
            "$P(M=k)=F_M(k)-F_M(k-1)=\\dfrac{k^2-(k-1)^2}{36}=\\dfrac{2k-1}{36}$.",
            "Tính cho $k=1..6$: 1, 3, 5, 7, 9, 11 trên 36.",
            "Tổng: $1+3+5+7+9+11=36$ → $36/36=1$."
          ],
          solution: "<p>$$P(M=k)=F_M(k)-F_M(k-1)=\\frac{k^2-(k-1)^2}{36}=\\frac{2k-1}{36}.$$</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>k</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr></thead><tbody><tr><th>P(M = k)</th><td>1/36</td><td>3/36</td><td>5/36</td><td>7/36</td><td>9/36</td><td>11/36</td></tr></tbody></table></div><p>Tổng: $\\dfrac{1+3+5+7+9+11}{36}=\\dfrac{36}{36}=1$ ✓ (tổng 6 số lẻ đầu tiên bằng $6^2=36$).</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Tính $P(2<M\\le5)$ và $P(M=5\\mid M\\le5)$.</p>",
          hint: [
            "$P(2<M\\le5)=F_M(5)-F_M(2)=\\frac{25}{36}-\\frac{4}{36}$.",
            "$P(M=5\\mid M\\le5)=\\dfrac{P(M=5)}{P(M\\le5)}$.",
            "$=\\frac{9/36}{25/36}=9/25$."
          ],
          solution: "<p>$$P(2<M\\le5)=F_M(5)-F_M(2)=\\frac{25}{36}-\\frac{4}{36}=\\frac{21}{36}=\\boxed{\\frac{7}{12}}.$$</p><p>$$P(M=5\\mid M\\le5)=\\frac{P(M=5\\cap M\\le5)}{P(M\\le5)}=\\frac{P(M=5)}{P(M\\le5)}=\\frac{9/36}{25/36}=\\boxed{\\frac{9}{25}}=0{,}36.$$</p><p>So với $P(M=5)=9/36=0{,}25$, điều kiện $M\\le5$ làm xác suất tăng lên vì loại bỏ trường hợp $M=6$.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Vì sao sáu giá trị của $M$ không đồng khả năng?</p>",
          options: [
            "Chúng tương ứng với số cặp kết quả khác nhau.",
            "Hai xúc xắc phụ thuộc.",
            "Mỗi xúc xắc có thiên lệch."
          ],
          answer: 0,
          why: "$M=k$ xảy ra với $2k-1$ cặp kết quả (ví dụ $M=1$ chỉ có cặp (1,1); $M=6$ có 11 cặp có ít nhất một mặt 6). Số cặp khác nhau nên xác suất $1/36,3/36,\\dots,11/36$ khác nhau, dù hai xúc xắc cân đối và độc lập.",
          notes: ["Đúng: $M=k$ gồm $2k-1$ cặp nên xác suất tăng theo $k$.", "Sai: đề nói hai xúc xắc độc lập (và thực tế các cặp đều 1/36).", "Sai: xúc xắc cân đối, mỗi mặt 1/6."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Đếm bằng phép liệt kê hai xúc xắc. Giá trị nào được lưu vào <code>F</code>?</p><pre><code>F = sum(max(i,j)&lt;=3 for i in range(1,7) for j in range(1,7))/36</code></pre>",
          options: ["3/36.", "5/36.", "9/36.", "27/36."],
          answer: 2,
          why: "Vòng lặp duyệt 36 cặp $(i,j)$, đếm số cặp có $\\max(i,j)\\le3$ ⇔ cả $i,j\\le3$ → $3\\times3=9$ cặp → <code>F</code> = 9/36 = 1/4 = $P(M\\le3)$.",
          notes: ["3/36 = P(M=2), không phải P(M≤3).", "5/36 = P(M=3).", "Đúng: 9/36 = 1/4.", "27/36 = P(M≤5) hoặc 1−P(M≤3)."]
        }
      ]
    },
    {
      id: "mau-6.2",
      title: "Mẫu 6.2 · Dạng 2 — Nhị thức vs Siêu bội vs Poisson",
      source: { file: "gioihan", page: 17, text: "Giới hạn ôn thi · tr. 17" },
      stem: "<p>Một lô có 40 sản phẩm, trong đó 6 sản phẩm lỗi. Xét hai quy trình riêng biệt, đều bắt đầu từ lô này và kiểm tra 5 lượt. Ở mỗi lượt, chọn ngẫu nhiên một sản phẩm trong số còn trong lô, mỗi sản phẩm còn lại có xác suất được chọn như nhau. Quy trình thứ nhất hoàn lại sản phẩm và trộn đều sau mỗi lượt; quy trình thứ hai không hoàn lại.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Với từng quy trình, gọi $X$ là số lượt kiểm tra gặp sản phẩm lỗi. Xác định phân phối của $X$ và các tham số, rồi viết xác suất $X=1$; có thể giữ dạng tổ hợp.</p>",
          hint: [
            "Có hoàn lại: 5 lượt độc lập, mỗi lượt lỗi với xác suất $6/40=3/20$ → $X\\sim\\text{Bin}(5;3/20)$.",
            "$P(X=1)=\\binom{5}{1}(3/20)(17/20)^4$.",
            "Không hoàn lại: rút 5 từ 40 có 6 lỗi → $X\\sim\\text{Hypergeom}(40,6,5)$; $P(X=1)=\\frac{\\binom{6}{1}\\binom{34}{4}}{\\binom{40}{5}}$."
          ],
          solution: "<p><b>Quy trình 1 — có hoàn lại:</b> 5 lượt độc lập, cùng xác suất lỗi $p=6/40=3/20$ →</p><p>$$X\\sim\\text{Nhị thức}\\left(n=5;\\ p=\\frac{3}{20}\\right),\\qquad P(X=1)=\\binom{5}{1}\\left(\\frac{3}{20}\\right)\\left(\\frac{17}{20}\\right)^4.$$</p><p><b>Quy trình 2 — không hoàn lại:</b> chọn 5 sản phẩm từ lô 40 có 6 lỗi →</p><p>$$X\\sim\\text{Siêu bội}(N=40,\\ K=6,\\ n=5),\\qquad P(X=1)=\\frac{\\binom{6}{1}\\binom{34}{4}}{\\binom{40}{5}}.$$</p><p>(Có thể viết dạng xác suất: $P(X=1)=\\frac{6}{40}\\cdot\\frac{5}{39}\\cdots$ cho quy trình 2 nhưng tổ hợp gọn hơn.)</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Với mỗi quy trình, tính xác suất ít nhất một lỗi bằng biến cố bù.</p>",
          hint: [
            "Có hoàn lại: $P(X\\ge1)=1-P(X=0)=1-\\left(\\frac{17}{20}\\right)^5$.",
            "Không hoàn lại: $P(X=0)=\\frac{\\binom{34}{5}}{\\binom{40}{5}}$ (lấy 5 toàn sản phẩm tốt) → $P(X\\ge1)=1-\\frac{\\binom{34}{5}}{\\binom{40}{5}}$."
          ],
          solution: "<p><b>Có hoàn lại:</b> $X=0$ ⇔ cả 5 lượt đều tốt, xác suất $\\left(\\frac{17}{20}\\right)^5$:</p><p>$$P(X\\ge1)=1-\\left(\\frac{17}{20}\\right)^5\\approx0{,}5563.$$</p><p><b>Không hoàn lại:</b> $X=0$ ⇔ lấy 5 sản phẩm đều tốt trong 34 sản phẩm tốt:</p><p>$$P(X\\ge1)=1-\\frac{\\binom{34}{5}}{\\binom{40}{5}}.$$</p><p>Vì rút không hoàn lại làm tỷ lệ lỗi tăng nhẹ nếu lượt trước gặp lỗi (và giảm nếu gặp tốt), xác suất ít nhất một lỗi khác với trường hợp có hoàn lại.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Xét một dây chuyền khác: số sản phẩm lỗi phát hiện trong một khoảng thời gian có phân phối Poisson với tham số bằng 4 nhân số phút quan sát. Tính xác suất phát hiện ít nhất một sản phẩm lỗi trong 30 giây. So sánh cách xác định số lần kiểm tra hoặc khoảng thời gian quan sát của mô hình này với hai quy trình ở ý a–b.</p>",
          hint: [
            "30 giây = 0,5 phút → $\\lambda = 4\\cdot0{,}5=2$.",
            "$P(X\\ge1)=1-P(X=0)=1-e^{-2}$.",
            "So sánh: Poisson đếm số lần xuất hiện trên khoảng thời gian liên tục (không có $n$ lần thử cố định, không chặn trên); Nhị thức/Siêu bội cố định 5 lượt rút từ 40 sản phẩm."
          ],
          solution: "<p>30 giây $=0{,}5$ phút → tham số $\\lambda = 4\\cdot0{,}5 = \\mathbf{2}$ (sản phẩm lỗi kỳ vọng trong 30 giây).</p><p>$$P(X\\ge1)=1-P(X=0)=1-e^{-2}\\frac{2^0}{0!}=\\boxed{1-e^{-2}}\\approx0{,}8647.$$</p><p><b>So sánh:</b> Poisson mô hình hóa số lần xuất hiện trong một <b>khoảng thời gian liên tục</b> — không có số lần thử $n$ cố định, không có giới hạn trên, mỗi điểm thời gian có thể xuất hiện sự kiện và tốc độ $\\lambda$ tỷ lệ với độ dài khoảng. Hai quy trình 1–2 ở ý a–b có <b>số lần rút cố định là 5</b> từ lô 40 sản phẩm (nhị thức: từng lượt độc lập, có hoàn lại; siêu bội: rút không hoàn lại) → $X$ bị chặn $0\\le X\\le5$, mỗi lượt xác suất theo tỷ lệ lỗi trong lô chứ không theo thời gian.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Khi lấy không hoàn lại, biết lượt đầu gặp lỗi có ảnh hưởng gì?</p>",
          options: [
            "Làm số lượt kiểm tra thành ngẫu nhiên.",
            "Tăng xác suất lỗi lượt sau.",
            "Giảm tỷ lệ lỗi còn lại từ 6/40 xuống 5/39."
          ],
          answer: 2,
          why: "Lượt đầu gặp lỗi nghĩa là một trong 6 sản phẩm lỗi đã bị lấy ra: lô còn 39 sản phẩm, 5 lỗi → xác suất lỗi lượt sau là $5/39\\approx0{,}1282 < 6/40=0{,}15$. Tỷ lệ lỗi giảm.",
          notes: ["Số lượt luôn cố định 5; chỉ kết quả X thay đổi.", "Ngược lại: 5/39 < 6/40, tỷ lệ lỗi giảm.", "Đúng: 5/39."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Theo SciPy, <code>hypergeom.pmf(1, 40, 6, 5)</code> tính gì?</p>",
          options: [
            "Xác suất đúng một lỗi trong năm sản phẩm lấy không hoàn lại.",
            "Xác suất ít nhất một lỗi.",
            "Xác suất năm sản phẩm đều lỗi.",
            "Xác suất đúng một lỗi khi lấy có hoàn lại."
          ],
          answer: 0,
          why: "SciPy: <code>hypergeom.pmf(k, M, n, N)</code> với <code>M</code>=40 (tổng thể), <code>n</code>=6 (số sản phẩm lỗi trong tổng thể), <code>N</code>=5 (số sản phẩm lấy ra không hoàn lại). Giá trị trả về là $\\frac{\\binom{6}{1}\\binom{34}{4}}{\\binom{40}{5}}$ — xác suất đúng 1 lỗi trong 5 sản phẩm rút không hoàn lại.",
          notes: ["Đúng: pmf(k=1) của Siêu bội.", "Ít nhất một lỗi phải là 1 − pmf(0) hoặc <code>.sf(0)</code>.", "Cả năm lỗi là <code>hypergeom.pmf(5, 40, 6, 5)</code>.", "Có hoàn lại phải dùng <code>binom.pmf(1, 5, 6/40)</code>."]
        }
      ]
    },
    {
      id: "mau-6.3",
      title: "Mẫu 6.3 · Dạng 3 — Poisson & xác suất có điều kiện",
      source: { file: "gioihan", page: 17, text: "Giới hạn ôn thi · tr. 17–18" },
      stem: "<p>Gọi $X$ là số cuộc gọi trong một giờ; $X$ có phân phối Poisson với tham số 3. Hai bản tin lần lượt cho biết “có ít nhất một cuộc gọi” và “có ít nhất hai cuộc gọi”.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính $P(X=2)$ và $P(X\\ge2)$.</p>",
          hint: [
            "$P(X=k)=e^{-3}3^k/k!$ → $P(X=2)=e^{-3}\\cdot9/2$.",
            "$P(X\\ge2)=1-P(X=0)-P(X=1)$.",
            "$P(X=0)=e^{-3}$; $P(X=1)=3e^{-3}$ → $1-4e^{-3}$."
          ],
          solution: "<p>$$P(X=2)=e^{-3}\\frac{3^2}{2!}=\\boxed{\\frac{9}{2}e^{-3}}\\approx0{,}2240.$$</p><p>$$P(X\\ge2)=1-P(X=0)-P(X=1)=1-e^{-3}-3e^{-3}=\\boxed{1-4e^{-3}}\\approx0{,}8009.$$</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính riêng $P(X=2\\mid X\\ge1)$ và $P(X=2\\mid X\\ge2)$, ứng với hai bản tin. Có thể giữ kết quả dưới dạng chứa $e^{-3}$ (hoặc dạng tương đương).</p>",
          hint: [
            "$P(X\\ge1)=1-e^{-3}$.",
            "$P(X=2\\mid X\\ge1)=\\dfrac{\\frac92 e^{-3}}{1-e^{-3}}=\\dfrac{9}{2(e^3-1)}$.",
            "$P(X=2\\mid X\\ge2)=\\dfrac{\\frac92 e^{-3}}{1-4e^{-3}}=\\dfrac{9}{2(e^3-4)}$."
          ],
          solution: "<p>Với $X\\ge1$: $P(X\\ge1)=1-P(X=0)=1-e^{-3}$. Do $\\{X=2\\}\\subset\\{X\\ge1\\}$:</p><p>$$P(X=2\\mid X\\ge1)=\\frac{P(X=2)}{P(X\\ge1)}=\\frac{\\frac92 e^{-3}}{1-e^{-3}}=\\boxed{\\frac{9}{2(e^3-1)}}\\approx0{,}2358.$$</p><p>Với $X\\ge2$: $P(X\\ge2)=1-4e^{-3}$. Do $\\{X=2\\}\\subset\\{X\\ge2\\}$:</p><p>$$P(X=2\\mid X\\ge2)=\\frac{P(X=2)}{P(X\\ge2)}=\\frac{\\frac92 e^{-3}}{1-4e^{-3}}=\\boxed{\\frac{9}{2(e^3-4)}}\\approx0{,}2798.$$</p><p>(Dùng $1-e^{-3}=e^{-3}(e^3-1)$ và $1-4e^{-3}=e^{-3}(e^3-4)$.)</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>So sánh hai xác suất có điều kiện và giải thích bằng cách so sánh hai mẫu số.</p>",
          hint: [
            "Hai phân số cùng tử $\\frac92 e^{-3}$.",
            "Mẫu số: $1-e^{-3}$ (bản tin ≥1) lớn hơn $1-4e^{-3}$ (bản tin ≥2).",
            "Mẫu số nhỏ hơn → xác suất có điều kiện lớn hơn."
          ],
          solution: "<p>Hai xác suất cùng tử số $P(X=2)=\\frac92 e^{-3}$. Mẫu số:</p><p>$$P(X\\ge1)=1-e^{-3}\\approx0{,}9502 > P(X\\ge2)=1-4e^{-3}\\approx0{,}8009.$$</p><p>Vì $\\{X\\ge2\\}\\subset\\{X\\ge1\\}$ nên $P(X\\ge2)<P(X\\ge1)$: điều kiện “ít nhất hai cuộc gọi” chặt hơn, loại thêm trường hợp $X=1$, làm mẫu số nhỏ hơn. Do đó</p><p>$$P(X=2\\mid X\\ge2)=\\frac{9}{2(e^3-4)}\\approx0{,}2798 > \\frac{9}{2(e^3-1)}\\approx0{,}2358=P(X=2\\mid X\\ge1).$$</p><p>Trực giác: biết có ≥2 cuộc gọi làm khả năng 'đúng 2' tăng lên, còn biết có ≥1 chỉ loại mỗi trường hợp 0 cuộc gọi.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Biết giờ đó có ít nhất một cuộc gọi, còn có thể dùng nguyên hàm khối xác suất Poisson(3) cho $X$ không?</p>",
          options: [
            "Có vì tham số là số nguyên.",
            "Không, phải chuẩn hóa lại trên các giá trị còn có thể xảy ra.",
            "Có vì độ dài giờ không đổi."
          ],
          answer: 1,
          why: "Sau điều kiện $X\\ge1$, giá trị $X=0$ không còn khả năng. PMF gốc cho $P(X=0)=e^{-3}>0$ nên tổng xác suất trên các giá trị còn lại bằng $1-e^{-3}<1$, không còn là phân phối xác suất. Phải chuẩn hóa: $P(X=k\\mid X\\ge1)=\\frac{P(X=k)}{P(X\\ge1)}$ cho $k\\ge1$.",
          notes: ["Tham số nguyên không liên quan.", "Đúng: phải chia lại cho $P(X\\ge1)=1-e^{-3}$.", "Độ dài giờ không làm PMF gốc hợp lệ sau điều kiện."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> $X$ có phân phối Poisson(3). Biểu thức sau ứng với bản tin nào?</p><pre><code>poisson.pmf(2, 3)/(1-poisson.cdf(1, 3))</code></pre>",
          options: [
            "Đúng hai cuộc gọi vô điều kiện.",
            "Đúng hai cuộc gọi khi biết có ít nhất hai.",
            "Đúng hai khi biết có ít nhất một.",
            "Ít nhất hai khi biết có đúng một."
          ],
          answer: 1,
          why: "<code>poisson.pmf(2,3)</code> = $P(X=2)$. <code>poisson.cdf(1,3)</code> = $P(X\\le1)=P(X=0)+P(X=1)$, nên $1-\\text{cdf}(1)=P(X\\ge2)$. Thương là $P(X=2\\mid X\\ge2)$ — đúng hai cuộc gọi khi biết có ít nhất hai.",
          notes: ["Vô điều kiện chỉ là tử số.", "Đúng: $P(X=2)/(1-P(X\\le1))=P(X=2)/P(X\\ge2)$.", "Ít nhất một phải chia cho $1-\\text{cdf}(0)$.", "Sai cả chiều và mẫu số."]
        }
      ]
    }
  ],
  extras: [
    {
      id: "extra-6.1",
      title: "Luyện thêm 6.1 · Siêu bội vs Nhị thức: lấy 3 quả từ hộp 5 đỏ, 3 xanh",
      source: { file: "gk2", page: 19, text: "Đề mẫu 905 · Câu 8 · tr. 19" },
      stem: "<p>Một hộp có 5 quả bóng đỏ và 3 quả bóng xanh (tổng 8 quả). Lấy ra 3 quả. Gọi $X$ là số quả đỏ trong 3 quả được lấy. Xét hai cách: (i) lấy không hoàn lại; (ii) lấy có hoàn lại (sau mỗi lần lấy, bỏ lại quả vừa lấy và trộn đều).</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Với cách (i) lấy không hoàn lại: xác định phân phối của $X$ và tính $P(X=2)$.</p>",
          hint: [
            "$X\\sim\\text{Siêu bội}(N=8, K=5, n=3)$.",
            "$P(X=2)=\\dfrac{\\binom{5}{2}\\binom{3}{1}}{\\binom{8}{3}}$.",
            "$\\binom{8}{3}=56$; $\\binom{5}{2}=10$; $\\binom{3}{1}=3$ → 30/56=15/28."
          ],
          solution: "<p>Lấy 3 quả không hoàn lại từ 8 quả có 5 đỏ → $X\\sim\\text{Siêu bội}(N=8,\\ K=5,\\ n=3)$:</p><p>$$P(X=k)=\\frac{\\binom{5}{k}\\binom{3}{3-k}}{\\binom{8}{3}},\\quad k=0,1,2,3.$$</p><p>$$P(X=2)=\\frac{\\binom{5}{2}\\binom{3}{1}}{\\binom{8}{3}}=\\frac{10\\cdot3}{56}=\\boxed{\\frac{15}{28}}.$$</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Vẫn cách (i), tính $P(X\\ge2)$.</p>",
          hint: [
            "$P(X\\ge2)=P(X=2)+P(X=3)$.",
            "$P(X=3)=\\dfrac{\\binom{5}{3}}{\\binom{8}{3}}=10/56$.",
            "$=(30+10)/56=40/56=5/7$."
          ],
          solution: "<p>$$P(X=3)=\\frac{\\binom{5}{3}\\binom{3}{0}}{\\binom{8}{3}}=\\frac{10}{56}.$$</p><p>$$P(X\\ge2)=P(X=2)+P(X=3)=\\frac{30+10}{56}=\\frac{40}{56}=\\boxed{\\frac{5}{7}}\\approx0{,}7143.$$</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Với cách (ii) lấy có hoàn lại: xác định phân phối của $X$ và tính $P(X\\ge2)$. So sánh với kết quả không hoàn lại.</p>",
          hint: [
            "Mỗi lần lấy đỏ với xác suất $5/8$, độc lập → $X\\sim\\text{Bin}(3;5/8)$.",
            "$P(X\\ge2)=\\binom{3}{2}(5/8)^2(3/8)+(5/8)^3$.",
            "$=350/512=175/256\\approx0{,}6836 < 5/7$."
          ],
          solution: "<p>Ba lần lấy độc lập, mỗi lần xác suất đỏ $p=5/8$ → $X\\sim\\text{Bin}(3;5/8)$:</p><p>$$P(X\\ge2)=\\binom{3}{2}\\left(\\frac58\\right)^2\\frac38+\\binom{3}{3}\\left(\\frac58\\right)^3=\\frac{225}{512}+\\frac{125}{512}=\\frac{350}{512}=\\boxed{\\frac{175}{256}}\\approx0{,}6836.$$</p><p><b>So sánh:</b> $\\frac{175}{256}\\approx0{,}684 < \\frac57\\approx0{,}714$. Lấy không hoàn lại cho xác suất có ít nhất 2 quả đỏ cao hơn. Lý do trực giác: khi đã lấy ra một quả đỏ, hộp còn tỷ lệ đỏ thấp hơn — nhưng ngược lại, nếu lần đầu lấy xanh thì hộp còn 5/7 đỏ cao hơn. Kết quả chính xác cho thấy rút không hoàn lại 'bớt phân tán' hơn (các lần không độc lập lấy ra vẫn giữ cơ cấu 5:3 trong mẫu) nên xác suất rơi vào ngưỡng $\\ge 2$ đỏ cao hơn một chút.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Nếu $X$ là số quả đỏ trong 3 quả lấy <b>không hoàn lại</b> từ hộp 5 đỏ, 3 xanh thì $X$ có phân phối nào?</p>",
          options: ["Nhị thức Bin(3; 5/8).", "Siêu bội với N=8, K=5, n=3.", "Poisson(5/8).", "Nhị thức Bin(8; 3/8)."],
          answer: 1,
          why: "Lấy không hoàn lại từ tổng thể hữu hạn $N=8$ có $K=5$ đỏ, cỡ mẫu $n=3$ → $X\\sim\\text{Siêu bội}(8,5,3)$. Nhị thức chỉ dùng khi có hoàn lại (hoặc xấp xỉ khi lô rất lớn).",
          notes: ["Bin(3;5/8) là cách (ii) có hoàn lại.", "Đúng: Siêu bội (8,5,3).", "Poisson cho số lần xuất hiện theo thời gian, không phù hợp.", "Bin(8;3/8) không đúng cấu trúc (n phải là số lần lấy = 3)."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Lệnh <code>hypergeom.pmf(2, 8, 5, 3)</code> trả về giá trị nào?</p>",
          options: [
            "15/28 — xác suất đúng 2 quả đỏ khi lấy không hoàn lại.",
            "5/7 — xác suất ít nhất 2 quả đỏ.",
            "30/56 — xác suất có ít nhất 2 quả xanh.",
            "1/56 — xác suất cả 3 quả đỏ."
          ],
          answer: 0,
          why: "SciPy <code>hypergeom.pmf(k=2, M=8, n=5, N=3)</code> = $\\frac{\\binom{5}{2}\\binom{3}{1}}{\\binom{8}{3}}=\\frac{30}{56}=\\frac{15}{28}$: xác suất đúng 2 quả đỏ trong 3 quả lấy không hoàn lại.",
          notes: ["Đúng: 15/28.", "5/7 = P(X≥2) = pmf(2)+pmf(3).", "P(ít nhất 2 xanh) = P(X≤1) ≠ 30/56.", "Cả 3 đỏ = pmf(3) = 10/56 = 5/28."]
        }
      ]
    },
    {
      id: "extra-6.2",
      title: "Luyện thêm 6.2 · Tổng Poisson, điều kiện & Nhị thức có điều kiện",
      source: { file: "gk2", page: 5, text: "Đề mẫu 902 · Câu 7 · tr. 5; 901 · Câu 8 · tr. 1; 903 · Câu 8 · tr. 9" },
      stem: "<p>Trong một phút, số khách đến quầy 1 là $X\\sim\\text{Poisson}(1{,}1)$ và quầy 2 là $Y\\sim\\text{Poisson}(2{,}2)$, độc lập nhau.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính $P(X+Y=3)$.</p>",
          hint: [
            "$X+Y\\sim\\text{Poisson}(1{,}1+2{,}2)=\\text{Poisson}(3{,}3)$.",
            "Áp công thức Poisson: $e^{-3{,}3}(3{,}3)^3/3!$.",
            "Có thể kiểm tra bằng cách cộng 4 cặp $(x,y)$ với $x+y=3$."
          ],
          solution: "<p>Tổng hai Poisson độc lập là Poisson với tham số cộng: $X+Y\\sim\\text{Poisson}(3{,}3)$.</p><p>$$P(X+Y=3)=e^{-3{,}3}\\frac{(3{,}3)^3}{3!}=\\boxed{\\frac{(3{,}3)^3}{6}e^{-3{,}3}}.$$</p><p>Kiểm tra trực tiếp: $\\sum_{x=0}^{3}P(X=x)P(Y=3-x)=e^{-3{,}3}\\sum_{x=0}^3\\frac{1{,}1^x}{x!}\\frac{2{,}2^{3-x}}{(3-x)!}=e^{-3{,}3}\\frac{(1{,}1+2{,}2)^3}{3!}$. ✓</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính $P(X=1\\mid X+Y=3)$ và nhận xét về phân phối có điều kiện của $X$ khi biết $X+Y=3$.</p>",
          hint: [
            "$P(X=1\\mid X+Y=3)=\\dfrac{P(X=1)P(Y=2)}{P(X+Y=3)}$ (do độc lập).",
            "Thay vào: $\\dfrac{(1{,}1/3{,}3)^1(2{,}2/3{,}3)^2(3{,}3)^3/3!\\cdot e^{-3{,}3}}{(3{,}3)^3/3!\\,e^{-3{,}3}}=\\binom{3}{1}(1/3)(2/3)^2$.",
            "= 4/9."
          ],
          solution: "<p>Do độc lập và $\\{X=1\\}\\cap\\{X+Y=3\\}=\\{X=1,Y=2\\}$:</p><p>$$P(X=1\\mid X+Y=3)=\\frac{P(X=1)P(Y=2)}{P(X+Y=3)}=\\frac{e^{-1{,}1}\\frac{1{,}1}{1!}\\cdot e^{-2{,}2}\\frac{2{,}2^2}{2!}}{e^{-3{,}3}\\frac{3{,}3^3}{3!}}.$$</p><p>Triệt $e^{-3{,}3}$ và $(3{,}3)^3$:</p><p>$$=\\frac{3!}{1!\\,2!}\\left(\\frac{1{,}1}{3{,}3}\\right)^1\\left(\\frac{2{,}2}{3{,}3}\\right)^2=\\binom{3}{1}\\left(\\frac13\\right)\\left(\\frac23\\right)^2=\\frac{4}{9}\\approx0{,}444.$$</p><p><b>Nhận xét:</b> biết tổng $X+Y=n$, phân phối của $X$ là Nhị thức với số lần thử $n$ và xác suất “thành công” tỷ lệ theo tham số: $X\\mid X+Y=3\\sim\\text{Bin}(3;\\frac{1{,}1}{3{,}3})=\\text{Bin}(3;1/3)$.</p>"
        },
        {
          label: "c", kind: "mc",
          prompt: "<p>Từ mô hình $X\\sim\\text{Poisson}(1{,}1)$, $Y\\sim\\text{Poisson}(2{,}2)$ độc lập, nhận định nào đúng về phân phối của $X+Y$?</p>",
          options: ["Poisson(2,42).", "Nhị thức với n = 3,3.", "Poisson(3,3)."],
          answer: 2,
          why: "Tổng hai biến Poisson độc lập có tham số cộng lại: $X+Y\\sim\\text{Poisson}(1{,}1+2{,}2)=\\text{Poisson}(3{,}3)$. Tham số Poisson không bị nhân (2,42 = 1,1×2,2 là sai).",
          notes: ["2,42 là tích (không có ý nghĩa).", "Nhị thức cần số lần thử nguyên và giới hạn trên; Poisson không chặn trên.", "Đúng: Poisson(3,3)."]
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Thực hiện 2 lần thử độc lập, mỗi lần thành công với xác suất $0{,}3$. Biết có ít nhất một lần thành công, xác suất có đúng một lần thành công là bao nhiêu?</p>",
          options: ["14/17", "3/17", "21/50", "51/100"],
          answer: 0,
          why: "Gọi $X$ = số lần thành công trong 2, $X\\sim\\text{Bin}(2;0{,}3)$. $P(X=1)=2(0{,}3)(0{,}7)=0{,}42$; $P(X\\ge1)=1-P(X=0)=1-0{,}49=0{,}51$. $P(X=1\\mid X\\ge1)=0{,}42/0{,}51=42/51=14/17$.",
          notes: ["Đúng: 42/51 = 14/17.", "3/17 = 0,42·? — là $P(X=0\\mid X\\ge1)?$ không, 3/17 = 0,18/1,02? Sai; thực ra 3/17 = 0,1765 không khớp.", "21/50 = 0,42 = P(X=1) chưa điều kiện.", "51/100 = 0,51 = P(X≥1) mẫu số."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Với $X\\sim\\text{Poisson}(1{,}1)$ và $Y\\sim\\text{Poisson}(2{,}2)$ độc lập, lệnh <code>poisson.pmf(3, 3.3)</code> cho giá trị nào?</p>",
          options: [
            "$P(X+Y=3)$",
            "$P(X=3)$ khi $Y$ cố định",
            "$P(X+Y\\le3)$",
            "$P(X=3\\mid X+Y=3)$"
          ],
          answer: 0,
          why: "<code>poisson.pmf(3, 3.3)</code> = $e^{-3{,}3}(3{,}3)^3/3!$ = xác suất biến Poisson tham số 3,3 nhận giá trị 3 = $P(X+Y=3)$ vì $X+Y\\sim\\text{Poisson}(3{,}3)$.",
          notes: ["Đúng: $X+Y\\sim\\text{Poisson}(3{,}3)$.", "$P(X=3)$ phải dùng tham số 1,1: <code>poisson.pmf(3, 1.1)</code>.", "≤3 là <code>poisson.cdf(3, 3.3)</code>.", "$P(X=3\\mid X+Y=3)=(1/3)^3=1/27$ (vì Bin(3;1/3))."]
        }
      ]
    }
  ]
};
