// 會考歷屆試題：題本用心測中心公開的官方檔案，本站只放參考答案供對答案。
// 來源：https://cap.rcpet.edu.tw/examination.html（2026-12-25 查詢）
const CAP = {
 "115": [
  [
   "國文",
   "BADADDCCCDBDABAADDABDCBBABBADDCACBCCCACCBB",
   "https://drive.google.com/file/d/1FQtq4_a4GTsTKURdzPhDkKmONKRXtTJ9/view"
  ],
  [
   "英語閱讀",
   "BABCCDCACACADDAADBDCDDBDDCDCAABDCAABBCBBBBC",
   "https://drive.google.com/file/d/1pzRZpkZEBg4x7GNTAIrdfGJCxNSKgok-/view"
  ],
  [
   "數學（選擇題）",
   "CDCBCBACBDABDBCAABDCDCBBD",
   "https://drive.google.com/file/d/1G-grfVw1NldMD3TRG-7Lco-yOuaoTKoK/view"
  ],
  [
   "社會",
   "ADCAADDBACCDCACABBABDCBBABAABABDACCCDDBABDBDCACBDACBBD",
   "https://drive.google.com/file/d/1ITxBlFhNSIbg1u1C7FrU2ODk951wt-RT/view"
  ],
  [
   "自然",
   "ACBBCDBCCACDBCBAAADCDDCDBAACCABBBDCDBCDABDBCDCADDA",
   "https://drive.google.com/file/d/1ZJNPG9Wz3zuI8UkPGUY50URejxxZYmQ8/view"
  ]
 ],
 "114": [
  [
   "國文",
   "DBBBAABCCADCCAAACDADDBDBBABCCDCCDADBCADBDB",
   "https://drive.google.com/file/d/102j8F3hoCvGgMCVP6x6oHN9cCd0R6_Ii/view"
  ],
  [
   "英語閱讀",
   "DDCBDAABDCADDAADBABBBACDCCADCDBDABCCCBCCABA",
   "https://drive.google.com/file/d/1Or0bC16Jn2hA0uAF2zrryHoY46ywIQjK/view"
  ],
  [
   "數學（選擇題）",
   "CBCBCAACAABDACBDDBCADBDDB",
   "https://drive.google.com/file/d/1c2AGC67Bq344EdGSZkO9SZhrY50hHTJx/view"
  ],
  [
   "社會",
   "AABBBCDCCBCDDCCCABDCACADDADBBCABDCBACAADDCBADDDCABDCBD",
   "https://drive.google.com/file/d/1vFl3qctoBXYcCtWbAqKUqhekIMgV6q-m/view"
  ],
  [
   "自然",
   "CBAADABADBCCDCBCACCBDCBABDDBDAABDDAABCCADBDCDDBDCB",
   "https://drive.google.com/file/d/18_lHom7zYhyOoMvxHt4hKJS_CynFOoZ1/view"
  ]
 ],
 "113": [
  [
   "國文",
   "DDBBCDBCBACCCBCDBADACADAADABDCAABDCCBBBCDB",
   "https://drive.google.com/file/d/1Xr5AwMNQipYZblCEbZadyBvLVcT_8XSv/view"
  ],
  [
   "英語閱讀",
   "ACBBDDBDCDCAAACDCDACBDCCBADBBADAABABBCCABBD",
   "https://drive.google.com/file/d/1ZU8SG-4jdV1DGvPzpgzoi_hhRiD4NT3S/view"
  ],
  [
   "數學（選擇題）",
   "AACDBDDCCCACBCBBAABDDABDB",
   "https://drive.google.com/file/d/1MXfrOI_4KyxF6A-2NNd_J_eIuo3Epa46/view"
  ],
  [
   "社會",
   "BABABCDCACCBCDCCACDABCBABCABACDADDBBCDCBADACABDCADBDBC",
   "https://drive.google.com/file/d/1NJYibw-N2mHZP5lL8-rOhirWv_ZFQNiz/view"
  ],
  [
   "自然",
   "BBCCACACADBDDBDBBCBCACACDAABDADDDBCBBDCBDCDABDACCC",
   "https://drive.google.com/file/d/1lO1_3Iq62BmTHR8m29or7I8VtS8qZdDR/view"
  ]
 ]
};
(() => {
  const el = (tag, text) => { const e = document.createElement(tag); if (text) e.textContent = text; return e; };
  const link = (href, text) => { const a = el('a', text); a.href = href; a.target = '_blank'; a.rel = 'noopener'; return a; };
  const $ = id => document.getElementById(id);
  const note = document.querySelector('#detail > p');
  $('back').addEventListener('click', () => { if (note) note.hidden = false; });
  const button = el('button', '📝 會考歷屆題（113～115 年）');
  button.type = 'button'; button.className = 'tool';
  button.onclick = () => {
    $('list').hidden = true; $('detail').hidden = false;
    if (note) note.hidden = true;
    $('name').textContent = '會考歷屆題';
    const box = $('units'); box.textContent = '';
    const source = el('p', '出處：國中教育會考官方網站（臺灣師大心測中心）。打開官方題本作答，在這裡點答案對分。不含寫作、英語聽力和數學非選擇題。 ');
    source.append(link('https://cap.rcpet.edu.tw/examination.html', '官方歷屆試題頁'));
    box.append(source);
    for (const year of Object.keys(CAP).sort().reverse()){
      box.append(el('h3', `${year} 年國中教育會考`));
      for (const [subject, answers, url] of CAP[year]){
        const d = el('details'); d.append(el('summary', `${subject}（${answers.length} 題）`));
        d.ontoggle = () => {
          if (!d.open || d.dataset.ready) return;
          d.dataset.ready = 1;
          d.append(link(url, `打開 ${year} 年${subject}官方題本`));
          Quiz.unit(d, `國中/會考/${year} 年/${subject}`, [...answers].map((a, i) =>
            [`第 ${i + 1} 題`, [a, ...'ABCD'.replace(a, '')].join(' || ')]), []);
        };
        box.append(d);
      }
    }
    scrollTo(0, 0);
  };
  $('subjects').after(button);
})();
