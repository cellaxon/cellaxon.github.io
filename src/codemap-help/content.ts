import type { HavenHelpImage, HavenHelpLanguage, HavenHelpPageContent } from "../haven-help/content";

// Source: the extension's README and the help and settings in its side bar. The screenshots show the
// 0.3.1 package with a small fictional project, sample-shop. What is filled in there was added by
// Claude Code, started with the button. The same project looks the same in 0.3.3.
const REVIEWED = "cellaxon-code-map 0.3.3";

function evidence(...sources: string[]) {
  return { sourceRefs: sources, lastReviewedRevision: REVIEWED };
}

function shot(language: HavenHelpLanguage, name: string, alt: string, caption?: string): HavenHelpImage {
  return { src: `/assets/products/code-map/${name}-${language}.png`, alt, width: 1600, height: 1000, caption };
}

const en: HavenHelpPageContent = {
  language: "en",
  meta: {
    homeLabel: "CELLAXON home",
    languageLabel: "Language",
    skipLabel: "Skip to help content",
    tocLabel: "On this page",
    tocTitle: "Help topics",
    contactLabel: "Contact Code Map support",
    zoomLabel: "Enlarge image",
    closeLabel: "Close",
  },
  hero: {
    id: "hero",
    status: "Preview available",
    title: "CELLAXON Code Map help",
    lead: "CELLAXON Code Map is a VS Code extension for Java Spring projects. Pick an API and see the code it runs through, from the controller to the SQL.",
    note: "Install it from the VS Code Marketplace or Open VSX. The screenshots on this page use a small fictional project, so you'll see your own APIs instead.",
    mediaAlt: "Code Map in VS Code, with the list of APIs on the left and the path of POST /api/orders from controller to SQL on the right",
    ...evidence("README.md#cellaxon-code-map"),
  },
  boundary: {
    id: "product-boundary",
    footerLine: "CELLAXON Code Map is developed independently by CELLAXON.",
    ...evidence("README.md#cellaxon-code-map"),
  },
  sections: [
    {
      id: "overview",
      status: "published",
      label: "Overview",
      title: "Follow an API down to its SQL",
      blocks: [
        { id: "summary", type: "paragraph", text: "Code Map reads your source and draws the path of each API: controller, service, MyBatis mapper or Spring Data repository, and the SQL statement, entity, or DTO behind it. Select any step to open its code. It also works the other way around: pick a mapper, SQL statement, or table to see which APIs use it before you change it. Scheduled jobs and message listeners are in the same list as the APIs." },
        {
          id: "support",
          type: "table",
          columns: ["Area", "What Code Map follows"],
          rows: [
            ["API endpoints", "Spring MVC and WebFlux annotations in Java controllers, such as @GetMapping, including paths written with constants"],
            ["Scheduled jobs", "Methods with @Scheduled"],
            ["Message listeners", "@KafkaListener, @RabbitListener, @JmsListener, @SqsListener, and @PulsarListener"],
            ["Application events", "publishEvent to @EventListener, @TransactionalEventListener, and ApplicationListener"],
            ["Calls", "Injected beans and the classes that implement them"],
            ["Data access", "MyBatis XML and annotations, MyBatis-Plus, Spring Data repositories, JdbcTemplate, and EntityManager"],
            ["Tables", "Table names in SQL and JPQL, the tables of entities, and tables that JPA changes along with them. Columns aren't tracked."],
            ["Not on its own", "Filters, aspects, GraphQL resolvers, functional routes, Quartz jobs, and events published by a library. You can have a coding agent add these; see Fill in gaps."],
            ["Not supported", "Kotlin and Groovy source, and frameworks other than Spring"],
          ],
        },
        { id: "static", type: "note", title: "The map can be incomplete", text: "Code Map doesn't build or run your project, so it can't always tell which code will run. It shows you where: uncertain connections are drawn as dashed lines, and the Gaps tab lists what it couldn't follow." },
      ],
      ...evidence("README.md#use"),
    },
    {
      id: "getting-started",
      status: "published",
      label: "Getting started",
      title: "Requirements and installation",
      blocks: [
        {
          id: "requirements",
          type: "facts",
          items: [
            { id: "vscode", title: "VS Code 1.101 or later", body: "The desktop version of VS Code." },
            { id: "project", title: "A Java Spring project", body: "Open a folder that contains a Maven or Gradle project. You don't need to build it first." },
            { id: "agent", title: "A coding agent (optional)", body: "Only needed to fill in gaps, or to let an agent look things up in the map." },
          ],
        },
        { id: "platforms", type: "note", title: "Tested platforms", text: "This preview has been tested on Windows. macOS, Linux, WSL, Remote SSH, and Dev Containers haven't been fully tested yet." },
        {
          id: "install",
          type: "steps",
          title: "Install and open the map",
          items: [
            { id: "install", title: "Install the extension", body: "In the Extensions view, search for “CELLAXON Code Map” and select Install." },
            { id: "open", title: "Open your project", body: "Open the project folder, then select the Code Map icon in the Activity Bar. Analysis starts in the background and shows how many files have been read." },
            { id: "pick", title: "Pick an API", body: "Select an API in the list. Its path opens in a tab." },
          ],
        },
      ],
      ...evidence("package.json#engines", "README.md#use"),
    },
    {
      id: "map",
      status: "published",
      label: "Read the map",
      title: "Read the map",
      blocks: [
        { id: "summary", type: "paragraph", text: "The path starts at the endpoint and runs from left to right, or from top to bottom if it would be too wide to fit. The details show the file and line of the selected step, the data it reaches, the types it passes, and every API that uses it." },
        { id: "screenshot", type: "image", ...shot("en", "overview", "The path of POST /api/orders: OrderController, OrderServiceImpl, the order and stock mappers, and their SQL statements, with the details below.", "The path of POST /api/orders in the sample project.") },
        {
          id: "lines",
          type: "table",
          columns: ["Line", "Meaning"],
          rows: [
            ["Solid", "Found in the code"],
            ["Dashed", "Uncertain, for example because an interface has several implementations and the code doesn't settle which one Spring uses"],
            ["Thick", "Added by an agent or a person"],
            ["Dotted", "Request or response type"],
            ["Labeled “event”", "Goes from the code that publishes an event to a method that listens for it"],
          ],
        },
        {
          id: "actions",
          type: "facts",
          items: [
            { id: "open", title: "Open the code", body: "Select a step to open its file beside the map, at the right line. To use IntelliJ IDEA instead, see Settings." },
            { id: "direction", title: "Change direction", body: "The arrow button at the lower right switches between left to right and top to bottom. After that, the map keeps the direction you chose." },
            { id: "filters", title: "Narrow down the list", body: "Writes shows only APIs that change data. Uncertain shows only APIs with a connection to double-check." },
            { id: "refresh", title: "Automatic updates", body: "The map updates a few seconds after you save. Use Analyse Again at the top of the sidebar if you ever need to start over." },
            { id: "keys", title: "Keyboard", body: "Press / to search, the arrow keys to move through the list or along the path, and Enter to open the code." },
          ],
        },
        { id: "code", type: "image", ...shot("en", "code", "The map on the left and OrderController.java open on the right at the selected method.", "Code opens beside the map.") },
        { id: "event", type: "image", ...shot("en", "event", "The path of POST /api/orders/{orderId}/ship. A line labeled event leads from OrderServiceImpl.ship to OrderShippedListener.onShipped, and on to the SQL that updates orders.", "The service publishes an event, and the path continues in its listener.") },
      ],
      ...evidence("side bar help: help.start, help.lines, help.keys"),
    },
    {
      id: "find",
      status: "published",
      label: "Find what uses your code",
      title: "Find which APIs use your code",
      blocks: [
        { id: "summary", type: "paragraph", text: "Before you change a query, a service method, or a table, check which APIs would be affected. For changes you have already made, see Check your changes." },
        {
          id: "ways",
          type: "facts",
          items: [
            { id: "search", title: "By name", body: "Type part of a class, mapper, or SQL name in the search box, then pick a result. The details list the APIs that use it." },
            { id: "table", title: "By table", body: "Type a table name and pick the result marked Table. The details list the APIs that write to it, those that only read it, and the SQL they use." },
            { id: "cursor", title: "From the cursor", body: "The method at the cursor in a Java file appears above the list. Select it to see its path, or the APIs that pass through it." },
            { id: "menu", title: "From the editor", body: "Right-click a method and choose Show in Code Map." },
          ],
        },
        { id: "search-image", type: "image", ...shot("en", "search", "Search results for selectOrder, with the APIs that use the mapper method listed in the details.", "Three APIs use this mapper method.") },
        { id: "table-image", type: "image", ...shot("en", "table", "The orders table in the details, with the APIs that write to it, the APIs that only read it, and the SQL statements that use it.", "Three APIs and a scheduled job write to the orders table, and two APIs only read it.") },
        { id: "menu-image", type: "image", ...shot("en", "context-menu", "The editor's context menu on a Java method, with Show in Code Map at the top.", "Show in Code Map in the editor's context menu.") },
        { id: "table-relation", type: "paragraph", text: "Saving or deleting a JPA entity can change other tables too, through a cascade, a join table, or an element collection. Those tables are marked “through a relation”." },
        { id: "table-limits", type: "note", title: "What table search can miss", text: "A table name that is put together while the program runs is marked as uncertain. For MyBatis-Plus, a table prefix set in the configuration isn't added to the name, and tables joined in a wrapper aren't found. For JPA, changes saved without a call to save aren't found." },
      ],
      ...evidence("side bar help: help.cursor", "README.md#use"),
    },
    {
      id: "changes",
      status: "published",
      label: "Check your changes",
      title: "See which APIs your changes affect",
      blocks: [
        { id: "summary", type: "paragraph", text: "The Changes tab compares your files with an earlier version and lists the APIs whose paths run through the changed code. Check it before you commit or open a pull request to see what to test." },
        { id: "map-image", type: "image", ...shot("en", "changes", "The Changes tab lists four affected APIs, the changed code, and one file that is not followed. On the map, StockService.reserve and the selectOrder statement are outlined in yellow.", "Two changed steps on the path of POST /api/orders.") },
        {
          id: "parts",
          type: "facts",
          items: [
            { id: "compare", title: "Choose what to compare with", body: "Not committed yet compares with the last commit. Pick a branch, such as main, to see everything since your work left it." },
            { id: "apis", title: "Affected APIs", body: "Each API shows the changed code behind it. Select one to see its path, with the changed steps outlined in yellow. APIs that are new, moved, or removed are marked." },
            { id: "code", title: "Changed code", body: "Methods, SQL statements, result maps, and data types that differ. Comments and formatting don’t count." },
            { id: "others", title: "Not followed", body: "Changed files that Code Map doesn’t read, such as pom.xml or application.yml. Check yourself what they affect." },
          ],
        },
        { id: "limits", type: "note", title: "What it needs, and what it can miss", text: "The project has to be in a Git repository, Git has to be installed, and you have to trust the folder. A changed constant is followed only within its own class. Changes to filters, interceptors, and @ControllerAdvice classes are listed as changed code but aren’t linked to APIs." },
      ],
      ...evidence("README.md#see-what-your-changes-affect", "side bar help: help.changes"),
    },
    {
      id: "gaps",
      status: "published",
      label: "Fill in gaps",
      title: "Fill in gaps with a coding agent",
      blocks: [
        { id: "summary", type: "paragraph", text: "Some code runs without anything in the source calling it directly, such as a filter or a Quartz job. The Gaps tab lists these methods along with uncertain connections and files that couldn't be read. A coding agent can read the code and add what's missing." },
        { id: "before", type: "image", ...shot("en", "gaps", "The Gaps tab before anything is filled in, with a short explanation, the Fill in with an agent button, and the open gaps.", "Before: three open gaps.") },
        {
          id: "steps",
          type: "steps",
          title: "Fill in and check",
          items: [
            { id: "start", title: "Select Fill in with an agent", body: "Choose Claude Code to run it in a terminal (offered if it's installed), or the VS Code chat, which needs an agent such as GitHub Copilot. You can also copy the instructions for another agent that is connected to the map. The first time you run Claude Code in a folder, it asks whether you trust the folder. “No, exit” is selected by default, so choose “Yes” to continue." },
            { id: "wait", title: "Let the agent work", body: "It is asked to add only what the code proves, to note why, and to leave your source files alone. What it adds goes into .codemap/links.json. A connection added for an uncertain call replaces the dashed lines, and also resolves the other calls that the list marks as using the same bean. It stops after about 30 gaps; select Continue filling in for the rest." },
            { id: "confirm", title: "Check and confirm", body: "New entries are marked “to confirm”. Pick one, compare it with the line of code it's based on, and select I checked the code. Agents can miss something or judge it differently the next time, so this check matters." },
          ],
        },
        { id: "after", type: "image", ...shot("en", "filled", "The Gaps tab after filling in, with four entries to confirm. The details show the evidence and the I checked the code button beside the Java file.", "After: Claude Code added four entries. Here the filter is waiting to be confirmed.") },
        { id: "stale", type: "note", title: "When the code changes later", text: "If the code behind an entry changes, Code Map marks the entry “needs another look” and lists it under Gaps again." },
        { id: "data", type: "warning", title: "Your agent has its own terms", text: "Code Map itself sends nothing, but the agent you start reads your code and may send it to its provider. Check that you're allowed to use it on the project." },
      ],
      ...evidence("README.md#coding-agents", "side bar help: help.gaps"),
    },
    {
      id: "share",
      status: "published",
      label: "Share with your team",
      title: "Share the map with your team",
      blocks: [
        { id: "summary", type: "paragraph", text: "Everything added to the map is kept in one file in your project, .codemap/links.json. Commit it with your code: everyone then sees the same map, and additions can be reviewed in a pull request like any other change." },
        { id: "contents", type: "paragraph", text: "The file contains class and method names, notes, and the line of code each entry is based on. If nothing has been added yet, the file doesn't exist." },
        { id: "submodules", type: "note", title: "If your workspace uses submodules", text: "The file belongs to the folder you opened, so commit it in the outer repository. Settings shows the full path and the repository that tracks it." },
      ],
      ...evidence("README.md#use", "side bar help: help.share"),
    },
    {
      id: "agents",
      status: "published",
      label: "Use from an agent",
      title: "Let agents look things up in the map",
      blocks: [
        { id: "summary", type: "paragraph", text: "Code Map includes an MCP server, so a coding agent can ask which code an API runs through instead of searching file by file. In VS Code the extension registers the server for you. It is available in trusted workspaces only." },
        {
          id: "tools",
          type: "table",
          columns: ["Tool", "What it does"],
          rows: [
            ["list_endpoints", "Lists the APIs, scheduled jobs, and message listeners"],
            ["trace_endpoint", "Shows the path of an API and the tables it uses"],
            ["find_usages", "Finds the APIs that use a class, method, SQL statement, or table"],
            ["find_impact", "Finds the APIs that changed code affects"],
            ["list_gaps", "Lists what the analysis couldn't follow"],
            ["add_entry_point, add_link", "Add a missing entry point or connection, with evidence"],
            ["remove_annotation", "Removes an entry that was added"],
          ],
        },
        { id: "other", type: "paragraph", text: "Agents outside VS Code need Node.js 22 or later and the path of dist/mcp.cjs in the installed extension's folder. That path changes with every update. For example, for Claude Code:" },
        { id: "command", type: "code", language: "shell", code: "claude mcp add code-map -- node <extension folder>/dist/mcp.cjs <project folder>" },
      ],
      ...evidence("README.md#coding-agents"),
    },
    {
      id: "settings",
      status: "published",
      label: "Layout and settings",
      title: "Layout and settings",
      blocks: [
        {
          id: "layout",
          type: "facts",
          items: [
            { id: "details", title: "Move the details", body: "Use the two buttons above the details to move them to the right or the bottom, or to close them. Drag their edge to resize them, and double-click it to reset the size." },
            { id: "sidebar", title: "Keep the file explorer visible", body: "Drag the Code Map list to the Secondary Side Bar to see both at once." },
            { id: "language", title: "Language", body: "English and Korean. Code Map follows the display language of VS Code." },
          ],
        },
        { id: "light", type: "image", ...shot("en", "overview-light", "Code Map in a light VS Code theme, with the details below the path.", "Code Map follows your VS Code theme. Here the details are at the bottom, which leaves more room for wide paths.") },
        { id: "summary", type: "paragraph", text: "Select the gear at the top of the sidebar to open Settings. The top shows the project folder, where additions are saved, and which Git repository tracks them." },
        { id: "screenshot", type: "image", ...shot("en", "settings", "Settings in the Code Map sidebar, showing the project folder, the location of links.json, the Git repository, and where code opens.", "Settings in the sidebar.") },
        {
          id: "table",
          type: "table",
          columns: ["Setting", "Default", "What it does"],
          rows: [
            ["codemap.openWith", "vscode", "Where code opens: vscode or idea (IntelliJ IDEA)"],
            ["codemap.ideaPath", "Empty", "Full path of the IntelliJ IDEA executable, such as idea64.exe. Needed only for idea; .cmd and .bat scripts don't work."],
          ],
        },
      ],
      ...evidence("README.md#use", "package.json#contributes.configuration"),
    },
    {
      id: "privacy",
      status: "published",
      label: "Privacy and support",
      title: "Privacy and support",
      blocks: [
        {
          id: "facts",
          type: "facts",
          items: [
            { id: "local", title: "Runs locally", body: "Your code is analyzed on your computer. The extension makes no network requests and needs no account." },
            { id: "source", title: "Your source stays as it is", body: "The only file Code Map writes in your project is .codemap/links.json, and only when something is added, confirmed, or removed. The Changes tab runs Git on your computer to read earlier versions of your files and changes nothing in the repository." },
            { id: "usage", title: "A local usage log", body: "When you open a file from the map, look up a method, or confirm an entry, the extension records the time, the action, and a short code that stands for the project. The log contains no names or paths and is never sent. You can delete usage.jsonl in the extension's storage folder at any time." },
            { id: "trust", title: "Untrusted folders", body: "In a workspace you haven't trusted, you can still view the map, but changes aren't compared, agents and external editors aren't started, and the MCP server isn't offered." },
          ],
        },
        { id: "contact", type: "paragraph", text: "For questions or to report a problem, email contact@cellaxon.com. Please don't include confidential source code." },
      ],
      ...evidence("README.md#privacy"),
    },
    {
      id: "troubleshooting",
      status: "published",
      label: "Troubleshooting",
      title: "Troubleshooting",
      blocks: [
        {
          id: "problems",
          type: "table",
          columns: ["Problem", "What to try"],
          rows: [
            ["No APIs are found", "Check that the folder you opened contains the Java source with @Controller or @RestController classes. In a workspace with several folders, select Switch Project at the top of the sidebar."],
            ["An API's path stops early", "Look for a dashed line or a remark such as “no implementation found” on the last step. The called code may be in a library or another module that isn't in the folder."],
            ["The first analysis takes a long time", "Large projects on a slow disk can take a while. The number of files read shows that it's still working. If nothing moves, the time since the last progress is shown."],
            ["Claude Code isn't offered", "It's offered only if the claude command is on your PATH. Restart VS Code after installing it."],
            ["Claude Code closes right away", "It asks whether you trust the folder, with “No, exit” selected. Start it again and choose “Yes”."],
            ["The Changes tab can't compare", "Check that Git is installed, that the folder is in a Git repository, and that you trust the workspace."],
            ["Fill in with an agent says the workspace isn't trusted", "Trust the workspace first. In an untrusted one, only the map works."],
          ],
        },
      ],
      ...evidence("src/shared/messages.ts", "src/extension/fill.ts"),
    },
  ],
};

const ko: HavenHelpPageContent = {
  language: "ko",
  meta: {
    homeLabel: "CELLAXON 홈",
    languageLabel: "언어 선택",
    skipLabel: "도움말 본문으로 건너뛰기",
    tocLabel: "도움말 목차",
    tocTitle: "도움말 목차",
    contactLabel: "Code Map 문의",
    zoomLabel: "이미지 크게 보기",
    closeLabel: "닫기",
  },
  hero: {
    id: "hero",
    status: "미리 보기 제공 중",
    title: "CELLAXON Code Map 도움말",
    lead: "CELLAXON Code Map은 Java Spring 프로젝트용 VS Code 확장입니다. API를 하나 고르면 컨트롤러부터 SQL까지 어떤 코드를 거치는지 보여 줍니다.",
    note: "VS Code Marketplace나 Open VSX에서 설치할 수 있습니다. 이 페이지의 화면은 가상의 작은 예제 프로젝트로 만든 것이어서, 실제로는 여러분의 API가 보입니다.",
    mediaAlt: "VS Code에서 연 Code Map. 왼쪽에 API 목록, 오른쪽에 POST /api/orders가 컨트롤러에서 SQL까지 거치는 경로가 보입니다.",
    ...evidence("README.md#cellaxon-code-map"),
  },
  boundary: {
    id: "product-boundary",
    footerLine: "CELLAXON Code Map은 CELLAXON이 독자적으로 개발한 확장입니다.",
    ...evidence("README.md#cellaxon-code-map"),
  },
  sections: [
    {
      id: "overview",
      status: "published",
      label: "소개",
      title: "API에서 SQL까지 한 번에 따라가기",
      blocks: [
        { id: "summary", type: "paragraph", text: "소스 코드를 읽어 API마다 컨트롤러, 서비스, MyBatis Mapper나 Spring Data Repository, 그리고 그 뒤의 SQL·엔티티·DTO까지 경로를 그립니다. 경로의 항목을 누르면 해당 코드가 열립니다. 거꾸로 Mapper나 SQL, 테이블을 골라 어떤 API가 쓰는지 찾을 수도 있어, 고치기 전에 영향 범위를 확인하기 좋습니다. 스케줄러와 메시지 리스너도 API와 같은 목록에 나옵니다." },
        {
          id: "support",
          type: "table",
          columns: ["구분", "지원 범위"],
          rows: [
            ["API", "Java 컨트롤러의 Spring MVC·WebFlux 어노테이션(@GetMapping 등). 상수로 쓴 경로도 읽습니다."],
            ["스케줄러", "@Scheduled가 붙은 메서드"],
            ["메시지 리스너", "@KafkaListener, @RabbitListener, @JmsListener, @SqsListener, @PulsarListener"],
            ["애플리케이션 이벤트", "publishEvent에서 @EventListener, @TransactionalEventListener, ApplicationListener로 이어지는 연결"],
            ["호출", "주입받은 빈과 그 구현 클래스"],
            ["데이터 접근", "MyBatis XML과 어노테이션, MyBatis-Plus, Spring Data Repository, JdbcTemplate, EntityManager"],
            ["테이블", "SQL과 JPQL에 나온 테이블, 엔티티의 테이블, JPA가 엔티티와 함께 바꾸는 테이블. 컬럼은 다루지 않습니다."],
            ["자동으로 찾지 못하는 것", "필터, AOP, GraphQL 리졸버, 함수형 라우트, Quartz 작업, 라이브러리가 발행하는 이벤트. 코딩 에이전트로 채울 수 있습니다(‘빈 곳 채우기’ 참고)."],
            ["지원하지 않는 것", "Kotlin·Groovy 소스, Spring이 아닌 프레임워크"],
          ],
        },
        { id: "static", type: "note", title: "지도에 빠진 부분이 있을 수 있습니다", text: "프로젝트를 빌드하거나 실행하지 않고 코드만 읽기 때문에, 실제로 어떤 코드가 실행될지 알 수 없는 곳이 있습니다. 확실하지 않은 연결은 파선으로 그리고, 따라가지 못한 곳은 ‘빈 곳’ 탭에 모아 보여 줍니다." },
      ],
      ...evidence("README.md#use"),
    },
    {
      id: "getting-started",
      status: "published",
      label: "시작하기",
      title: "필요한 환경과 설치",
      blocks: [
        {
          id: "requirements",
          type: "facts",
          items: [
            { id: "vscode", title: "VS Code 1.101 이상", body: "데스크톱용 VS Code가 필요합니다." },
            { id: "project", title: "Java Spring 프로젝트", body: "Maven이나 Gradle 프로젝트가 있는 폴더를 엽니다. 미리 빌드하지 않아도 됩니다." },
            { id: "agent", title: "코딩 에이전트(선택)", body: "빈 곳을 채우거나 에이전트가 지도를 조회하게 할 때만 필요합니다." },
          ],
        },
        { id: "platforms", type: "note", title: "검증한 환경", text: "이번 미리 보기 버전은 Windows에서 검증했습니다. macOS, Linux, WSL, Remote SSH, Dev Container에서는 아직 충분히 검증하지 않았습니다." },
        {
          id: "install",
          type: "steps",
          title: "설치하고 지도 열기",
          items: [
            { id: "install", title: "확장 설치", body: "확장 보기에서 ‘CELLAXON Code Map’을 검색해 설치합니다." },
            { id: "open", title: "프로젝트 열기", body: "프로젝트 폴더를 열고 작업 표시줄(Activity Bar)에서 Code Map 아이콘을 누릅니다. 분석은 백그라운드에서 진행되며, 파일을 몇 개 읽었는지 표시됩니다." },
            { id: "pick", title: "API 고르기", body: "목록에서 API를 누르면 경로가 탭으로 열립니다." },
          ],
        },
      ],
      ...evidence("package.json#engines", "README.md#use"),
    },
    {
      id: "map",
      status: "published",
      label: "지도 읽기",
      title: "지도 읽기",
      blocks: [
        { id: "summary", type: "paragraph", text: "경로는 엔드포인트에서 시작해 왼쪽에서 오른쪽으로 이어지고, 가로로 다 들어가지 않으면 위에서 아래로 이어집니다. ‘상세’에는 고른 항목의 파일과 줄 번호, 닿는 데이터, 주고받는 타입, 그리고 그 항목을 거치는 API가 나옵니다." },
        { id: "screenshot", type: "image", ...shot("ko", "overview", "POST /api/orders의 경로. OrderController, OrderServiceImpl, 주문·재고 Mapper와 SQL이 이어지고 아래쪽에 상세가 보입니다.", "예제 프로젝트에서 POST /api/orders가 거치는 경로입니다.") },
        {
          id: "lines",
          type: "table",
          columns: ["선", "뜻"],
          rows: [
            ["실선", "코드에서 확인한 연결"],
            ["파선", "확실하지 않은 연결. 예를 들어 인터페이스의 구현체가 여러 개인데 Spring이 어느 것을 쓸지 코드만으로 알 수 없을 때"],
            ["굵은 선", "에이전트나 사람이 추가한 연결"],
            ["점선", "요청·응답 타입"],
            ["‘이벤트’가 적힌 선", "이벤트를 발행하는 코드에서 그 이벤트를 받는 메서드로 이어지는 연결"],
          ],
        },
        {
          id: "actions",
          type: "facts",
          items: [
            { id: "open", title: "코드 열기", body: "항목을 누르면 지도 옆에 파일이 열리고 해당 줄로 이동합니다. IntelliJ IDEA로 열려면 ‘화면 배치와 설정’을 참고합니다." },
            { id: "direction", title: "방향 전환", body: "오른쪽 아래의 화살표 버튼을 누르면 가로와 세로가 바뀝니다. 그 뒤로는 고른 방향이 유지됩니다." },
            { id: "filters", title: "목록 좁히기", body: "‘쓰기’는 데이터를 바꾸는 API만, ‘불확실’은 확인이 필요한 연결이 있는 API만 보여 줍니다." },
            { id: "refresh", title: "수정하면 자동으로 반영", body: "파일을 저장하면 몇 초 안에 지도가 갱신됩니다. 처음부터 다시 읽으려면 사이드바 위쪽의 ‘다시 분석’을 누릅니다." },
            { id: "keys", title: "키보드", body: "/ 키로 검색하고, 화살표로 목록이나 경로를 이동하고, Enter로 코드를 엽니다." },
          ],
        },
        { id: "code", type: "image", ...shot("ko", "code", "왼쪽에 지도, 오른쪽에 고른 메서드 위치로 열린 OrderController.java", "코드는 지도 옆에 열립니다.") },
        { id: "event", type: "image", ...shot("ko", "event", "POST /api/orders/{orderId}/ship의 경로. OrderServiceImpl.ship에서 ‘이벤트’가 적힌 선이 OrderShippedListener.onShipped로 이어지고, orders를 수정하는 SQL까지 닿습니다.", "서비스가 이벤트를 발행하면, 경로는 그 이벤트를 받는 리스너로 이어집니다.") },
      ],
      ...evidence("side bar help: help.start, help.lines, help.keys"),
    },
    {
      id: "find",
      status: "published",
      label: "영향받는 API 찾기",
      title: "이 코드를 쓰는 API 찾기",
      blocks: [
        { id: "summary", type: "paragraph", text: "쿼리나 서비스 메서드, 테이블을 고치기 전에 어떤 API가 영향을 받는지 먼저 확인할 수 있습니다. 이미 고친 코드는 ‘바뀐 코드의 영향’에서 확인할 수 있습니다." },
        {
          id: "ways",
          type: "facts",
          items: [
            { id: "search", title: "이름으로 찾기", body: "검색창에 클래스, Mapper, SQL 이름의 일부를 입력하고 결과를 고르면 상세에 그 코드를 거치는 API가 나옵니다." },
            { id: "table", title: "테이블로 찾기", body: "테이블 이름을 입력하고 ‘테이블’이라고 표시된 결과를 고릅니다. 데이터를 쓰는 API와 읽기만 하는 API, 사용하는 SQL이 상세에 나뉘어 나옵니다." },
            { id: "cursor", title: "커서 위치에서 찾기", body: "Java 파일에서 커서가 있는 메서드가 목록 위에 표시됩니다. 누르면 그 메서드의 경로나, 거치는 API를 볼 수 있습니다." },
            { id: "menu", title: "편집기에서 찾기", body: "메서드를 우클릭하고 ‘Code Map에서 보기’를 고릅니다." },
          ],
        },
        { id: "search-image", type: "image", ...shot("ko", "search", "selectOrder 검색 결과와, 상세에 나온 이 Mapper 메서드를 거치는 API 목록", "이 Mapper 메서드를 거치는 API는 세 개입니다.") },
        { id: "table-image", type: "image", ...shot("ko", "table", "상세에 나온 orders 테이블. 쓰는 API, 읽기만 하는 API, 사용하는 SQL이 나뉘어 있습니다.", "orders 테이블에 쓰는 것은 API 세 개와 스케줄러 하나이고, API 두 개는 읽기만 합니다.") },
        { id: "menu-image", type: "image", ...shot("ko", "context-menu", "Java 메서드의 우클릭 메뉴 맨 위에 있는 ‘Code Map에서 보기’", "편집기 우클릭 메뉴의 ‘Code Map에서 보기’입니다.") },
        { id: "table-relation", type: "paragraph", text: "JPA 엔티티를 저장하거나 지우면 연쇄 저장·삭제(cascade)나 조인 테이블, 컬렉션 테이블을 통해 다른 테이블도 바뀔 수 있습니다. 이런 테이블에는 ‘연관 관계로’라고 표시합니다." },
        { id: "table-limits", type: "note", title: "테이블 찾기에서 빠질 수 있는 것", text: "실행할 때 정해지는 테이블 이름은 ‘불확실’로 표시합니다. MyBatis-Plus는 설정 파일에 지정한 테이블 접두사를 이름에 붙이지 않고, 래퍼 안에서 조인한 테이블은 찾지 못합니다. JPA는 save를 호출하지 않고 저장되는 변경을 찾지 못합니다." },
      ],
      ...evidence("side bar help: help.cursor", "README.md#use"),
    },
    {
      id: "changes",
      status: "published",
      label: "바뀐 코드의 영향",
      title: "고친 코드가 영향을 주는 API 보기",
      blocks: [
        { id: "summary", type: "paragraph", text: "‘변경’ 탭은 지금 파일을 이전 버전과 비교해, 달라진 코드를 거치는 API를 보여 줍니다. 커밋하거나 Pull Request를 올리기 전에 무엇을 테스트해야 하는지 확인하기 좋습니다." },
        { id: "map-image", type: "image", ...shot("ko", "changes", "변경 탭에 영향받는 API 네 개와 바뀐 코드, 따라가지 못한 파일 하나가 보입니다. 지도에는 StockService.reserve와 selectOrder SQL에 노란 테두리가 있습니다.", "POST /api/orders의 경로에서 바뀐 두 단계입니다.") },
        {
          id: "parts",
          type: "facts",
          items: [
            { id: "compare", title: "비교 대상 고르기", body: "‘커밋하지 않은 변경’은 마지막 커밋과 비교합니다. main 같은 브랜치를 고르면 그 브랜치에서 갈라진 뒤의 변경을 모두 봅니다." },
            { id: "apis", title: "영향받는 API", body: "API마다 원인이 된 코드가 함께 나옵니다. API를 고르면 경로가 열리고 바뀐 단계에 노란 테두리가 생깁니다. 새로 생기거나, 주소가 바뀌거나, 사라진 API도 표시됩니다." },
            { id: "code", title: "바뀐 코드", body: "달라진 메서드, SQL, resultMap, 데이터 타입입니다. 주석이나 줄 정리는 변경으로 세지 않습니다." },
            { id: "others", title: "따라가지 못한 파일", body: "pom.xml이나 application.yml처럼 Code Map이 읽지 않는 파일입니다. 영향은 직접 확인하세요." },
          ],
        },
        { id: "limits", type: "note", title: "필요한 것과 빠질 수 있는 것", text: "Git이 설치되어 있고, 프로젝트가 Git 저장소 안에 있으며, 폴더를 신뢰한 상태여야 합니다. 상수를 바꾸면 그 클래스 안에서만 영향을 따라갑니다. 필터, 인터셉터, @ControllerAdvice 클래스의 변경은 바뀐 코드에는 나오지만 API와 연결되지는 않습니다." },
      ],
      ...evidence("README.md#see-what-your-changes-affect", "side bar help: help.changes"),
    },
    {
      id: "gaps",
      status: "published",
      label: "빈 곳 채우기",
      title: "에이전트로 빈 곳 채우기",
      blocks: [
        { id: "summary", type: "paragraph", text: "필터나 Quartz 작업처럼, 소스에서 직접 호출하는 곳이 보이지 않는 코드가 있습니다. ‘빈 곳’ 탭에는 이런 메서드와 확실하지 않은 연결, 다 읽지 못한 파일이 나옵니다. 코딩 에이전트에게 맡기면 코드를 읽고 빠진 연결을 채워 줍니다." },
        { id: "before", type: "image", ...shot("ko", "gaps", "채우기 전의 빈 곳 탭. 안내 문구와 ‘에이전트로 채우기’ 버튼, 빈 곳 목록이 보입니다.", "채우기 전: 빈 곳이 세 개 있습니다.") },
        {
          id: "steps",
          type: "steps",
          title: "채우고 확인하기",
          items: [
            { id: "start", title: "‘에이전트로 채우기’ 누르기", body: "Claude Code가 설치되어 있으면 터미널에서 바로 실행할 수 있습니다. GitHub Copilot 같은 에이전트가 있다면 VS Code 채팅을 고릅니다. 지도에 연결해 둔 다른 에이전트에는 지시문을 복사해 붙여 넣습니다. 폴더에서 처음 실행하면 Claude Code가 이 폴더를 신뢰하는지 묻습니다. ‘No, exit’가 먼저 선택되어 있으니 ‘Yes’를 골라야 계속됩니다." },
            { id: "wait", title: "에이전트가 채우는 동안", body: "코드로 증명되는 것만 이유와 함께 추가하고, 소스 파일은 고치지 말라고 지시합니다. 추가한 내용은 .codemap/links.json에 저장됩니다. 불확실한 호출에 연결을 추가하면 파선 대신 그 연결이 표시되고, 목록에 같은 빈을 쓴다고 표시된 다른 호출도 함께 정해집니다. 30곳쯤 처리하면 멈추므로, 남은 곳은 ‘이어서 채우기’를 눌러 계속합니다." },
            { id: "confirm", title: "근거를 보고 확인하기", body: "새로 추가된 항목에는 ‘확인 필요’가 붙습니다. 항목을 골라 근거가 된 코드와 비교한 뒤 ‘코드를 보고 확인함’을 누릅니다. 에이전트도 빠뜨리거나 실행할 때마다 다르게 판단할 수 있으니 꼭 확인하세요." },
          ],
        },
        { id: "after", type: "image", ...shot("ko", "filled", "채운 뒤의 빈 곳 탭. 확인이 필요한 항목 네 개가 있고, 상세에 근거와 ‘코드를 보고 확인함’ 버튼이, 옆에 Java 파일이 보입니다.", "채운 뒤: Claude Code가 추가한 항목 네 개 가운데 필터가 확인을 기다리고 있습니다.") },
        { id: "stale", type: "note", title: "나중에 코드가 바뀌면", text: "근거가 된 코드가 바뀌면 그 항목에 ‘재확인 필요’가 붙고 ‘빈 곳’에 다시 나옵니다." },
        { id: "data", type: "warning", title: "에이전트의 데이터 정책은 따로 확인하세요", text: "Code Map은 아무것도 전송하지 않지만, 에이전트는 코드를 읽어 자신의 서비스로 보낼 수 있습니다. 해당 프로젝트에 써도 되는지 먼저 확인하세요." },
      ],
      ...evidence("README.md#coding-agents", "side bar help: help.gaps"),
    },
    {
      id: "share",
      status: "published",
      label: "팀과 공유하기",
      title: "팀과 같은 지도 보기",
      blocks: [
        { id: "summary", type: "paragraph", text: "지도에 추가한 내용은 모두 프로젝트의 .codemap/links.json 파일 하나에 저장됩니다. 소스와 함께 커밋하면 팀 전체가 같은 지도를 보고, 추가된 내용도 다른 변경처럼 Pull Request에서 검토할 수 있습니다." },
        { id: "contents", type: "paragraph", text: "파일에는 클래스와 메서드 이름, 메모, 근거가 된 코드 한 줄이 들어 있습니다. 아직 추가한 내용이 없으면 파일도 없습니다." },
        { id: "submodules", type: "note", title: "서브모듈을 쓰는 작업 영역이라면", text: "파일은 VS Code로 연 폴더에 만들어지므로 바깥쪽 저장소에 커밋합니다. 전체 경로와 추적하는 저장소는 설정에서 확인할 수 있습니다." },
      ],
      ...evidence("README.md#use", "side bar help: help.share"),
    },
    {
      id: "agents",
      status: "published",
      label: "에이전트에서 조회",
      title: "에이전트가 지도를 조회하게 하기",
      blocks: [
        { id: "summary", type: "paragraph", text: "Code Map에는 MCP 서버가 들어 있습니다. 코딩 에이전트가 파일을 하나씩 뒤지는 대신, API가 어떤 코드를 거치는지 지도에 물어볼 수 있습니다. VS Code에서는 확장이 서버를 자동으로 등록하므로 따로 설정할 것이 없습니다. 신뢰하는 작업 영역에서만 동작합니다." },
        {
          id: "tools",
          type: "table",
          columns: ["도구", "하는 일"],
          rows: [
            ["list_endpoints", "API, 스케줄러, 메시지 리스너 목록 조회"],
            ["trace_endpoint", "API 하나의 경로와 사용하는 테이블 조회"],
            ["find_usages", "클래스, 메서드, SQL, 테이블을 쓰는 API 찾기"],
            ["find_impact", "바뀐 코드가 영향을 주는 API 찾기"],
            ["list_gaps", "분석이 따라가지 못한 곳 조회"],
            ["add_entry_point, add_link", "빠진 진입점이나 연결을 근거와 함께 추가"],
            ["remove_annotation", "추가한 항목 삭제"],
          ],
        },
        { id: "other", type: "paragraph", text: "VS Code 밖의 에이전트에서 쓰려면 Node.js 22 이상과, 설치된 확장 폴더 안의 dist/mcp.cjs 경로가 필요합니다. 이 경로는 확장을 업데이트할 때마다 바뀝니다. Claude Code라면 다음과 같이 연결합니다." },
        { id: "command", type: "code", language: "shell", code: "claude mcp add code-map -- node <확장 폴더>/dist/mcp.cjs <프로젝트 폴더>" },
      ],
      ...evidence("README.md#coding-agents"),
    },
    {
      id: "settings",
      status: "published",
      label: "화면 배치와 설정",
      title: "화면 배치와 설정",
      blocks: [
        {
          id: "layout",
          type: "facts",
          items: [
            { id: "details", title: "상세 위치 바꾸기", body: "상세 오른쪽 위의 두 버튼으로 오른쪽이나 아래로 옮기거나 닫을 수 있습니다. 경계선을 끌면 크기가 바뀌고, 두 번 누르면 원래 크기로 돌아갑니다." },
            { id: "sidebar", title: "탐색기와 함께 보기", body: "Code Map 목록을 보조 사이드바로 끌어다 놓으면 파일 탐색기와 동시에 볼 수 있습니다." },
            { id: "language", title: "언어", body: "한국어와 영어를 지원하며, VS Code의 표시 언어를 따릅니다." },
          ],
        },
        { id: "light", type: "image", ...shot("ko", "overview-light", "밝은 테마의 VS Code에서 경로 아래쪽에 상세를 둔 Code Map", "색은 VS Code 테마를 따릅니다. 상세를 아래로 옮기면 옆으로 넓은 경로를 보기 좋습니다.") },
        { id: "summary", type: "paragraph", text: "사이드바 위쪽의 톱니바퀴를 누르면 설정이 열립니다. 맨 위에서 프로젝트 폴더, 추가한 내용의 저장 위치, 그 파일을 추적하는 Git 저장소를 확인할 수 있습니다." },
        { id: "screenshot", type: "image", ...shot("ko", "settings", "Code Map 사이드바의 설정. 프로젝트 폴더, links.json 위치, Git 저장소, 코드를 여는 곳이 보입니다.", "사이드바에서 연 설정입니다.") },
        {
          id: "table",
          type: "table",
          columns: ["설정", "기본값", "하는 일"],
          rows: [
            ["codemap.openWith", "vscode", "코드를 여는 곳. vscode 또는 idea(IntelliJ IDEA)"],
            ["codemap.ideaPath", "비어 있음", "IntelliJ IDEA 실행 파일의 전체 경로(예: idea64.exe). idea를 고를 때만 필요하며 .cmd, .bat 스크립트는 쓸 수 없습니다."],
          ],
        },
      ],
      ...evidence("README.md#use", "package.json#contributes.configuration"),
    },
    {
      id: "privacy",
      status: "published",
      label: "개인정보와 문의",
      title: "개인정보와 문의",
      blocks: [
        {
          id: "facts",
          type: "facts",
          items: [
            { id: "local", title: "내 PC에서만 분석", body: "코드는 내 PC에서 분석합니다. 확장은 네트워크를 쓰지 않으며 계정도 필요 없습니다." },
            { id: "source", title: "소스는 그대로", body: "프로젝트에 쓰는 파일은 .codemap/links.json 하나뿐이고, 항목을 추가·확인·삭제할 때만 바뀝니다. ‘변경’ 탭은 이전 버전을 읽으려고 PC의 Git을 실행하지만 저장소는 바꾸지 않습니다." },
            { id: "usage", title: "내 PC에 남는 사용 기록", body: "지도에서 파일을 열거나, 메서드를 찾거나, 항목을 확인하면 시각과 동작, 프로젝트를 나타내는 짧은 코드를 PC에 기록합니다. 이름이나 경로는 넣지 않고 전송하지도 않습니다. 확장 저장 폴더의 usage.jsonl은 언제든 지워도 됩니다." },
            { id: "trust", title: "신뢰하지 않는 폴더", body: "지도는 볼 수 있지만 변경을 비교하지 않고, 에이전트와 외부 편집기도 실행하지 않습니다. MCP 서버도 제공하지 않습니다." },
          ],
        },
        { id: "contact", type: "paragraph", text: "궁금한 점이나 문제는 contact@cellaxon.com으로 알려 주세요. 공개할 수 없는 소스 코드는 보내지 마세요." },
      ],
      ...evidence("README.md#privacy"),
    },
    {
      id: "troubleshooting",
      status: "published",
      label: "문제 해결",
      title: "문제 해결",
      blocks: [
        {
          id: "problems",
          type: "table",
          columns: ["증상", "해결 방법"],
          rows: [
            ["API가 하나도 나오지 않음", "연 폴더 안에 @Controller나 @RestController가 있는 Java 소스가 있는지 확인하세요. 폴더가 여러 개인 작업 영역이라면 사이드바 위쪽의 ‘프로젝트 바꾸기’를 누르세요."],
            ["경로가 중간에 끊김", "마지막 항목에 파선이나 ‘구현 클래스를 찾지 못함’ 같은 설명이 있는지 보세요. 호출한 코드가 라이브러리나, 폴더에 없는 다른 모듈에 있을 수 있습니다."],
            ["첫 분석이 오래 걸림", "큰 프로젝트를 느린 디스크에서 열면 시간이 걸립니다. 읽은 파일 수가 늘고 있으면 진행 중입니다. 멈춰 있으면 얼마나 변화가 없었는지도 표시됩니다."],
            ["선택지에 Claude Code가 없음", "claude 명령이 PATH에 있어야 나옵니다. 설치한 뒤 VS Code를 다시 시작하세요."],
            ["Claude Code가 바로 종료됨", "폴더를 신뢰하는지 묻는 질문에서 ‘No, exit’가 먼저 선택되어 있습니다. 다시 시작해 ‘Yes’를 고르세요."],
            ["‘변경’ 탭에서 비교하지 못함", "Git이 설치되어 있는지, 폴더가 Git 저장소 안에 있는지, 작업 영역을 신뢰했는지 확인하세요."],
            ["에이전트를 시작할 수 없다고 나옴", "작업 영역을 신뢰하도록 설정하세요. 신뢰하지 않는 상태에서는 지도만 볼 수 있습니다."],
          ],
        },
      ],
      ...evidence("src/shared/messages.ts", "src/extension/fill.ts"),
    },
  ],
};

export const codemapHelpContent: Record<HavenHelpLanguage, HavenHelpPageContent> = { en, ko };
