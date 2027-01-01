import type { HavenHelpImage, HavenHelpLanguage, HavenHelpPageContent } from "../haven-help/content";
import { screenshot, type ShotName } from "./screenshots";

// Source: seogo's README and docs/clients/orca.md. The screenshots show seogo 0.6.0 in Orca 1.4.324 on
// Windows, except plugin-card, which shows seogo 0.6.3. They start from an empty folder. The two languages
// were done separately, so the answers in them differ; describe each screenshot as it is. The text is
// reviewed against seogo 0.6.3; the section several-computers against seogo's main after 0.6.4 (its source there is
// not released yet) and Orca's docs. What that section says we tried, and that the bot's chats continue on the
// other computer, comes from our own use on two Windows PCs on one local network, not from Orca's docs.
const REVIEWED = "seogo 0.6.3";

function evidence(...sources: string[]) {
  return { sourceRefs: sources, lastReviewedRevision: REVIEWED };
}

function shot<L extends HavenHelpLanguage>(language: L, name: ShotName<L>, alt: string, caption?: string): HavenHelpImage {
  return { ...screenshot(name, language), alt, caption };
}

const INSTALL_WINDOWS = "irm https://github.com/cellaxon/seogo/releases/latest/download/install.ps1 | iex";
const INSTALL_UNIX = "curl -fsSL https://github.com/cellaxon/seogo/releases/latest/download/install.sh | sh";
const START = "cd ~\nseogo init my-team";

const en: HavenHelpPageContent = {
  language: "en",
  meta: {
    homeLabel: "CELLAXON home",
    headerNavLabel: "Help navigation",
    skipLabel: "Skip to help content",
    tocLabel: "On this page",
    tocTitle: "Help topics",
    contactLabel: "Contact seogo support",
    zoomLabel: "Enlarge image",
    closeLabel: "Close",
    sendLabel: "Send this",
    copyLabel: "Copy",
    copiedLabel: "Copied",
  },
  hero: {
    id: "hero",
    status: "Preview available",
    title: "seogo help",
    lead: "seogo gives a bot in Orca a small team of AI personas, the rooms they talk in, and a memory they share. This guide takes you from an empty start to your first conversations.",
    note: "You set it up and use it by chatting. The bot's answers are different every time, so yours won't match the screenshots word for word.",
    mediaAlt: "One question in an Orca chat, answered in turn by Seorangi the cat, Bori the dog, and Dduktak the beaver",
    ...evidence("README.md#start-in-orca"),
  },
  boundary: {
    id: "product-boundary",
    title: "About seogo and Orca",
    body: "seogo is an independent CELLAXON project. Orca is a separate product that CELLAXON does not make.",
    footerLine: "seogo is developed independently by CELLAXON.",
    ...evidence("README.md#orca-and-other-tools"),
  },
  sections: [
    {
      id: "before-you-start",
      status: "published",
      label: "Before you start",
      title: "What you need",
      blocks: [
        {
          id: "needs",
          type: "facts",
          items: [
            { id: "orca", title: "Orca", body: "seogo is built to be used in Orca, a separate app that CELLAXON does not make. The side panel needs Orca 1.4.246 or later. Everything else works without the panel." },
            { id: "agent", title: "Claude Code", body: "Have Claude Code logged in within Orca. We tried this guide only with Claude Code in Orca, and only on Windows." },
            { id: "version", title: "seogo 0.6.1 or later", body: "The bot installs it for you in step 2. seogo is still in preview (0.x), so things may change." },
          ],
        },
        { id: "screens", type: "note", title: "About the screenshots", text: "They were taken on Windows with Orca 1.4.324 and seogo 0.6.0, except the plugin card in step 6, which was taken with seogo 0.6.3. Since version 0.6.2, seogo mostly says “personas” and “computer” where earlier versions said “people” and “PC”. The other screenshots still show the older words in some of the bot's answers. Where the screenshots show C:\\demo, you'll see your own home folder. The macOS build of seogo is not tested, and we haven't checked how these screens look on macOS or Linux." },
      ],
      ...evidence("README.md#start-in-orca", "README.md#quick-start", "docs/clients/orca.md"),
    },
    {
      id: "make-a-bot",
      status: "published",
      label: "1. Make a bot",
      title: "Make a bot in Orca",
      blocks: [
        {
          id: "steps",
          type: "steps",
          title: "Make the bot",
          items: [
            { id: "new", title: "Select New bot", body: "It's under Bots in the left sidebar. If you don't see it there, select + next to Bots, then New bot. If Orca offers templates, start from scratch.", image: shot("en", "new-bot-button", "Orca's left sidebar with New bot under Bots") },
            { id: "create", title: "Name it and select Create", body: "Name it helper and write one sentence about what it does, such as “Helps me with my projects.” Check that the host is this computer. The bot's home chat opens when it's ready.", image: shot("en", "new-bot", "New bot window with the name helper, the description Helps me with my projects, the host Local Windows, and the Create button") },
          ],
        },
      ],
      ...evidence("README.md#start-in-orca"),
    },
    {
      id: "install",
      status: "published",
      label: "2. Install and connect",
      title: "Ask the bot to install seogo",
      blocks: [
        { id: "summary", type: "paragraph", text: "Do this in the bot's home chat. There are three parts: install seogo, make a folder for your team, and connect the folder to the bot. The bot tells you what it will do and waits for your answer before it changes your computer." },
        {
          id: "steps",
          type: "steps",
          title: "Install and connect",
          items: [
            { id: "ask", title: "Send the request", body: "Copy this and send it as it is.", send: "Install https://github.com/cellaxon/seogo on this computer, then make a my-team folder in my home folder and connect it to you. Read \"Start in Orca\" in README.md first. Ask me here, one at a time, what I need to decide. Before you do anything to the computer, show me in plain words what you will do and wait for my answer.", image: shot("en", "install-plan", "The bot lists the three parts of the job and what installing seogo involves, then asks whether to go ahead", "You get an answer like this. Nothing has been installed yet.") },
            { id: "install", title: "Let it install", body: "If the plan looks right, say yes. The bot downloads an install script from seogo's GitHub releases and runs it. It needs no administrator rights and checks the program against its published checksums.", send: "Yes, install it.", image: shot("en", "folder-access", "The bot says seogo 0.6.0 is installed and asks whether agents get full access to the folder or read-only access", "seogo is installed. Next, the bot asks what connected agents may do in the folder.") },
            { id: "access", title: "Choose what the bot may write", body: "This choice matters. With full access, the agents connected to this folder may add and change its files. That is what lets the bot write down personas, rooms, and memories. With read-only access, no personas can be added from the chat. This guide uses full access. If the bot later asks whether it may write something down, answer yes.", send: "Yes, full.", image: shot("en", "panel-name", "The bot says the folder is ready with Seorangi, Bori, and Dduktak, and asks what the side panel should be called", "The folder is ready. Then the bot asks for a name for the side panel.") },
            { id: "panel", title: "Leave the panel for later", body: "You'll make the side panel in step 6, so skip it here.", send: "None for now.", image: shot("en", "connection-plan", "The bot lists what connecting would change in the folder, on the computer, and in its own instructions, then asks whether to go ahead", "Everything that connecting would change, before it happens.") },
            { id: "connect", title: "Read the list and connect", body: "The seogo server starts now and every time you log in, and it only accepts connections from this computer. A secret token for the server is stored on this computer, outside my-team. Don't share it. The bot gets the seogo tools and a new section in its instructions. From then on, the texts in the folder guide what the bot does, so only put content there that you trust. The bot may also ask whether it should get Seorangi's picture. That's up to you: if you say yes, it tells you how to upload the picture yourself.", send: "Yes, connect.", image: shot("en", "connected", "The bot says the folder is connected and explains how to say hello in a new chat", "Connected. The next step is a new chat.") },
          ],
        },
        {
          id: "terminal",
          type: "steps",
          title: "If the bot can't do it: use a terminal",
          items: [
            { id: "install", title: "Install seogo", body: "Open a terminal inside Orca and run the command for your system. It downloads an install script from seogo's GitHub releases and runs it, without administrator rights, and checks the program against its published checksums. To look at the script first, see [Quick start in the README](https://github.com/cellaxon/seogo/blob/main/README.md#quick-start). On macOS or Linux, if it prints two lines for your `PATH`, run both.", commands: [
              { caption: "Windows (PowerShell)", language: "powershell", code: INSTALL_WINDOWS },
              { caption: "macOS (not tested) and Linux", language: "sh", code: INSTALL_UNIX },
            ] },
            { id: "start", title: "Make the folder", body: "Go to your home folder and start the setup there.", commands: [{ caption: "On any system", language: "sh", code: START }] },
            { id: "answer", title: "Answer the questions", body: "Press Enter to accept a suggested answer. Three questions need more care: the bot, the language of its instructions, and the panel. The next three steps cover them." },
            { id: "bot", title: "Choose the bot", body: "When it asks which bot should answer from the folder, type the number next to helper. Don't just press Enter: that means “not now”, and the bot isn't connected." },
            { id: "language", title: "Choose the language of the bot's instructions", body: "If the question ends with “(Enter: en)”, press Enter. If it doesn't, type the number next to `en`. When the question shows no suggestion, pressing Enter alone leaves the bot unconnected." },
            { id: "no-panel", title: "Leave the panel for later", body: "When it asks you to pick a name for the panel, type the number next to “no panel”. If you just press Enter, a panel is made now. You'll make yours in “6. Side panel”." },
            { id: "confirm", title: "Read the plan and confirm", body: "It lists everything it will do on your computer. Read it and type `y` to go ahead. If you just press Enter, none of it is done. If that happens by mistake, run `seogo init my-team` in your home folder again. When it's finished, continue with the next step." },
            { id: "picture", title: "Choose the bot's picture (optional)", body: "When everything is done, seogo may also ask “Give it the picture of Seorangi?” It means the bot's picture. Type `n` to keep the one it has. Pressing Enter means yes: seogo opens the bot's chat in Orca, and the terminal shows how to upload the picture yourself. Then continue with “3. First conversation”." },
          ],
        },
      ],
      ...evidence("README.md#start-in-orca", "README.md#the-same-in-a-terminal"),
    },
    {
      id: "first-conversation",
      status: "published",
      label: "3. First conversation",
      title: "Meet the three personas",
      blocks: [
        { id: "summary", type: "paragraph", text: "Your folder starts with three personas: Seorangi, a librarian cat who looks after the folder; Bori, a dog who tries things first; and Dduktak, a beaver who fixes things and measures before building." },
        {
          id: "steps",
          type: "steps",
          title: "Start talking",
          items: [
            { id: "new-chat", title: "Open a new chat", body: "The chat you've been using can't see the new tools. Select ＋ in the row of tabs, then choose Claude Code under “helper · Side chats”.", image: shot("en", "new-chat", "The menu under the plus button, with Claude Code under helper, Side chats") },
            { id: "hello", title: "Say hello", body: "If the answer starts with a name label like “[Librarian] Seorangi”, it worked. Seorangi may offer to ask a few questions about you and this place. You can answer, skip any of them, say “you decide”, or just move on.", send: "Hi", image: shot("en", "hello", "Seorangi the cat answers with a face picture and name label and introduces Bori and Dduktak") },
            { id: "everyone", title: "Ask everyone", body: "Ask what everyone thinks, and each persona answers in their own way.", send: "What does everyone think? I want to make a small app that tells me just one thing to do each day. Where should I start?", image: shot("en", "everyone", "Seorangi, Bori, and Dduktak each give their own advice on where to start with the app", "Three answers to one question.") },
            { id: "by-name", title: "Call one by name", body: "Start with a name, and only that persona answers.", send: "Dduktak, what should be on the first screen?", image: shot("en", "by-name", "Dduktak answers alone, with three things to put on the first screen and a small sketch of it") },
          ],
        },
      ],
      ...evidence("README.md#start-in-orca"),
    },
    {
      id: "world-and-rooms",
      status: "published",
      label: "4. World and rooms",
      title: "Set up a world and a room",
      blocks: [
        { id: "summary", type: "paragraph", text: "You can decide what kind of place your personas live in, who you are there, and which rooms it has. Each room has its own chat and its own personas. Carry on in the same chat." },
        {
          id: "steps",
          type: "steps",
          title: "Decide together",
          items: [
            { id: "ask", title: "Ask what there is to decide", body: "You can take one of the samples, change it, or describe your own.", send: "Let's decide what our world is like. Ask me what I need to decide.", image: shot("en", "world-question", "Seorangi lists four things to decide and shows a table of five sample worlds, from a small company to a ship among the stars") },
            { id: "choose", title: "Choose a world and ask for a room", body: "Here we take the seaside village and add a room called Market. If your samples have other numbers or names, change the sentence to match.", send: "Let's take 3, and keep the name Duskfold. I'm the neighbour who has just moved in, so call me \"neighbour\". Make a room called Market too, with Bori and Dduktak in it.", image: shot("en", "world-room", "Seorangi shows the text for the world, for you, and for the Market room, and asks whether to write it down", "Here the bot shows everything first and asks before it writes.") },
            { id: "write", title: "Have it written down", body: "The bot writes down the world, makes the room, and opens its chat. The last sentence here answers a question the bot had put on Orca's to-do list. Leave it out if there's no such question.", send: "Yes, write it down like that, and open the Market chat. And the app is just for me, on my phone, so you can close that question.", image: shot("en", "world-done", "Seorangi says the world is written down, the Market room is made, and its chat is open") },
            { id: "visit", title: "Visit the room", body: "Select the Market tab. Someone in the room welcomes you. The name of the tab is the name of the room, so don't rename it.", image: shot("en", "room-greeting", "Bori the dog welcomes you to the Market chat and says Dduktak is there too") },
          ],
        },
        { id: "check-first", type: "note", title: "When does it ask first?", text: "For a new world, room, or persona, the bot shows you everything first and asks before it writes. If you want it written right away, say “Do it without asking.” Facts you mention in a conversation are written down without a question, and the bot tells you what it wrote. If something isn't what you meant, ask the bot to change it. Now and then a bot may still skip the summary." },
      ],
      ...evidence("README.md#start-in-orca", "README.md#when-something-is-wrong"),
    },
    {
      id: "memory",
      status: "published",
      label: "5. Memory",
      title: "Have them remember what you decide",
      blocks: [
        {
          id: "steps",
          type: "steps",
          title: "Remember and ask again",
          items: [
            { id: "remember", title: "Say what to remember", body: "Go back to the chat where you first said hello and tell them what you've decided. It goes into the memories in your folder.", send: "I've decided that I'll pick the one thing myself, the night before. Remember that.", image: shot("en", "remember", "Seorangi says the decision is written down and explains how it changes the plan for the app") },
            { id: "ask-again", title: "Ask in a new chat", body: "Open another chat with ＋ and ask a different persona. They know what you decided.", send: "Bori, who picks the one thing for the day?", image: shot("en", "memory-new-chat", "In a new chat, Bori answers that you pick the one thing yourself the night before", "A different chat and a different persona, but the same memory.") },
          ],
        },
      ],
      ...evidence("README.md#what-it-does"),
    },
    {
      id: "side-panel",
      status: "published",
      label: "6. Side panel",
      title: "Call someone by clicking a face",
      blocks: [
        { id: "summary", type: "paragraph", text: "The side panel shows your personas on the right side of Orca. It needs Orca 1.4.246 or later and has only been tried on Windows. The bot makes the panel, but only you can turn it on." },
        {
          id: "steps",
          type: "steps",
          title: "Make the panel and turn it on",
          items: [
            { id: "ask", title: "Ask for the panel", body: "Write “seogo panel” to be sure the bot makes the right one. It shows what it will do. If that looks right, say yes.", send: "Make the seogo panel on the right side of Orca. I want to call people by clicking their faces. Name it Duskfold." },
            { id: "review", title: "Find it under Plugins", body: "Select Plugins in the left sidebar, then Installed. Select Review on the panel's card.", image: shot("en", "plugin-card", "The Duskfold card under Installed, with the Review button") },
            { id: "enable", title: "Read it and enable it", body: "Orca shows that a plugin like this has full access: it runs its own code with your user account. The seogo panel runs only seogo and uses no network. The “Dev · unverified” badge is there because the panel was made on this computer and loaded as a development plugin. It doesn't tell you whether the plugin is safe or dangerous. If you agree, select Enable plugin.", images: [shot("en", "plugin-title", "The top of the Duskfold plugin page, with the badges Full access and Dev, unverified"), shot("en", "plugin-buttons", "The buttons Keep off and Enable plugin")] },
            { id: "room", title: "Open the panel and choose a room", body: "Go back to the bot's chat and select the Duskfold tab at the top right. If the right sidebar is closed, open it with the button in the top right corner. When your personas appear, choose a room from the list at the top.", image: shot("en", "panel", "The Duskfold panel with the Market room selected and Bori and Dduktak below") },
            { id: "click", title: "Click a face", body: "The panel calls that persona in the room's chat, and they answer there.", image: shot("en", "panel-call", "Dduktak answers in the Market chat after being clicked in the panel on the right", "Dduktak was called with a click.") },
          ],
        },
      ],
      ...evidence("README.md#start-in-orca", "docs/clients/orca.md"),
    },
    {
      id: "faces",
      status: "published",
      label: "7. Face pictures",
      title: "Turn face pictures off and on",
      blocks: [
        { id: "summary", type: "paragraph", text: "If the pictures take up too much space, you can turn them off for one room. The name labels stay, and other rooms keep their pictures." },
        {
          id: "steps",
          type: "steps",
          title: "Turn them off and on again",
          items: [
            { id: "off", title: "Turn them off", body: "Send this in the room's chat. Here that's Market.", send: "Don't show the face pictures in this room." },
            { id: "try", title: "Try it", body: "Ask everyone something. The answers come with name labels only.", send: "Everyone, give me one name each for the first screen.", image: shot("en", "faces-off", "Bori and Dduktak answer with name labels and no face pictures") },
            { id: "on", title: "Turn them back on", body: "The pictures return with the next answer.", send: "Show the face pictures again.", image: shot("en", "faces-on", "Bori answers with a face picture again") },
          ],
        },
      ],
      ...evidence("README.md#what-it-does"),
    },
    {
      id: "manage",
      status: "published",
      label: "8. Check, update, disconnect",
      title: "Look after your setup",
      blocks: [
        {
          id: "check",
          type: "steps",
          title: "Check that it works",
          items: [
            { id: "ask", title: "Ask the bot", body: "It checks the connection, the server, and your folder.", send: "Is seogo connected and working?", image: shot("en", "check", "Seorangi reports that seogo is connected, the server answers, and the folder has no errors or warnings") },
          ],
        },
        { id: "update-text", type: "note", title: "Update seogo", text: "Run `seogo update` in a terminal. It shows what will change and asks before it does anything. On macOS (not tested), it replaces only the program and tells you how to restart the servers. To bring your bot's instructions up to date too, run `seogo setup` in my-team after the update. It only shows what would change; read it, then run the command it names. Then open a new chat. If you want the previous version back instead, run `seogo update --back` and open a new chat. If that version is 0.6.1 or earlier and you turned on the answer-first setting or the weekly automation, turn them off in my-team before you go back: run `seogo setup --apply --answer-first off`, then `seogo setup --apply --weekly off`." },
        { id: "update", type: "code", caption: "Update", language: "sh", code: "seogo update", copy: true },
        { id: "update-setup", type: "code", caption: "After an update: see what changes for the bot (in my-team)", language: "sh", code: "seogo setup", copy: true },
        { id: "update-back", type: "code", caption: "Go back to the previous version", language: "sh", code: "seogo update --back", copy: true },
        {
          id: "disconnect",
          type: "steps",
          title: "Disconnect seogo from the bot",
          items: [
            { id: "ask", title: "Ask what would change", body: "The bot shows what disconnecting would change: its seogo tools, the seogo part of its instructions, the side panel, and, if you set them up, the automation that commits every day and the one that tells you every week what to look at. The personas, rooms, and memories in my-team aren't touched.", send: "How would I disconnect seogo from this bot? Show me what would change before you do anything.", image: shot("en", "disconnect", "Seorangi lists four things that disconnecting would change and says nothing has changed so far", "This is only the preview. We didn't actually disconnect the bot or remove the server for this guide.") },
            { id: "server", title: "Stop the server too, if you want", body: "After disconnecting, the server still starts when you log in. To stop it, run this in my-team. It only shows the commands you need and removes nothing by itself. On Windows it prints two lines: paste them into PowerShell to stop the server and remove its login task. You don't need administrator rights. If you run `seogo setup --apply` later, the server is registered again, unless autostart is set to false in `.seogo/setup.toml` in my-team.", commands: [{ caption: "Show how to remove the server", language: "sh", code: "seogo service uninstall" }] },
          ],
        },
      ],
      ...evidence("README.md#quick-start", "docs/clients/orca.md"),
    },
    {
      id: "several-computers",
      status: "published",
      label: "Several computers",
      title: "If you use several computers",
      blocks: [
        { id: "summary", type: "paragraph", text: "We recommend keeping the bot, its folder, and seogo on one computer. Connect your other computers through [Orca's remote connection](https://orca.dev/docs/remote-servers), and the bot can give them work. That way there's nothing to merge, and your private memories and the bot's chats stay in one place. Orca calls this feature beta." },
        { id: "tried", type: "paragraph", text: "We use this setup ourselves: two Windows PCs on the same local network, connected both ways, with the bot on only one of them. The bot gives the other PC work. We haven't tried it with Tailscale. With seogo 0.6.4 or earlier, the bot may suggest copying the folder to the other computer. If so, tell it you want one bot and Orca's remote connection." },
        {
          id: "remote",
          type: "steps",
          title: "Let the bot give work to another computer",
          items: [
            { id: "prepare", title: "Prepare both computers", body: "Install the Orca desktop app on both and keep it up to date. Connect them through a private network: Tailscale, which Orca recommends, or the same local network. On the other computer, add the project to work on to Orca (its own copy, not the bot's folder), then install the agent that will work there and log in to it. That computer doesn't need seogo or a bot." },
            { id: "connect", title: "Connect them", body: "In Orca on the other computer, make an access link under “Share this computer”. In Orca on the computer with the bot, select “Add server”, paste the link, and give the other computer a name. [Orca's guide](https://orca.dev/docs/remote-servers#recommended-desktop-app--tailscale) shows each step. There, “server” means the other computer, and “client” or “laptop” means the computer with the bot." },
            { id: "ask", title: "Ask the bot", body: "Tell the bot what to do and on which computer, using the name you gave it." },
            { id: "both-ways", title: "Connect the other way too, if you want", body: "To control the bot's computer from the other one, make a second link on the computer with the bot and add it on the other. In our setup, the bot then also appears on the other computer, and its chats can be continued there while the bot's computer is on. Orca's docs don't clearly say this, so it may be different in other setups." },
          ],
        },
        { id: "link", type: "warning", title: "Keep the link private", text: "An access link is like a password: whoever has it can use the files and terminals of the computer that made it. Connect only your own computers, and never open Orca's port to the internet. If a link reaches someone else, revoke it in Orca's settings on the computer that made it." },
        { id: "stay-on", type: "note", title: "Keep the bot's computer on and make backups", text: "The computer with the bot must be on, awake, and online, with Orca running. So must the other computer while an agent works there. The bot's computer may hold the only copy of your folder, so run `seogo backup` in my-team and keep the zip file somewhere else too. Private memories are saved only if you add `--private`, in a second file that isn't encrypted. Keep both files private." },
        { id: "one-each", type: "paragraph", text: "A bot on each computer is fine if each has its own folder and repository. If no computer can stay on, or you must work offline, give each one a copy of the same repository and bring the copies together with `seogo sync`. Each then has its own bot and chats. See [seogo's docs](https://github.com/cellaxon/seogo/blob/main/docs/clients/orca.md#several-computers)." },
      ],
      ...evidence("README.md", "docs/clients/orca.md#several-computers", "docs/config.md#backups", "https://orca.dev/docs/remote-servers"),
      lastReviewedRevision: "seogo main after 0.6.4",
    },
    {
      id: "troubleshooting",
      status: "published",
      label: "Troubleshooting",
      title: "If something goes wrong",
      blocks: [
        { id: "summary", type: "paragraph", text: "The commands below are for a terminal. Where it says my-team, go to that folder first with `cd ~/my-team`." },
        {
          id: "table",
          type: "table",
          columns: ["Problem", "What to do"],
          rows: [
            ["The terminal doesn't find seogo", "Close Orca, start it again, and open a new terminal. A program that was already running may not know the new `PATH`."],
            ["seogo init stopped halfway", "Run `seogo init my-team` in your home folder again. It picks up where it left off."],
            ["seogo init didn't ask for a bot", "Run `orca bot list` in the same terminal. It must show helper. (On Linux, outside Orca, the command is `orca-ide`.) Then run `seogo setup --apply --connect \"orca=helper\"` in my-team. If that command stops with a message that includes “stopped after 5s”, Orca took too long to answer. Run the same command again."],
            ["The bot doesn't see the seogo tools", "Open a new chat with ＋. If that doesn't help, run `orca bot tools --bot helper` and check that seogo is listed. The output can contain a secret token, so don't share it."],
            ["The bot reports a seogo error", "Run `seogo status` in my-team. If it shows `\"starting\":true`, wait. If not, run `seogo doctor` to see why it didn't start."],
            ["An answer has no name label", "Run `seogo doctor` in my-team. It tells you whether the seogo section is in the bot's instructions. Then open a new chat."],
            ["The panel isn't under Installed", "Run `seogo setup --apply --panel \"Members\"` in my-team to make it. Use the name you want in place of Members."],
          ],
        },
      ],
      ...evidence("README.md#when-something-is-wrong"),
    },
  ],
};

const ko: HavenHelpPageContent = {
  language: "ko",
  meta: {
    homeLabel: "CELLAXON 홈",
    headerNavLabel: "도움말 탐색",
    skipLabel: "도움말 본문으로 건너뛰기",
    tocLabel: "도움말 목차",
    tocTitle: "도움말 목차",
    contactLabel: "seogo 문의",
    zoomLabel: "이미지 크게 보기",
    closeLabel: "닫기",
    sendLabel: "보낼 말",
    copyLabel: "복사",
    copiedLabel: "복사했습니다",
  },
  hero: {
    id: "hero",
    status: "미리 보기 제공 중",
    title: "seogo 도움말",
    lead: "seogo는 Orca의 봇에게 AI 인물들과 그들이 모이는 방, 함께 쓰는 기억을 줍니다. 아무것도 없는 상태에서 첫 대화를 나누기까지 차례로 안내합니다.",
    note: "설치도 사용도 채팅으로 합니다. 봇의 답은 할 때마다 달라서 화면과 똑같이 나오지는 않습니다.",
    mediaAlt: "Orca 채팅에서 질문 하나에 고양이 서랑이, 강아지 보리, 비버 뚝딱이 차례로 답한 화면",
    ...evidence("README.ko.md#orca에서-시작하기"),
  },
  boundary: {
    id: "product-boundary",
    title: "seogo와 Orca",
    body: "seogo는 CELLAXON이 독자적으로 개발합니다. Orca는 CELLAXON의 제품이 아닙니다.",
    footerLine: "seogo는 CELLAXON이 독자적으로 개발합니다.",
    ...evidence("README.ko.md#orca와-다른-도구"),
  },
  sections: [
    {
      id: "before-you-start",
      status: "published",
      label: "시작하기 전에",
      title: "준비할 것",
      blocks: [
        {
          id: "needs",
          type: "facts",
          items: [
            { id: "orca", title: "Orca", body: "seogo는 Orca에서 쓰도록 만들었습니다. Orca는 CELLAXON의 제품이 아닙니다. 옆 패널을 쓰려면 Orca 1.4.246 이상이 필요하고, 나머지는 패널 없이도 됩니다." },
            { id: "agent", title: "Claude Code", body: "Orca에서 Claude Code에 로그인해 두어야 합니다. 이 도움말의 순서는 Windows의 Orca에서 Claude Code로만 해 보았습니다." },
            { id: "version", title: "seogo 0.6.1 이상", body: "2단계에서 봇이 설치합니다. 아직 미리 보기(0.x) 단계라 바뀌는 것이 있을 수 있습니다." },
          ],
        },
        { id: "screens", type: "note", title: "화면에 대해", text: "화면은 Windows에서 Orca 1.4.324와 seogo 0.6.0으로 찍었습니다. 다만 6단계의 플러그인 카드는 seogo 0.6.3으로 찍었습니다. seogo 0.6.2부터는 ‘사람’이라고 하던 곳에 ‘인물’이라고 나옵니다. 다른 화면의 봇 답에는 예전 말이 남아 있는 곳이 있습니다. 화면에 C:\\demo로 나오는 곳에는 내 홈 폴더가 나옵니다. macOS용 seogo는 시험하지 않았고, macOS와 Linux에서 화면이 어떻게 보이는지도 확인하지 않았습니다." },
      ],
      ...evidence("README.ko.md#orca에서-시작하기", "README.ko.md#빠른-시작", "docs/clients/orca.md"),
    },
    {
      id: "make-a-bot",
      status: "published",
      label: "1. 봇 만들기",
      title: "Orca에서 봇 만들기",
      blocks: [
        {
          id: "steps",
          type: "steps",
          title: "봇 만들기",
          items: [
            { id: "new", title: "새 봇 누르기", body: "왼쪽 사이드바의 Bots 아래에 있습니다. 보이지 않으면 Bots 옆의 +를 누르고 새 봇을 고릅니다. 템플릿을 고르는 화면이 나오면 템플릿 없이 처음부터 만듭니다.", image: shot("ko", "new-bot-button", "Orca 왼쪽 사이드바의 Bots 아래에 있는 새 봇") },
            { id: "create", title: "이름을 적고 생성 누르기", body: "이름은 helper로 하고, 무엇을 하는 봇인지 “내 프로젝트를 돕는다.”처럼 한 문장으로 적습니다. 호스트가 이 PC인지도 확인합니다. 봇이 만들어지면 홈 채팅이 열립니다.", image: shot("ko", "new-bot", "이름 helper, 설명 “내 프로젝트를 돕는다.”, 호스트 로컬 Windows와 생성 버튼이 있는 새 봇 창") },
          ],
        },
      ],
      ...evidence("README.ko.md#orca에서-시작하기"),
    },
    {
      id: "install",
      status: "published",
      label: "2. 설치하고 연결하기",
      title: "봇에게 seogo 설치 부탁하기",
      blocks: [
        { id: "summary", type: "paragraph", text: "봇의 홈 채팅에서 합니다. seogo를 설치하고, 인물들이 지낼 폴더를 만들고, 그 폴더를 봇과 연결하는 순서입니다. 봇은 PC에서 무언가를 바꾸기 전에 할 일을 알려 주고 대답을 기다립니다." },
        {
          id: "steps",
          type: "steps",
          title: "설치하고 연결하기",
          items: [
            { id: "ask", title: "부탁하는 말 보내기", body: "아래 문장을 복사해 그대로 보냅니다.", send: "https://github.com/cellaxon/seogo 를 이 컴퓨터에 설치하고, 내 홈 폴더에 my-team 폴더를 만들어서 너와 연결해 줘. README.ko.md의 \"Orca에서 시작하기\"를 먼저 읽어. 내가 정할 것은 여기서 하나씩 물어보고, 컴퓨터에 무엇을 하기 전에는 할 일을 쉬운 말로 보여 준 다음 내 대답을 기다려.", image: shot("ko", "install-plan", "봇이 전체 순서와 설치할 때 하는 일을 설명하고 이대로 설치할지 묻는 화면", "이런 답이 나옵니다. 아직 아무것도 설치하지 않았습니다.") },
            { id: "install", title: "설치하기", body: "설명을 읽고 괜찮으면 설치해 달라고 합니다. 봇이 seogo의 GitHub 릴리스에서 설치 스크립트를 내려받아 실행합니다. 관리자 권한은 필요 없고, 내려받은 프로그램이 맞는지 체크섬으로 확인합니다.", send: "응, 설치해 줘.", image: shot("ko", "folder-access", "seogo 0.6.0 설치가 끝났다고 알리고, 폴더를 고치기도 허용할지 읽기만 허용할지 묻는 화면", "설치가 끝나면 에이전트가 폴더에서 어디까지 할 수 있게 할지 묻습니다.") },
            { id: "access", title: "접근 권한 고르기", body: "중요한 선택입니다. ‘고치기도 허용’을 고르면 이 폴더에 연결한 에이전트가 폴더의 파일을 더하고 고칠 수 있습니다. 그래야 봇이 인물, 방, 기억을 적을 수 있습니다. ‘읽기만 허용’을 고르면 채팅에서 인물을 더할 수 없습니다. 이 도움말은 고치기도 허용한 상태로 이어집니다. 답에 번호가 없거나 순서가 다르면 아래 문장 대신 “고치기도 허용으로 해 줘.”라고 보내세요. 나중에 봇이 적어도 되는지 물으면 좋다고 답하면 됩니다.", send: "1번으로 해 줘.", image: shot("ko", "panel-name", "서랑이, 보리, 뚝딱이 있는 폴더를 만들었다고 알리고 옆 패널의 이름을 묻는 화면", "폴더가 만들어졌습니다. 이어서 옆 패널의 이름을 묻습니다.") },
            { id: "panel", title: "패널은 나중으로 미루기", body: "옆 패널은 6단계에서 만들 테니 지금은 건너뜁니다.", send: "패널은 나중에 만들게. 지금은 없음으로 해 줘.", image: shot("ko", "connection-plan", "연결하면 PC, 폴더, 봇의 지침에서 바뀌는 것을 보여 주고 이대로 연결할지 묻는 화면", "연결하면 바뀌는 것을 미리 보여 줍니다.") },
            { id: "connect", title: "바뀌는 것을 읽고 연결하기", body: "seogo 서버가 지금 켜지고, 로그인할 때마다 켜집니다. 이 PC 안에서만 접속됩니다. 서버에 접속할 때 쓰는 비밀 토큰은 my-team 폴더 밖, 이 PC에 저장됩니다. 남에게 보여 주지 마세요. 봇에는 seogo 도구가 생기고, 봇의 지침에는 seogo에 관한 내용이 더해집니다. 연결한 뒤에는 폴더에 있는 글이 봇의 행동을 정하므로 믿을 수 있는 내용만 넣으세요. 봇의 그림을 서랑이 그림으로 바꿀지 묻기도 합니다. 원하는 대로 답하면 됩니다. 바꾸겠다고 하면 그림을 직접 올리는 방법을 알려 줍니다.", send: "좋아, 연결해 줘.", image: shot("ko", "connected", "연결이 끝났다고 알리고 새 채팅에서 인사하는 방법을 안내하는 화면", "연결했습니다. 이제 새 채팅을 엽니다.") },
          ],
        },
        {
          id: "terminal",
          type: "steps",
          title: "봇이 하지 못하면 터미널로 하기",
          items: [
            { id: "install", title: "seogo 설치하기", body: "Orca 안에서 터미널을 열고 내 PC에 맞는 명령을 실행합니다. seogo의 GitHub 릴리스에서 설치 스크립트를 내려받아 실행하는 명령입니다. 관리자 권한은 필요 없고, 내려받은 프로그램이 맞는지 체크섬으로 확인합니다. 스크립트를 먼저 살펴보고 싶으면 [README의 빠른 시작](https://github.com/cellaxon/seogo/blob/main/README.ko.md#빠른-시작)을 보세요. macOS와 Linux에서 `PATH`에 넣을 두 줄이 나오면 둘 다 실행합니다.", commands: [
              { caption: "Windows(PowerShell)", language: "powershell", code: INSTALL_WINDOWS },
              { caption: "macOS(시험하지 않음), Linux", language: "sh", code: INSTALL_UNIX },
            ] },
            { id: "start", title: "폴더 만들기", body: "홈 폴더로 가서 준비를 시작합니다.", commands: [{ caption: "모든 시스템", language: "sh", code: START }] },
            { id: "answer", title: "묻는 것에 답하기", body: "제안하는 답이 괜찮으면 Enter를 누릅니다. 인물의 언어가 `en`으로 나오면 `ko`를 적습니다. 봇, 봇에게 줄 안내의 언어, 패널을 묻는 세 질문은 잘 보고 답해야 합니다. 바로 아래 세 순서에서 하나씩 설명합니다." },
            { id: "bot", title: "봇 고르기", body: "이 폴더의 인물로 답할 봇을 물으면 helper의 번호를 적습니다. Enter만 누르지 마세요. ‘나중에’라는 뜻이라 봇이 연결되지 않습니다." },
            { id: "language", title: "봇에게 줄 안내의 언어 고르기", body: "질문 끝에 ‘(Enter: ko)’가 있으면 Enter를 누릅니다. 없으면 `ko`의 번호를 적습니다. 제안하는 답이 없는데 Enter만 누르면 봇이 연결되지 않습니다." },
            { id: "no-panel", title: "패널은 나중으로 미루기", body: "패널의 이름을 골라 달라고 하면 ‘만들지 않음’의 번호를 적습니다. Enter만 누르면 패널이 지금 만들어집니다. 패널은 ‘6. 옆 패널’에서 만듭니다." },
            { id: "confirm", title: "할 일을 읽고 진행하기", body: "PC에서 할 일을 모두 보여 줍니다. 읽어 보고 `y`를 적으면 진행합니다. Enter만 누르거나 ‘예’, ‘네’라고 적으면 진행하지 않습니다. 잘못 답했으면 홈 폴더에서 `seogo init my-team`을 다시 실행합니다. 끝나면 다음 순서로 갑니다." },
            { id: "picture", title: "봇의 그림 고르기(선택)", body: "모두 끝난 뒤 “서랑이 사진으로 바꿀까요?”라고 물을 때도 있습니다. 봇의 그림을 바꿀지 묻는 것입니다. 그대로 두려면 `n`을 적습니다. Enter만 누르면 ‘예’라는 뜻이라 Orca에 봇의 채팅이 열리고, 그림을 직접 올리는 방법이 터미널에 나옵니다. 이제 ‘3. 처음 이야기하기’로 갑니다." },
          ],
        },
      ],
      ...evidence("README.ko.md#orca에서-시작하기", "README.ko.md#터미널에서-같은-일-하기"),
    },
    {
      id: "first-conversation",
      status: "published",
      label: "3. 처음 이야기하기",
      title: "세 인물과 인사하기",
      blocks: [
        { id: "summary", type: "paragraph", text: "폴더에는 처음부터 세 인물이 있습니다. 폴더를 돌보는 사서 고양이 서랑이, 무엇이든 먼저 해 보는 길잡이 강아지 보리, 만들기 전에 재 보는 수리공 비버 뚝딱입니다." },
        {
          id: "steps",
          type: "steps",
          title: "이야기 시작하기",
          items: [
            { id: "new-chat", title: "새 채팅 열기", body: "지금까지 쓴 채팅에는 새 도구가 보이지 않습니다. 위쪽 탭 줄에서 ＋를 누르고 ‘helper · 사이드 채팅’ 아래의 Claude Code를 고릅니다.", image: shot("ko", "new-chat", "＋를 누르면 나오는 메뉴에서 helper · 사이드 채팅 아래에 있는 Claude Code") },
            { id: "hello", title: "인사하기", body: "답이 ‘[사서] 서랑이’ 같은 이름표로 시작하면 잘 된 것입니다. 서랑이가 이곳과 나에 대해 몇 가지 물어봐도 되는지 묻기도 합니다. 답해도 되고, 건너뛰거나 “알아서 해 줘”라고 해도 됩니다. 바로 다음 순서로 넘어가도 괜찮습니다.", send: "안녕?", image: shot("ko", "hello", "고양이 서랑이가 얼굴 그림, 이름표와 함께 인사하고 보리와 뚝딱을 소개한 화면") },
            { id: "everyone", title: "모두에게 묻기", body: "다들 어떻게 생각하는지 물으면 세 인물이 저마다 답합니다.", send: "다들 어떻게 생각해? 매일 할 일을 하나만 알려 주는 작은 앱을 만들려고 해. 무엇부터 하면 좋을까?", image: shot("ko", "everyone", "앱을 무엇부터 만들지에 대해 서랑이, 보리, 뚝딱이 각자 의견을 말한 화면", "질문 하나에 세 인물이 답했습니다.") },
            { id: "by-name", title: "이름을 불러 묻기", body: "이름을 부르면 그 인물만 답합니다.", send: "뚝딱아, 첫 화면에는 무엇이 있어야 할까?", image: shot("ko", "by-name", "뚝딱이 혼자 첫 화면에 필요한 세 가지를 설명한 화면") },
          ],
        },
      ],
      ...evidence("README.ko.md#orca에서-시작하기"),
    },
    {
      id: "world-and-rooms",
      status: "published",
      label: "4. 세계관과 방",
      title: "세계관과 방 정하기",
      blocks: [
        { id: "summary", type: "paragraph", text: "인물들이 어떤 곳에 사는지, 거기서 나는 누구인지, 어떤 방이 있는지 정할 수 있습니다. 방마다 채팅과 인물이 따로 있습니다. 앞에서 쓰던 채팅에서 이어서 합니다." },
        {
          id: "steps",
          type: "steps",
          title: "함께 정하기",
          items: [
            { id: "ask", title: "무엇을 정할지 묻기", body: "견본에서 골라도 되고, 고쳐도 되고, 직접 적어도 됩니다.", send: "우리 세계관을 정하자. 무엇을 정하면 되는지 물어봐 줘.", image: shot("ko", "world-question", "서랑이가 정할 것 네 가지와 작은 회사, 학교, 바닷가 마을 등 견본 다섯 개를 보여 준 화면") },
            { id: "choose", title: "세계관을 고르고 방 부탁하기", body: "여기서는 바닷가 마을을 고르고 장터라는 방을 만듭니다. 견본의 번호나 이름이 다르게 나오면 문장을 그에 맞게 고쳐 보내세요. 봇은 적을 내용을 모두 보여 주고, 이대로 적을지 묻습니다. 이때는 아직 아무것도 적지 않았습니다.", send: "3번으로 하자. 이름은 그대로 노을갈피. 거기서 나는 새로 이사 온 이웃이고, 나를 \"이웃님\"이라고 불러 줘. 장터라는 방도 하나 만들어서 보리와 뚝딱을 넣어 줘." },
            { id: "write", title: "적고 채팅 열기", body: "봇이 세계관과 방을 적고 장터 방의 채팅을 엽니다.", send: "좋아, 그대로 적어 줘. 장터 방의 채팅도 열어 줘." },
            { id: "visit", title: "방에 들어가기", body: "장터 탭을 누르면 방에 있는 인물이 맞아 줍니다. 탭의 이름이 곧 방의 이름이니 바꾸지 마세요.", image: shot("ko", "room-greeting", "장터 채팅에서 강아지 보리가 인사하는 화면") },
          ],
        },
        { id: "check-first", type: "note", title: "적기 전에 물어보나요?", text: "새 세계관, 방, 인물은 적을 내용을 먼저 보여 주고 적어도 되는지 묻습니다. 바로 적기를 원하면 “묻지 말고 바로 해”라고 하세요. 대화하면서 알려 준 사실은 묻지 않고 적은 다음 무엇을 적었는지 알려 줍니다. 뜻과 다르게 적힌 것이 있으면 고쳐 달라고 하면 됩니다. 봇이 요약을 건너뛰는 일도 드물게 있을 수 있습니다." },
      ],
      ...evidence("README.ko.md#orca에서-시작하기", "README.ko.md#잘-안-될-때"),
    },
    {
      id: "memory",
      status: "published",
      label: "5. 기억하기",
      title: "정한 것 기억하게 하기",
      blocks: [
        {
          id: "steps",
          type: "steps",
          title: "기억하게 하고 다시 묻기",
          items: [
            { id: "remember", title: "기억할 것 말하기", body: "처음 인사한 채팅으로 돌아가서 정한 것을 말합니다. 폴더의 기억에 적힙니다.", send: "할 일은 내가 전날 밤에 직접 고르는 걸로 정했어. 기억해 둬.", image: shot("ko", "remember", "서랑이가 정한 것을 기억에 적었다고 알리는 화면", "봇이 앞에서 Orca의 할 일 목록에 올려 둔 질문도 답이 정해져 함께 닫혔습니다.") },
            { id: "ask-again", title: "새 채팅에서 묻기", body: "＋로 채팅을 하나 더 열고 다른 인물에게 물어봅니다. 앞에서 정한 것을 알고 있습니다.", send: "보리야, 할 일은 누가 고르기로 했지?", image: shot("ko", "memory-new-chat", "새 채팅에서 보리가 할 일은 전날 밤에 직접 고르기로 했다고 답한 화면", "채팅도 인물도 다르지만 같은 기억을 씁니다.") },
          ],
        },
      ],
      ...evidence("README.ko.md#하는-일"),
    },
    {
      id: "side-panel",
      status: "published",
      label: "6. 옆 패널",
      title: "얼굴을 눌러 부르기",
      blocks: [
        { id: "summary", type: "paragraph", text: "옆 패널을 켜면 Orca 오른쪽에 인물들이 나옵니다. Orca 1.4.246 이상이 필요하고, Windows에서만 써 보았습니다. 패널은 봇이 만들지만 켜는 것은 직접 해야 합니다." },
        {
          id: "steps",
          type: "steps",
          title: "패널을 만들고 켜기",
          items: [
            { id: "ask", title: "패널 부탁하기", body: "‘seogo 패널’이라고 적으면 확실합니다. 봇이 할 일을 보여 주면 읽고 좋다고 답합니다.", send: "Orca 오른쪽에 seogo 패널을 만들어 줘. 얼굴을 눌러서 부르고 싶어. 이름은 노을갈피로 해 줘." },
            { id: "review", title: "플러그인에서 찾기", body: "왼쪽 사이드바에서 플러그인을 누르고 설치됨을 고릅니다. 패널 카드에서 검토를 누릅니다.", image: shot("ko", "plugin-card", "설치됨에 나온 노을갈피 카드와 검토 버튼") },
            { id: "enable", title: "읽고 활성화하기", body: "Orca는 이런 플러그인에 전체 접근 권한이 있다고 알려 줍니다. 내 사용자 계정으로 코드를 실행한다는 뜻입니다. seogo 패널은 seogo만 실행하고 네트워크를 쓰지 않습니다. ‘개발 · 미검증’은 이 PC에서 만들어 개발용 플러그인으로 불러왔기 때문에 나오는 표시입니다. 위험하다는 뜻도, 안전하다는 보증도 아닙니다. 괜찮으면 플러그인 활성화를 누릅니다.", images: [shot("ko", "plugin-title", "노을갈피 플러그인 화면의 제목과 ‘전체 접근 권한’, ‘개발 · 미검증’ 표시"), shot("ko", "plugin-buttons", "꺼짐 유지 버튼과 플러그인 활성화 버튼")] },
            { id: "room", title: "패널을 열고 방 고르기", body: "봇의 채팅으로 돌아가 오른쪽 위의 노을갈피 탭을 누릅니다. 오른쪽 사이드바가 닫혀 있으면 오른쪽 위 구석의 버튼으로 엽니다. 인물들이 나오면 위에 있는 목록에서 방을 고릅니다.", image: shot("ko", "panel", "장터 방을 고르면 보리와 뚝딱이 나오는 노을갈피 패널") },
            { id: "click", title: "얼굴 누르기", body: "누른 인물을 그 방의 채팅에서 부르고, 그 인물이 거기서 답합니다.", image: shot("ko", "panel-call", "오른쪽 패널에서 뚝딱을 누르자 장터 채팅에서 뚝딱이 답한 화면", "뚝딱을 눌러 불렀습니다.") },
          ],
        },
      ],
      ...evidence("README.ko.md#orca에서-시작하기", "docs/clients/orca.md"),
    },
    {
      id: "faces",
      status: "published",
      label: "7. 얼굴 그림",
      title: "얼굴 그림 끄고 켜기",
      blocks: [
        { id: "summary", type: "paragraph", text: "그림이 자리를 많이 차지하면 방 하나에서만 끌 수 있습니다. 이름표는 그대로 나오고, 다른 방의 그림도 그대로입니다." },
        {
          id: "steps",
          type: "steps",
          title: "끄고 다시 켜기",
          items: [
            { id: "off", title: "끄기", body: "그림을 끌 방의 채팅에서 보냅니다. 여기서는 장터입니다.", send: "이 방에서는 얼굴 그림을 빼 줘." },
            { id: "try", title: "확인하기", body: "모두에게 물어보면 이름표만 나옵니다.", send: "다들, 첫 화면의 이름을 하나씩 지어 줘.", image: shot("ko", "faces-off", "보리와 뚝딱이 얼굴 그림 없이 이름표만 달고 답한 화면") },
            { id: "on", title: "다시 켜기", body: "다음 답부터 그림이 다시 나옵니다.", send: "얼굴 그림을 다시 보여 줘.", image: shot("ko", "faces-on", "뚝딱이 다시 얼굴 그림과 함께 답한 화면") },
          ],
        },
      ],
      ...evidence("README.ko.md#하는-일"),
    },
    {
      id: "manage",
      status: "published",
      label: "8. 점검, 업데이트, 연결 끊기",
      title: "점검하고 관리하기",
      blocks: [
        {
          id: "check",
          type: "steps",
          title: "잘 되는지 점검하기",
          items: [
            { id: "ask", title: "봇에게 묻기", body: "연결과 서버, 폴더를 살펴보고 알려 줍니다.", send: "서고가 잘 되고 있는지 점검해 줘.", image: shot("ko", "check", "서랑이가 서버와 폴더, 봇의 연결에 문제가 없다고 알리는 화면") },
          ],
        },
        { id: "update-text", type: "note", title: "seogo 업데이트하기", text: "터미널에서 `seogo update`를 실행합니다. 무엇이 바뀌는지 먼저 보여 주고 묻습니다. macOS(시험하지 않음)에서는 프로그램만 바꾸고 서버를 다시 시작하는 방법을 알려 줍니다. 업데이트한 뒤 봇의 지침까지 새 버전에 맞추려면 my-team에서 `seogo setup`을 실행합니다. 바뀌는 것만 보여 주고 끝나니, 읽어 보고 거기 나온 명령을 실행합니다. 그다음 새 채팅을 엽니다. 이전 버전으로 되돌리려면 `seogo update --back`을 실행하고 새 채팅을 엽니다. 이전 버전이 0.6.1 이하이고 ‘먼저 답하기’ 설정이나 매주 살펴볼 것을 알려 주는 자동화를 켰다면, 되돌리기 전에 my-team에서 `seogo setup --apply --answer-first off`, `seogo setup --apply --weekly off`를 차례로 실행해 끕니다." },
        { id: "update", type: "code", caption: "업데이트", language: "sh", code: "seogo update", copy: true },
        { id: "update-setup", type: "code", caption: "업데이트한 뒤 봇에서 바뀔 것 보기(my-team에서)", language: "sh", code: "seogo setup", copy: true },
        { id: "update-back", type: "code", caption: "이전 버전으로 되돌리기", language: "sh", code: "seogo update --back", copy: true },
        {
          id: "disconnect",
          type: "steps",
          title: "봇에서 연결 끊기",
          items: [
            { id: "ask", title: "무엇이 바뀌는지 묻기", body: "연결을 끊으면 무엇이 바뀌는지 먼저 보여 줍니다. 봇의 seogo 도구, 봇의 지침에 있는 seogo 내용, 옆 패널이 없어집니다. 매일 커밋하는 자동화나 매주 살펴볼 것을 알려 주는 자동화를 만들었다면 그것도 없어집니다. my-team에 있는 인물, 방, 기억은 그대로입니다.", send: "이 봇에서 서고 연결을 끊으려면 어떻게 돼? 하기 전에 무엇이 바뀌는지 보여 줘.", image: shot("ko", "disconnect", "서랑이가 연결을 끊으면 바뀌는 것 네 가지를 보여 주고 아직 아무것도 바꾸지 않았다고 알리는 화면", "미리 보기만 한 화면입니다. 이 도움말을 만들면서 실제로 연결을 끊거나 서버를 없애지는 않았습니다.") },
            { id: "server", title: "서버도 끄고 싶으면", body: "연결을 끊어도 서버는 로그인할 때마다 켜집니다. 끄려면 my-team에서 아래 명령을 실행합니다. 이 명령은 필요한 명령을 보여 주기만 하고 직접 지우지는 않습니다. Windows에서는 두 줄이 나옵니다. PowerShell에 붙여 넣으면 서버가 꺼지고 로그인할 때 켜는 작업도 없어집니다. 관리자 권한은 필요 없습니다. 나중에 `seogo setup --apply`를 실행하면 다시 등록되며, my-team의 `.seogo/setup.toml`에서 autostart를 false로 두면 등록되지 않습니다.", commands: [{ caption: "서버를 없애는 방법 보기", language: "sh", code: "seogo service uninstall" }] },
          ],
        },
      ],
      ...evidence("README.ko.md#빠른-시작", "docs/clients/orca.md"),
    },
    {
      id: "several-computers",
      status: "published",
      label: "여러 PC에서 쓰기",
      title: "PC를 여러 대 쓴다면",
      blocks: [
        { id: "summary", type: "paragraph", text: "봇과 폴더, seogo는 PC 한 대에만 두는 것을 권합니다. 다른 PC는 [Orca의 원격 연결](https://orca.dev/docs/remote-servers)(영어)로 이으면 봇이 그 PC에 일을 맡길 수 있습니다. 그러면 합칠 것이 없고, 비공개 기억과 봇의 채팅도 한곳에 있습니다. Orca는 이 기능이 아직 베타라고 합니다." },
        { id: "tried", type: "paragraph", text: "이 방법은 직접 쓰고 있습니다. 같은 네트워크에 있는 Windows PC 두 대를 양쪽으로 연결하고, 봇은 한 대에만 두었습니다. 봇은 다른 PC에 일을 맡깁니다. Tailscale로는 아직 해 보지 않았습니다. seogo 0.6.4까지는 봇이 폴더를 다른 PC에 복제하자고 할 수도 있습니다. 그러면 봇은 하나만 두고 Orca의 원격 연결을 쓰겠다고 말하세요." },
        {
          id: "remote",
          type: "steps",
          title: "봇이 다른 PC에 일을 맡기게 하기",
          items: [
            { id: "prepare", title: "두 PC 준비하기", body: "두 PC에 Orca 데스크톱 앱을 설치하고 최신 버전으로 업데이트합니다. 두 PC는 남이 들어올 수 없는 네트워크로 이어져 있어야 합니다. Orca가 권하는 Tailscale을 쓰거나, 집이나 사무실의 같은 네트워크를 쓰면 됩니다. 다른 PC에는 봇의 폴더가 아니라 일할 프로젝트를 따로 받아 Orca에 더합니다. 그리고 거기서 일할 에이전트를 설치해 로그인합니다. 그 PC에는 seogo도 봇도 필요 없습니다." },
            { id: "connect", title: "연결하기", body: "다른 PC의 Orca에서 ‘이 컴퓨터 공유’로 액세스 링크를 만듭니다. 봇이 있는 PC의 Orca에서는 ‘서버 추가’를 눌러 그 링크를 붙여 넣고, 다른 PC의 이름을 적습니다. 자세한 순서는 [Orca의 안내](https://orca.dev/docs/remote-servers#recommended-desktop-app--tailscale)(영어)에 있습니다. 거기서 ‘server’는 다른 PC이고, ‘client’나 ‘laptop’은 봇이 있는 PC입니다." },
            { id: "ask", title: "봇에게 부탁하기", body: "무슨 일을 어느 PC에서 할지 봇에게 말합니다. PC는 연결할 때 적은 이름으로 부릅니다." },
            { id: "both-ways", title: "원하면 반대쪽으로도 연결하기", body: "다른 PC에서 봇이 있는 PC를 다루고 싶으면, 봇이 있는 PC에서 링크를 하나 더 만들어 다른 PC에 더합니다. 직접 연결해 보니 다른 PC에도 봇이 나타났고, 봇이 있는 PC가 켜져 있으면 거기서 봇의 채팅을 이어 갈 수 있었습니다. Orca 문서에 분명히 나와 있는 내용은 아니라서 다른 환경에서는 다를 수 있습니다." },
          ],
        },
        { id: "link", type: "warning", title: "링크는 남에게 주지 마세요", text: "액세스 링크는 비밀번호와 같습니다. 링크를 가진 사람은 링크를 만든 PC의 파일과 터미널을 쓸 수 있습니다. 내 PC끼리만 연결하고, Orca의 포트를 인터넷에 열지 마세요. 링크가 남에게 넘어갔으면 링크를 만든 PC의 Orca 설정에서 무효화하세요." },
        { id: "stay-on", type: "note", title: "봇이 있는 PC는 켜 두고 백업하세요", text: "봇이 있는 PC는 잠들지 않고 켜져 있어야 하며, 네트워크에 연결되고 Orca가 실행 중이어야 합니다. 에이전트가 일하는 동안에는 다른 PC도 마찬가지입니다. 폴더가 봇이 있는 PC에만 있을 수 있으니, my-team에서 `seogo backup`을 실행하고 만들어진 zip 파일을 다른 곳에도 두세요. 비공개 기억은 `--private`을 붙여야 저장되며, 암호화되지 않은 두 번째 파일에 따로 담깁니다. 두 파일 모두 남에게 보이지 마세요." },
        { id: "one-each", type: "paragraph", text: "PC마다 폴더와 저장소가 따로 있으면 봇을 하나씩 두어도 괜찮습니다. 늘 켜 둘 PC가 없거나 오프라인에서 일해야 하면, PC마다 같은 저장소의 사본을 두고 `seogo sync`로 합칠 수 있습니다. 이때 봇과 채팅은 PC마다 따로입니다. 자세한 것은 [seogo 문서](https://github.com/cellaxon/seogo/blob/main/docs/clients/orca.md#several-computers)(영어)에 있습니다." },
      ],
      ...evidence("README.ko.md", "docs/clients/orca.md#several-computers", "docs/config.md#backups", "https://orca.dev/docs/remote-servers"),
      lastReviewedRevision: "seogo main after 0.6.4",
    },
    {
      id: "troubleshooting",
      status: "published",
      label: "문제 해결",
      title: "잘 안 될 때",
      blocks: [
        { id: "summary", type: "paragraph", text: "아래 명령은 터미널에서 실행합니다. my-team에서 하라고 적힌 것은 먼저 `cd ~/my-team`으로 그 폴더에 들어간 다음 실행합니다." },
        {
          id: "table",
          type: "table",
          columns: ["문제", "해결 방법"],
          rows: [
            ["터미널이 seogo를 찾지 못합니다", "Orca를 껐다가 다시 켜고 새 터미널을 엽니다. 이미 켜져 있던 프로그램은 바뀐 `PATH`를 모를 수 있습니다."],
            ["seogo init이 중간에 끝났습니다", "홈 폴더에서 `seogo init my-team`을 다시 실행하면 하던 데서 이어집니다."],
            ["seogo init이 봇을 묻지 않습니다", "같은 터미널에서 `orca bot list`를 실행하면 helper가 나와야 합니다. (Linux에서 Orca 밖의 터미널이면 명령이 `orca-ide`입니다.) 그다음 my-team에서 `seogo setup --apply --connect \"orca=helper\"`를 실행합니다. 이 명령이 “stopped after 5s”가 들어 있는 말과 함께 멈추면 Orca의 답이 늦은 것입니다. 같은 명령을 다시 실행합니다."],
            ["봇에게 seogo 도구가 보이지 않습니다", "＋로 새 채팅을 엽니다. 그래도 없으면 `orca bot tools --bot helper`를 실행해 seogo가 있는지 봅니다. 비밀 토큰이 나올 수 있으니 출력을 남에게 보이지 마세요."],
            ["봇이 seogo 오류를 알립니다", "my-team에서 `seogo status`를 실행합니다. `\"starting\":true`가 나오면 기다립니다. 아니면 `seogo doctor`를 실행해 왜 켜지지 않았는지 봅니다."],
            ["답에 이름표가 없습니다", "my-team에서 `seogo doctor`를 실행하면 봇의 지침에 seogo에 관한 내용이 들어 있는지 알려 줍니다. 그다음 새 채팅을 엽니다."],
            ["설치됨에 패널이 없습니다", "my-team에서 `seogo setup --apply --panel \"구성원\"`을 실행하면 만들어집니다. 구성원 자리에는 원하는 이름을 적습니다."],
          ],
        },
      ],
      ...evidence("README.ko.md#잘-안-될-때"),
    },
  ],
};

export const seogoHelpContent: Record<HavenHelpLanguage, HavenHelpPageContent> = { en, ko };
