import MonacoEditor from "./MonacoEditor.js";
import printWithLayout from "./printWithLayout.js";

const bundleUrl = "../../../json/v1/index.json";

const setStatus = (text, tone = "light") => {
    const badge = document.getElementById("statusBadgeId");
    badge.textContent = text;
    badge.className = `badge rounded-pill border match-count-badge text-bg-${tone}`;
};

export const createGroupStudio = async ({ groupKey, groupLabel }) => {
    const response = await fetch(bundleUrl);
    if (!response.ok) {
        throw new Error(`Failed to load ${bundleUrl}: ${response.status}`);
    }
    const bundle = await response.json();
    const variants = bundle.templates?.[groupKey] ?? {};
    const groupLayouts = bundle.layouts?.[groupKey] ?? {};
    const flavorKeys = Object.keys(variants);

    if (flavorKeys.length === 0) {
        throw new Error(`No flavors found for group "${groupKey}"`);
    }

    const flavorNavEl = document.getElementById("flavorNavId");
    const astTabBtn = document.getElementById("astTabButtonId");
    const layoutTabBtn = document.getElementById("layoutTabButtonId");
    const buildJsBtn = document.getElementById("buildJsButtonId");
    const copyJsBtn = document.getElementById("copyJsButtonId");
    const selectedKeyEl = document.getElementById("selectedKeyId");
    const sourceStatusEl = document.getElementById("sourceStatusId");

    sourceStatusEl.textContent = `${bundleUrl} (${bundle.version})`;

    const requestedFlavor = new URLSearchParams(window.location.search).get("flavor");
    let activeFlavor = flavorKeys.includes(requestedFlavor) ? requestedFlavor : flavorKeys[0];
    let activeTab = "ast";

    const workingState = new Map(
        flavorKeys.map((flavor) => [
            flavor,
            {
                astText: JSON.stringify(variants[flavor], null, 2),
                layoutText: JSON.stringify(groupLayouts[flavor] ?? {}, null, 2)
            }
        ])
    );

    const renderFlavorButtons = () => {
        flavorNavEl.replaceChildren();
        flavorKeys.forEach((flavor) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = flavor;
            btn.className = flavor === activeFlavor
                ? "btn btn-sm btn-primary"
                : "btn btn-sm btn-outline-primary";
            btn.addEventListener("click", () => switchFlavor(flavor));
            flavorNavEl.append(btn);
        });
    };

    const renderTabButtons = () => {
        astTabBtn.className = activeTab === "ast" ? "btn btn-primary" : "btn btn-outline-primary";
        layoutTabBtn.className = activeTab === "layout" ? "btn btn-primary" : "btn btn-outline-primary";
    };

    const leftEditor = await new MonacoEditor({
        elementId: "leftEditorId",
        language: "json",
        value: workingState.get(activeFlavor).astText
    }).initialize();

    const rightEditor = await new MonacoEditor({
        elementId: "rightEditorId",
        language: "javascript",
        value: ""
    }).initialize();

    const saveCurrentBuffer = () => {
        const state = workingState.get(activeFlavor);
        if (!state) return;
        if (activeTab === "ast") state.astText = leftEditor.getValue();
        else state.layoutText = leftEditor.getValue();
    };

    const buildJs = () => {
        saveCurrentBuffer();
        const state = workingState.get(activeFlavor);

        try {
            const ast = JSON.parse(state.astText);
            const layout = JSON.parse(state.layoutText);
            const jsCode = printWithLayout(ast, layout);
            rightEditor.setLanguage("javascript");
            rightEditor.setValue(jsCode);
            selectedKeyEl.textContent = `${groupLabel} · ${activeFlavor} → js`;
            const lineCount = jsCode === "" ? 0 : jsCode.split(/\r?\n/).length;
            setStatus(`${lineCount} lines`, "success");
        } catch (err) {
            setStatus("invalid json", "danger");
            rightEditor.setValue(`// Error building JS:\n// ${err.message}`);
        }
    };

    const switchTab = (nextTab) => {
        if (nextTab === activeTab) return;
        saveCurrentBuffer();
        activeTab = nextTab;
        const state = workingState.get(activeFlavor);
        leftEditor.setValue(activeTab === "ast" ? state.astText : state.layoutText);
        renderTabButtons();
    };

    const switchFlavor = (nextFlavor) => {
        if (nextFlavor === activeFlavor) return;
        saveCurrentBuffer();
        activeFlavor = nextFlavor;
        const state = workingState.get(activeFlavor);
        leftEditor.setValue(activeTab === "ast" ? state.astText : state.layoutText);
        const url = new URL(window.location.href);
        url.searchParams.set("flavor", activeFlavor);
        window.history.replaceState({}, "", url);
        renderFlavorButtons();
        buildJs();
    };

    astTabBtn.addEventListener("click", () => switchTab("ast"));
    layoutTabBtn.addEventListener("click", () => switchTab("layout"));
    buildJsBtn.addEventListener("click", buildJs);
    copyJsBtn.addEventListener("click", async () => {
        await navigator.clipboard.writeText(rightEditor.getValue());
        const prev = copyJsBtn.textContent;
        copyJsBtn.textContent = "Copied!";
        window.setTimeout(() => { copyJsBtn.textContent = prev; }, 1200);
    });

    renderFlavorButtons();
    renderTabButtons();
    buildJs();
};

export default createGroupStudio;
