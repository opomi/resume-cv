import contact from './images/contact.png';
import educate from './images/educate.png';
import skill from './images/skill.png';
import work from './images/work.png';

const page = `<article>
    <section class="bio">
      <h1 class='mid'>丁宁</h1>
      <p class="mid1">目标岗位：FDE 效能工程师 | 深圳 | 6 年开发经验</p>
    </section>

    <section class="contact">
      <br>
      <h2>
        <img src=${contact} alt="">
        联系方式
      </h2>
      <p>
        手机：<a class="ab" href="tel:13267790335">13267790335</a> | 微信：nding16 | 邮箱：<a class="ab" href="mailto:16nding@gmail.com">16nding@gmail.com</a>
      </p>
      <p>简历链接：<a class='ab' href="https://opomi.github.io/resume-cv/">https://opomi.github.io/resume-cv/</a></p>
    </section>

    <section class="advantage">
      <br>
      <h2>
        <img src=${skill} alt="">
        核心优势
      </h2>
      <p><strong>6 年开发经验，独立端到端交付：</strong>熟悉 React、TypeScript、Vite、Rspack、Less 及 Chart.js / ECharts 数据可视化，能从需求拆解、方案设计到开发、联调、部署与验收独立推进，习惯以“一人团队”节奏闭环结果。</p>
      <p><strong>AI 原生工作流与 Agent 实战派：</strong>高频使用 Claude Code、Codex、Gemini CLI、Cursor 等 AI 编程与 Agent 工具，具备 Prompt / 上下文设计、多 Agent 协作与工作流自动化落地经验，注重以任务成功率、稳定性和实际效率提升衡量效果。</p>
      <p><strong>复杂信息流转与业务场景翻译：</strong>长期负责 AI 分析类与数据类产品构建，擅长将模糊业务诉求拆解为可执行流程与交互方案，并通过自研工具与自动化脚本提升研发与日常协作效能。</p>
    </section>

    <section class="skills">
      <br>
      <h2>
        <img src=${skill} alt="">
        专业技能
      </h2>
      <p><strong>前端与工程化：</strong>TypeScript、JavaScript、React、Vite、Rspack、Less、Chart.js、ECharts，熟悉组件化架构、流式渲染与工程构建优化。</p>
      <p><strong>AI 应用与工作流：</strong>Prompt 工程、上下文管理、Agent 工作流编排、多模态交互与溯源机制设计，日常重度使用 AI 编程与 Agent 工具进行开发提效。</p>
      <p><strong>后端与协作工具：</strong>了解 / 掌握 Python 与后端接口、数据库及部署调优 <span class="todo">[按实际熟练度核对，如：具备 Python 数据/脚本与接口联调能力]</span>，熟悉 Git 协作与自动化流程集成。</p>
    </section>

    <section class="projects">
      <br>
      <h2>
        <img src=${work} alt="">
        工作经历
      </h2>
      <ol>
        <li>
          <header>
            <h3>唯思电子商务（Akulaku）</h3>
            <span>2023.04 -- 2025.05</span>
          </header>
          <h4>工作描述</h4>
          <p>负责维护自动化翻译平台（NestJS），在职期间对翻译平台做了一次彻底重构，提升了平台的可维护性与可用性；维护多套金融风控管理系统，基于微前端架构兼容多个风控工程的历史版本共同运行，负责历史功能的渐进式重构升级。</p>
          <h4>参与以下项目：</h4>
          <li><em>自动化翻译系统</em></li>
          <p>维护基于 <strong>nestjs</strong> 开发的翻译系统，接入 google 自动翻译 api，提供一键翻译及管理服务</p>
          <p>重构翻译文案提取模块，用 <strong>AST 语法解析</strong>替换正则表达式，提升翻译文案提取的准确率</p>
          <p>重构原有翻译系统，将单项目单部署架构优化为支持<strong>多项目共部署</strong>，降低部署频率约 70%，提升资源复用率与系统可维护性</p>
          <p>使用 <strong>monorepo</strong> 结构整合前后端应用，实现一键打包与调试</p>
          <p>重构数据存储方案，由本地 SQLite 迁移至线上 <strong>MySQL</strong>，提升系统并发处理能力与数据一致性（Prisma ORM）</p>
          <p>将手动服务器部署改为 <strong>Jenkins 自动化部署</strong>，并提供 <strong>Docker</strong> 镜像部署，降低部署复杂度</p>
          <p>增加文案操作记录功能，追踪 100% 操作行为，有效提升问题排查效率</p>
          <p><strong>技术栈：react + nestjs + prisma + mysql + jenkins + docker</strong></p>
          <li><em>风控管理系统</em></li>
          <p>负责维护 Akulaku 金融部门的风控管理系统前端，覆盖规则流配置、决策引擎、风控审核、风险关系图查询等风控业务</p>
          <p>独立支持 <strong>6 个风控系统</strong>的开发工作，在职期间需求交付质量与速度均良好</p>
          <p>使用 <strong>Cursor AI</strong> 分析历史代码逻辑并完成多个功能重构，显著减少重复开发，相关需求上线时间缩短约 30%</p>
          <p>引入<strong>接口请求级缓存机制</strong>并梳理工程整体请求，提升历史工程接口请求复用率 50%+</p>
          <p>基于 <strong>iframe + postMessage</strong> 实现与第三方审核通道的跨域通信，无缝集成甜心视频、adu 语音等多个第三方审核服务</p>
          <p><strong>技术栈：react + g6 + antd + monorepo</strong></p>
          <li><em>图数据可视化开发</em></li>
          <p>从零搭建图数据可视化平台，满足多系统集成与交互分析需求</p>
          <p>独立支持 <strong>3 个管理系统</strong>的可视化查询接入，在职期间需求交付质量与速度均良好</p>
          <p>基于 <strong>G6</strong> 实现节点、边、布局算法的自定义封装</p>
          <p>编写平台适配器，使其可嵌入 Vue 和 React 项目，支持不同技术栈架构集成；平台部署后支撑多个业务部门进行图数据分析，查询效率提升 50%+</p>
          <p><strong>技术栈：react + g6</strong></p>
        </li>

        <li>
          <header>
            <h3>涂鸦智能</h3>
            <span>2021.07 -- 2022.10</span>
          </header>
          <h4>工作描述</h4>
          <p>基于 <strong>React Native</strong> 和公司自研小程序，研发 iot 移动端信息控制系统，并完美配适安卓端和 ios 端；负责公司 iot 设备移动端页面开发，与安卓、ios、嵌入式、云端进行多端联调。</p>
          <h4>参与以下项目：</h4>
          <li><em>双模蓝牙耳机、定位器及 RN 组件整理</em></li>
          <p>研发控制蓝牙耳机和定位器的 RN app 页面</p>
          <p>控制硬件设备，如耳机音量、eq 频率曲线调整、地理位置展示、断链寻回、蓝牙改名、蓝牙配对、重置蓝牙等基础功能</p>
          <p>多版本 UI 并维护，通过 Subtree 管理共同代码</p>
          <p>技术细节：使用双模蓝牙控制 Ble 和 BT 蓝牙识别；公司内部首次通过<strong>串口通信</strong>传输中文字符串给嵌入式，使用 Unicode 编码及十六进制转换</p>
          <p><strong>技术栈：React Native</strong></p>
          <li><em>自研小程序研发</em></li>
          <p>该小程序基于微信小程序基础自研，使用 <strong>Taro</strong> 框架进行开发，是公司首次尝试自研小程序的重点 KPI 实验性项目</p>
          <p>可对公司旗下所有 iot 设备进行控制的小程序，入口在公司研发 app 最上方</p>
          <p>支持展示设备传感器采集信息（温度、湿度等）、设备快捷操控（开关、灯光颜色、耳机音量）及定时控制</p>
          <p>早期接入无成熟模板，承担了大量滚动条、日历等<strong>基础组件开发</strong></p>
          <p><strong>技术栈：涂鸦小程序</strong></p>
        </li>

        <li>
          <header>
            <h3>苹果树科技（QTrade 债券交易平台）</h3>
            <span>2020.06 -- 2021.07</span>
          </header>
          <h4>工作描述</h4>
          <p>基于<strong>腾讯企点</strong>互动平台，开发二级债券交易系统。</p>
          <h4>参与以下项目：</h4>
          <li><em>债券交易系统维护和前端组件库网页部署</em></li>
          <p>组件库官网页面优化与 <strong>Jenkins</strong> 构建，使组件库官网可在开发环境展示，加强前端开发与 UI 的沟通效率</p>
          <p><strong>技术栈：webpack + Jenkins + gatsby + react + ant design 组件</strong></p>
          <li><em>运营活动</em></li>
          <p>开发 H5 抽奖活动页面，并兼容 IE 浏览器，成功推广新功能并为新功能增加日活</p>
          <p><strong>技术栈：vue</strong></p>
        </li>
      </ol>
    </section>

    <section class="projects">
      <br>
      <h2>
        <img src=${work} alt="">
        项目与实践经历
      </h2>
      <ol>
        <li>
          <header>
            <h3>AI Insight / ConsumerLens（AI 分析与洞察产品）</h3>
            <span>核心前端开发</span>
          </header>
          <p><span class="todo">[待补充：合作公司/团队、具体时间]</span></p>
          <h4>场景与痛点</h4>
          <p>面向业务洞察与分析场景，解决复杂信息流转慢、多任务并发展示卡顿以及模型输出“黑盒 / 难溯源”导致的信任与核对成本高问题。</p>
          <h4>方案与落地</h4>
          <p>设计并实现顺序任务调度下的<strong>流式渲染机制</strong>与 <strong>SSE 数据管道</strong>，优化长链路分析结果的增量呈现与交互体验。</p>
          <p>构建 <strong>Markdown / HTML 报告解析</strong>与<strong>证据链溯源组件</strong>，支持多模态文件 / 图片输入，提升分析结论的可核查性与业务可用性。</p>
          <p>配合接入多渠道登录与核心交互链路，保障复杂分析场景下的稳定交付。</p>
          <h4>结果与沉淀</h4>
          <p><span class="todo">[待补充：量化指标，如首屏/流式响应体验提升 X%、核对耗时降低 X% 或线上稳定性指标]</span></p>
          <div class="page2"></div>
        </li>

        <li>
          <header>
            <h3>OpenClaw 工作流集成与研发效能自动化</h3>
            <span>独立搭建与落地</span>
          </header>
          <p><span class="todo">[待补充：具体时间]</span></p>
          <h4>场景与痛点</h4>
          <p>针对日常开发与协作中重复性操作多、分支与合并请求流转繁琐的问题，探索通过 Agent 与消息协同工具打通自动化执行链路。</p>
          <h4>方案与落地</h4>
          <p>部署并配置 <strong>OpenClaw Agent</strong> 实例，结合飞书群聊与本地 Web 看板，实现<strong>自动创建 Git 分支与发起合并请求</strong>等研发效能自动化能力。</p>
          <p>沉淀可复用的 Agent 工作流与交互配置，在多工具协同环境中持续验证任务稳定性与人机反馈闭环。</p>
          <h4>结果与沉淀</h4>
          <p><span class="todo">[待补充：效率提升，如单次分支/MR 准备耗时从 X 分钟降至 X 秒、累计自动化处理 X 类任务]</span></p>
        </li>

        <li>
          <header>
            <h3>dowhatlist（个人 AI 任务优先级与复盘工具）</h3>
            <span>独立设计与开发</span>
          </header>
          <p><span class="todo">[待补充：具体时间]</span></p>
          <h4>场景与痛点</h4>
          <p>面对多线任务并行时容易出现优先级摇摆、时间估算偏差与缺乏复盘沉淀的问题，尝试用 AI 构建个人任务与执行闭环工具。</p>
          <h4>方案与落地</h4>
          <p>基于 <strong>LangChain</strong> 与 <strong>SQL</strong> 搭建任务优先级评估与复盘链路，支持任务价值打分、耗时预估及完成后复盘记录。</p>
          <p>在高频自用中持续迭代提示词与判断规则，使工具真正融入日常任务决策与执行节奏。</p>
          <h4>结果与沉淀</h4>
          <p><span class="todo">[待补充：实际使用周期、核心功能闭环或仓库/演示链接]</span></p>
        </li>
      </ol>
    </section>

    <section class="education">
      <br>
      <h2>
        <img src=${educate} alt="">
        教育背景
      </h2>
      <p><strong>汕头大学</strong> | 计算机系 | 本科 | 2016 - 2020</p>
      <p>英语能力：CET-6</p>
    </section>

    <br>
    <br>
  </article>`;

document.getElementById('app').innerHTML = page;
