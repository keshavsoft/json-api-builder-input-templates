import appendWithTSToken from "./appendWithTSToken.json" with { type: "json" };
import readAll from "./readAll.json" with { type: "json" };
import redirectToShow from "./redirect-to-show.json" with { type: "json" };
import resolveFile from "./resolveFile.json" with { type: "json" };
import writeAll from "./writeAll.json" with { type: "json" };

const dataStore = Object.freeze({
    appendWithTSToken,
    readAll,
    redirectToShow,
    resolveFile,
    writeAll
});

export default dataStore;
