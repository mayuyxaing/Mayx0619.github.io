const root = document.querySelector('#site');
const isHome = document.body.dataset.page === 'home';
const language = new URLSearchParams(location.search).get('lang') === 'zh' ? 'zh' : 'en';
const chinese = language === 'zh';
const t = (en, zh) => chinese ? zh : en;
const query = chinese ? '?lang=zh' : '';
const homepage = 'index.html' + query;
const archive = 'publications.html' + query;
const email = '3124307009@stu.xjtu.edu.cn';
const cv = t('assets/Yuxiang_Ma_CV.pdf','assets/Yuxiang_Ma_CV_ZH.pdf');
const name = t('Yuxiang Ma', '马玉祥');
const school = t('Xi’an Jiaotong University', '西安交通大学');
const papers = [
  {
    key:'Ma2026ALFSM', doi:'10.1016/j.apm.2025.116614', pii:'S0307904X25006882', year:2026, volume:'152', number:'116614',
    title:['Adaptive learning function selection for Kriging-assisted structural reliability analysis','Kriging 辅助结构可靠性分析中的主动学习函数自适应选择'],
    journal:['Applied Mathematical Modelling','《Applied Mathematical Modelling》'],
    names:[['Yuxiang Ma','马玉祥'],'Chunlong Hai','Liquan Mei'], figure:'ALFSM', pdf:'alfsm-paper.pdf',
    caption:['Feedback-based selection among acquisition functions','基于反馈的采集函数选择流程'],
    description:['Uses feedback from completed simulations to update the selection probabilities of six acquisition functions through an EXP3-inspired mechanism.','用已完成仿真的反馈，通过受 EXP3 启发的机制，更新六种采集函数的选择概率。']
  },
  {
    key:'Ma2026SFCA', doi:'10.1016/j.strusafe.2026.102744', pii:'S0167473026000585', year:2026, volume:'123', number:'102744',
    title:['Scale-free and coverage-aware active learning for Kriging-based surrogate assisted structural reliability analysis','面向 Kriging 结构可靠性分析的尺度无关与覆盖感知主动学习'],
    journal:['Structural Safety','《Structural Safety》'],
    names:[['Yuxiang Ma','马玉祥'],'Chunlong Hai','Xiaojing Wei','Liquan Mei'], figure:'SFCA', pdf:'sfca-paper.pdf',
    caption:['Coverage-aware sampling workflow','覆盖感知采样流程'],
    description:['Combines proximity to the limit-state boundary, predictive uncertainty, and local spacing so that new samples cover more of the boundary.','结合极限状态边界距离、预测不确定性和局部样本间距，使新增样本覆盖更多边界区域。']
  },
  {
    key:'Ma2026AGDL', doi:'10.1016/j.istruc.2026.112965', pii:'S2352012426019144', year:2026, volume:'92', number:'112965',
    title:['Adaptive gain-diversity learning for efficient reliability assessment of engineering structures','面向工程结构可靠性评估的自适应增益–多样性学习'],
    journal:['Structures','《Structures》'],
    names:[['Yuxiang Ma','马玉祥'],'Xiaojing Wei','Jiahui Gao','Liquan Mei'], figure:'AGDL', pdf:'agdl-paper.pdf',
    caption:['Gain–diversity sampling workflow','增益–多样性采样流程'],
    description:['Uses a dynamically weighted geometric mean to balance reliability-related information gain against redundancy in new evaluations.','通过动态加权的几何平均，在可靠性相关的信息增益和新样本的冗余程度之间取得平衡。']
  },
  {
    key:'Tang2026CTI', doi:'10.1016/j.cnsns.2026.110466', pii:'S1007570426008208', year:2026, volume:'163', number:'110466',
    title:['An adaptive single-step CTI-Bootstrapping temporal framework for the incompressible Navier-Stokes equations','不可压缩 Navier–Stokes 方程的自适应单步 CTI-Bootstrapping 时间积分框架'],
    journal:['Communications in Nonlinear Science and Numerical Simulation','《Communications in Nonlinear Science and Numerical Simulation》'],
    names:['Henghui Tang',['Yuxiang Ma','马玉祥'],'Chenchen Yang','Liquan Mei'],
    figure:'CTI-Fig6', pdf:'cti-paper.pdf',
    caption:['Fig. 6 · Velocity magnitude and streamlines in the lid-driven cavity benchmark','原论文图 6 · 顶盖驱动方腔的速度大小与流线'],
    description:['An adaptive single-step framework for time integration of incompressible flow.','为不可压缩流动构建自适应单步时间积分框架。']
  },
  {
    key:'Wei2026MHD', doi:'10.1016/j.aml.2026.110059', pii:'S0893965926001904', year:2026, volume:'182', number:'110059',
    title:['An adaptive time-filtered fully decoupled scheme for incompressible MHD equations','不可压缩磁流体力学方程的自适应时间滤波全解耦格式'],
    journal:['Applied Mathematics Letters','《Applied Mathematics Letters》'],
    names:['Xiaojing Wei',['Yuxiang Ma','马玉祥'],'Liquan Mei'],
    figure:'MHD-Fig2', imageExtension:'jpg', pdf:'mhd-paper.pdf',
    caption:['Fig. 2 · Velocity streamlines and magnetic field lines','原论文图 2 · 速度流线与磁场线'],
    description:['Uses a time filter to achieve second-order temporal accuracy within a fully decoupled finite element scheme.','在全解耦有限元格式中引入时间滤波，使时间离散达到二阶精度。']
  }
];

const research = [
  [
    ['Active learning for expensive simulations', '面向昂贵仿真的主动学习'],
    [
      'I develop adaptive acquisition function selection and coverage-aware sampling methods for Kriging-based structural reliability analysis.',
      '我研究基于 Kriging 的结构可靠性分析，主要方法包括自适应采集函数选择（Adaptive Acquisition Function Selection）和覆盖感知采样（Coverage-Aware Sampling）。'
    ]
  ],
  [
    ['Generative video modelling', '视频生成'],
    [
      'I am interested in video diffusion models, especially how to produce coherent motion and preserve temporal consistency across frames.',
      '我关注视频扩散模型（Video Diffusion Models），重点研究生成视频的运动连贯性和帧间一致性。'
    ]
  ],
  [
    ['Learning from agent interactions', '从智能体交互中学习'],
    [
      'I am interested in using execution feedback to select interaction trajectories that help LLM agents recover from errors.',
      '我关注如何利用执行反馈（Execution Feedback）进行交互轨迹选择（Trajectory Selection），提升大语言模型智能体的错误恢复能力。'
    ]
  ]
];
const awards = [
  ['2025 ~ 2026','National Scholarship for Graduate Students','研究生国家奖学金'],
  ['2025 ~ 2026','National Second Prize, 22nd Huawei Cup China Graduate Mathematical Contest in Modeling (team leader)','第二十二届“华为杯”中国研究生数学建模竞赛全国二等奖（队长）'],
  ['2025 ~ 2026','Outstanding Graduate Student and New Era Youth Pioneer, Xi’an Jiaotong University','西安交通大学优秀研究生、新时代青年先锋'],
  ['2024 ~ 2025','Second-Class Academic Scholarship, Xi’an Jiaotong University','西安交通大学二等奖学金'],
  [t('Undergraduate','本科期间'),'People’s Scholarship and Outstanding Student (twice), Harbin Institute of Technology','哈尔滨工业大学人民奖学金、优秀学生（两次）']
];
const teaching = [
  ['Advanced Mathematics','高等数学'],
  ['Linear Algebra','线性代数'],
  ['Numerical Methods','数值方法']
];
const local = pair => t(...pair);
const link = (url, label, external = false) => '<a href="' + url + '"' + (external ? ' target="_blank" rel="noopener"' : '') + '>' + label + '</a>';
const heading = (icon, label) => '<h2><span class="icon" aria-hidden="true">' + icon + '</span>' + label + '</h2>';
const section = (key, icon, title, content) => '<section id="' + key + '">' + heading(icon,title) + content + '</section>';
const entryIcon = icon => icon ? '<span class="entry-icon" aria-hidden="true">' + icon + '</span>' : '';
const entries = list => '<ul class="entries">' + list.map(([date,en,zh,icon]) => '<li><span class="when">' + date + '</span><span>' + entryIcon(icon) + t(en,zh) + '</span></li>').join('') + '</ul>';
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const journalUrl = paper => 'https://www.sciencedirect.com/science/article/pii/' + paper.pii;
function bibtex(paper) {
  const fields = {
    author:paper.names.map(n => Array.isArray(n) ? n[0] : n).join(' and '),
    title:paper.title[0].replace(/Kriging|Navier-Stokes|MHD|CTI/g, name => '{' + name + '}'),
    journal:paper.journal[0], year:String(paper.year), volume:paper.volume, pages:paper.number,
    doi:paper.doi, url:'https://doi.org/' + paper.doi
  };
  return '@article{' + paper.key + ',\n' + Object.entries(fields).map(([key,value]) => '  ' + key + ' = {' + value + '}').join(',\n') + '\n}';
}
function paperCard(paper) {
  const url = journalUrl(paper);
  const label = t('View full-size figure','查看原尺寸配图');
  const image = 'assets/' + paper.figure + '.' + (paper.imageExtension ?? 'png');
  const img = '<a class="figure-link" href="' + image + '" target="_blank" rel="noopener" title="' + label + '"><img loading="lazy" src="' + image + '" alt="' + local(paper.caption) + '"></a>';
  const pdfLink = link('assets/' + paper.pdf,t('PDF ↗','论文 PDF ↗'),true);
  return '<article class="paper"><figure>' + img + '</figure><div><p class="meta">' + local(paper.journal) + ' · ' + paper.year + '</p><h3>' + link(url,local(paper.title),true) + '</h3><p class="authors">' +
    paper.names.map(n => Array.isArray(n) ? '<strong>' + local(n) + '</strong>' : n).join(', ') +
    '</p><p class="summary">' + local(paper.description) + '</p><div class="actions">' +
    pdfLink + link(url,t('Publisher page ↗','期刊原网页 ↗'),true) +
    '<button type="button" class="cite-toggle" aria-expanded="false" aria-controls="cite-' + paper.key + '">' +
    t('BibTeX citation','BibTeX 引用') + '</button></div><pre id="cite-' + paper.key + '" tabindex="0" hidden>' +
    escape(bibtex(paper)) + '</pre></div></article>';
}

const zhang = link('https://www.dl2link.com/', t('Professor Haijun Zhang', '张海军教授'), true);
const mei = link('https://gr.xjtu.edu.cn/web/lqmei/', t('Professor Liquan Mei', '梅立泉教授'), true);
const guo = link('https://gr.xjtu.edu.cn/web/shiminguo/', t('Professor Shimin Guo', '郭士民教授'), true);

const intro = '<section class="intro" id="about"><h2>' +
  t('About me', '个人简介') + '</h2><p>' +
  t(
    'I’m a PhD student in the School of Computer Science and Technology at Harbin Institute of Technology, Shenzhen, where I’m advised by ' + zhang + '. My research focuses on generative AI, particularly image and video generation.',
    '我是哈尔滨工业大学（深圳）计算机科学与技术学院的博士生，师从' + zhang + '。我目前主要研究生成式人工智能，重点关注图像和视频生成。'
  ) +
  '</p><p>' + t("During my master’s studies in Applied Statistics at Xi’an Jiaotong University, I worked on using surrogate models and active learning to reduce the cost of expensive simulations. I’m now particularly interested in how video generation models can produce coherent motion and keep subjects and scenes consistent across frames.", "在西安交通大学攻读应用统计硕士期间，我研究了如何利用代理模型和主动学习降低昂贵仿真的成本。现在，我尤其关注视频生成中的运动连贯性，以及人物和场景如何在不同帧之间保持一致。") + '</p></section>';
const researchIcons = ['📈','📊','💬'];
const researchSection = section('research','🔬',t('Research interests','研究方向'),'<ul class="research">' + research.map(([label,body],index) => '<li><strong>' + entryIcon(researchIcons[index]) + local(label) + '</strong><br>' + local(body) + '</li>').join('') + '</ul>');
const newsSection = section('news', '🔥', t('News', '动态'), entries([
  [
    '2026.09.03',
    '“Adaptive gain-diversity learning for efficient reliability assessment of engineering structures” appeared online in <em>Structures</em>.',
    '“面向工程结构可靠性评估的自适应增益–多样性学习”在 <em>Structures</em> 在线发表。',
    '🎉'
  ],
  [
    '2026.07.10',
    '“An adaptive time-filtered fully decoupled scheme for incompressible MHD equations” appeared online in <em>Applied Mathematics Letters</em>.',
    '“不可压缩磁流体力学方程的自适应时间滤波全解耦格式”在 <em>Applied Mathematics Letters</em> 在线发表。',
    '🎉'
  ],
  [
    '2026.06.29',
    '“Scale-free and coverage-aware active learning for Kriging-based surrogate assisted structural reliability analysis” appeared online in <em>Structural Safety</em>.',
    '“面向 Kriging 结构可靠性分析的尺度无关与覆盖感知主动学习”在 <em>Structural Safety</em> 在线发表。',
    '🎉'
  ],
  [
    '2026.06.26',
    '“An adaptive single-step CTI-Bootstrapping temporal framework for the incompressible Navier-Stokes equations” appeared online in <em>Communications in Nonlinear Science and Numerical Simulation</em>.',
    '“不可压缩 Navier–Stokes 方程的自适应单步 CTI-Bootstrapping 时间积分框架”在 <em>Communications in Nonlinear Science and Numerical Simulation</em> 在线发表。',
    '🎉'
  ],
  [
    '2025.11.17',
    '“Adaptive learning function selection for Kriging-assisted structural reliability analysis” appeared online in <em>Applied Mathematical Modelling</em>.',
    '“Kriging 辅助结构可靠性分析中的主动学习函数自适应选择”在 <em>Applied Mathematical Modelling</em> 在线发表。',
    '🎉'
  ],
  [
    '2025–2026',
    'Received the National Scholarship for Graduate Students.',
    '获得研究生国家奖学金。',
    '🎉'
  ]
]));
const archiveLink = link(archive,t('View all publications →','查看全部论文 →'));
const selected = section('selected','📝',t('Selected Publications','精选论文'),papers.slice(0,2).map(paperCard).join('') + '<div class="more">' + archiveLink + '</div>');
const teachingIcons = ['📐','🔢','🧮'];
const teachingTerms = [
  '2024.09 ~ 2025.06', // 高等数学
  '2025.09 ~ 2026.06', // 线性代数
  '2026.09 ~ 2027.01'  // 数值方法，请确认结束年份
];

const teachingSection = section(
  'teaching',
  '🎓',
  t('Teaching', '助教经历'),
  entries(teaching.map(([en, zh], index) => [
    teachingTerms[index],
    'Teaching Assistant · ' + en + ' · ' + school,
    '助教 · ' + zh + ' · ' + school,
    teachingIcons[index]
  ]))
);
const contact = section('contact','✉️',t('Contact me!','联系我'),'<div class="contact"><p>' +
  t('Feel free to get in touch about active learning, surrogate models, or data selection.','欢迎来信交流主动学习、代理模型或训练数据选择。') +
  '</p><p>' + link('mailto:' + email,email) + '</p></div>');
const interests = [
  ['football','⚽',t('Club','俱乐部'),t('I’ve been a Barça fan for 12 years, and Messi is still my favourite player. Fingers crossed I get to see Barça lift the Champions League trophy in 2027!','看巴萨踢球已经 12 年了，梅西依然是我最喜欢的球员。希望 2027 年能看到巴萨再一次捧起大耳朵杯！')],
  ['fitness','🏋️',t('Fitness','健身'),t('When I’ve got a bit of time to spare, I like to head to the gym and lift a few weights. It’s a good excuse to get away from my desk.','闲着没事就去健身房随便练练，举举铁，顺便给自己找个离开书桌的理由。')],
  ['guitar','🎸',t('Guitar','吉他'),t('I’m a folk singer in my spare time. Give me an acoustic guitar and a quiet evening, and I’ll happily spend it singing my favourite songs.','闲暇时也是个民谣歌手。一把木吉他，一个安静的晚上，弹唱几首喜欢的歌就很开心。')]
];
const hobbiesTitle = t('Beyond the Lab','学术之外');
const hobbies = section('hobbies','☕',hobbiesTitle,
  '<div class="hobby-grid">' + interests.map(([key,icon,label,description]) => {
    const card = '<figure class="hobby-card"><div class="hobby-image" data-photo="' + key + '" data-label="' + label +
    '" aria-hidden="true">' + icon + '</div><figcaption><h3>' + label +
    '</h3><p>' + description + '</p></figcaption></figure>';
    return key === 'football'
      ? '<a href="club.html' + query + '" style="display:grid;color:inherit;text-decoration:none" aria-label="' + t('Club · Barça trophy archive','俱乐部 · 巴萨夺冠相册') + '">' + card + '</a>'
      : card;
  }).join('') + '</div>');
const awardIcons = ['🎓','🥈','🌟'];
const content = isHome
  ? intro + researchSection + newsSection + selected + section('awards','🏆',t('Honors and Awards','荣誉与奖励'),entries(awards.map((award,index) => [...award,awardIcons[index]]))) + teachingSection + hobbies + contact
  : '<h1>' + t('All Publications','全部论文') + '</h1><p class="archive-intro">' +
    t('Journal articles, full-text PDFs, and BibTeX citations.','期刊论文、全文 PDF 与 BibTeX 引用。') + '</p>' + papers.map(paperCard).join('');
const education = '<section class="profile-education">' +
  heading('🎓', t('Education', '教育经历')) +
  '<ul>' +
    '<li><span>' + t('In progress', '在读') + '</span><strong>' +
      t('Harbin Institute of Technology, Shenzhen', '哈尔滨工业大学（深圳）') +
    '</strong><span>' +
      t('PhD · Computer Science and Technology', '博士 · 计算机科学与技术') +
    '</span><span>' + t('Supervisor: ', '导师：') + zhang +
    '</span></li>' +
    '<li><span>2024.09 ~ 2027.06</span><strong>' +
      t('Xi’an Jiaotong University', '西安交通大学') +
    '</strong><span>' +
      t('Master’s · Applied Statistics', '硕士 · 应用统计') +
    '</span><span>' + t('Supervisor: ', '导师：') + mei + '</span><span>' + t('Co-supervisor: ', '联合导师：') + guo + '</span></li>' +
    '<li><span>2020.09 ~ 2024.06</span><strong>' +
      t('Harbin Institute of Technology', '哈尔滨工业大学') +
    '</strong><span>' +
      t('Bachelor’s · Big Data Application', '本科 · 大数据应用') +
    '</span></li>' +
  '</ul></section>';

document.documentElement.lang = t('en','zh-CN');
document.title = t(isHome ? 'Yuxiang Ma · Academic Homepage' : 'Publications · Yuxiang Ma', isHome ? '马玉祥 · 学术主页' : '全部论文 · 马玉祥');
const alternateUrl = (isHome ? 'index.html' : 'publications.html') + (chinese ? '' : '?lang=zh') + location.hash;
const navigation = [[homepage+'#about',t('About','简介')],[homepage+'#research',t('Research','研究')],[homepage+'#news',t('News','动态')],[archive,t('Publications','论文')],[homepage+'#teaching',t('Teaching','助教')],[homepage+'#hobbies',hobbiesTitle],[homepage+'#contact',t('Contact','联系')]];
const profileContacts = [
  ['mailto:' + email, t('Email','邮箱'), 'fa-solid fa-envelope'],
  ['https://github.com/mayuyxaing', 'GitHub', 'fa-brands fa-github'],
  ['https://scholar.google.com/citations?user=5vqM9GQAAAAJ', t('Google Scholar','谷歌学术'), 'fa-brands fa-google-scholar'],
  ['https://orcid.org/0009-0001-3045-608X', 'ORCID', 'fa-brands fa-orcid']
];
const profileLinks = profileContacts.map(([url, label, icon]) => {
  const target = url.startsWith('https:') ? ' target="_blank" rel="noopener"' : '';
  return '<a href="' + url + '" aria-label="' + label + '" title="' + label + '"' + target +
    '><i class="' + icon + '" aria-hidden="true"></i></a>';
}).join('');

root.innerHTML = '<header class="top"><div class="wrap"><a class="brand" href="' + homepage + '">' + name +
  '</a><nav aria-label="' + t('Main navigation','主导航') + '">' + navigation.map(([url,label]) => link(url,label)).join('') +
  '<a class="cv" href="' + cv + '" target="_blank" rel="noopener">' + t('CV (PDF) ↗','简历（PDF）↗') + '</a>' +
  '</nav><button class="language" id="language" type="button">' + t('Chinese','English') + '</button></div></header>' +
  '<main class="wrap layout"><aside class="profile"><div class="portrait" id="portrait" aria-hidden="true">YM</div>' +
  '<' + (isHome ? 'h1' : 'p') + ' class="name">' + name + '</' + (isHome ? 'h1' : 'p') + '><div class="profile-links">' + profileLinks + '</div>' + education + '</aside><div>' + content + '</div></main>';
document.querySelector('#language').addEventListener('click', () => {
  location.href = alternateUrl.split('#')[0] + location.hash;
});
for (const button of root.querySelectorAll('.cite-toggle')) {
  button.addEventListener('click', () => {
    const citation = document.getElementById(button.getAttribute('aria-controls'));
    citation.hidden = !citation.hidden;
    button.setAttribute('aria-expanded', String(!citation.hidden));
  });
}
const portrait = new Image();
portrait.onload = () => {
  const frame = document.querySelector('#portrait');
  portrait.alt = t('Portrait of Yuxiang Ma','马玉祥的个人照片');
  frame.removeAttribute('aria-hidden');
  frame.replaceChildren(portrait);
};
portrait.src = 'images/yuxiang-ma.png';;
for (const frame of document.querySelectorAll('[data-photo]')) {
  const photo = new Image();
  photo.onload = () => {
    photo.alt = frame.dataset.label;
    frame.removeAttribute('aria-hidden');
    frame.replaceChildren(photo);
  };
  photo.src = 'assets/hobbies/' + frame.dataset.photo + '.jpg';
}
