import appJs from "json-api-builder-input-templates-app-js";
import routesJs from "json-api-builder-input-templates-routes-js";

const v5 = Object.freeze({
    version: "v5",
    templates: {
        app: {
            sendInput: appJs?.sendInput,
            simple: appJs?.simple
        },
        routes: {
            estree: routesJs?.estree,
        }
    }
});

export default v5;