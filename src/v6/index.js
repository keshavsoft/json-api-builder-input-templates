import appJs from "json-api-builder-input-templates-app-js";
import routesJs from "json-api-builder-input-templates-routes-js";
import dataStore from "./dataStore/index.js";
import handlers from "./handlers/index.js";

const v6 = Object.freeze({
    version: "v6",
    templates: {
        app: {
            sendInput: appJs?.sendInput,
            simple: appJs?.simple
        },
        routes: {
            estree: routesJs?.estree
        },
        dataStore,
        handlers
    }
});

export default v6;