import printWithLayout from "../printWithLayout.js";

let context = {};

const setStatus = (text, tone = "light") => {
    const badge = document.getElementById("statusBadgeId");
    badge.textContent = text;
    badge.className = `badge rounded-pill border match-count-badge text-bg-${tone}`;
};

const saveCurrentBuffer = () => {
    const { editors, state } = context;
    const entry = state.working.get(state.activeFlavor);
    if (!entry) return;
    if (state.activeTab === "ast") entry.astText = editors.left.getValue();
    else entry.layoutText = editors.left.getValue();
};

const renderButtons = () => {
    const { state } = context;
    document.querySelectorAll(".flavor-btn").forEach((btn) => {
        const isActive = btn.dataset.flavor === state.activeFlavor;
        btn.className = isActive
            ? "btn btn-sm btn-primary flavor-btn"
            : "btn btn-sm btn-outline-primary flavor-btn";
    });
    document.getElementById("astTabButtonId").className =
        state.activeTab === "ast" ? "btn btn-primary" : "btn btn-outline-primary";
    document.getElementById("layoutTabButtonId").className =
        state.activeTab === "layout" ? "btn btn-primary" : "btn btn-outline-primary";
};

const copyWithFeedback = async (text, targetEl) => {
    await navigator.clipboard.writeText(text);
    const originalText = targetEl.textContent;
    targetEl.textContent = "Copied!";
    window.setTimeout(() => { targetEl.textContent = originalText; }, 1200);
};

export const actions = {
    setContext: (nextContext) => {
        context = nextContext;
    },

    selectFlavorAction: (_event, matchElement) => {
        const nextFlavor = matchElement.dataset.flavor;
        const { editors, state } = context;
        if (!nextFlavor || nextFlavor === state.activeFlavor) return;

        saveCurrentBuffer();
        state.activeFlavor = nextFlavor;
        const entry = state.working.get(state.activeFlavor);
        editors.left.setValue(state.activeTab === "ast" ? entry.astText : entry.layoutText);

        const url = new URL(window.location.href);
        url.searchParams.set("flavor", state.activeFlavor);
        window.history.replaceState({}, "", url);

        renderButtons();
        actions.buildJsAction();
    },

    showAstTabAction: () => {
        const { editors, state } = context;
        if (state.activeTab === "ast") return;
        saveCurrentBuffer();
        state.activeTab = "ast";
        editors.left.setValue(state.working.get(state.activeFlavor).astText);
        renderButtons();
    },

    showLayoutTabAction: () => {
        const { editors, state } = context;
        if (state.activeTab === "layout") return;
        saveCurrentBuffer();
        state.activeTab = "layout";
        editors.left.setValue(state.working.get(state.activeFlavor).layoutText);
        renderButtons();
    },

    buildJsAction: () => {
        const { editors, state } = context;
        saveCurrentBuffer();
        const entry = state.working.get(state.activeFlavor);

        try {
            const ast = JSON.parse(entry.astText);
            const layout = JSON.parse(entry.layoutText);
            const jsCode = printWithLayout(ast, layout);
            editors.right.setLanguage("javascript");
            editors.right.setValue(jsCode);
            document.getElementById("selectedKeyId").textContent = `${state.groupLabel} · ${state.activeFlavor} → js`;
            const lineCount = jsCode === "" ? 0 : jsCode.split(/\r?\n/).length;
            setStatus(`${lineCount} lines`, "success");
        } catch (err) {
            setStatus("invalid json", "danger");
            editors.right.setValue(`// Error building JS:\n// ${err.message}`);
        }
    },

    copyJsAction: (_event, matchElement) => {
        copyWithFeedback(context.editors.right.getValue(), matchElement);
    }
};

export default actions;
