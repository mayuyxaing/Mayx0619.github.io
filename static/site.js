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
  [['Active learning for expensive simulations','面向昂贵仿真的主动学习'],
   ['I work on selecting the next simulation for a Gaussian process surrogate when each evaluation is expensive. In structural reliability, I use prediction uncertainty, distance to the failure boundary and sample coverage to improve estimates of small failure probabilities.','我研究每次仿真成本较高时，如何为高斯过程代理模型选出下一次评估的位置。在结构可靠性分析中，我利用预测不确定性、与失效边界的距离和样本覆盖情况，提高小失效概率的估计精度。']],
  [['Data selection for neural models','神经网络训练数据选择'],
   ['For neural channel estimation, I study which training examples to retain under a fixed budget. I compare selections based on representativeness, difficult channel conditions and redundancy, including tests on propagation conditions absent from training.','在神经网络信道估计中，我研究固定预算下应保留哪些训练样本，比较代表性、困难信道条件和样本冗余等因素，并在训练中未见的传播条件下检验模型表现。']],
  [['Learning from agent interactions','从智能体交互中学习'],
   ['I am interested in whether training on verified error-and-recovery traces helps language-model agents recover from new failures. Executable database tasks provide a setting where recovery can be checked against task outcomes.','我希望研究经过验证的错误与恢复轨迹，能否帮助大语言模型智能体应对新的失败。可执行的数据库任务可以用实际任务结果验证智能体是否成功恢复。']]
];
const awards = [
  ['2025–2026','National Scholarship for Graduate Students','研究生国家奖学金'],
  ['2025','National Second Prize, 22nd Huawei Cup China Graduate Mathematical Contest in Modeling (team leader)','第二十二届“华为杯”中国研究生数学建模竞赛全国二等奖（队长）'],
  ['2025–2026','Outstanding Graduate Student and New Era Youth Pioneer, Xi’an Jiaotong University','西安交通大学优秀研究生、新时代青年先锋'],
  ['2024–2025','Second-Class Academic Scholarship, Xi’an Jiaotong University','西安交通大学二等奖学金'],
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

const intro = '<section class="intro" id="about"><h2>' + t('About me','个人简介') + '</h2><p>' +
  t('I am a master’s student in Applied Statistics at Xi’an Jiaotong University, advised by Professor Liquan Mei. I received my bachelor’s degree in Big Data Management and Application from Harbin Institute of Technology.',
    '我是西安交通大学应用统计专业硕士研究生，导师为梅立泉教授。本科就读于哈尔滨工业大学大数据管理与应用专业。') +
  '</p></section>';
const researchIcons = ['📈','📊','💬'];
const researchSection = section('research','🔬',t('Research interests','研究方向'),'<ul class="research">' + research.map(([label,body],index) => '<li><strong>' + entryIcon(researchIcons[index]) + local(label) + '</strong><br>' + local(body) + '</li>').join('') + '</ul>');
const newsSection = section('news','🔥',t('News','动态'),entries([
  ['2026.11','📄 Our numerical-simulation papers appeared in Applied Mathematics Letters and Communications in Nonlinear Science and Numerical Simulation.','📄 两篇数值模拟合作论文发表于 Applied Mathematics Letters 和 Communications in Nonlinear Science and Numerical Simulation。'],
  ['2026.10','📄 Our gain–diversity active learning paper appeared in Structures.','📄 增益–多样性主动学习论文发表于 Structures。'],
  ['2025–2026','🎉 Received the National Scholarship for Graduate Students.','🎉 获得研究生国家奖学金。']
]));
const archiveLink = link(archive,t('View all publications →','查看全部论文 →'));
const selected = section('selected','📝',t('Selected Publications','精选论文'),papers.slice(0,2).map(paperCard).join('') + '<div class="more">' + archiveLink + '</div>');
const teachingIcons = ['📐','🔢','🧮'];
const teachingSection = section('teaching','🎓',t('Teaching','助教经历'),entries(teaching.map(([en,zh],index) =>
  [t('Term pending','学期待补'),'Teaching Assistant · ' + en + ' · ' + school,'助教 · ' + zh + ' · ' + school,teachingIcons[index]])));
const contact = section('contact','✉️',t('Contact me!','联系我'),'<div class="contact"><p>' +
  t('Feel free to get in touch about active learning, surrogate models, or data selection.','欢迎来信交流主动学习、代理模型或训练数据选择。') +
  '</p><p>' + link('mailto:' + email,email) + '</p></div>');
const interests = [
  ['football','⚽',t('Football','足球'),t('I’ve been a Barça fan for 12 years, and Messi is still my favourite player.','我支持巴萨已经 12 年了，梅西一直是我最喜欢的球员。')],
  ['fitness','🏋️',t('Fitness','健身'),t('I enjoy working out in my spare time.','有空的时候我喜欢去健身。')],
  ['guitar','🎸',t('Guitar','吉他'),t('I also enjoy playing guitar.','闲下来也喜欢弹吉他。')]
];
const hobbiesTitle = t('Beyond the Lab','学术之外');
const hobbies = section('hobbies','☕',hobbiesTitle,
  '<div class="hobby-grid">' + interests.map(([key,icon,label,description]) =>
    '<figure class="hobby-card"><div class="hobby-image" data-photo="' + key + '" data-label="' + label +
    '" aria-hidden="true">' + icon + '</div><figcaption><h3>' + label +
    '</h3><p>' + description + '</p></figcaption></figure>').join('') + '</div>');
const awardIcons = ['🎓','🥈','🌟'];
const content = isHome
  ? intro + researchSection + newsSection + selected + section('awards','🏆',t('Honors and Awards','荣誉与奖励'),entries(awards.map((award,index) => [...award,awardIcons[index]]))) + teachingSection + hobbies + contact
  : '<h1>' + t('All Publications','全部论文') + '</h1><p class="archive-intro">' +
    t('Journal articles, full-text PDFs, and BibTeX citations.','期刊论文、全文 PDF 与 BibTeX 引用。') + '</p>' + papers.map(paperCard).join('');
const education = '<section class="profile-education">' + heading('🎓',t('Education','教育经历')) +
  '<ul><li><strong>' + school + '</strong><span>' + t('MSc · Applied Statistics','硕士 · 应用统计') +
  '</span><span>' + t('2024–2027 (expected)','2024–2027（预计）') + '</span></li><li><strong>' +
  t('Harbin Institute of Technology','哈尔滨工业大学') + '</strong><span>' +
  t('Big Data Management and Application','大数据管理与应用') + '</span><span>2020–2024</span></li></ul></section>';

document.documentElement.lang = t('en','zh-CN');
document.title = t(isHome ? 'Yuxiang Ma · Academic Homepage' : 'Publications · Yuxiang Ma', isHome ? '马玉祥 · 学术主页' : '全部论文 · 马玉祥');
const alternateUrl = (isHome ? 'index.html' : 'publications.html') + (chinese ? '' : '?lang=zh') + location.hash;
const navigation = [[homepage+'#about',t('About','简介')],[homepage+'#research',t('Research','研究')],[homepage+'#news',t('News','动态')],[archive,t('Publications','论文')],[homepage+'#teaching',t('Teaching','助教')],[homepage+'#hobbies',hobbiesTitle],[homepage+'#contact',t('Contact','联系')]];
root.innerHTML = '<header class="top"><div class="wrap"><a class="brand" href="' + homepage + '">' + name +
  '</a><nav aria-label="' + t('Main navigation','主导航') + '">' + navigation.map(([url,label]) => link(url,label)).join('') +
  '<a class="cv" href="' + cv + '" target="_blank" rel="noopener">' + t('CV (PDF) ↗','简历（PDF）↗') + '</a>' +
  '</nav><button class="language" id="language" type="button">' + t('Chinese','English') + '</button></div></header>' +
  '<main class="wrap layout"><aside class="profile"><div class="portrait" id="portrait" aria-hidden="true">YM</div>' +
  '<' + (isHome ? 'h1' : 'p') + ' class="name">' + name + '</' + (isHome ? 'h1' : 'p') + '><p class="affiliation">' +
  t('Master’s student in Applied Statistics','应用统计专业硕士研究生') + '<br>' + school + '</p><div class="profile-links">' +
  link('mailto:' + email,t('Email','邮箱')) + link('https://github.com/mayuyxaing','GitHub',true) +
  link('https://scholar.google.com/citations?user=5vqM9GQAAAAJ',t('Google Scholar','谷歌学术'),true) +
  link('https://orcid.org/0009-0001-3045-608X','ORCID',true) + '</div>' + education + '</aside><div>' + content + '</div></main>';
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
portrait.src = 'assets/portrait.jpg';
for (const frame of document.querySelectorAll('[data-photo]')) {
  const photo = new Image();
  photo.onload = () => {
    photo.alt = frame.dataset.label;
    frame.removeAttribute('aria-hidden');
    frame.replaceChildren(photo);
  };
  photo.src = 'assets/hobbies/' + frame.dataset.photo + '.jpg';
}
