document.addEventListener("DOMContentLoaded", () => {
    const root = document.getElementById("dropdowns-root");
    if (!root) {
        return;
    }

    root.innerHTML = `
<div class="skills-dropdown" aria-label="Skills">
    <button class="skills-button" type="button" aria-controls="skills-panel" aria-expanded="false">skills ▾</button>
    <div class="skills-panel" id="skills-panel">
        <div class="skills-section">
            <div class="skills-section-title">Languages</div>
            <ul class="skills-list">
                <li><button type="button" class="skill-item" data-source="Classes: Compilers · Projects: Snake Compiler, Kademlia Implementation · Work: Apple, N1">Rust</button></li>
                <li><button type="button" class="skill-item" data-source="Classes: Operating Systems, Data Structures and Algorithms · Projects: Poker Solver, Game Boy Emulator, Multithreading Library">C++</button></li>
                <li><button type="button" class="skill-item" data-source="Classes: Computer Organization · Projects: ChAsm">C</button></li>
                <li><button type="button" class="skill-item" data-source="Classes: Compilers · Projects: Snake Compiler">x86</button></li>
                <li><button type="button" class="skill-item" data-source="Classes: Computer Organization · Projects: ChAsm">ARM</button></li>
                <li><button type="button" class="skill-item" data-source="Classes: Formal Verification of Distributed Systems · Projects: Formally Verified Sharded KV store">Dafny</button></li>
                <li><button type="button" class="skill-item" data-source="Classes: Web Systems · Projects: Wordle Bot">Python</button></li>
                <li><button type="button" class="skill-item" data-source="Classes: Game Development · Projects: Platformer, Tower Defense Game">C#</button></li>
            </ul>
        </div>
        <div class="skills-section">
            <div class="skills-section-title">Libraries/Frameworks</div>
            <ul class="skills-list">
                <li><button type="button" class="skill-item" data-source="Projects: Game Boy Emulator, ChAsm">SDL</button></li>
                <li><button type="button" class="skill-item" data-source="Classes: Web Systems · Work: Wise Pelican">AWS CDK/SDK</button></li>
                <li><button type="button" class="skill-item" data-source="Classes: Game Development · Projects: Platformer, Tower Defense Game">Unity</button></li>
                <li><button type="button" class="skill-item" data-source="Work: N1 · Projects: Kademlia Implementation">Tokio</button></li>
            </ul>
        </div>
        <div class="skills-section">
            <div class="skills-section-title">Developer Tools</div>
            <ul class="skills-list">
                <li><button type="button" class="skill-item" data-source="Used across projects, coursework, and professional work">Git</button></li>
                <li><button type="button" class="skill-item" data-source="Work: Wise Pelican">AWS</button></li>
                <li><button type="button" class="skill-item" data-source="Work: Wise Pelican">AWS Lambdas</button></li>
                <li><button type="button" class="skill-item" data-source="Work: Wise Pelican">Docker</button></li>
                <li><button type="button" class="skill-item" data-source="Primary operating system">macOS</button></li>
            </ul>
        </div>
    </div>
</div>
<div class="accomplishment-dropdown" aria-label="Greatest accomplishment">
    <button class="skills-button" type="button" aria-controls="accomplishment-panel" aria-expanded="false">my <span class="greatest-label">greatest </span>accomplishment<span class="proof-label"> (proof)</span> ▾</button>
    <div class="accomplishment-panel" id="accomplishment-panel">
        <a href="https://stackoverflow.com/questions/79686427/why-do-bit-operators-have-such-low-precedence-in-c-and-c" target="_blank">
            <img src="stackoverflow.png" alt="Stack Overflow ranking" class="accomplishment-image">
        </a>
    </div>
</div>
`;

    const dropdowns = Array.from(root.querySelectorAll(".skills-dropdown, .accomplishment-dropdown"));
    const buttons = Array.from(root.querySelectorAll(".skills-button"));
    const skillItems = Array.from(root.querySelectorAll(".skill-item"));
    const tooltip = document.createElement("div");
    tooltip.className = "skills-tooltip";
    tooltip.id = "skills-tooltip";
    tooltip.setAttribute("role", "tooltip");
    document.body.appendChild(tooltip);

    let activeTooltipItem = null;
    let pinned = false;

    const hideTooltip = () => {
        activeTooltipItem?.removeAttribute("aria-describedby");
        tooltip.classList.remove("is-visible");
        tooltip.textContent = "";
        activeTooltipItem = null;
        pinned = false;
    };

    const positionTooltip = (item) => {
        const rect = item.getBoundingClientRect();
        const left = Math.min(rect.left, window.innerWidth - tooltip.offsetWidth - 16);
        const below = rect.bottom + 8;
        const top = below + tooltip.offsetHeight <= window.innerHeight - 8
            ? below : rect.top - tooltip.offsetHeight - 8;
        tooltip.style.left = `${Math.max(8, left)}px`;
        tooltip.style.top = `${Math.max(8, top)}px`;
    };

    const showTooltip = (item) => {
        hideTooltip();
        tooltip.textContent = item.dataset.source || "";
        item.setAttribute("aria-describedby", tooltip.id);
        positionTooltip(item);
        tooltip.classList.add("is-visible");
        activeTooltipItem = item;
    };

    const closeAll = () => {
        dropdowns.forEach((dropdown) => dropdown.classList.remove("is-open"));
        buttons.forEach((button) => button.setAttribute("aria-expanded", "false"));
        hideTooltip();
    };

    skillItems.forEach((item) => {
        item.addEventListener("pointerenter", (event) => {
            if (event.pointerType === "mouse" && !pinned) showTooltip(item);
        });
        item.addEventListener("pointerleave", () => {
            if (!pinned && !item.matches(":focus-visible")) hideTooltip();
        });
        item.addEventListener("focus", () => {
            if (item.matches(":focus-visible")) showTooltip(item);
        });
        item.addEventListener("blur", hideTooltip);
        item.addEventListener("click", () => {
            if (pinned && item === activeTooltipItem) {
                hideTooltip();
            } else {
                showTooltip(item);
                pinned = true;
            }
        });
    });

    root.addEventListener("click", (event) => {
        const button = event.target.closest(".skills-button");
        if (button) {
            event.stopPropagation();
            const dropdown = button.closest(".skills-dropdown, .accomplishment-dropdown");
            const isOpen = dropdown.classList.contains("is-open");

            closeAll();
            if (!isOpen) {
                dropdown.classList.add("is-open");
                button.setAttribute("aria-expanded", "true");
            }
            return;
        }

        if (event.target.closest(".skills-panel, .accomplishment-panel")) {
            event.stopPropagation();
        }
    });

    document.addEventListener("click", closeAll);
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            root.querySelector(".is-open .skills-button")?.focus();
            closeAll();
        }
    });

    document.addEventListener("focusin", (event) => {
        const open = root.querySelector(".is-open");
        if (open && !open.contains(event.target)) {
            closeAll();
        }
    });

    window.addEventListener("scroll", () => {
        if (!activeTooltipItem) return;
        const item = activeTooltipItem.getBoundingClientRect();
        const panel = activeTooltipItem.closest(".skills-panel").getBoundingClientRect();
        if (item.bottom < Math.max(0, panel.top) || item.top > Math.min(window.innerHeight, panel.bottom)) {
            hideTooltip();
        } else {
            positionTooltip(activeTooltipItem);
        }
    }, true);
    window.addEventListener("resize", hideTooltip);
});
