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
