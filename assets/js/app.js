/* FortiBros International — Coming Soon EN/AR Language Engine */
const FB_CS_I18N = {
  en: {
    status: 'Coming Soon',
    h1_a: 'Engineering ',
    h1_b: 'Something Built to Last',
    lead: 'FortiBros International is preparing a new digital experience showcasing our full metal fabrication, architectural works, surface coating, modular structures, and interior contracting capabilities in Jeddah, Saudi Arabia.',
    c1: 'Metal Fabrication & Welding',
    c2: 'Architectural Works',
    c3: 'Surface & Coating',
    c4: 'Modular Structures',
    c5: 'Interior & Finishing',
    prog_lbl: 'Launch Progress',
    prog_val: 'In Preparation',
    part_of_lbl: 'A RiverStone Ventures Company — ',
    part_of_link: 'Visit RiverStone Ventures',
    ft_copy: '© FortiBros International — Jeddah, Saudi Arabia',
    ft_group_rvc: 'RiverStone Ventures',
    ft_group_bb: 'BrandingBross',
    ft_group_df: 'Daim Foods'
  },
  ar: {
    status: 'قريبًا',
    h1_a: 'نستعد لإطلاق ',
    h1_b: 'منصة هندسية متكاملة',
    lead: 'تستعد فورتي بروس العالمية لإطلاق تجربتها الرقمية الجديدة لاستعراض قدراتنا في التصنيع المعدني والأعمال المعمارية والطلاء الصناعي والمنشآت المعيارية والمقاولات الداخلية في جدة.',
    c1: 'التصنيع المعدني واللحام',
    c2: 'الأعمال المعمارية',
    c3: 'المعالجة والطلاء الصناعي',
    c4: 'المنشآت المعيارية',
    c5: 'الأعمال الداخلية والتشطيب',
    prog_lbl: 'حالة الإطلاق',
    prog_val: 'قيد التجهيز',
    part_of_lbl: 'إحدى شركات ريفرستون فينتشرز — ',
    part_of_link: 'زيارة موقع ريفرستون فينتشرز',
    ft_copy: '© فورتي بروس العالمية — جدة، المملكة العربية السعودية',
    ft_group_rvc: 'ريفرستون فينتشرز',
    ft_group_bb: 'براندينج بروس',
    ft_group_df: 'دائم فودز'
  }
};

function setLang(lang) {
  const safe = lang === 'ar' ? 'ar' : 'en';
  localStorage.setItem('fb_cs_lang', safe);
  document.documentElement.lang = safe;
  document.documentElement.dir = safe === 'ar' ? 'rtl' : 'ltr';
  const d = FB_CS_I18N[safe];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (d[k] !== undefined) el.textContent = d[k];
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === safe);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setLang(localStorage.getItem('fb_cs_lang') || 'en');
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
});
