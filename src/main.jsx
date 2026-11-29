import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { loadPublishedMedia, supabase } from './lib/supabase'

const introVideoSrc = ''

const navItems = [
  { id: 'directory', label: 'INDEX' },
  { id: 'profile', label: 'PROFILE' },
  { id: 'internship', label: 'INTERNSHIP' },
  { id: 'campus', label: 'CAMPUS' },
]

const directoryItems = [
  { id: 'profile', title: '个人介绍' },
  { id: 'internship', title: '实习经历' },
  { id: 'campus', title: '校内经历' },
]

const education = [
  { school: '暨南大学', major: '应急管理', meta: '硕士 · 2026.09—2029.06', detail: 'Python 大数据处理与分析、运筹学、系统工程、R 语言数据分析与处理、应急预案编制与演练' },
  { school: '广东海洋大学', major: '土地资源管理', meta: '本科 · 2022.09—2026.06', detail: 'GPA 3.99 / 5.0 · 专业排名 2 / 119 · GIS 软件应用、AutoCAD 绘图、工程项目管理、工程施工与造价、房地产估价与市场营销' },
]

const skillGroups = [
  ['外语能力', 'IELTS 雅思 7.0 · CET-6 六级 558 · CET-4 四级 552'],
  ['软件技能', 'Python · SQL · ArcGIS · AutoCAD · Matlab · R 语言 · 八爪鱼'],
  ['AI 工具', 'Codex · WorkBuddy'],
  ['可视化与创作', 'PS · Ai · Tableau · 秀米 · 可画 · E2 编辑器 · 剪映 · AE'],
]

const awards = [
  '暨南大学第十二届“挑战杯”大学生课外学术科技作品院赛一等奖',
  '第十三届全国大学生 GIS 应用技能大赛全国三等奖',
  '2025 年全国大学生英语竞赛全国二等奖',
  '研究生校级二等奖学金',
  '本科校级二等奖学金（连续 3 年）',
  '本科校级三好学生（连续 3 年）',
]

const internshipGroups = [
  {
    title: '活动策划执行',
    items: [
      { title: 'Niya 一日店长活动', detail: '活动企划 · 首发执行 · SOP 沉淀', summary: '基于门店及商场体量及客群画像确认活动城市、门店和一日店长人选，梳理活动动线与买赠互动机制；统筹供应商、买手及门店运营，完善活动方案、资源清单、现场话术及预案，活动首日 GMV 达 2.4W 元，并同步整合活动全流程 SOP。', stats: [['2.4W', '活动首日 GMV'], ['全流程', '活动企划'], ['SOP', '流程沉淀']], visual: 'sky' },
      { title: '尖货抽选活动', detail: '会员积分 · 数据分析 · 门店分级', summary: '为消耗私域会员积分与提升线下到店销售转化，独立执行尖货购买资格抽选活动；累计参与 2.8W+ 人、累计消耗会员积分 140W+。整理历史抽选活动数据并完成可视化分析，分析结果被商品部门采纳并转化为抽选门店与城市分级清单，进一步推动制定尖货抽选全流程 SOP。', stats: [['2.8W+', '累计参与人次'], ['140W+', '累计消耗积分'], ['全流程', '抽选 SOP']], embed: '/embeds/x11-lottery-flow.html', visual: 'contour' },
    ],
  },
  {
    title: '新品上市与营销',
    items: [
      { title: '布鲁可假面骑士帝骑新品首发', detail: '达人建联 · 内容审核 · 首发协同', summary: '参与活动方案制定、宣发排期规划、门店物料落地协同、供应商沟通及项目复盘；基于各平台 IP 受众分布，扩大垂类达人合作至 40+ 位，梳理男性向内容投放打法，最终实现累计曝光量 90W+、首发双月累计净销额约 60W+ 元。', stats: [['40+', '垂类达人'], ['90W+', '累计曝光'], ['60W+', '首发双月净销额约']], visual: 'orbit' },
      { title: '万代明日方舟渠道上市', detail: '达人投放 · Brief 输出 · 投流优化', summary: '基于目标人群画像、平台趋势及 KOC 内容表现，按潮玩资讯号、探店 Coser、二创达人进行分类投放；完成达人筛选建联、输出达人 Brief 与寄送样品、内容审核及投流优化，最终实现累计展现量 40W+、累计点击量 4W+、发售首月净销额约 45W+ 元。', stats: [['40W+', '累计展现量'], ['4W+', '累计点击量'], ['45W+', '发售首月净销额约']], visual: 'sky' },
    ],
  },
  {
    title: '内容与渠道运营',
    items: [
      { title: '内容运营', detail: '公众号 · 小红书 · 新品宣发', summary: '独立负责 X11 小红书精选号、官方新品推送公众号运营，并联动私域社群、朋友圈及多平台矩阵进行新品宣发；累计发布 150+ 篇长图推文、15+ 篇新品笔记，并根据 IP、商品热度及发售节点优化推送优先级。', stats: [['150+', '长图推文'], ['15+', '新品笔记'], ['多平台', '内容矩阵']], visual: 'contour' },
      { title: '社群 / 用户 / 渠道运营', detail: '私域社群 · POI · 商圈资源', summary: '以提升线下到店转化与放大活动曝光为目标，推进全国 140+ 家门店小红书 POI 认证，协同供应商、门店及商场方落地约 30+ 个明星代言应援大屏点位，覆盖 15+ 个城市商圈。', stats: [['140+', '门店 POI'], ['30+', '大屏点位'], ['15+', '城市商圈']], visual: 'orbit' },
    ],
  },
  {
    title: 'AI 工作流优化',
    items: [{ title: '新品业务工作流梳理', detail: 'Agent · Skill · Mermaid · 人机协作', summary: '以部门业务效率与产能提升为目标，使用企业 Agent 梳理业务工作流，拆解新品上市 40+ 个工作流节点并输出 Mermaid 流程图，制作达人筛选、笔记标题生成等业务 Skill，打通业务链路并推动团队形成可复用的人机协作流程。', stats: [['40+', '工作流节点'], ['Mermaid', '流程图输出'], ['可复用', '业务 Skill']], embed: '/embeds/x11-ai-workflow.html', visual: 'sky' }],
  },
]

const campusGroups = [
  {
    title: '校内实践',
    items: [{ title: '广东海洋大学党委宣传统战部海浪传媒', detail: '校园新媒体团队 · 编辑部委员 · 2022.12—2024.05', summary: '运营校官方公众号、微博、抖音和小红书等平台；编辑发布校官方公众号的日常与原创稿件，推文累计阅读量 10W+。创作选题文案、制图与封面，产出原创选题，其中单篇最高阅读量 3W+；同时参与校园舆情监测、用户沟通与活动策划。', stats: [['10W+', '公众号累计阅读'], ['3W+', '单篇最高阅读'], ['多平台', '内容运营']], visual: 'sky' }],
  },
  {
    title: '科研项目',
    items: [
      { title: '广州城中村改造项目全过程风险传导、演化与阻断机制', detail: '项目负责人 · 2026.09—2026.11 · NVivo / MATLAB / DEMATEL-ISM-MICMAC / NetLogo', summary: '以“风险识别—传导分析—演化模拟—阻断管控”为技术主线，综合运用 NVivo 20、MATLAB、DEMATEL-ISM-MICMAC 与 NetLogo；基于政策文本、文献与实地调研构建风险指标体系，分析城中村改造项目中多风险传导及政府、企业、村民等多主体的风险演化机制，提出关键节点阻断风险的策略。', stats: [['项目负责人', '角色'], ['4 个', '分析工具组'], ['风险阻断', '研究成果']], visual: 'orbit' },
    ],
  },
]

const uploadTargets = [...internshipGroups, ...campusGroups].flatMap((group) => group.items)

function scrollToId(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

function ArrowIcon({ direction = 'right' }) {
  const transform = direction === 'left' ? 'rotate(180 12 12)' : undefined
  return <svg aria-hidden="true" className="icon" viewBox="0 0 24 24" fill="none" style={{ transform }}><path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" /></svg>
}

function FolderIcon() {
  return <svg aria-hidden="true" className="folder-icon" viewBox="0 0 64 52" fill="none"><path d="M4 10.5C4 8.01 6.01 6 8.5 6h17l5.5 6h24.5c2.49 0 4.5 2.01 4.5 4.5v27c0 2.49-2.01 4.5-4.5 4.5h-47C6.01 48 4 45.99 4 43.5v-33Z" fill="currentColor" fillOpacity=".92" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
}

function DeskDecorations() {
  return <div className="desk-decorations" aria-hidden="true"><div className="desk-paper desk-paper--one" /><div className="desk-paper desk-paper--two" /><div className="desk-keyboard"><div className="desk-keyboard__keys">{Array.from({ length: 36 }, (_, index) => <i key={index} />)}</div><div className="desk-keyboard__space" /></div><div className="desk-mouse"><span /></div><div className="desk-cable" /></div>
}

function CursorTrail() {
  return <div className="cursor-trail" aria-hidden="true">{Array.from({ length: 7 }, (_, index) => <i key={index} />)}</div>
}

function IntroVideo({ onEnter }) {
  return <section className="intro-video" aria-label="开场交互视频"><div className="intro-video__visual">{introVideoSrc ? <video autoPlay muted loop playsInline poster="/media/sky-cloud-poster.png" src={introVideoSrc} /> : <img src="/media/sky-cloud-poster.png" alt="蓝天白云抽象动态影像占位封面" />}<div className="intro-video__cloud intro-video__cloud--one" /><div className="intro-video__cloud intro-video__cloud--two" /></div><button className="intro-video__hit-area" onClick={onEnter} aria-label="进入作品集"><span className="intro-video__enter"><ArrowIcon /></span></button></section>
}

function Header({ activeSection, onNavigate }) {
  return <header className="site-header"><button className="brand-mark" onClick={() => onNavigate('directory')} aria-label="回到网站首页">HJH<span>/26</span></button><nav aria-label="主导航">{navItems.map((item) => <button key={item.id} className={activeSection === item.id ? 'is-active' : ''} onClick={() => onNavigate(item.id)} aria-current={activeSection === item.id ? 'page' : undefined}>{item.label}</button>)}</nav></header>
}

function Overview({ onNavigate }) {
  return <section id="directory" className="overview section-anchor" aria-label="目录"><div className="desktop-directory"><div className="desktop-directory__scene"><DeskDecorations /><div className="desktop-directory__screen"><div className="desktop-directory__topbar"><span /><span /><span /><i>HJH /26</i></div><div className="desktop-directory__wallpaper">{directoryItems.map((item) => <button key={item.id} className="desktop-folder" onClick={() => onNavigate(item.id)} aria-label={`打开${item.title}文件夹`}><FolderIcon /><strong>{item.title}</strong></button>)}</div></div><div className="desktop-directory__stand" /><div className="desktop-directory__base" /></div></div></section>
}

function SectionHeader({ title }) {
  return <div className="category-header"><h2>{title}</h2></div>
}

function Profile() {
  return <section id="profile" className="profile section-anchor category-section"><SectionHeader title="个人介绍" /><div className="category-panel"><div className="profile-body"><div className="profile-intro"><h3>黄敬浩</h3><p>研一（29 届） / 应急管理</p><p>活动运营 · 营销投放 · 内容与渠道运营 · AI 工作流</p><p>六个月以上实习经历 · 立即到岗</p></div><div className="profile-column"><h4>教育背景</h4>{education.map((item) => <article className="education-row" key={item.school}><strong>{item.school}</strong><span>{item.major} · {item.meta}</span><p>{item.detail}</p></article>)}</div><div className="profile-column"><h4>个人技能</h4><div className="skill-list">{skillGroups.map(([label, detail]) => <p key={label}><strong>{label}</strong><span>{detail}</span></p>)}</div></div><div className="profile-column profile-column--awards"><h4>荣誉奖项</h4><ul>{awards.map((award) => <li key={award}>{award}</li>)}</ul></div></div></div></section>
}

function DetailVisual({ item, media }) {
  if (media?.public_url && media.type === 'video') return <div className="detail-visual detail-visual--media"><video controls playsInline preload="metadata" poster={media.thumbnail_url || undefined} src={media.public_url} /></div>
  if (media?.public_url && ['image', 'photo'].includes(media.type)) return <div className="detail-visual detail-visual--media"><img src={media.public_url} alt={media.alt || media.title || item.title} /></div>
  if (media?.public_url && media.mime_type?.startsWith('audio/')) return <div className="detail-visual detail-visual--file"><div><strong>{media.title || item.title}</strong><audio controls src={media.public_url} /></div></div>
  if (media?.public_url) return <div className="detail-visual detail-visual--file"><div><strong>{media.title || item.title}</strong><a href={media.public_url} target="_blank" rel="noreferrer">OPEN FILE <ArrowIcon /></a></div></div>
  if (item.embed) return <div className="detail-frame"><iframe src={item.embed} title={`${item.title}交互预览`} loading="lazy" sandbox="allow-scripts" /></div>
  if (item.visual === 'sky') return <div className="detail-visual detail-visual--sky"><img src="/media/sky-cloud-poster.png" alt="蓝天白云视觉占位" /></div>
  return <div className={`detail-visual detail-visual--${item.visual}`} aria-label={`${item.title}视觉占位`}><span>{item.visual === 'contour' ? '01' : '02'}</span></div>
}

function DetailModal({ item, media, onClose }) {
  useEffect(() => { const handleKeyDown = (event) => event.key === 'Escape' && onClose(); document.body.classList.add('modal-open'); window.addEventListener('keydown', handleKeyDown); return () => { document.body.classList.remove('modal-open'); window.removeEventListener('keydown', handleKeyDown) } }, [onClose])
  return <div className="detail-modal" role="dialog" aria-modal="true" aria-label={item.title} onMouseDown={onClose}><div className="detail-modal__sheet" onMouseDown={(event) => event.stopPropagation()}><button className="detail-modal__close" onClick={onClose} aria-label="关闭项目详情">CLOSE <span>×</span></button><div className="detail-modal__grid"><DetailVisual item={item} media={media} /><div className="detail-modal__copy"><p className="detail-modal__type">{item.detail}</p><h3>{item.title}</h3><p>{item.summary}</p><div className="detail-modal__stats">{item.stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>{media?.public_url && <a className="detail-modal__open" href={media.public_url} target="_blank" rel="noreferrer">OPEN MEDIA <ArrowIcon /></a>}{item.embed && !media?.public_url && <a className="detail-modal__open" href={item.embed} target="_blank" rel="noreferrer">OPEN PAGE <ArrowIcon /></a>}</div></div></div></div>
}

function ProjectThumbnail({ item }) {
  return <span className={`project-thumb project-thumb--${item.visual || 'sky'}`} aria-hidden="true"><span className="project-thumb__bar"><i /><i /><i /></span><span className="project-thumb__canvas">{item.visual === 'sky' && <img src="/media/sky-cloud-poster.png" alt="" />}<span className="project-thumb__shape project-thumb__shape--one" /><span className="project-thumb__shape project-thumb__shape--two" /></span></span>
}

function ExperienceGroups({ groups, mediaByTitle }) {
  const [selectedItem, setSelectedItem] = useState(null)
  return <div className="experience-groups">{groups.map((group) => <section className="experience-group" key={group.title}><h3>{group.title}</h3><div className="experience-rows">{group.items.map((item) => <button className="experience-row" key={item.title} onClick={() => setSelectedItem(item)}><ProjectThumbnail item={item} /><span className="experience-row__copy"><span className="experience-row__title">{item.title}</span><span className="experience-row__detail">{item.detail}</span></span><ArrowIcon /></button>)}</div></section>)}{selectedItem && <DetailModal item={selectedItem} media={mediaByTitle?.[selectedItem.title]} onClose={() => setSelectedItem(null)} />}</div>
}

function Internship({ mediaByTitle }) {
  return <section id="internship" className="internship section-anchor category-section"><SectionHeader title="实习经历" /><div className="category-panel"><div className="internship-body"><div className="company-head"><h3>广东快客电子商务有限公司（KK 集团）｜X11 项目</h3><p>活动运营实习生 · 2026.02—2026.09</p></div><ExperienceGroups groups={internshipGroups} mediaByTitle={mediaByTitle} /></div></div></section>
}

function Campus({ mediaByTitle }) {
  return <section id="campus" className="campus section-anchor category-section"><SectionHeader title="校内经历" /><div className="category-panel"><div className="campus-body"><ExperienceGroups groups={campusGroups} mediaByTitle={mediaByTitle} /></div></div></section>
}

function AdminPanel() {
  const [session, setSession] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [targetTitle, setTargetTitle] = useState(uploadTargets[0]?.title || '')
  const [file, setFile] = useState(null)
  const [dragging, setDragging] = useState(false)
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const fileInputRef = useRef(null)

  useEffect(() => {
    if (!supabase) return undefined
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession))
    return () => listener.subscription.unsubscribe()
  }, [])

  async function signIn(event) {
    event.preventDefault()
    if (!supabase) return setStatus('Supabase 配置未加载，请检查 .env.local。')
    setBusy(true)
    setStatus('正在登录…')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setBusy(false)
    setStatus(error ? `登录失败：${error.message}` : '登录成功。')
  }

  async function uploadMedia(event) {
    event.preventDefault()
    if (!supabase || !session?.user || !file) return setStatus('请先选择一个图片或视频文件。')
    setBusy(true)
    setStatus('正在上传…')
    const target = uploadTargets.find((item) => item.title === targetTitle)
    const slug = `portfolio-${targetTitle.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-').replace(/^-|-$/g, '')}`
    const type = file.type.startsWith('video/') ? 'video' : file.type.startsWith('image/') ? 'image' : 'document'
    const storagePath = `${session.user.id}/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`
    const { data: existingProject, error: projectLookupError } = await supabase.from('projects').select('id').eq('slug', slug).maybeSingle()
    if (projectLookupError) return setBusy(false) || setStatus(`读取作品失败：${projectLookupError.message}`)
    let projectId = existingProject?.id
    if (!projectId) {
      const { data: createdProject, error: projectError } = await supabase.from('projects').insert({ slug, title: targetTitle, summary: target?.detail || '', published: true, created_by: session.user.id }).select('id').single()
      if (projectError) return setBusy(false) || setStatus(`创建作品失败：${projectError.message}`)
      projectId = createdProject.id
    }
    const { error: uploadError } = await supabase.storage.from('portfolio-media').upload(storagePath, file, { cacheControl: '3600', upsert: false, contentType: file.type })
    if (uploadError) return setBusy(false) || setStatus(`文件上传失败：${uploadError.message}`)
    const { data: publicData } = supabase.storage.from('portfolio-media').getPublicUrl(storagePath)
    const { error: mediaError } = await supabase.from('media').insert({ project_id: projectId, type, storage_path: storagePath, public_url: publicData.publicUrl, title: targetTitle, alt: targetTitle, mime_type: file.type, file_size: file.size, published: true, created_by: session.user.id })
    setBusy(false)
    if (mediaError) return setStatus(`素材记录失败：${mediaError.message}`)
    setFile(null)
    event.target.reset()
    setStatus('上传成功。刷新公开页面后，打开对应作品即可看到素材。')
  }

  function selectFile(nextFile) {
    if (nextFile) setFile(nextFile)
  }

  function handleDrop(event) {
    event.preventDefault()
    setDragging(false)
    selectFile(event.dataTransfer.files?.[0])
  }

  if (!session) return <main className="admin-page"><div className="admin-sheet"><a className="admin-back" href="/">返回公开作品集</a><div className="admin-kicker">PRIVATE / SUPABASE</div><h1>作品集素材后台</h1><p>这是只给站主本人使用的内部管理页面，不会出现在公开作品集导航中。</p><div className="admin-info"><strong>登录账号从哪里来？</strong><span>这里不能直接注册账号。请使用你在 Supabase 项目“HJH-组合”中，通过 <b>Authentication / 身份验证 → Users / 用户</b> 创建的用户邮箱和密码登录。</span></div><form className="admin-form" onSubmit={signIn}><label>Supabase 用户邮箱<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="你在 Supabase 中创建的邮箱" required /></label><label>Supabase 用户密码<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="对应的登录密码" required /></label><button type="submit" disabled={busy}>{busy ? '正在验证 Supabase 账号…' : '登录素材后台'}</button></form>{status && <p className="admin-status">{status}</p>}<p className="admin-footnote">账号验证由 Supabase Auth 完成；本页面不会显示或保存你的密码。</p></div></main>

  return <main className="admin-page"><div className="admin-sheet admin-sheet--upload"><div className="admin-head"><div><a className="admin-back" href="/">返回公开作品集</a><div className="admin-kicker">PRIVATE / SUPABASE STORAGE</div><h1>作品集素材后台</h1></div><button className="admin-signout" onClick={() => supabase.auth.signOut()}>退出 Supabase 账号</button></div><p>你现在登录的是 Supabase 项目“HJH-组合”的用户账号。上传的文件会保存到该项目的 <b>portfolio-media</b> 存储桶，并把素材信息写入 <b>media</b> 数据表。</p><div className="admin-info admin-info--steps"><strong>上传后会发生什么？</strong><span>① 选择作品归属；② 从你电脑中选择任意素材文件；③ 文件进入 Supabase Storage；④ 浏览器能预览的类型直接展示，其他类型提供打开文件入口。</span></div><form className="admin-form" onSubmit={uploadMedia}><label>素材归属的作品<select value={targetTitle} onChange={(event) => setTargetTitle(event.target.value)}>{uploadTargets.map((item) => <option key={item.title} value={item.title}>{item.title}</option>)}</select></label><div><span className="admin-field-label">从你电脑中选择任意素材文件</span><button type="button" className={`admin-dropzone${dragging ? ' is-dragging' : ''}`} onClick={() => fileInputRef.current?.click()} onDragOver={(event) => { event.preventDefault(); setDragging(true) }} onDragLeave={() => setDragging(false)} onDrop={handleDrop}><span className="admin-dropzone__icon">＋</span><strong>{file ? '更换素材文件' : '拖拽文件到这里，或点击选择'}</strong><small>不限制文件扩展名；图片、视频、音频、PDF、HTML 等均可上传</small>{file && <em>{file.name} · {(file.size / 1024 / 1024).toFixed(2)} MB</em>}</button><input ref={fileInputRef} className="admin-file-input" type="file" onChange={(event) => selectFile(event.target.files?.[0])} required /></div><button type="submit" disabled={busy || !file}>{busy ? '正在上传到 Supabase…' : '上传并发布素材'}</button></form>{status && <p className="admin-status">{status}</p>}<p className="admin-footnote">这个页面不对外展示。公开访客只能读取已发布的素材，不能上传、修改或删除文件。</p></div></main>
}

function App() {
  const [activeSection, setActiveSection] = useState('directory')
  const [introOpen, setIntroOpen] = useState(true)
  const [publishedMedia, setPublishedMedia] = useState([])
  useEffect(() => { const root = document.documentElement; const handlePointerMove = (event) => { root.style.setProperty('--cursor-x', `${event.clientX}px`); root.style.setProperty('--cursor-y', `${event.clientY}px`) }; const handlePointerDown = () => root.classList.add('is-pointer-down'); const handlePointerUp = () => root.classList.remove('is-pointer-down'); window.addEventListener('pointermove', handlePointerMove, { passive: true }); window.addEventListener('pointerdown', handlePointerDown, { passive: true }); window.addEventListener('pointerup', handlePointerUp, { passive: true }); window.addEventListener('pointercancel', handlePointerUp, { passive: true }); return () => { window.removeEventListener('pointermove', handlePointerMove); window.removeEventListener('pointerdown', handlePointerDown); window.removeEventListener('pointerup', handlePointerUp); window.removeEventListener('pointercancel', handlePointerUp) } }, [])
  useEffect(() => { const observer = new IntersectionObserver((entries) => { const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (visible) setActiveSection(visible.target.id) }, { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.65] }); navItems.forEach((item) => { const node = document.getElementById(item.id); if (node) observer.observe(node) }); return () => observer.disconnect() }, [])
  useEffect(() => { let cancelled = false; loadPublishedMedia().then(({ data }) => { if (!cancelled) setPublishedMedia(data) }); return () => { cancelled = true } }, [])
  function navigateTo(id) { scrollToId(id) }
  const mediaByTitle = Object.fromEntries(publishedMedia.filter((item) => item.title).map((item) => [item.title, item]))
  return <><CursorTrail />{introOpen && <IntroVideo onEnter={() => setIntroOpen(false)} />}<Header activeSection={activeSection} onNavigate={navigateTo} /><main><Overview onNavigate={navigateTo} /><Profile /><Internship mediaByTitle={mediaByTitle} /><Campus mediaByTitle={mediaByTitle} /></main><footer><span>HJH / 个人作品集</span><span>© 2026</span></footer></>
}

const rootElement = document.getElementById('root')
if (!window.__portfolioRoot) window.__portfolioRoot = createRoot(rootElement)
const isAdminRoute = window.location.pathname === '/admin' || window.location.hash === '#admin'
window.__portfolioRoot.render(isAdminRoute ? <AdminPanel /> : <App />)

