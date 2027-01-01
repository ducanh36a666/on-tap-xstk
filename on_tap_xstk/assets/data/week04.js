/* Tuần 4 — Tương quan và hồi quy tuyến tính */
(window.XSTK_WEEKS = window.XSTK_WEEKS || {})[4] = {
  week: 4,
  title: "Tương quan và hồi quy tuyến tính",
  shortTitle: "Tương quan & hồi quy",
  subtitle: "Pearson r, OLS đơn, biến chỉ báo và hệ phương trình chuẩn, phần dư, dạng chữ U và phản ví dụ.",
  docs: [
    { kind: "slide", file: "week04", page: 14, label: "week04.pdf · tr. 14–78", note: "Tương quan Pearson, đường bình phương tối thiểu, biến chỉ báo, phần dư." },
    { kind: "gioihan", file: "gioihan", page: 10, label: "Giới hạn ôn thi · Tuần 4 (tr. 10–13)", note: "Mẫu 4.1, 4.2, 4.3." },
    { kind: "ps", file: "ps04", page: 1, label: "problem_set_04.pdf · B1–6, 9–10", note: "Bài ưu tiên làm tay." }
  ],
  summary: [
    { h: "Hệ số tương quan Pearson", body: "<p>$$r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}},\\quad S_{xx}=\\sum(x_i-\\bar{x})^2,\\ S_{xy}=\\sum(x_i-\\bar{x})(y_i-\\bar{y}).$$</p><p>$r\\in[-1,1]$ đo mức liên hệ <b>tuyến tính</b>; đổi đơn vị hay cộng thêm hằng số vào $x,y$ không làm đổi $r$; đổi dấu một biến thì $r$ đổi dấu. $r$ không đối xứng về vai trò nhưng đối xứng khi hoán vị hai biến.</p>" },
    { h: "OLS đơn & phần dư", body: "<p>$$b_1=\\frac{S_{xy}}{S_{xx}},\\qquad b_0=\\bar{y}-b_1\\bar{x}.$$</p><p>Đường hồi quy luôn đi qua điểm neo $(\\bar{x},\\bar{y})$. Phần dư $e_i=y_i-\\hat{y}_i$; với OLS có $\\sum e_i=0$ và $\\sum x_i e_i=0$; $\\text{SSE}=\\sum e_i^2$ nhỏ nhất trong mọi đường thẳng.</p>" },
    { h: "Biến chỉ báo & hệ phương trình chuẩn", body: "<p>Mô hình $\\hat{y}=a+bx+cD$ với $D=1$ cho nhóm đặc trưng (vd bìa cứng), $D=0$ cho nhóm so sánh. Đạo hàm $S(a,b,c)=\\sum(y_i-\\hat{y}_i)^2$ theo $a,b,c$ cho ba điều kiện chuẩn:</p><p>$$\\sum e_i=0,\\qquad \\sum x_i e_i=0,\\qquad \\sum D_i e_i=0.$$</p><p>$c$ là chênh lệch tung độ giữa hai đường tại cùng $x$ (hai đường song song hệ số góc $b$). Đổi mức tham chiếu $D'=1-D$: $\\hat{y}=(a+c)+bx-cD'$ → chặn $a+c$, hệ số $D'$ là $-c$.</p>" },
    { h: "Hiệu ứng đổi đơn vị & mức tham chiếu", body: "<p>Nhân $y$ với $k$: $r$ không đổi, $b_1,b_0,e_i$ nhân $k$, SSE nhân $k^2$. Cộng hằng số vào $y$: $r$, $b_1$, SSE không đổi; $b_0$ tăng đúng hằng số. Đổi đơn vị $x$ (xd chia $m$): $b_1$ nhân $m$, $b_0$ không đổi.</p>" },
    { h: "Đọc r đúng cách", body: "<p>$r=0$ chỉ nói <b>không có quan hệ tuyến tính</b>, không chứng minh độc lập (vd $y=x^2$ trên miền đối xứng có $r=0$ nhưng $y$ phụ thuộc hoàn toàn vào $x$). $r$ cao không nói quan hệ nhân quả, không nói dự đoán từng cá thể chính xác, và không nói hệ số góc lớn hay nhỏ (hệ số góc phụ thuộc đơn vị).</p>" }
  ],
  traps: [
    "Nhân $y$ với 10: $r$ và $\\sum e_i$ giữ nguyên, còn $b_1$, $b_0$, mỗi $e_i$ nhân 10, SSE nhân 100 — đừng chọn 'hệ số góc giữ nguyên'.",
    "$b_{x|y}=r\\,s_x/s_y$ khác $b_{y|x}=r\\,s_y/s_x$; hai hệ số không phải nghịch đảo nhau, tích của chúng bằng $r^2\\le 1$.",
    "Mô hình có $D$ chỉ đổi chặn (hai đường song song); muốn hai hệ số góc khác nhau phải thêm tương tác $x\\cdot D$.",
    "Đổi mức tham chiếu $D'=1-D$: chặn mới là $a+c$, hệ số $D'$ là $-c$ — không phải chỉ đổi dấu $c$ và giữ nguyên $a$.",
    "Hệ số của $D$ là chênh lệch giữa hai nhóm tại cùng $x$ (đã kiểm soát $x$), không phải chênh lệch trung bình thô giữa hai nhóm.",
    "Ngoại suy ngoài miền dữ liệu ($x=20$ khi dữ liệu chỉ có $x\\in[1,5]$) không đáng tin như nội suy trong miền.",
    "$r=0$ không kéo theo độc lập; tương quan cao không chứng minh nhân quả ('tăng $x$ chắc chắn làm tăng $y$' là bẫy).",
    "Trong OLS có chặn, $\\sum e_i=0$ luôn đúng, nhưng từng phần dư không nhất thiết bằng 0 — SSE chỉ bằng 0 khi các điểm thẳng hàng tuyệt đối."
  ],
  samples: [
    {
      id: "mau-4.1",
      title: "Mẫu 4.1 · Dạng 1 — OLS đơn, phần dư và so sánh SSE",
      source: { file: "gioihan", page: 11, text: "Giới hạn ôn thi · tr. 11" },
      stem: "<p>Để dự đoán $y$ từ $x$, nhóm nghiên cứu thu năm cặp số:</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>x</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr></thead><tbody><tr><th>y</th><td>2</td><td>3</td><td>5</td><td>4</td><td>6</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính trung bình của $x$ và $y$, các tổng $S_{xx}=\\sum(x_i-\\bar{x})^2$, $S_{xy}=\\sum(x_i-\\bar{x})(y_i-\\bar{y})$. Tìm phương trình đường hồi quy bình phương tối thiểu dự đoán $y$ từ $x$, có hệ số chặn.</p>",
          hint: [
            "$\\bar{x}=(1+2+3+4+5)/5=3$; $\\bar{y}=(2+3+5+4+6)/5=4$.",
            "Độ lệch $x-\\bar{x}$: $-2,-1,0,1,2$ → $S_{xx}=4+1+0+1+4=10$.",
            "Độ lệch $y-\\bar{y}$: $-2,-1,1,0,2$ → $S_{xy}=(-2)(-2)+(-1)(-1)+0+0+(2)(2)=9$.",
            "$b_1=S_{xy}/S_{xx}$; $b_0=\\bar{y}-b_1\\bar{x}$."
          ],
          solution: "<p>$\\bar{x}=3$, $\\bar{y}=4$.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>x</th><th>y</th><th>x−x̄</th><th>y−ȳ</th><th>(x−x̄)²</th><th>(x−x̄)(y−ȳ)</th></tr></thead><tbody><tr><td>1</td><td>2</td><td>−2</td><td>−2</td><td>4</td><td>4</td></tr><tr><td>2</td><td>3</td><td>−1</td><td>−1</td><td>1</td><td>1</td></tr><tr><td>3</td><td>5</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>4</td><td>4</td><td>1</td><td>0</td><td>1</td><td>0</td></tr><tr><td>5</td><td>6</td><td>2</td><td>2</td><td>4</td><td>4</td></tr><tr><td><b>Tổng</b></td><td></td><td>0</td><td>0</td><td><b>10</b></td><td><b>9</b></td></tr></tbody></table></div><p>$$b_1=\\frac{S_{xy}}{S_{xx}}=\\frac{9}{10}=0{,}9,\\qquad b_0=\\bar{y}-b_1\\bar{x}=4-0{,}9\\cdot 3=1{,}3.$$</p><p>Đường hồi quy: $$\\boxed{\\hat{y}=1{,}3+0{,}9x}.$$</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính giá trị dự đoán và phần dư (giá trị quan sát trừ giá trị dự đoán) ở $x=3$ và $x=4$. Vẽ phác năm điểm và đường hồi quy, đánh dấu hai phần dư bằng đoạn thẳng đứng tương ứng.</p>",
          hint: [
            "Tại $x=3$: $\\hat{y}=1{,}3+0{,}9\\cdot 3=4$; phần dư $e=5-4$.",
            "Tại $x=4$: $\\hat{y}=1{,}3+0{,}9\\cdot 4=4{,}9$; phần dư $e=4-4{,}9$.",
            "Vẽ 5 điểm (1;2),(2;3),(3;5),(4;4),(5;6) và đường thẳng qua (0;1,3),(5;5,8); đoạn đứng từ điểm lên/xuống đường tại x=3 và x=4."
          ],
          solution: "<p>Tại $x=3$: $\\hat{y}=1{,}3+0{,}9(3)=4$ → phần dư $e = 5-4 = \\mathbf{+1}$ (điểm nằm <i>trên</i> đường).</p><p>Tại $x=4$: $\\hat{y}=1{,}3+0{,}9(4)=4{,}9$ → phần dư $e = 4-4{,}9 = \\mathbf{-0{,}9}$ (điểm nằm <i>dưới</i> đường).</p><p><b>Vẽ phác:</b> trục hoành $x$ (1→5), trục tung $y$ (0→6); đánh dấu 5 điểm và đường thẳng tăng nhẹ đi qua $(0;1{,}3)$ và $(5;5{,}8)$. Tại $x=3$ vẽ đoạn thẳng đứng từ đường ($y=4$) lên điểm ($y=5$) dài 1; tại $x=4$ vẽ đoạn thẳng đứng từ điểm ($y=4$) lên đường ($y=4{,}9$) dài $0{,}9$. Hai đường còn lại: tại $x=1$ điểm dưới đường (2 < 2,2); tại $x=5$ điểm trên đường (6 > 5,8).</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Tính tổng bình phương phần dư của cả năm quan sát đối với từng đường: đường hồi quy ở ý a và đường $y=x+1$. So sánh hai kết quả.</p>",
          hint: [
            "Ở ý a: phần dư lần lượt $x=1..5$ là $-0{,}2; -0{,}1; 1; -0{,}9; 0{,}2$.",
            "Với $y=x+1$: dự đoán $2,3,4,5,6$ → phần dư $0,0,1,-1,0$.",
            "SSE là tổng bình phương các phần dư; đường OLS phải cho SSE nhỏ hơn hoặc bằng."
          ],
          solution: "<p><b>Đường OLS $\\hat{y}=1{,}3+0{,}9x$:</b> phần dư:</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>x</th><th>y</th><th>ŷ</th><th>e = y − ŷ</th><th>e²</th></tr></thead><tbody><tr><td>1</td><td>2</td><td>2,2</td><td>−0,2</td><td>0,04</td></tr><tr><td>2</td><td>3</td><td>3,1</td><td>−0,1</td><td>0,01</td></tr><tr><td>3</td><td>5</td><td>4,0</td><td>1,0</td><td>1,00</td></tr><tr><td>4</td><td>4</td><td>4,9</td><td>−0,9</td><td>0,81</td></tr><tr><td>5</td><td>6</td><td>5,8</td><td>0,2</td><td>0,04</td></tr><tr><td colspan=\"4\"><b>SSE</b></td><td><b>1,90</b></td></tr></tbody></table></div><p><b>Đường $y=x+1$:</b> dự đoán $2;3;4;5;6$ → phần dư $0;0;1;-1;0$ → $\\text{SSE}=0+0+1+1+0=\\mathbf{2}$.</p><p>Vậy $\\text{SSE}_{\\text{OLS}}=1{,}90 < 2=\\text{SSE}_{y=x+1}$: đường OLS cho tổng bình phương phần dư nhỏ nhất trong mọi đường thẳng — đúng tính chất của phương pháp bình phương tối thiểu.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Nếu đổi đơn vị $y$ bằng cách nhân mọi giá trị với 10, đại lượng nào giữ nguyên?</p>",
          options: ["Tổng bình phương phần dư.", "Hệ số góc.", "Hệ số tương quan."],
          answer: 2,
          why: "Nhân $y$ với $k=10$: $r$ là tỷ số có cả $S_{xy}$ và $\\sqrt{S_{yy}}$ (cùng nhân 10) nên $r$ không đổi; hệ số góc và mỗi phần dư nhân 10; SSE nhân $10^2=100$. Chỉ hệ số tương quan giữ nguyên.",
          notes: ["SSE nhân 100 (mỗi e nhân 10, bình phương lên 100).", "Hệ số góc nhân 10.", "Đúng: r bất biến với đổi thang đo tuyến tính dương."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>x</code> và <code>y</code> là các mảng NumPy theo bảng. Biểu thức nào là công thức tổng quát đúng để tính hệ số góc hồi quy bình phương tối thiểu $y$ theo $x$ (có hệ số chặn và $x$ không hằng), không chỉ cho kết quả trùng hợp trên bảng này?</p><pre><code>u = x-x.mean()\nv = y-y.mean()</code></pre>",
          options: [
            "(u*v).sum()/(u*u).sum()",
            "(u*v).sum()/(v*v).sum()",
            "u.mean()*v.mean()",
            "(v*v).sum()/(u*u).sum()"
          ],
          answer: 0,
          why: "Với $u=x-\\bar{x}$, $v=y-\\bar{y}$: $(u*v).sum()=S_{xy}$ và $(u*u).sum()=S_{xx}$ → thương là $S_{xy}/S_{xx}=b_1$. Đây là công thức tổng quát của OLS đơn.",
          notes: ["Đúng: Sxy / Sxx.", "Sai: đây là $S_{xy}/S_{yy}$ = hệ số góc khi hồi quy $x$ theo $y$ (không phải $y$ theo $x$).", "Sai: $\\bar{u}=\\bar{v}=0$ nên biểu thức luôn bằng 0.", "Sai: $S_{yy}/S_{xx}$ không phải hệ số góc (chỉ bằng khi $r=1$ hoặc $-1$)."]
        }
      ]
    },
    {
      id: "mau-4.2",
      title: "Mẫu 4.2 · Dạng 2 — Hồi quy với biến chỉ báo",
      source: { file: "gioihan", page: 11, text: "Giới hạn ôn thi · tr. 11–12" },
      stem: "<p>Bốn cuốn sách có số đo dưới đây. Thể tích $x$ tính theo đơn vị $100\\text{ cm}^3$ và khối lượng $y$ theo đơn vị $100\\text{ g}$. Đặt $D=1$ cho bìa cứng và $D=0$ cho bìa mềm.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Cuốn</th><th>I</th><th>II</th><th>III</th><th>IV</th></tr></thead><tbody><tr><th>x</th><td>1</td><td>3</td><td>1</td><td>3</td></tr><tr><th>y</th><td>2</td><td>4</td><td>3</td><td>9</td></tr><tr><th>Bìa</th><td>Mềm</td><td>Mềm</td><td>Cứng</td><td>Cứng</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Vẽ phác biểu đồ phân tán của bốn cuốn sách (trục hoành $x$, trục tung $y$, ký hiệu phân biệt loại bìa). Với mô hình dự đoán $\\hat{y}=a+bx+cD$, viết phần dư $e_i=y_i-\\hat{y}_i$ của từng cuốn theo $a,b,c$. Phương pháp bình phương tối thiểu chọn $a,b,c$ để $S(a,b,c)=\\sum_i e_i^2$ nhỏ nhất. Cho biết ba điều kiện thu được khi đặt các đạo hàm riêng của $S$ theo $a,b,c$ bằng 0: $\\sum_i e_i=0$, $\\sum_i x_i e_i=0$, $\\sum_i D_i e_i=0$. Thay bốn phần dư vào ba điều kiện này và lập hệ ba phương trình theo $a,b,c$.</p>",
          hint: [
            "Bốn phần dư: $e_1=2-a-b$; $e_2=4-a-3b$; $e_3=3-a-b-c$; $e_4=9-a-3b-c$.",
            "$\\sum e_i=0$ → $18-4a-8b-2c=0$.",
            "$\\sum x_i e_i=0$ → $44-8a-20b-4c=0$.",
            "$\\sum D_i e_i=0$ → $12-2a-4b-2c=0$ (chỉ hai cuốn bìa cứng)."
          ],
          solution: "<p><b>Vẽ phác:</b> trục hoành $x$ (0→3), trục tung $y$ (0→9). Bốn điểm: (1;2) và (3;4) dùng ký hiệu tròn (bìa mềm); (1;3) và (3;9) dùng ký hiệu vuông (bìa cứng); kèm chú giải. Nhìn thấy hai điểm bìa cứng dốc hơn hai điểm bìa mềm.</p><p><b>Phần dư:</b></p><ul><li>I: $e_1 = 2 - (a+b)$</li><li>II: $e_2 = 4 - (a+3b)$</li><li>III: $e_3 = 3 - (a+b+c)$</li><li>IV: $e_4 = 9 - (a+3b+c)$</li></ul><p><b>Ba phương trình chuẩn</b> (từ $\\sum e_i=0$, $\\sum x_i e_i=0$, $\\sum D_i e_i=0$):</p><p>$$\\begin{cases} 4a+8b+2c=18 & (\\sum e_i=0)\\\\ 8a+20b+4c=44 & (\\sum x_ie_i=0)\\\\ 2a+4b+2c=12 & (\\sum D_ie_i=0)\\end{cases}$$</p><p>Chia gọn: $\\;2a+4b+c=9$; $\\;2a+5b+c=11$; $\\;a+2b+c=6$.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Giải hệ ở ý a. Viết phương trình đường dự đoán cho bìa mềm và bìa cứng theo mô hình chung, vẽ cả hai đường lên biểu đồ ở ý a. Diễn giải hệ số của $D$ bằng gam khi so sánh hai cuốn cùng thể tích. Tính phần dư của từng cuốn và tổng bình phương phần dư (SSE).</p>",
          hint: [
            "Trừ phương trình $2a+5b+c=11$ cho $2a+4b+c=9$ → $b=2$.",
            "Thay $b=2$: $2a+c=1$ và $a+c=2$ → $a=-1$, $c=3$.",
            "Bìa mềm ($D=0$): $\\hat{y}=-1+2x$; bìa cứng ($D=1$): $\\hat{y}=2+2x$ — hai đường song song.",
            "Đơn vị $y$ là 100 g → $c=3$ tương ứng 300 g."
          ],
          solution: "<p>Từ hệ: $(2a+5b+c)-(2a+4b+c)=11-9 \\Rightarrow b=2$.</p><p>Thay $b=2$: $2a+c=1$ và $a+c=2$ → trừ nhau $a=-1$, suy ra $c=3$.</p><p><b>Mô hình chung:</b> $$\\boxed{\\hat{y}=-1+2x+3D}.$$</p><ul><li><b>Bìa mềm ($D=0$):</b> $\\hat{y}=-1+2x$.</li><li><b>Bìa cứng ($D=1$):</b> $\\hat{y}=2+2x$.</li></ul><p>Hai đường <b>song song</b>, hệ số góc chung $b=2$: cứ tăng 1 đơn vị $100\\text{ cm}^3$ thì khối lượng dự đoán tăng 2 đơn vị $100\\text{ g}$ (= 200 g) ở cả hai loại bìa.</p><p><b>Diễn giải $c=3$:</b> hai cuốn cùng thể tích, cuốn bìa cứng được dự đoán nặng hơn cuốn bìa mềm $3\\times 100 = \\mathbf{300\\ g}$.</p><p><b>Phần dư</b> (dự đoán $\\hat{y}$: I = 1, II = 5, III = 4, IV = 8):</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Cuốn</th><th>y</th><th>ŷ</th><th>e = y − ŷ</th><th>e²</th></tr></thead><tbody><tr><td>I</td><td>2</td><td>1</td><td>+1</td><td>1</td></tr><tr><td>II</td><td>4</td><td>5</td><td>−1</td><td>1</td></tr><tr><td>III</td><td>3</td><td>4</td><td>−1</td><td>1</td></tr><tr><td>IV</td><td>9</td><td>8</td><td>+1</td><td>1</td></tr><tr><td colspan=\"4\"><b>SSE</b></td><td><b>4</b></td></tr></tbody></table></div><p>Kiểm tra điều kiện chuẩn: $\\sum e_i = 1-1-1+1=0$; $\\sum x_ie_i = 1(1)+3(-1)+1(-1)+3(1)=0$; $\\sum D_ie_i = (-1)+(1)=0$.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Một sinh viên khớp riêng một đường thẳng qua hai điểm của mỗi loại bìa. Tính hệ số góc của từng đường và SSE của cách khớp riêng. So sánh với mô hình chung ở ý b, giải thích ràng buộc đối với hệ số góc trong mô hình chung và vì sao SSE khác nhau.</p>",
          hint: [
            "Bìa mềm qua (1;2) và (3;4): hệ số góc $(4-2)/(3-1)=1$.",
            "Bìa cứng qua (1;3) và (3;9): hệ số góc $(9-3)/(3-1)=3$.",
            "Mỗi đường đi qua đúng hai điểm → phần dư bằng 0 → SSE = 0.",
            "Mô hình chung chỉ có một hệ số góc $b$ cho cả hai nhóm."
          ],
          solution: "<p><b>Khớp riêng từng loại bìa:</b></p><ul><li>Bìa mềm qua $(1;2)$, $(3;4)$: $b_{\\text{mềm}} = \\dfrac{4-2}{3-1} = \\mathbf{1}$, đường $\\hat{y}=1+x$, phần dư $0$.</li><li>Bìa cứng qua $(1;3)$, $(3;9)$: $b_{\\text{cứng}} = \\dfrac{9-3}{3-1} = \\mathbf{3}$, đường $\\hat{y}=3x$, phần dư $0$.</li></ul><p>$$\\text{SSE}_{\\text{riêng}} = 0.$$</p><p><b>So sánh:</b> mô hình chung $\\hat{y}=a+bx+cD$ <b>buộc hai đường song song</b> — cùng một hệ số góc $b=2$ (trung gian giữa 1 và 3). Cách khớp riêng cho phép mỗi loại bìa một hệ số góc (tương ứng thêm tương tác $x\\cdot D$). Vì mô hình chung có ít tham số hơn nên bị ràng buộc, không thể đi qua cả bốn điểm → SSE = 4 > 0.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Nếu đổi sang $D'=1$ cho bìa mềm, phép đổi hệ số nào cho cùng dự đoán?</p>",
          options: [
            "Giữ nguyên cả ba hệ số.",
            "Hệ số chặn thành $a+c$, hệ số của $x$ vẫn là $b$, hệ số của $D'$ thành $-c$.",
            "Đổi dấu cả $b$ và $c$.",
            "Giữ nguyên $a$ và chỉ đổi dấu $c$."
          ],
          answer: 1,
          why: "$D'=1-D \\Rightarrow D=1-D'$. Thay vào: $\\hat{y}=a+bx+c(1-D')=(a+c)+bx-cD'$. Vậy chặn mới $a+c=2$, hệ số $x$ vẫn $b=2$, hệ số $D'$ là $-c=-3$. Kiểm tra: bìa mềm ($D'=1$): $2+2x-3=-1+2x$ ✓; bìa cứng ($D'=0$): $2+2x$ ✓.",
          notes: ["Sai: đổi nhãn $D$ buộc phải đổi chặn và dấu hệ số $D$.", "Đúng: $(a+c)+bx-cD'$.", "Sai: hệ số góc $b$ không đổi theo cách mã hóa nhóm.", "Sai: cần đổi cả chặn ($a\\to a+c$) chứ không chỉ đổi dấu $c$."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Cho ba mảng <code>x</code>, <code>D</code>, <code>y</code> chứa dữ liệu của bốn cuốn sách; <code>a</code>, <code>b</code>, <code>c</code> là các hệ số hồi quy bình phương tối thiểu tìm được ở ý b. Đoạn mã kiểm tra tính chất nào của mô hình hồi quy bình phương tối thiểu?</p><pre><code>e = y - (a + b*x + c*D)\nprint((D*e).sum())</code></pre>",
          options: [
            "Tổng phần dư của các cuốn sách bìa cứng bằng 0.",
            "Mọi sách bìa mềm có phần dư bằng 0.",
            "Tổng bình phương phần dư của cả mẫu bằng 0.",
            "Hai nhóm phải có cùng trung bình khối lượng."
          ],
          answer: 0,
          why: "<code>D*e</code> chỉ giữ phần dư của các cuốn có $D=1$ (bìa cứng), còn sách mềm bị nhân 0. Tổng bằng $e_3+e_4=(-1)+(+1)=0$ — chính là điều kiện chuẩn $\\sum D_i e_i=0$ của OLS. Đây là tính chất tổng phần dư của nhóm bìa cứng bằng 0, không phải từng phần dư bằng 0.",
          notes: ["Đúng: tổng $e_i$ của nhóm $D=1$ bằng 0.", "Không phải: có bìa mềm bị nhân 0, và $e_1=+1\\ne0$.", "SSE = 4 ≠ 0.", "Hai nhóm có trung bình khối lượng khác nhau (mềm 3, cứng 6)."]
        }
      ]
    },
    {
      id: "mau-4.3",
      title: "Mẫu 4.3 · Dạng 3 — Tương quan bằng 0 và quan hệ chữ U",
      source: { file: "gioihan", page: 12, text: "Giới hạn ôn thi · tr. 12–13" },
      stem: "<p>Cho $x$ lần lượt là $-2, -1, 0, 1, 2$ và $y=x^2$.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Lập bảng năm cặp $(x,y)$, vẽ biểu đồ phân tán với $x$ trên trục hoành và $y$ trên trục tung, rồi tính hệ số tương quan Pearson của năm cặp.</p>",
          hint: [
            "Các cặp: $(-2;4),(-1;1),(0;0),(1;1),(2;4)$.",
            "$\\bar{x}=0$, $\\bar{y}=(4+1+0+1+4)/5=2$.",
            "$S_{xy}=\\sum(x_i-0)(y_i-2)=-4+1+0-1+4=0$ → $r=0$.",
            "Biểu đồ là dạng chữ U đối xứng qua trục tung."
          ],
          solution: "<div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>x</th><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td></tr></thead><tbody><tr><th>y = x²</th><td>4</td><td>1</td><td>0</td><td>1</td><td>4</td></tr></tbody></table></div><p><b>Biểu đồ phân tán:</b> năm điểm tạo thành hình chữ U đối xứng: đáy tại $(0;0)$, hai nhánh lên $(\\pm1;1)$, $(\\pm2;4)$.</p><p>$\\bar{x}=0$, $\\bar{y}=2$. Bảng lệch:</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>x</th><th>y</th><th>x−x̄</th><th>y−ȳ</th><th>(x−x̄)(y−ȳ)</th></tr></thead><tbody><tr><td>−2</td><td>4</td><td>−2</td><td>2</td><td>−4</td></tr><tr><td>−1</td><td>1</td><td>−1</td><td>−1</td><td>+1</td></tr><tr><td>0</td><td>0</td><td>0</td><td>−2</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td><td>−1</td><td>−1</td></tr><tr><td>2</td><td>4</td><td>2</td><td>2</td><td>+4</td></tr></tbody></table></div><p>$S_{xy}=-4+1+0-1+4=0$, $S_{xx}=4+1+0+1+4=10$, $S_{yy}=4+1+4+1+4=14$. Do đó</p><p>$$r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}=\\frac{0}{\\sqrt{10\\cdot 14}}=\\boxed{0}.$$</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Dựng đường hồi quy tuyến tính $y$ theo $x$ và tính phần dư ở $x=0$ và $x=2$.</p>",
          hint: [
            "$S_{xy}=0$ → $b_1=0$; $b_0=\\bar{y}=2$ → đường ngang $\\hat{y}=2$.",
            "$x=0$: $e=0-2$; $x=2$: $e=4-2$."
          ],
          solution: "<p>$b_1=S_{xy}/S_{xx}=0$, $b_0=\\bar{y}-b_1\\bar{x}=2$ → đường hồi quy là đường ngang</p><p>$$\\hat{y}=2.$$</p><p>Phần dư:</p><ul><li>Tại $x=0$: $y=0$, $\\hat{y}=2$ → $e=0-2=\\mathbf{-2}$ (điểm dưới đường).</li><li>Tại $x=2$: $y=4$, $\\hat{y}=2$ → $e=4-2=\\mathbf{+2}$ (điểm trên đường).</li></ul><p>Các phần dư ở $x=-2,-1,1$ lần lượt là $+2,-1,-1$, tổng bằng 0.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Chỉ giữ ba cặp có $x\\ge 0$. Dự đoán dấu của hệ số tương quan Pearson trên ba cặp này, rồi tính tổng $S_{xy}$ (sử dụng trung bình của ba cặp) để kiểm tra dự đoán.</p>",
          hint: [
            "Ba cặp: $(0;0),(1;1),(2;4)$; $\\bar{x}=1$, $\\bar{y}=5/3$.",
            "Cả ba điểm đi lên khi $x$ tăng → dự đoán $r>0$.",
            "$S_{xy}=(0-1)(0-5/3)+0+(2-1)(4-5/3)=5/3+7/3=4>0$."
          ],
          solution: "<p>Ba cặp còn lại: $(0;0),(1;1),(2;4)$ với $\\bar{x}=1$, $\\bar{y}=\\frac{0+1+4}{3}=\\frac{5}{3}$.</p><p><b>Dự đoán:</b> trên miền $x\\ge0$, $y=x^2$ tăng theo $x$ → liên hệ tuyến tính dương → $r>0$.</p><p><b>Tính $S_{xy}$:</b></p><p>$$S_{xy}=(0-1)\\left(0-\\frac{5}{3}\\right)+(1-1)\\left(1-\\frac{5}{3}\\right)+(2-1)\\left(4-\\frac{5}{3}\\right)=\\frac{5}{3}+0+\\frac{7}{3}=4>0.$$</p><p>Vậy dự đoán đúng: $S_{xy}=4>0$ → $r>0$. (Cụ thể $S_{xx}=2$, $S_{yy}=\\frac{26}{3}$ → $r=\\frac{4}{\\sqrt{2\\cdot 26/3}}=\\frac{4}{\\sqrt{52/3}}\\approx0{,}961$.)</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Vì sao mô hình tuyến tính toàn mẫu dễ gây hiểu nhầm?</p>",
          options: [
            "Vì tương quan bằng 0 chứng minh hai biến độc lập.",
            "Vì $y$ luôn không đổi.",
            "Vì dạng chữ U có thể cho tương quan tuyến tính bằng 0."
          ],
          answer: 2,
          why: "Toàn mẫu đối xứng: $r=0$ và đường OLS nằm ngang $\\hat{y}=2$, gợi ý 'không có quan hệ'. Nhưng thực tế $y=x^2$ phụ thuộc hoàn toàn vào $x$ theo quan hệ phi tuyến chữ U. $r$ chỉ đo liên hệ tuyến tính, không đo liên hệ phi tuyến; $r=0$ không chứng minh độc lập.",
          notes: ["$r=0$ chỉ nói không có liên hệ tuyến tính; không kéo theo độc lập.", "$y$ thay đổi từ 0 đến 4, không phải hằng số.", "Đúng: dạng chữ U đối xứng cho $S_{xy}=0$ nên $r=0$ dù quan hệ rất chặt."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>x</code> là mảng NumPy chứa năm giá trị $x$ trong đề. Biểu thức này tính đại lượng gì trên năm điểm đã cho?</p><pre><code>np.corrcoef(x, x**2)[0, 1]</code></pre>",
          options: [
            "Tương quan tuyến tính giữa $x$ và $x^2$, bằng 0 do đối xứng.",
            "Độ lớn liên hệ phi tuyến, luôn bằng 1.",
            "Xác suất $x$ độc lập với $x^2$.",
            "Hệ số góc khi hồi quy $x^2$ theo $x^2$."
          ],
          answer: 0,
          why: "<code>np.corrcoef(x, x**2)[0,1]</code> là hệ số tương quan Pearson giữa mảng <code>x</code> và mảng <code>x**2</code> — tức $r$ tuyến tính giữa $x$ và $x^2$. Trên năm điểm đối xứng $-2..2$, $S_{xy}=0$ nên giá trị trả về bằng 0, dù $x^2$ phụ thuộc hoàn toàn vào $x$.",
          notes: ["Đúng: $r(x,x^2)=0$ do tổng tích độ lệch triệt tiêu.", "Sai: <code>corrcoef</code> chỉ đo tuyến tính, không đo phi tuyến (không 'luôn bằng 1').", "Sai: hệ số tương quan không phải xác suất độc lập.", "Sai: không phải hồi quy; hơn nữa hồi quy $x^2$ theo $x^2$ cho hệ số góc 1."]
        }
      ]
    }
  ],
  extras: [
    {
      id: "extra-4.1",
      title: "Luyện thêm 4.1 · Hồi quy ngược bₓ|ᵧ vs bᵧ|ₓ và điểm neo (x̄, ȳ)",
      source: { file: "gk2", page: 9, text: "Đề mẫu 903 · Câu 4 · tr. 9–12" },
      stem: "<p>Một mẫu có hệ số tương quan Pearson $r=0{,}3$, độ lệch chuẩn mẫu $s_X=3$, $s_Y=9$, trung bình $\\bar{x}=10$, $\\bar{y}=50$. Xét hai đường hồi quy OLS có hệ số chặn: $Y$ theo $X$ và $X$ theo $Y$.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Viết công thức hệ số góc của hai đường hồi quy theo $r,s_X,s_Y$; tính $b_{y|x}$ và $b_{x|y}$; viết phương trình hai đường và kiểm tra cả hai đều đi qua $(\\bar{x},\\bar{y})=(10;50)$.</p>",
          hint: [
            "$b_{y|x}=r\\,\\dfrac{s_Y}{s_X}$; $b_{x|y}=r\\,\\dfrac{s_X}{s_Y}$ (chú ý đừng lấy nghịch đảo).",
            "$b_{y|x}=0{,}3\\cdot 9/3 = 0{,}9$; $b_{x|y}=0{,}3\\cdot 3/9=0{,}1$.",
            "Chặn: $b_0=\\bar{y}-b_{y|x}\\bar{x}$ và $a_0=\\bar{x}-b_{x|y}\\bar{y}$.",
            "Thay $x=10$ vào đường thứ nhất và $y=50$ vào đường thứ hai."
          ],
          solution: "<p>$$b_{y|x}=r\\frac{s_Y}{s_X}=0{,}3\\cdot\\frac{9}{3}=\\mathbf{0{,}9},\\qquad b_{x|y}=r\\frac{s_X}{s_Y}=0{,}3\\cdot\\frac{3}{9}=\\mathbf{0{,}1}.$$</p><p><b>$Y$ theo $X$:</b> $\\hat{y}=b_0+0{,}9x$ với $b_0=50-0{,}9\\cdot10=41$ → $\\hat{y}=41+0{,}9x$. Tại $x=10$: $\\hat{y}=50=\\bar{y}$ ✓.</p><p><b>$X$ theo $Y$:</b> $\\hat{x}=a_0+0{,}1y$ với $a_0=10-0{,}1\\cdot50=5$ → $\\hat{x}=5+0{,}1y$. Tại $y=50$: $\\hat{x}=10=\\bar{x}$ ✓.</p><p>Vậy cả hai đường cùng đi qua điểm neo $(\\bar{x},\\bar{y})=(10;50)$ — tính chất chung của mọi đường OLS có hệ số chặn.</p>"
        },
        {
          label: "b", kind: "mc",
          prompt: "<p>Hệ số góc của đường hồi quy $X$ theo $Y$ (có hệ số chặn) bằng bao nhiêu?</p>",
          options: ["0,9", "0,3", "0,1", "1,11"],
          answer: 2,
          why: "$b_{x|y}=r\\,s_X/s_Y=0{,}3\\cdot 3/9=0{,}1$. Lưu ý không phải nghịch đảo $1/0{,}9\\approx1{,}11$ (giá trị đó không đúng), cũng không phải $0{,}9$ (đó là $b_{y|x}$). Tích $0{,}9\\cdot0{,}1=0{,}09=r^2$.",
          notes: ["0,9 là $b_{y|x}$ — nhầm chiều hồi quy.", "0,3 là $r$, không phải hệ số góc.", "Đúng: $r\\,s_X/s_Y=0{,}1$.", "1,11 ≠ 1/0,9 do không phải nghịch đảo."]
        },
        {
          label: "c", kind: "mc",
          prompt: "<p>Tích của hai hệ số góc $b_{y|x}\\cdot b_{x|y}$ bằng đại lượng nào?</p>",
          options: ["$r$", "$r^2$", "$s_Y/s_X$", "1"],
          answer: 1,
          why: "$b_{y|x}\\cdot b_{x|y}=r\\frac{s_Y}{s_X}\\cdot r\\frac{s_X}{s_Y}=r^2=0{,}09$. Vì $|r|\\le1$ nên tích luôn nhỏ hơn hoặc bằng 1; hai hệ số không phải nghịch đảo trừ khi $|r|=1$.",
          notes: ["Sai: $r$ bị bình phương khi nhân.", "Đúng: $r^2=0{,}09$.", "Sai: các $s$ triệt tiêu.", "Chỉ bằng 1 khi $|r|=1$ (mọi điểm thẳng hàng)."]
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Phát biểu nào đúng khi đổi đơn vị $X$ từ cm sang mm (nhân $X$ với 10) và giữ nguyên $Y$?</p>",
          options: [
            "$r$ tăng gấp 10, $b_{y|x}$ không đổi.",
            "$r$ không đổi, $b_{y|x}$ giảm 10 lần và $b_{x|y}$ tăng 10 lần.",
            "$r$ không đổi, $b_{y|x}$ tăng 10 lần và $b_{x|y}$ không đổi.",
            "Cả $r$ và hai hệ số góc đều không đổi."
          ],
          answer: 1,
          why: "$r$ bất biến với đổi thang đo tuyến tính dương. $X'=10X \\Rightarrow s_{X'}=10s_X$. Khi đó $b_{y|x'}=r\\,s_Y/s_{X'}=b_{y|x}/10$ (giảm 10 lần) và $b_{x'|y}=r\\,s_{X'}/s_Y=10\\,b_{x|y}$ (tăng 10 lần).",
          notes: ["Sai: $r$ không đổi.", "Đúng: $b_{y|x}$ chia 10, $b_{x|y}$ nhân 10.", "Sai: nhầm chiều ảnh hưởng của đơn vị $X$.", "Sai: hai hệ số góc phụ thuộc đơn vị."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>x</code>, <code>y</code> là mảng NumPy. Với <code>u = x - x.mean()</code>, <code>v = y - y.mean()</code>, biểu thức nào cho hệ số góc hồi quy $X$ theo $Y$ (có hệ số chặn)?</p>",
          options: [
            "(u*v).sum()/(u*u).sum()",
            "(u*v).sum()/(v*v).sum()",
            "(v*v).sum()/(u*u).sum()",
            "(u*v).sum()/np.sqrt((u*u).sum()*(v*v).sum())"
          ],
          answer: 1,
          why: "Hồi quy $X$ theo $Y$ đảo vai trò biến phụ thuộc và biến giải thích: $b_{x|y}=S_{xy}/S_{yy}=(u*v).sum()/(v*v).sum()$. Phương án A là $b_{y|x}$; D là $r$; C là $S_{yy}/S_{xx}$.",
          notes: ["A là $b_{y|x}=0{,}9$.", "Đúng: $S_{xy}/S_{yy}=0{,}1$.", "C là tỷ số phương sai sai (không phải hệ số góc).", "D là hệ số tương quan $r=0{,}3$."]
        }
      ]
    },
    {
      id: "extra-4.2",
      title: "Luyện thêm 4.2 · Ngoại suy và phần dư (903 Bài 3)",
      source: { file: "gk2", page: 11, text: "Đề mẫu 903 · Bài 3 · tr. 11–12" },
      stem: "<p>Một nghiên cứu ghi năm cặp $(x,y)$: $(1;4),(2;4),(3;5),(4;9),(5;8)$, trong đó $x$ là số giờ tự học và $y$ là điểm kiểm tra. Người ta khớp mô hình hồi quy tuyến tính đơn $\\hat{y}=b_0+b_1x$.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính $\\bar{x}$, $\\bar{y}$, $S_{xx}$, $S_{xy}$, hệ số góc $b_1$ và hệ số chặn $b_0$; viết phương trình hồi quy.</p>",
          hint: [
            "$\\bar{x}=3$, $\\bar{y}=30/5=6$.",
            "$x-\\bar{x}=-2,-1,0,1,2$ → $S_{xx}=10$.",
            "$y-\\bar{y}=-2,-2,-1,3,2$ → $S_{xy}=4+2+0+3+4=13$.",
            "$b_1=13/10=1{,}3$; $b_0=6-1{,}3\\cdot3=2{,}1$."
          ],
          solution: "<p>$\\bar{x}=3$, $\\bar{y}=6$, $S_{xx}=10$.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>x</th><th>y</th><th>x−3</th><th>y−6</th><th>tích</th></tr></thead><tbody><tr><td>1</td><td>4</td><td>−2</td><td>−2</td><td>4</td></tr><tr><td>2</td><td>4</td><td>−1</td><td>−2</td><td>2</td></tr><tr><td>3</td><td>5</td><td>0</td><td>−1</td><td>0</td></tr><tr><td>4</td><td>9</td><td>1</td><td>3</td><td>3</td></tr><tr><td>5</td><td>8</td><td>2</td><td>2</td><td>4</td></tr></tbody></table></div><p>$S_{xy}=13$ →</p><p>$$b_1=\\frac{13}{10}=\\mathbf{1{,}3},\\qquad b_0=\\bar{y}-b_1\\bar{x}=6-1{,}3\\cdot3=\\mathbf{2{,}1}.$$</p><p>$$\\hat{y}=2{,}1+1{,}3x.$$</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính phần dư $y-\\hat{y}$ của sinh viên có $x=1$.</p>",
          hint: ["$\\hat{y}(1)=2{,}1+1{,}3=3{,}4$.", "Phần dư $=4-3{,}4$."],
          solution: "<p>$\\hat{y}(1)=2{,}1+1{,}3\\cdot1=3{,}4$ → phần dư $=4-3{,}4=\\mathbf{+0{,}6}$.</p><p>Quan sát thực tế cao hơn dự đoán 0,6 điểm.</p>"
        },
        {
          label: "c", kind: "mc",
          prompt: "<p>Nhận định sau đúng hay sai? Giải thích: <i>“Dự đoán của mô hình tại $x=20$ đáng tin như tại $x=3$.”</i></p>",
          options: ["Đúng, vì mô hình tuyến tính đúng ở mọi $x$.", "Sai, vì $x=20$ nằm ngoài miền dữ liệu $[1,5]$ nên là ngoại suy."],
          answer: 1,
          why: "Dữ liệu chỉ có $x\\in[1,5]$; $x=3$ là nội suy trong miền quan sát, còn $x=20$ là <b>ngoại suy</b> xa ngoài miền (gấp 4 lần giá trị lớn nhất). Quan hệ tuyến tính có thể không còn đúng ngoài miền này, nên dự đoán tại $x=20$ (bằng $2{,}1+1{,}3\\cdot20=28{,}1$ điểm!) không đáng tin như tại $x=3$.",
          notes: ["Sai: mô hình tuyến tính chỉ được kiểm chứng trong miền dữ liệu.", "Đúng: ngoại suy ngoài $[1,5]$; dự đoán 28,1 điểm vượt thang điểm 10 cho thấy vô lý."]
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Nếu thêm một sinh viên có $x=10$ và $y=10$ (vẫn trong thang điểm 10) vào dữ liệu, điều gì xảy ra với $\\bar{x}$ và đường hồi quy?</p>",
          options: [
            "$\\bar{x}$ tăng và điểm neo $(\\bar{x},\\bar{y})$ dịch sang phải; hệ số góc có thể thay đổi.",
            "$\\bar{x}$ không đổi và đường hồi quy giữ nguyên.",
            "Hệ số tương quan chắc chắn tăng.",
            "Không thể tính lại $b_0$."
          ],
          answer: 0,
          why: "Thêm quan sát $x=10>\\bar{x}\\approx3{,}86$ làm $\\bar{x}$ tăng (tổng $x$ từ 15 lên 25, $n$ từ 5 lên 6 → $\\bar{x}=25/6\\approx4{,}17$). Điểm $(10,10)$ nằm xa đường cũ (dự đoán tại 10 là 15,1 > 10) → có đòn bẩy, kéo đường hồi quy và thay đổi cả $b_0,b_1$; $r$ có thể giảm chứ không chắc tăng.",
          notes: ["Đúng: $\\bar{x}$ tăng, đường hồi quy đổi do điểm mới có đòn bẩy.", "Sai: mọi OLS đều đi qua điểm neo, điểm neo đổi khi $\\bar{x},\\bar{y}$ đổi.", "Sai: điểm mới lệch khỏi xu hướng → $r$ có thể giảm.", "Vẫn tính lại được $b_0=\\bar{y}-b_1\\bar{x}$."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Với <code>x = np.array([1,2,3,4,5])</code>, <code>y = np.array([4,4,5,9,8])</code>, lệnh <code>np.polyfit(x, y, 1)</code> trả về mảng hai phần tử theo thứ tự nào?</p>",
          options: ["[hệ số chặn, hệ số góc] = [2,1; 1,3]", "[hệ số góc, hệ số chặn] = [1,3; 2,1]", "[r, hệ số góc]", "[SSE, R²]"],
          answer: 1,
          why: "<code>np.polyfit(x, y, 1)</code> trả về các hệ số bậc cao trước: mảng <code>[b1, b0]</code> = <code>[1.3, 2.1]</code>, tức <code>1.3*x + 2.1</code>. Thứ tự ngược với ký hiệu $b_0+b_1x$ nên dễ nhầm.",
          notes: ["Sai thứ tự: chặn đứng sau hệ số góc trong <code>polyfit</code>.", "Đúng: <code>[b1, b0] = [1.3, 2.1]</code>.", "<code>polyfit</code> không trả về $r$.", "<code>polyfit</code> chỉ trả về hệ số."]
        }
      ]
    }
  ]
};
