/* Tuần 7 — Biến ngẫu nhiên liên tục, luật số lớn, định lý giới hạn trung tâm */
(function () {
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function frac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    if (n === 0) return "0";
    var g = gcd(Math.abs(n), Math.abs(d));
    return (n / g) + (d / g === 1 ? "" : "/" + (d / g));
  }
  function num4(x) { return x.toFixed(4).replace(".", ","); }
  function Phi(z) {
    var sign = z < 0 ? -1 : 1;
    var x = Math.abs(z) / Math.SQRT2;
    var t = 1 / (1 + 0.3275911 * x);
    var poly = ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
    var erf = 1 - poly * Math.exp(-x * x);
    return 0.5 * (1 + sign * erf);
  }
  function zfmt(z) {
    var s = Math.abs(z) < 1e-12 ? "0" : (Math.round(z * 100) / 100).toString();
    return s.replace(".", ",");
  }

  (window.XSTK_WEEKS = window.XSTK_WEEKS || {})[7] = {
    week: 7,
    title: "Biến ngẫu nhiên liên tục, luật số lớn & CLT",
    shortTitle: "Biến liên tục, LLL & CLT",
    subtitle: "Hàm mật độ, hàm phân phối tích lũy, phân phối đều – chuẩn, bất đẳng thức Chebyshev, luật số lớn và định lý giới hạn trung tâm.",
    docs: [
      { kind: "slide", file: "week07", page: 4, label: "week07.pdf · tr. 4–93", note: "Biến ngẫu nhiên liên tục, phân phối đều, chuẩn, LLL, CLT." },
      { kind: "gioihan", file: "gioihan", page: 18, label: "Giới hạn ôn thi · Tuần 7 (tr. 18–20)", note: "Mẫu 7.1, 7.2, 7.3 (ý a–c có tham số d)." },
      { kind: "ps", file: "ps07", page: 1, label: "problem_set_07.pdf · B1–27", note: "Bài ưu tiên làm tay." }
    ],
    summary: [
      { h: "Mật độ & hàm phân phối tích lũy", body: "<p>$f(x)\\ge0$, $\\int_{-\\infty}^{\\infty}f(x)\\,dx=1$; $P(a<X\\le b)=\\int_a^b f(x)\\,dx=F(b)-F(a)$; $P(X=x)=0$ với mọi $x$ — giá trị $f(x)$ <b>không phải</b> xác suất (có thể $>1$). $F(x)=P(X\\le x)=\\int_{-\\infty}^x f(t)\\,dt$ liên tục, không giảm; $F'(x)=f(x)$ tại điểm liên tục.</p><p>$$E(X)=\\int x\\,f(x)\\,dx,\\qquad \\text{Var}(X)=E(X^2)-[E(X)]^2.$$</p><p>Trung vị $m$: $F(m)=\\tfrac12$.</p>" },
      { h: "Phân phối đều U(a, b)", body: "<p>$$f(x)=\\frac{1}{b-a}\\ (a\\le x\\le b),\\quad F(x)=\\frac{x-a}{b-a},\\quad E(X)=\\frac{a+b}{2},\\quad \\text{Var}(X)=\\frac{(b-a)^2}{12}.$$</p><p>Xác suất đoạn con tỷ lệ độ dài: $P(c<X\\le d)=\\dfrac{d-c}{b-a}$ với $a\\le c<d\\le b$; bằng 0 ngoài $[a,b]$.</p>" },
      { h: "Phân phối chuẩn N(μ, σ²)", body: "<p>Đối xứng quanh $\\mu$, $E(X)=\\mu$, $\\text{Var}(X)=\\sigma^2$. Chuẩn hóa $Z=\\dfrac{X-\\mu}{\\sigma}\\sim N(0,1)$:</p><p>$$P(X\\le x)=\\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right),\\quad \\Phi(-z)=1-\\Phi(z),\\quad P(|X-\\mu|\\le k\\sigma)=2\\Phi(k)-1.$$</p><p>Miền giá trị của chuẩn là toàn bộ $\\mathbb R$: xác suất vượt mọi ngưỡng đều dương (khác phân phối đều bị chặn).</p>" },
      { h: "Trung bình mẫu, luật số lớn & CLT", body: "<p>$X_1,\\dots,X_n$ độc lập cùng phân phối, kỳ vọng $\\mu$, phương sai $\\sigma^2$:</p><p>$$E(\\bar X)=\\mu,\\qquad \\text{Var}(\\bar X)=\\frac{\\sigma^2}{n},\\qquad \\text{SD}(\\bar X)=\\frac{\\sigma}{\\sqrt n}.$$</p><p><b>Luật số lớn:</b> $\\bar X\\xrightarrow{p}\\mu$ khi $n\\to\\infty$. <b>CLT:</b> $\\dfrac{\\bar X-\\mu}{\\sigma/\\sqrt n}\\xrightarrow{d}N(0,1)$, nên $P(\\bar X\\le x)\\approx\\Phi\\left(\\dfrac{x-\\mu}{\\sigma/\\sqrt n}\\right)$. $\\sigma/\\sqrt n$ gọi là <b>sai số chuẩn</b>.</p>" },
      { h: "Bất đẳng thức Chebyshev", body: "<p>Với mọi $\\varepsilon>0$: $P(|Y-EY|\\ge\\varepsilon)\\le\\dfrac{\\text{Var}(Y)}{\\varepsilon^2}$. Áp cho $Y=\\bar X$:</p><p>$$P(|\\bar X-\\mu|\\ge\\varepsilon)\\le\\frac{\\sigma^2}{n\\varepsilon^2}.$$</p><p>Cận trên đúng cho mọi phân phối (không cần chuẩn), thường lỏng; luôn kẹp $\\min(1,\\cdot)$. Phân biệt: Chebyshev cho <b>cận trên</b>; CLT cho <b>xấp xỉ</b> khi $n$ đủ lớn.</p>" }
    ],
    traps: [
      "Giá trị mật độ $f(x)$ không phải xác suất: $f(2)=1$ không có nghĩa $P(X=2)=1$; biến liên tục có $P(X=x)=0$.",
      "$F(x)$ phải viết cho <b>mọi</b> $x$ thực: $0$ bên trái, $1$ bên phải miền — thiếu đoạn ngoài là mất điểm.",
      "Tìm $c$ từ điều kiện mật độ: tích phân trên <b>toàn bộ</b> miền xác định phải bằng 1.",
      "Chuẩn hóa một quan sát: $z=(x-\\mu)/\\sigma$; chuẩn hóa trung bình mẫu: $z=(\\bar x-\\mu)/(\\sigma/\\sqrt n)$ — mẫu số khác nhau.",
      "Phân phối đều $[a,b]$: xác suất đoạn con $=$ độ dài đoạn / $(b-a)$; ngoài $[a,b]$ bằng 0 (không dùng $\\sigma$ ở đây).",
      "Chebyshev dùng $\\text{Var}(\\bar X)=\\sigma^2/n$ (không phải $\\sigma^2$) và bình phương ngưỡng $\\varepsilon^2$; kẹp kết quả bởi $\\min(1,\\cdot)$.",
      "Luật số lớn nói hội tụ theo xác suất, không nói $\\bar X=\\mu$ sau hữu hạn phép đo; $\\text{Var}(\\bar X)\\to0$ nhưng $\\text{Var}(X_i)$ không đổi.",
      "Chebyshev cho cận trên, không phải xác suất chính xác; còn CLT đòi hỏi $n$ đủ lớn mới xấp xỉ tốt."
    ],
    samples: [
      {
        id: "mau-7.1",
        title: "Mẫu 7.1 · Dạng 1 — Mật độ, CDF, kỳ vọng & trung vị",
        source: { file: "gioihan", page: 18, text: "Giới hạn ôn thi · tr. 18–19" },
        stem: "<p>Thời gian chuẩn hóa $X$ có mật độ $f(x)=cx$ trên $[0,2]$ và bằng $0$ ở ngoài đoạn $[0,2]$.</p>",
        parts: [
          {
            label: "a", kind: "essay",
            prompt: "<p>Tìm hằng số $c$ để $f$ là mật độ xác suất. Viết công thức hàm phân phối tích lũy $F(x)=P(X\\le x)$ cho mọi $x$ thực, kể cả ngoài đoạn $[0,2]$.</p>",
            hint: [
              "Điều kiện mật độ: $\\int_0^2 cx\\,dx=1$.",
              "$\\int_0^2 cx\\,dx=c\\left[\\frac{x^2}{2}\\right]_0^2=2c=1\\Rightarrow c=\\frac12$.",
              "$F(x)=0$ khi $x<0$; $\\int_0^x \\frac{t}{2}\\,dt=\\frac{x^2}{4}$ khi $0\\le x\\le2$; $F(x)=1$ khi $x>2$."
            ],
            solution: "<p><b>Tìm $c$:</b> vì $f(x)=0$ ngoài $[0,2]$, điều kiện chuẩn hóa là</p><p>$$\\int_{-\\infty}^{\\infty}f(x)\\,dx=\\int_0^2 cx\\,dx=c\\left[\\frac{x^2}{2}\\right]_0^2=2c=1\\;\\Longrightarrow\\;\\boxed{c=\\frac12}.$$</p><p>Vậy $f(x)=\\frac{x}{2}$ trên $[0,2]$ (và $0$ ở ngoài).</p><p><b>Hàm phân phối tích lũy:</b></p><p>$$F(x)=\\begin{cases}0, & x<0,\\\\[2pt] \\displaystyle\\int_0^x\\frac{t}{2}\\,dt=\\frac{x^2}{4}, & 0\\le x\\le 2,\\\\[6pt] 1, & x>2.\\end{cases}$$</p><p>Kiểm tra liên tục tại biên: $F(0)=0$, $F(2-)=\\frac{4}{4}=1=F(2+)$; $F$ không giảm, $F'(x)=\\frac{x}{2}=f(x)$ trên $(0,2)$.</p>"
          },
          {
            label: "b", kind: "essay",
            prompt: "<p>Tính $P(0{,}5<X\\le1)$, $E(X)$ và $\\text{Var}(X)$.</p>",
            hint: [
              "$P(0{,}5<X\\le1)=F(1)-F(0{,}5)=\\frac14-\\frac{0{,}25}{4}$.",
              "$E(X)=\\int_0^2 x\\cdot\\frac{x}{2}\\,dx=\\left[\\frac{x^3}{6}\\right]_0^2=\\frac43$.",
              "$E(X^2)=\\int_0^2 x^2\\cdot\\frac{x}{2}\\,dx=\\left[\\frac{x^4}{8}\\right]_0^2=2\\Rightarrow\\text{Var}(X)=2-\\frac{16}{9}=\\frac29$."
            ],
            solution: "<p>$$P(0{,}5<X\\le1)=F(1)-F(0{,}5)=\\frac{1^2}{4}-\\frac{0{,}5^2}{4}=\\frac14-\\frac1{16}=\\boxed{\\frac{3}{16}}=0{,}1875.$$</p><p>$$E(X)=\\int_0^2 x\\cdot\\frac{x}{2}\\,dx=\\frac12\\int_0^2 x^2\\,dx=\\frac12\\cdot\\frac83=\\boxed{\\frac43}\\approx1{,}333.$$</p><p>$$E(X^2)=\\int_0^2 x^2\\cdot\\frac{x}{2}\\,dx=\\frac12\\int_0^2 x^3\\,dx=\\frac12\\cdot\\frac{16}{4}=2.$$</p><p>$$\\text{Var}(X)=E(X^2)-[E(X)]^2=2-\\left(\\frac43\\right)^2=2-\\frac{16}{9}=\\boxed{\\frac29}\\approx0{,}2222.$$</p>"
          },
          {
            label: "c", kind: "essay",
            prompt: "<p>Tìm trung vị bằng hàm phân phối tích lũy rồi so sánh với kỳ vọng.</p>",
            hint: [
              "Trung vị $m$: $F(m)=\\frac12$ trên đoạn $[0,2]$.",
              "$\\frac{m^2}{4}=\\frac12\\Rightarrow m^2=2\\Rightarrow m=\\sqrt2$ (nhận $m\\ge0$).",
              "$\\sqrt2\\approx1{,}414 > \\frac43\\approx1{,}333$: trung vị lớn hơn kỳ vọng."
            ],
            solution: "<p>Trung vị $m$ là giá trị thỏa $F(m)=\\frac12$. Vì $F$ tăng từ 0 đến 1 trên $[0,2]$, $m\\in[0,2]$:</p><p>$$\\frac{m^2}{4}=\\frac12\\;\\Longrightarrow\\;m^2=2\\;\\Longrightarrow\\;\\boxed{m=\\sqrt2}\\approx1{,}414.$$</p><p><b>So sánh:</b> $m=\\sqrt2\\approx1{,}414 > E(X)=\\frac43\\approx1{,}333$, tức <b>trung vị lớn hơn kỳ vọng</b>. Nguyên nhân: $f(x)=\\frac{x}{2}$ <i>tăng</i> trên $[0,2]$ — khối lượng xác suất tập trung lệch về phía phải (gần 2), tạo phân phối lệch trái; kỳ vọng bị kéo về phía đuôi trái dài/thưa hơn. (Nếu $f$ giảm dần thì ngược lại: trung vị $<$ kỳ vọng.)</p>"
          },
          {
            label: "d", kind: "mc",
            prompt: "<p>Tại $x=2$, $f(2)=1$ có ý nghĩa gì?</p>",
            options: [
              "Đó là giá trị mật độ ở biên, còn $P(X=2)$ bằng $0$.",
              "Mọi quan sát đều bằng $2$.",
              "Một nửa quan sát bằng $2$."
            ],
            answer: 0,
            why: "$f$ là <b>mật độ</b>: $f(2)=\\frac{2}{2}=1$ chỉ là giá trị của đường mật độ tại biên (đơn vị: xác suất/đơn vị $x$), không phải xác suất. Với biến ngẫu nhiên liên tục, $P(X=x)=\\int_x^x f(t)\\,dt=0$ cho mọi $x$, nên $P(X=2)=0$.",
            notes: [
              "Đúng: $f(2)=1$ là mật độ, $P(X=2)=0$.",
              "Sai: $P(X=2)=0$, không có quan sát nào 'bằng đúng 2' với xác suất dương.",
              "Sai: mật độ tại 1 điểm không cho biết tỷ lệ quan sát bằng điểm đó; trung vị là $\\sqrt2$, không phải 2."
            ]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> Hàm sau là hàm phân phối tích lũy của $X$ trên $[0,2]$. Biểu thức cuối tính gì?</p><pre><code>def F(t): return t**2/4\nprint(F(1)-F(0.5))</code></pre>",
            options: [
              "Kỳ vọng của $X$ trên toàn miền.",
              "Mật độ tại $1$, bằng $1/2$.",
              "Xác suất $X$ bằng $1$, bằng $1/4$.",
              "Xác suất $X$ thuộc $(0{,}5;\\,1]$, bằng $3/16$."
            ],
            answer: 3,
            why: "Vì $F$ là hàm phân phối tích lũy: $F(b)-F(a)=P(a<X\\le b)$. Ở đây $F(1)-F(0{,}5)=\\frac{1}{4}-\\frac{0{,}25}{4}=\\frac{3}{16}=0{,}1875=P(0{,}5<X\\le1)$.",
            notes: [
              "Kỳ vọng là tích phân $\\int x\\,f(x)\\,dx=\\frac43$, không phải hiệu hai giá trị CDF.",
              "Mật độ là $f(1)=\\frac12$ (đạo hàm của $F$), không phải $F(1)-F(0{,}5)$.",
              "$P(X=1)=0$ với biến liên tục.",
              "Đúng: $F(1)-F(0{,}5)=\\frac14-\\frac1{16}=\\frac{3}{16}$."
            ]
          }
        ]
      },
      {
        id: "mau-7.2",
        title: "Mẫu 7.2 · Dạng 2 — Phân phối đều vs phân phối chuẩn",
        source: { file: "gioihan", page: 19, text: "Giới hạn ôn thi · tr. 19" },
        stem: "<p>Hai dây chuyền có thời gian xử lý trung bình $10$ giây. Dây chuyền A có phân phối đều trên $[8,12]$. Dây chuyền B có phân phối chuẩn với độ lệch chuẩn $1$ giây. Cho $\\Phi(1)=0{,}8413$ và $\\Phi(2)=0{,}9772$.</p>",
        parts: [
          {
            label: "a", kind: "essay",
            prompt: "<p>Tính xác suất vượt $11$ giây và vượt $12$ giây cho từng dây chuyền.</p>",
            hint: [
              "A $\\sim U(8,12)$: $P(X_A>11)=\\frac{12-11}{12-8}=\\frac14$; $P(X_A>12)=0$.",
              "B $\\sim N(10,1^2)$: $P(X_B>11)=1-\\Phi(1)$; $P(X_B>12)=1-\\Phi(2)$.",
              "Thay số $\\Phi(1)=0{,}8413$, $\\Phi(2)=0{,}9772$."
            ],
            solution: "<p><b>Dây chuyền A — đều trên $[8,12]$:</b></p><p>$$P(X_A>11)=\\frac{12-11}{12-8}=\\frac14=0{,}25,\\qquad P(X_A>12)=0.$$</p><p><b>Dây chuyền B — chuẩn $N(10,1^2)$:</b> $z=\\frac{x-10}{1}=x-10$:</p><p>$$P(X_B>11)=P(Z>1)=1-\\Phi(1)=1-0{,}8413=\\boxed{0{,}1587},$$</p><p>$$P(X_B>12)=P(Z>2)=1-\\Phi(2)=1-0{,}9772=\\boxed{0{,}0228}.$$</p>"
          },
          {
            label: "b", kind: "essay",
            prompt: "<p>Tính xác suất nằm trong $[9,11]$ cho mỗi dây chuyền.</p>",
            hint: [
              "A: $[9,11]$ dài 2, toàn miền dài $12-8=4$ → $\\frac24=\\frac12$.",
              "B: $P(9\\le X_B\\le11)=P(-1\\le Z\\le1)=\\Phi(1)-\\Phi(-1)$.",
              "$\\Phi(-1)=1-\\Phi(1)$ → $2\\Phi(1)-1=2(0{,}8413)-1$."
            ],
            solution: "<p><b>A:</b></p><p>$$P(9\\le X_A\\le11)=\\frac{11-9}{12-8}=\\frac24=\\boxed{0{,}5}.$$</p><p><b>B:</b> $9$ và $11$ cách trung bình $10$ đúng $1$ độ lệch chuẩn:</p><p>$$P(9\\le X_B\\le11)=P(-1\\le Z\\le1)=\\Phi(1)-\\Phi(-1)=2\\Phi(1)-1=2(0{,}8413)-1=\\boxed{0{,}6826}.$$</p>"
          },
          {
            label: "c", kind: "essay",
            prompt: "<p>Một yêu cầu dịch vụ quy định ít nhất $70\\%$ lượt xử lý nằm trong $[9,11]$. Dùng kết quả để đánh giá từng dây chuyền.</p>",
            hint: [
              "So từng xác suất ở ý b với ngưỡng $0{,}70$.",
              "A: $0{,}50=50\\%<70\\%$ → không đạt.",
              "B: $0{,}6826=68{,}26\\%<70\\%$ → cũng chưa đạt, nhưng gần ngưỡng hơn (thiếu 1,74 điểm %)."
            ],
            solution: "<p>Ngưỡng yêu cầu: xác suất nằm trong $[9,11]$ phải $\\ge0{,}70$.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Dây chuyền</th><th>Xác suất trong $[9,11]$</th><th>So với $70\\%$</th><th>Kết luận</th></tr></thead><tbody><tr><td>A — đều $[8,12]$</td><td>$0{,}500=50\\%$</td><td>Thiếu $20$ điểm %</td><td><b>Không đạt</b></td></tr><tr><td>B — chuẩn $N(10,1^2)$</td><td>$0{,}6826=68{,}26\\%$</td><td>Thiếu $1{,}74$ điểm %</td><td><b>Chưa đạt</b> (rất gần ngưỡng)</td></tr></tbody></table></div><p>Cả hai dây chuyền đều <b>chưa đạt</b> yêu cầu $70\\%$; dây chuyền B tốt hơn hẳn A (68,26% so với 50%): B tập trung hơn quanh trung bình nên gần như đạt ngưỡng, còn A 'trải đều' trên $[8,12]$ nên chỉ đúng một nửa rơi vào $[9,11]$.</p>"
          },
          {
            label: "d", kind: "mc",
            prompt: "<p>Vì sao cùng trung bình $10$ mà xác suất vượt $12$ khác nhau?</p>",
            options: [
              "Phân phối đều có xác suất dương tại từng điểm.",
              "Hai phân phối có miền giá trị khác nhau.",
              "Chuẩn có kỳ vọng lớn hơn $10$."
            ],
            answer: 1,
            why: "A bị chặn trên tại $12$ nên $P(X_A>12)=0$. B nhận giá trị trên toàn bộ $\\mathbb R$ nên vượt $12$ (cách trung bình $2\\sigma$) vẫn có xác suất $0{,}0228>0$. Khác biệt do miền giá trị; cả hai cùng kỳ vọng $10$.",
            notes: [
              "Sai: phân phối đều <i>liên tục</i> có xác suất $0$ tại từng điểm; hơn nữa ý này không giải thích khác biệt vượt $12$.",
              "Đúng: miền của A là $[8,12]$ hữu hạn, của B là toàn $\\mathbb R$.",
              "Sai: đề nói cả hai có trung bình $10$."
            ]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> Với tham số <code>loc</code> là trung bình và <code>scale</code> là độ lệch chuẩn, lệnh sau tính xác suất nào của dây chuyền B?</p><pre><code>norm.cdf(11, loc=10, scale=1)-norm.cdf(9, loc=10, scale=1)</code></pre>",
            options: [
              "Vượt $11$.",
              "Nằm trong $[9,11]$.",
              "Nằm trong $[9,11]$ ở dây chuyền A.",
              "Nhỏ hơn $9$."
            ],
            answer: 1,
            why: "<code>norm.cdf(x, loc=10, scale=1)</code> $=P(X_B\\le x)$. Hiệu $\\text{cdf}(11)-\\text{cdf}(9)=P(9<X_B\\le11)=P(9\\le X_B\\le11)$ (biến liên tục). $=\\Phi(1)-\\Phi(-1)=0{,}6826$.",
            notes: [
              "Vượt 11 là $1-\\text{cdf}(11)$ (hoặc <code>sf(11)</code>).",
              "Đúng: hiệu hai CDF = xác suất trong $[9,11]$ của B.",
              "<code>norm</code> với loc=10, scale=1 mô tả B, không phải A (A là phân phối đều).",
              "Nhỏ hơn 9 là <code>cdf(9)</code> = $\\Phi(-1)=0{,}1587$."
            ]
          }
        ]
      },
      {
        id: "mau-7.3",
        title: "Mẫu 7.3 · Dạng 3 — Chebyshev, luật số lớn & CLT",
        source: { file: "gioihan", page: 19, text: "Giới hạn ôn thi · tr. 19–20" },
        stem: "<p>Một thiết bị ghi thời gian xử lý $X$ bằng $d+1$ hoặc $d+3$ mili giây, mỗi giá trị có xác suất $1/2$, với $d$ là chữ số đang chọn ở thanh đầu trang. Gọi $M_n$ là trung bình của $n$ phép đo độc lập, cùng phân phối.</p>",
        parts: [
          {
            label: "a", kind: "essay",
            prompt: "<p>Từ hai giá trị có thể xảy ra, tính $E(X)$, $\\text{Var}(X)$, $E(M_n)$ và $\\text{Var}(M_n)$. Chỉ rõ bước dùng giả định độc lập.</p>",
            hint: [
              "$E(X)=\\frac12(d+1)+\\frac12(d+3)=d+2$.",
              "$X-(d+2)=\\pm1$ → $\\text{Var}(X)=E[(X-(d+2))^2]=\\frac12\\cdot1+\\frac12\\cdot1=1$.",
              "$M_n=\\frac1n\\sum X_i$: $E(M_n)=d+2$ (kỳ vọng tuyến tính, không cần độc lập); $\\text{Var}(M_n)=\\frac{1}{n^2}\\cdot n\\cdot1=\\frac1n$ — bước này dùng độc lập để các hiệp phương sai bằng $0$."
            ],
            solution: "<p>$X$ nhận $d+1$ và $d+3$ với xác suất $1/2$:</p><p>$$E(X)=\\frac12(d+1)+\\frac12(d+3)=\\boxed{d+2}.$$</p><p>Hai giá trị cách $E(X)=d+2$ đúng $1$ về hai phía: $X-(d+2)=\\pm1$, nên</p><p>$$\\text{Var}(X)=E\\left[(X-(d+2))^2\\right]=\\frac12(1)^2+\\frac12(-1)^2=\\boxed{1}.$$</p><p>Với $M_n=\\frac1n\\sum_{i=1}^n X_i$ ($X_i$ i.i.d.):</p><p>$$E(M_n)=\\frac1n\\sum E(X_i)=d+2.$$</p><p>$$\\text{Var}(M_n)=\\frac{1}{n^2}\\sum_{i=1}^n\\text{Var}(X_i)=\\frac{1}{n^2}\\cdot n\\cdot1=\\boxed{\\frac1n}.$$</p><p><b>Bước dùng độc lập:</b> $\\text{Var}(\\sum X_i)=\\sum\\text{Var}(X_i)+2\\sum_{i<j}\\text{Cov}(X_i,X_j)$; độc lập $\\Rightarrow\\text{Cov}=0$ nên chỉ còn $n\\cdot\\text{Var}(X)$. (Riêng $E(M_n)=d+2$ chỉ cần tuyến tính, không cần độc lập.)</p>",
            dyn: function (d) {
              return {
                solution: "<p><b>Với $d=" + d + "$:</b> $X$ nhận hai giá trị $d+1=" + (d + 1) + "$ và $d+3=" + (d + 3) + "$ mili giây, mỗi giá trị xác suất $1/2$.</p><p>$$E(X)=\\frac12\\cdot" + (d + 1) + "+\\frac12\\cdot" + (d + 3) + "=\\frac{" + (2 * d + 4) + "}{2}=" + (d + 2) + ".$$</p><p>Hai giá trị cách $E(X)=" + (d + 2) + "$ đúng $1$ về hai phía ($X-(d+2)=\\pm1$), nên</p><p>$$\\text{Var}(X)=\\frac12(1)^2+\\frac12(-1)^2=1.$$</p><p>Với $M_n=\\frac1n\\sum_{i=1}^n X_i$ ($X_i$ i.i.d.):</p><p>$$E(M_n)=" + (d + 2) + ",\\qquad \\text{Var}(M_n)=\\frac{1}{n^2}\\cdot n\\cdot1=\\frac1n.$$</p><p><b>Bước dùng độc lập:</b> $\\text{Var}(\\sum X_i)=\\sum\\text{Var}(X_i)+2\\sum_{i<j}\\text{Cov}(X_i,X_j)$; độc lập $\\Rightarrow\\text{Cov}=0$ nên chỉ còn $n\\cdot\\text{Var}(X)=n$, chia $n^2$ còn $1/n$.</p>"
              };
            }
          },
          {
            label: "b", kind: "essay",
            prompt: "<p>Dùng bất đẳng thức Chebyshev để tìm cận trên của $P(|M_n-(d+2)|\\ge1/2)$ theo $n$. Tính cận khi $n=64$ và tìm số phép đo nhỏ nhất để cận này không quá $1/100$. Theo luật số lớn, xác suất trên tiến tới giá trị nào khi $n$ tăng vô hạn?</p>",
            hint: [
              "Chebyshev với $Y=M_n$, $\\varepsilon=\\frac12$: $P\\le\\dfrac{\\text{Var}(M_n)}{(1/2)^2}=\\dfrac{1/n}{1/4}=\\dfrac4n$.",
              "$n=64$: $\\dfrac4{64}=\\dfrac1{16}=0{,}0625$.",
              "$\\dfrac4n\\le\\dfrac1{100}\\iff n\\ge400$ → 400 phép đo. Luật số lớn: xác suất $\\to0$."
            ],
            solution: "<p>Với $Y=M_n$: $E(M_n)=d+2$, $\\text{Var}(M_n)=\\frac1n$. Chebyshev với $\\varepsilon=\\frac12$:</p><p>$$P\\left(|M_n-(d+2)|\\ge\\frac12\\right)\\le\\frac{\\text{Var}(M_n)}{(1/2)^2}=\\frac{1/n}{1/4}=\\boxed{\\frac4n}.$$</p><p><b>Khi $n=64$:</b> cận $=\\frac4{64}=\\boxed{\\frac1{16}}=0{,}0625$.</p><p><b>Cận không quá $1/100$:</b></p><p>$$\\frac4n\\le\\frac1{100}\\iff n\\ge400\\;\\Longrightarrow\\;\\text{cần ít nhất }\\boxed{400}\\text{ phép đo}.$$</p><p><b>Luật số lớn:</b> $M_n\\xrightarrow{p}E(X)=d+2$, tức là</p><p>$$P\\left(|M_n-(d+2)|\\ge\\frac12\\right)\\longrightarrow\\boxed{0}\\quad\\text{khi }n\\to\\infty.$$</p><p>Phù hợp với cận $4/n\\to0$: Chebyshev cho tốc độ $O(1/n)$, còn CLT cho biết xác suất thực tế giảm theo $\\Phi(-\\sqrt n/2)$ nhanh hơn nhiều.</p>",
            dyn: function (d) {
              return {
                solution: "<p><b>Với $d=" + d + "$:</b> $E(M_n)=d+2=" + (d + 2) + "$, $\\text{Var}(M_n)=\\frac1n$. Chebyshev với $\\varepsilon=\\frac12$:</p><p>$$P\\left(\\left|M_n-" + (d + 2) + "\\right|\\ge\\frac12\\right)\\le\\frac{1/n}{(1/2)^2}=\\frac{4}{n}.$$</p><p><b>Khi $n=64$:</b> cận $=\\frac4{64}=\\frac1{16}=0{,}0625$.</p><p><b>Cận không quá $1/100$:</b> $\\frac4n\\le\\frac1{100}\\iff n\\ge400$ → ít nhất $\\boxed{400}$ phép đo.</p><p><b>Luật số lớn:</b> $M_n\\xrightarrow{p}" + (d + 2) + "$ nên $P(|M_n-" + (d + 2) + "|\\ge\\frac12)\\to\\boxed{0}$ khi $n\\to\\infty$.</p><p>Chú ý cận $4/n$ <b>không phụ thuộc $d$</b> vì $\\text{Var}(X)=1$ với mọi $d$; chỉ tâm $d+2$ dịch theo $d$.</p>"
              };
            }
          },
          {
            label: "c", kind: "essay",
            prompt: "<p>Đặt $n=64$. Dùng CLT, bỏ qua hiệu chỉnh liên tục, để xấp xỉ $P\\left(M_n\\le d+2+\\frac{d-4}{16}\\right)$. Viết rõ sai số chuẩn và giữ đáp số dưới dạng $\\Phi(z)$. Kiểm tra xem kết quả lớn hơn hay nhỏ hơn $1/2$ khi $d=2$ và khi $d=8$.</p>",
            hint: [
              "Sai số chuẩn: $\\text{SD}(M_{64})=\\sqrt{\\text{Var}(M_{64})}=\\sqrt{\\frac1{64}}=\\frac18$.",
              "So chuẩn: $z=\\dfrac{\\left(d+2+\\frac{d-4}{16}\\right)-(d+2)}{1/8}=\\dfrac{(d-4)/16}{1/8}=\\dfrac{d-4}{2}$.",
              "Đáp số $\\Phi\\left(\\frac{d-4}{2}\\right)$: $d=2\\Rightarrow\\Phi(-1)=0{,}1587<\\frac12$; $d=8\\Rightarrow\\Phi(2)=0{,}9772>\\frac12$."
            ],
            solution: "<p>Với $n=64$: $\\text{Var}(M_{64})=\\frac1{64}$ nên <b>sai số chuẩn</b></p><p>$$\\text{SD}(M_{64})=\\sqrt{\\frac{1}{64}}=\\frac18.$$</p><p>Chuẩn hóa (bỏ hiệu chỉnh liên tục vì $M_n$ liên tục):</p><p>$$z=\\frac{\\left(d+2+\\frac{d-4}{16}\\right)-(d+2)}{1/8}=\\frac{(d-4)/16}{1/8}=\\frac{d-4}{2}.$$</p><p>$$\\boxed{P\\left(M_{64}\\le d+2+\\frac{d-4}{16}\\right)\\approx\\Phi\\left(\\frac{d-4}{2}\\right)}.$$</p><p><b>Kiểm tra:</b></p><ul><li>$d=2$: $\\Phi\\left(\\frac{2-4}{2}\\right)=\\Phi(-1)=1-\\Phi(1)=0{,}1587<\\frac12$.</li><li>$d=8$: $\\Phi\\left(\\frac{8-4}{2}\\right)=\\Phi(2)=0{,}9772>\\frac12$.</li></ul><p>Ngưỡng $d+2+\\frac{d-4}{16}$ nằm trên $E(M_n)=d+2$ khi $d>4$ và dưới khi $d<4$ — đúng chiều với kết quả.</p>",
            dyn: function (d) {
              var z = (d - 4) / 2;
              var ph = Phi(z);
              var cmp = z < 0 ? " nhỏ hơn $\\frac12$ (vì $z<0$)" : (z === 0 ? " bằng đúng $\\frac12$ (vì $z=0$)" : " lớn hơn $\\frac12$ (vì $z>0$)");
              var shift = d - 4 < 0 ? "-\\frac{" + (4 - d) + "}{16}" : "\\frac{" + (d - 4) + "}{16}";
              return {
                solution: "<p><b>Với $d=" + d + "$:</b> ngưỡng $d+2+\\frac{d-4}{16}=" + (d + 2) + shift + "=" + frac(17 * d + 28, 16) + "$; $E(M_{64})=" + (d + 2) + "$; sai số chuẩn $\\text{SD}(M_{64})=\\frac18$.</p><p>$$z=\\frac{" + frac(17 * d + 28, 16) + "-" + (d + 2) + "}{1/8}=\\frac{d-4}{2}=" + zfmt(z) + ".$$</p><p>$$P\\left(M_{64}\\le " + frac(17 * d + 28, 16) + "\\right)\\approx\\Phi(" + zfmt(z) + ")=" + num4(ph) + "$$</p><p>Kết quả " + num4(ph) + cmp + ". (Đối chiếu công thức chung $\\Phi(\\frac{d-4}{2})$; đề kiểm tra thêm tại $d=2$: $0{,}1587$ và $d=8$: $0{,}9772$.)</p>"
              };
            }
          },
          {
            label: "d", kind: "mc",
            prompt: "<p>Chọn nhận định đúng về hai kết quả ở ý b và ý c.</p>",
            options: [
              "Cận Chebyshev là xác suất chính xác.",
              "CLT cho xấp xỉ xác suất sau chuẩn hóa, còn Chebyshev cho cận trên dựa vào phương sai.",
              "Luật số lớn khẳng định $M_n$ bằng kỳ vọng ở mọi cỡ mẫu đủ lớn.",
              "Độ lệch chuẩn của một phép đo giảm khi tăng $n$."
            ],
            answer: 1,
            why: "CLT: $\\frac{M_n-\\mu}{\\sigma/\\sqrt n}$ xấp xỉ $N(0,1)$ nên cho <b>xấp xỉ</b> xác suất (ý c). Chebyshev: $P(|M_n-\\mu|\\ge\\varepsilon)\\le\\frac{\\text{Var}(M_n)}{\\varepsilon^2}=\\frac{4}{n}$ cho <b>cận trên</b> chỉ dựa vào phương sai, không cần biết phân phối (ý b).",
            notes: [
              "Sai: Chebyshev chỉ là cận trên, thường lỏng (ví dụ $n=64$: cận $0{,}0625$ còn xác suất thật nhỏ hơn nhiều).",
              "Đúng: CLT xấp xỉ $\\Phi(z)$, Chebyshev chặn bằng $\\text{Var}(M_n)/\\varepsilon^2$.",
              "Sai: luật số lớn là hội tụ theo xác suất, không phải đẳng thức với xác suất 1 ở cỡ mẫu hữu hạn.",
              "Sai: $\\text{SD}(X_i)=\\sqrt{\\text{Var}(X)}=1$ không phụ thuộc $n$; chỉ $\\text{SD}(M_n)=1/\\sqrt n$ giảm theo $n$."
            ]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> <code>v</code> là phương sai chung của mỗi phép đo, <code>n</code> là số phép đo độc lập cùng phân phối, <code>h</code> là ngưỡng lệch khỏi kỳ vọng. Biểu thức nào cho cận trên Chebyshev (không vượt quá $1$) của xác suất trung bình mẫu lệch khỏi kỳ vọng ít nhất <code>h</code>?</p><pre><code>v = 1\nh = 0.5</code></pre>",
            options: [
              "<code>min(1, v/h**2)</code>",
              "<code>min(1, v/(n*h**2))</code>",
              "<code>min(1, v*h**2/n)</code>",
              "<code>min(1, v/(n**2*h**2))</code>"
            ],
            answer: 1,
            why: "Chebyshev cho $Y=\\bar X$: $P(|\\bar X-\\mu|\\ge h)\\le\\frac{\\text{Var}(\\bar X)}{h^2}=\\frac{v/n}{h^2}=\\frac{v}{n h^2}$. <code>min(1, …)</code> để cận không vượt quá $1$ (xác suất luôn $\\le1$). Với $v=1$, $h=0{,}5$: cận $=4/n$.",
            notes: [
              "Thiếu chia $n$ (và công thức này dùng phương sai của một quan sát, không phải của trung bình).",
              "Đúng: $\\dfrac{v/n}{h^2}=\\dfrac{v}{n h^2}$.",
              "Nhân $h^2$ thay vì chia — sai vị trí ngưỡng.",
              "Chia $n^2$ thay vì $n$: $\\text{Var}(\\bar X)=v/n$ không phải $v/n^2$."
            ]
          }
        ]
      }
    ],
    extras: [
      {
        id: "extra-7.1",
        title: "Luyện thêm 7.1 · Đọc ngược σ từ phần trăm & xác suất trung bình mẫu (Đề 904 · Bài 1)",
        source: { file: "gk2", page: 15, text: "Đề mẫu 904 · Bài 1 · tr. 15" },
        stem: "<p>Thời gian xử lý một yêu cầu có phân phối chuẩn với trung bình $60$ giây; $98\\%$ số yêu cầu được xử lý trong không quá $80$ giây. Các yêu cầu độc lập. Cho $\\Phi(1{,}5)=0{,}93$, $\\Phi(2)=0{,}98$.</p>",
        parts: [
          {
            label: "a", kind: "essay",
            prompt: "<p>Tính độ lệch chuẩn của thời gian xử lý một yêu cầu (giây).</p>",
            hint: [
              "$X\\sim N(60,\\sigma^2)$, $P(X\\le80)=\\Phi\\left(\\frac{80-60}{\\sigma}\\right)=0{,}98$.",
              "Đề cho $\\Phi(2)=0{,}98$ → $\\frac{20}{\\sigma}=2$.",
              "$\\sigma=10$ giây."
            ],
            solution: "<p>$X\\sim N(60,\\sigma^2)$. Chuẩn hóa:</p><p>$$P(X\\le80)=\\Phi\\left(\\frac{80-60}{\\sigma}\\right)=\\Phi\\left(\\frac{20}{\\sigma}\\right)=0{,}98=\\Phi(2),$$</p><p>nên $\\frac{20}{\\sigma}=2\\Rightarrow\\boxed{\\sigma=10}$ giây. (Vậy $X\\sim N(60,10^2)$; lưu ý $\\Phi(2)$ thật $\\approx0{,}9772$ nhưng đề cho $0{,}98$ để tính.)</p>"
          },
          {
            label: "b", kind: "essay",
            prompt: "<p>Gọi $\\bar X$ là thời gian xử lý trung bình của $25$ yêu cầu. Tính $P(\\bar X>63)$, đơn vị $\\%$.</p>",
            hint: [
              "Sai số chuẩn: $\\sigma_{\\bar X}=\\frac{\\sigma}{\\sqrt n}=\\frac{10}{\\sqrt{25}}=2$.",
              "$z=\\frac{63-60}{2}=1{,}5$.",
              "$P(\\bar X>63)=1-\\Phi(1{,}5)=1-0{,}93=0{,}07=7\\%$."
            ],
            solution: "<p>Với $n=25$ yêu cầu độc lập: $E(\\bar X)=60$, $\\text{SD}(\\bar X)=\\frac{\\sigma}{\\sqrt n}=\\frac{10}{5}=2$.</p><p>$$z=\\frac{63-60}{2}=1{,}5\\;\\Longrightarrow\\;P(\\bar X>63)=1-\\Phi(1{,}5)=1-0{,}93=\\boxed{0{,}07}=7\\%.$$</p>"
          },
          {
            label: "c", kind: "essay",
            prompt: "<p>Nhận định sau đúng hay sai? Giải thích: “Khoảng $[40;80]$ chứa thời gian xử lý của hơn $90\\%$ số yêu cầu.” (Cho $\\Phi(2)=0{,}98$.)</p>",
            hint: [
              "$40=60-2\\cdot10$ và $80=60+2\\cdot10$ → $[40;80]=\\mu\\pm2\\sigma$.",
              "$P(40\\le X\\le80)=\\Phi(2)-\\Phi(-2)=2\\Phi(2)-1$.",
              "$=2(0{,}98)-1=0{,}96=96\\%>90\\%$ → Đúng."
            ],
            solution: "<p>Với $\\mu=60$, $\\sigma=10$: $40=\\mu-2\\sigma$, $80=\\mu+2\\sigma$. Do đó</p><p>$$P(40\\le X\\le80)=P(-2\\le Z\\le2)=\\Phi(2)-\\Phi(-2)=2\\Phi(2)-1=2(0{,}98)-1=0{,}96=96\\%.$$</p><p>Vì $96\\%>90\\%$ (thực tế với $\\Phi(2)=0{,}9772$ là $95{,}44\\%$, vẫn $>90\\%$), nhận định <b>Đúng</b>. $\\boxed{\\text{Đúng}}$</p>"
          },
          {
            label: "d", kind: "mc",
            prompt: "<p>Nếu tăng cỡ mẫu từ $25$ lên $100$ yêu cầu độc lập (cùng phân phối với $\\sigma=10$), $P(\\bar X>63)$ thay đổi thế nào?</p>",
            options: [
              "Giảm còn khoảng $0{,}13\\%$ vì sai số chuẩn giảm từ $2$ xuống $1$ ($z$ từ $1{,}5$ lên $3$).",
              "Tăng gấp bốn vì cỡ mẫu tăng gấp bốn.",
              "Không đổi vì phân phối của mỗi yêu cầu không đổi.",
              "Tăng lên $50\\%$ vì $\\bar X$ tiến gần $60$."
            ],
            answer: 0,
            why: "$\\text{SD}(\\bar X)=\\frac{\\sigma}{\\sqrt n}$: $n=25\\Rightarrow2$, $n=100\\Rightarrow1$. Khi đó $z=\\frac{63-60}{1}=3$, $P(\\bar X>63)=1-\\Phi(3)\\approx0{,}00135=0{,}135\\%$ — nhỏ hơn nhiều so với $7\\%$.",
            notes: [
              "Đúng: $z$ tăng từ $1{,}5$ lên $3$, đuôi phải $\\approx0{,}135\\%$.",
              "Sai: tăng $n$ làm $\\bar X$ ổn định quanh $60$ nên xác suất lệch xa <i>giảm</i>.",
              "Sai: phân phối $X$ không đổi nhưng phân phối $\\bar X$ hẹp lại theo $\\sigma/\\sqrt n$.",
              "Sai: $\\bar X\\to60$, xác suất vượt $63$ tiến về $0$, không phải $50\\%$."
            ]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> Với $X\\sim N(60,10^2)$, lệnh <code>1 - norm.cdf(80, loc=60, scale=10)</code> cho giá trị nào?</p>",
            options: [
              "$P(X\\le80)$.",
              "$P(X>80)$.",
              "$P(X>63)$.",
              "Độ lệch chuẩn $\\sigma$."
            ],
            answer: 1,
            why: "<code>norm.cdf(80, loc=60, scale=10)</code> $=P(X\\le80)=\\Phi(2)\\approx0{,}9772$; lấy $1-$ được $P(X>80)=1-\\Phi(2)\\approx0{,}0228$.",
            notes: [
              "$P(X\\le80)$ là <code>norm.cdf(80,60,10)</code>, không có $1-$.",
              "Đúng: phần đuôi phải $P(X>80)=1-\\Phi(2)\\approx0{,}0228$.",
              "$P(X>63)$ cần <code>1-norm.cdf(63,60,10)</code> (quan sát đơn) hoặc <code>scale=2</code> (trung bình 25 quan sát).",
              "$\\sigma$ là <code>scale=10</code>, không phải xác suất."
            ]
          }
        ]
      },
      {
        id: "extra-7.2",
        title: "Luyện thêm 7.2 · Bảng phân phối khuyết & phương sai của tổng (Đề 905 · Bài 1)",
        source: { file: "gk2", page: 19, text: "Đề mẫu 905 · Bài 1 · tr. 19" },
        stem: "<p>Số lỗi $X$ trong một ca làm việc nhận các giá trị $0;\\ 1;\\ 2;\\ 3$. Biết $P(X=0)=0{,}1$, $P(X=3)=0{,}2$ và trung bình mỗi ca có $1{,}4$ lỗi.</p>",
        parts: [
          {
            label: "a", kind: "essay",
            prompt: "<p>Tính $P(X=1)$ (và $P(X=2)$).</p>",
            hint: [
              "Tổng xác suất: $p_1+p_2=1-0{,}1-0{,}2=0{,}7$.",
              "Kỳ vọng: $1\\cdot p_1+2\\cdot p_2+3(0{,}2)=1{,}4\\Rightarrow p_1+2p_2=0{,}8$.",
              "Trừ hai phương trình: $p_2=0{,}1$ → $p_1=0{,}6$."
            ],
            solution: "<p>Đặt $p_1=P(X=1)$, $p_2=P(X=2)$.</p><p>Tổng xác suất: $0{,}1+p_1+p_2+0{,}2=1\\Rightarrow p_1+p_2=0{,}7$.</p><p>Kỳ vọng: $E(X)=0(0{,}1)+1\\cdot p_1+2\\cdot p_2+3(0{,}2)=1{,}4\\Rightarrow p_1+2p_2=0{,}8$.</p><p>Trừ vế: $p_2=0{,}8-0{,}7=0{,}1\\Rightarrow p_1=0{,}6$.</p><p>$$\\boxed{P(X=1)=0{,}6},\\qquad P(X=2)=0{,}1.$$</p><p>Kiểm tra: $E(X)=0+0{,}6+0{,}2+0{,}6=1{,}4$ ✓.</p>"
          },
          {
            label: "b", kind: "essay",
            prompt: "<p>Tính phương sai của $X$.</p>",
            hint: [
              "$E(X^2)=0^2(0{,}1)+1^2(0{,}6)+2^2(0{,}1)+3^2(0{,}2)$.",
              "$=0+0{,}6+0{,}4+1{,}8=2{,}8$.",
              "$\\text{Var}(X)=E(X^2)-[E(X)]^2=2{,}8-1{,}4^2=2{,}8-1{,}96=0{,}84$."
            ],
            solution: "<p>$$E(X^2)=0^2(0{,}1)+1^2(0{,}6)+2^2(0{,}1)+3^2(0{,}2)=0{,}6+0{,}4+1{,}8=2{,}8.$$</p><p>$$\\text{Var}(X)=E(X^2)-[E(X)]^2=2{,}8-(1{,}4)^2=2{,}8-1{,}96=\\boxed{0{,}84}.$$</p>"
          },
          {
            label: "c", kind: "essay",
            prompt: "<p>Nhận định sau đúng hay sai? Giải thích: “Tổng số lỗi của $5$ ca độc lập có phương sai bằng $\\text{Var}(5X)$.”</p>",
            hint: [
              "Gọi $X_1,\\dots,X_5$ i.i.d. như $X$: $\\text{Var}(X_1+\\dots+X_5)=\\sum\\text{Var}(X_i)=5\\cdot0{,}84=4{,}2$ (độc lập).",
              "$\\text{Var}(5X)=5^2\\text{Var}(X)=25\\cdot0{,}84=21$.",
              "$4{,}2\\ne21$ → Sai."
            ],
            solution: "<p>Tổng số lỗi của $5$ ca là $S=X_1+X_2+X_3+X_4+X_5$ với $X_i$ độc lập, cùng phân phối như $X$. Do độc lập:</p><p>$$\\text{Var}(S)=\\sum_{i=1}^5\\text{Var}(X_i)=5\\cdot0{,}84=\\boxed{4{,}2}.$$</p><p>Còn $\\text{Var}(5X)$ là phương sai của <i>một</i> biến nhân với hằng số $5$:</p><p>$$\\text{Var}(5X)=5^2\\text{Var}(X)=25\\cdot0{,}84=\\boxed{21}.$$</p><p>Vì $4{,}2\\ne21$, nhận định <b>Sai</b>. $\\boxed{\\text{Sai}}$ — tổng $5$ ca độc lập cộng phương sai ($5\\text{Var}$), còn nhân biến với $5$ nhân phương sai với $25$.</p>"
          },
          {
            label: "d", kind: "mc",
            prompt: "<p>Vì sao $\\text{Var}(X_1+\\dots+X_5)\\ne\\text{Var}(5X)$?</p>",
            options: [
              "$5X$ là tổng của $5$ ca độc lập, còn $X_1+\\dots+X_5$ là một ca nhân $5$.",
              "$\\text{Var}(5X)=25\\,\\text{Var}(X)$ vì nhân hằng số, còn tổng $5$ biến độc lập cộng phương sai: $5\\,\\text{Var}(X)$.",
              "Hai phương sai bằng nhau nếu $X$ có phân phối chuẩn.",
              "Phương sai của tổng luôn bằng tổng phương sai, kể cả khi các biến phụ thuộc."
            ],
            answer: 1,
            why: "Quy tắc: $\\text{Var}(aX+b)=a^2\\text{Var}(X)$ → $\\text{Var}(5X)=25\\text{Var}(X)=21$. Còn với $X_i$ độc lập: $\\text{Var}(\\sum X_i)=\\sum\\text{Var}(X_i)=5\\text{Var}(X)=4{,}2$. Hệ số $25$ khác $5$.",
            notes: [
              "Phát biểu ngược: $5X$ là biến nhân $5$; $X_1+\\dots+X_5$ mới là tổng $5$ ca độc lập.",
              "Đúng: $25\\text{Var}(X)$ so với $5\\text{Var}(X)$.",
              "Phân phối chuẩn hay không không đổi hai quy tắc này.",
              "Chỉ bằng nhau khi các biến không tương quan; nếu phụ thuộc còn số hạng $2\\sum_{i<j}\\text{Cov}(X_i,X_j)$."
            ]
          },
          {
            label: "e", kind: "mc",
            prompt: "<p><b>Trắc nghiệm Python.</b> Cho <code>p = np.array([0.1, 0.6, 0.1, 0.2])</code> (xác suất của $X=0,1,2,3$) và <code>x = np.arange(4)</code>. Biểu thức nào trả về phương sai của $X$?</p>",
            options: [
              "<code>(x*p).sum()</code>",
              "<code>((x-1.4)**2*p).sum()</code>",
              "<code>((x-1.4)*p).sum()</code>",
              "<code>(x**2*p).sum()</code>"
            ],
            answer: 1,
            why: "$\\text{Var}(X)=E[(X-EX)^2]=\\sum_k (k-1{,}4)^2p_k=1{,}96(0{,}1)+0{,}16(0{,}6)+0{,}36(0{,}1)+2{,}56(0{,}2)=0{,}196+0{,}096+0{,}036+0{,}512=0{,}84$. Tương đương $E(X^2)-[E(X)]^2=2{,}8-1{,}96$.",
            notes: [
              "$E(X)=\\sum k p_k=1{,}4$, không phải phương sai.",
              "Đúng: $E[(X-EX)^2]=0{,}84$.",
              "Luôn bằng $\\sum(k-\\mu)p_k=E(X)-\\mu=0$.",
              "$E(X^2)=2{,}8$ — còn phải trừ $[E(X)]^2=1{,}96$."
            ]
          }
        ]
      }
    ]
  };
})();
