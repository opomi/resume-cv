import trans from './images/trans.png';
import contact from './images/contact.png';
import educate from './images/educate.png';
import skill from './images/skill.png';
import work from './images/work.png';

let isEn = localStorage.getItem('isEn') || '0';

let pageCn = `<article>
    <div class="language">
    <img src=${trans} alt="">
    English
    </div>
    <section class="bio">
      <h1 class='mid'>丁宁</h1>
      <p class="mid1">
        女 | 27岁 | 前端开发工程师 | 深圳 | 工作经验5年
      </p >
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

        <p>简历地址：<a class='ab' href="https://vouis.github.io/resume-cv/dist/index.html">https://vouis.github.io/resume-cv/dist/index.html</a></p>

        <div class="page">
          <p class="github">
            <span>Github：</span>
            <a class='ab' href="https://github.com/vouis">https://github.com/vouis</a>
          </p>
        </div>
    </section>

    <section class="education">
      <br>
      <h2>
        <img src=${educate} alt="">
        教育经历
      </h2>
      <p>
      <div>
        <h3>汕头大学（2016年~2020年）</h3>
      </div>
      计算机系 本科</p>
        英语能力： CET-6
    </section>

    <section class="skills">
      <br />
      <h2>
        <img src=${skill} alt="">
        技能
      </h2>
      <p>熟练使用 <strong>Cursor、ChatGPT、DeepSeek</strong> 等 AI 工具提升开发效率，了解 AI 应用的基本原理与发展历程，使用过 <strong>MCP</strong> 服务并了解其开发流程</p>
      <p>熟悉 <strong>Tailwind、sass、less</strong> 页面布局，熟练使用 Flex 进行响应式设计，能实现高还原度的视觉稿落地</p>
      <p>熟练使用 <strong>React</strong> 和 <strong>React Native</strong>，包括 Hooks、组件化开发，以及 Ant Design 等 UI 框架</p>
      <p>熟悉 <strong>Node.js</strong> 服务端开发，掌握 Express 和 Fastify 等 Web HTTP 框架；熟悉 NestJS 框架，并具备使用 Prisma、TypeORM 等 ORM 工具操作数据库、优化索引和查询性能的能力</p>
      <p>熟悉 <strong>Jenkins</strong> 自动化部署与 CI/CD 流程配置，掌握 Docker 镜像构建与管理；熟悉 Nginx 反向代理与负载均衡设计，管理前端服务器</p>
      <p>熟悉 <strong>AntV G6</strong> 图可视化，拥有 vue、微信小程序等应用开发经验。具备 <strong>前端 + 服务端 + DevOps</strong> 一体化能力</p>
      <br>
      <br>
    </section>

    <section class="projects">
      <h2>
        <img src=${work} alt="">
        工作经历
      </h2>
      <ol>
        <li>
          <header>
            <h2>唯思电子商务（Akulaku）</h2>
            <br>
          </header>
          <p><strong>2023.04--2025.05</strong></p>
          <h4>工作描述</h4>
          <p>
            负责维护自动化翻译平台（NestJS），在职期间对翻译平台做了一次彻底重构，提升了平台的可维护性与可用性；维护多套金融风控管理系统，基于微前端架构兼容多个风控工程的历史版本共同运行，负责历史功能的渐进式重构升级。
          </p>
          <h4>参与以下项目：</h4>
          <li><em>自动化翻译系统</em></li>
          <p>维护基于 nestjs 开发的翻译系统，接入 google 自动翻译 api，提供一键翻译及管理服务</p>
          <p>重构翻译文案提取模块，用 <strong>AST 语法解析</strong>替换正则表达式，提升翻译文案提取的准确率</p>
          <p>重构原有翻译系统，将原本单项目单部署的系统架构优化为支持多项目共部署，降低部署频率约 70%，并提升资源复用率与系统可维护性</p>
          <p>使用 <strong>monorepo</strong> 项目结构整合前后端应用，实现一键打包与调试</p>
          <p>重构数据存储方案，由本地 SQLite 迁移至线上 MySQL，提升系统并发处理能力与数据一致性</p>
          <p>将原本的手动服务器部署改为 jenkins 自动化部署，并提供 docker 镜像部署，降低部署复杂度</p>
          <p>增加文案操作记录功能，追踪 100% 操作行为，有效提升问题排查效率</p>
          <p><strong>技术栈：react + nestjs + prisma + mysql + jenkins + docker</strong></p>
          <div class="page2"></div>
          <li><em>风控管理系统</em></li>
          <p>负责维护 Akulaku 金融部门的风控管理系统前端，维护风控相关业务如规则流配置、决策引擎、风控审核、风险关系图查询等</p>
          <p>独立支持 6 个风控系统的开发工作，在职期间需求交付质量与速度均良好</p>
          <p>在项目中使用 <strong>Cursor AI</strong> 分析历史代码逻辑并完成多个功能的重构，显著减少重复开发，相关需求上线时间缩短约 30%</p>
          <p>在项目中引入接口请求级缓存机制，并对工程整体请求做梳理，提升历史工程接口请求的复用率 50%+</p>
          <p>基于 <strong>iframe + postMessage</strong> 实现与第三方审核通道的跨域通信，支持多个第三方审核服务（如甜心视频、adu 语音）的无缝集成</p>
          <p><strong>技术栈：react + g6 + antd + monorepo</strong></p>
          <li><em>图数据可视化开发</em></li>
          <p>从零搭建图数据可视化平台，满足多系统集成与交互分析需求</p>
          <p>独立支持 3 个管理系统的可视化查询接入，在职期间需求交付质量与速度均良好</p>
          <p>基于 <strong>G6</strong> 实现节点、边、布局算法的自定义封装</p>
          <p>编写平台适配器，使其可嵌入 Vue 和 React 项目，支持不同技术栈架构集成；平台部署后支撑多个业务部门进行图数据分析，查询效率提升 50%+</p>
          <p><strong>技术栈：react + g6</strong></p>
        </li>

        <li>
          <header>
            <h2>涂鸦智能</h2>
            <br>
          </header>
          <p><strong>2021.07--2022.10</strong></p>
          <h4>工作描述</h4>
          <p>
            基于 <strong>React Native</strong> 和公司自研小程序，研发 iot 移动端信息控制系统，并完美配适安卓端和 ios 端；负责公司 iot 设备移动端页面开发，与安卓、ios、嵌入式、云端进行多端联调。
          </p>
          <h4>参与以下项目：</h4>
          <li><em>双模蓝牙耳机、定位器及 RN 组件整理</em></li>
          <p>研发控制蓝牙耳机和定位器的 RN app 页面</p>
          <p>控制硬件设备，如耳机音量、eq 频率曲线调整、地理位置展示、断链寻回、蓝牙改名、蓝牙配对、重置蓝牙等基础功能</p>
          <p>多版本 UI 并维护，通过 Subtree 管理共同代码</p>
          <p><strong>技术栈：React Native</strong></p>
          <div class="page2"></div>
          <li><em>自研小程序研发</em></li>
          <p>该小程序基于微信小程序基础自研，使用 Taro 框架进行开发</p>
          <p>可对公司旗下所有 iot 设备进行控制的小程序，入口在公司研发 app 最上方</p>
          <p>支持展示设备传感器采集信息，如温度、湿度</p>
          <p>支持设备快捷操控，如开关、灯光颜色、耳机音量</p>
          <p>提供定时控制功能</p>
          <p><strong>技术栈：涂鸦小程序</strong></p>
        </li>

        <li>
          <header>
            <h2>苹果树科技（QTrade债券交易平台）</h2>
            <br>
          </header>
          <p><strong>2020.06--2021.07</strong></p>
          <h4>工作描述</h4>
          <p>
            基于<strong>腾讯企点</strong>互动平台，开发二级债券交易系统。
          </p>
          <h4>参与以下项目：</h4>
          <li><em>债券交易系统维护和前端组件库网页部署</em></li>
          <p>组件库官网页面优化与 Jenkins 构建，使组件库官网可以在开发环境展示，加强前端开发与 UI 的沟通效率</p>
          <p><strong>技术栈：webpack + Jenkins + gatsby + react + ant design 组件</strong></p>
          <li><em>运营活动</em></li>
          <p>开发 H5 抽奖活动页面，并兼容 IE 浏览器，成功推广新功能并为新功能增加日活</p>
          <p><strong>技术栈：vue</strong></p>
        </li>
      </ol>
    </section>

    <br>
    <br>

  </article>`

let pageEn = `<article>
    <div class="language">
    <img src=${trans} alt="">
    中文
    </div>
    <section class="bio">
      <h1 class='mid'>Ding Ning</h1>
      <p class="mid1">
        Female | 27 years | Front-end Engineer | Shenzhen | 5 years experience
      </p >
    </section>

    <section class="contact">
      <br>
      <h2>
        <img src=${contact} alt="">
        Contact
      </h2>
        <p>
          Phone：<a class="ab" href="tel:13267790335">13267790335</a> | WeChat：nding16 | Mail：<a class="ab" href="mailto:16nding@gmail.com">16nding@gmail.com</a>
        </p>

        <p>Resume link：<a class='ab' href="https://vouis.github.io/resume-cv/dist/index.html">https://vouis.github.io/resume-cv/dist/index.html</a></p>

        <div class="page">
          <p class="github">
            <span>Github：</span>
            <a class='ab' href="https://github.com/vouis">https://github.com/vouis</a>
          </p>
        </div>
    </section>

    <section class="education">
      <br>
      <h2>
        <img src=${educate} alt="">
        Education
      </h2>
      <p>
      <div>
        <h3>Shantou University（2016 ~ 2020）</h3>
      </div>
      Computer Science, Bachelor</p>
        English：CET-6
    </section>

    <section class="skills">
      <br />
      <h2>
        <img src=${skill} alt="">
        Skills
      </h2>
      <p>Proficient in using <strong>Cursor, ChatGPT, DeepSeek</strong> and other AI tools to improve development efficiency; understand the principles and evolution of AI applications, have used <strong>MCP</strong> services and understand their development process</p>
      <p>Familiar with <strong>Tailwind, sass, less</strong> page layout, skilled in responsive design with Flex, able to achieve high-fidelity visual implementation</p>
      <p>Proficient with <strong>React</strong> and <strong>React Native</strong>, including Hooks, component-based development, and UI frameworks such as Ant Design</p>
      <p>Familiar with <strong>Node.js</strong> server-side development, master Express and Fastify web HTTP frameworks; familiar with NestJS, and capable of operating databases and optimizing indexes and query performance with Prisma and TypeORM</p>
      <p>Familiar with <strong>Jenkins</strong> automated deployment and CI/CD configuration, master Docker image building and management; familiar with Nginx reverse proxy and load balancing, managing front-end servers</p>
      <p>Familiar with <strong>AntV G6</strong> graph visualization, with vue and WeChat Mini Program experience. Capable of <strong>front-end + server-side + DevOps</strong> integration</p>
      <br>
      <br>
    </section>

    <section class="projects">
      <h2>
        <img src=${work} alt="">
        Work Experience
      </h2>
      <ol>
        <li>
          <header>
            <h2>Vision Electronics Commerce (Akulaku)</h2>
            <br>
          </header>
          <p><strong>2023.04--2025.05</strong></p>
          <h4>Description</h4>
          <p>
            Responsible for maintaining an automated translation platform (NestJS); completely refactored the platform to improve maintainability and usability. Maintained multiple financial risk-control systems based on a micro-frontend architecture, keeping historical versions of several risk-control projects running together and progressively refactoring legacy features.
          </p>
          <h4>Projects:</h4>
          <li><em>Automated Translation System</em></li>
          <p>Maintained the NestJS-based translation system and integrated Google translation API for one-click translation and management services</p>
          <p>Refactored the copy extraction module, replacing regular expressions with <strong>AST parsing</strong> to improve accuracy</p>
          <p>Refactored the system architecture from single-project single-deployment to multi-project shared deployment, reducing deployment frequency by about 70% and improving resource reuse and maintainability</p>
          <p>Integrated front-end and back-end applications with a <strong>monorepo</strong> structure for one-click packaging and debugging</p>
          <p>Migrated data storage from local SQLite to online MySQL, improving concurrency and data consistency</p>
          <p>Replaced manual server deployment with Jenkins automation and Docker image deployment, reducing deployment complexity</p>
          <p>Added copy operation logging to track 100% of operations, improving troubleshooting efficiency</p>
          <p><strong>Stack: react + nestjs + prisma + mysql + jenkins + docker</strong></p>
          <div class="page2"></div>
          <li><em>Risk Control Management System</em></li>
          <p>Maintained the front-end of Akulaku's financial risk-control system, covering rule-flow configuration, decision engine, risk review, and risk relationship graph queries</p>
          <p>Independently supported development of 6 risk-control systems with good delivery quality and speed</p>
          <p>Used <strong>Cursor AI</strong> to analyze legacy code logic and complete multiple refactorings, significantly reducing duplicate work and shortening delivery time by about 30%</p>
          <p>Introduced request-level caching and reviewed overall requests, improving API reuse by 50%+</p>
          <p>Implemented cross-domain communication with third-party review channels via <strong>iframe + postMessage</strong>, seamlessly integrating services such as Tianxin Video and Adu Voice</p>
          <p><strong>Stack: react + g6 + antd + monorepo</strong></p>
          <li><em>Graph Data Visualization</em></li>
          <p>Built a graph data visualization platform from scratch for multi-system integration and interactive analysis</p>
          <p>Independently supported visualization query access for 3 management systems with good delivery quality and speed</p>
          <p>Customized nodes, edges and layout algorithms based on <strong>G6</strong></p>
          <p>Wrote platform adapters embeddable in Vue and React projects; after deployment it supported multiple business units in graph data analysis, improving query efficiency by 50%+</p>
          <p><strong>Stack: react + g6</strong></p>
        </li>

        <li>
          <header>
            <h2>Tuya Smart</h2>
            <br>
          </header>
          <p><strong>2021.07--2022.10</strong></p>
          <h4>Description</h4>
          <p>
            Based on <strong>React Native</strong> and the company's self-developed Mini Program, developed an IoT mobile information control system fully adapted to Android and iOS; responsible for IoT device mobile pages and multi-end joint debugging with Android, iOS, embedded and cloud teams.
          </p>
          <h4>Projects:</h4>
          <li><em>Dual-mode Bluetooth earphones, locator and RN components</em></li>
          <p>Developed RN app pages to control Bluetooth earphones and locators</p>
          <p>Controlled hardware devices: earphone volume, EQ curve adjustment, geographic location, lost-device retrieval, Bluetooth rename/pairing/reset, etc.</p>
          <p>Multiple UI versions maintained with shared code managed via Subtree</p>
          <p><strong>Stack: React Native</strong></p>
          <div class="page2"></div>
          <li><em>Self-developed Mini Program</em></li>
          <p>Based on WeChat Mini Program, self-developed with the Taro framework</p>
          <p>Controls all IoT devices of the company, with entry at the top of the company's R&D app</p>
          <p>Displays sensor data such as temperature and humidity</p>
          <p>Supports quick device control such as switches, light colors and earphone volume</p>
          <p>Provides scheduled control</p>
          <p><strong>Stack: Tuya Mini Program</strong></p>
        </li>

        <li>
          <header>
            <h2>Apple Tree Tech (QTrade Bond Trading Platform)</h2>
            <br>
          </header>
          <p><strong>2020.06--2021.07</strong></p>
          <h4>Description</h4>
          <p>
            Based on the <strong>Tencent QiDian</strong> interactive platform, developed a secondary bond trading system.
          </p>
          <h4>Projects:</h4>
          <li><em>Bond trading system maintenance and front-end component library web deployment</em></li>
          <p>Optimized the component library website and built it with Jenkins so it could be displayed in the development environment, improving communication between front-end and UI</p>
          <p><strong>Stack: webpack + Jenkins + gatsby + react + ant design</strong></p>
          <li><em>Operational activities</em></li>
          <p>Developed H5 lottery pages compatible with IE, successfully promoted new features and increased daily active users</p>
          <p><strong>Stack: vue</strong></p>
        </li>
      </ol>
    </section>

    <br>
    <br>

  </article>`

document.getElementById('app').innerHTML = isEn === '0' ? pageCn : pageEn;

const langBtn = document.querySelector('.language');
if (langBtn) {
  langBtn.addEventListener('click', () => {
    localStorage.setItem('isEn', isEn === '0' ? '1' : '0');
    window.location.reload();
  });
}
