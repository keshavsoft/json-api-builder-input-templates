import test from "node:test";
import assert from "node:assert/strict";
import v2 from "../../src/v2/index.js";

const entries = [
    ["app", "sendInput"],
    ["app", "simple"],
    ["routes", "sendInput"],
    ["routes", "simple"],
    ["endPoints", "sendInput"]
];

test("v2 exposes every template and matching layout", () => {
    assert.equal(v2.version, "v2");

    for (const [group, variant] of entries) {
        const ast = v2.templates[group]?.[variant];
        const layout = v2.layouts[group]?.[variant];

        assert.equal(ast?.type, "Program", `${group}.${variant} should be a Program AST`);
        assert.ok(Array.isArray(ast.body) && ast.body.length > 0, `${group}.${variant} body should be non-empty`);
        assert.ok(Array.isArray(layout?.blankLinesBefore), `${group}.${variant} layout should define blankLinesBefore`);
        assert.equal(
            layout.blankLinesBefore.length,
            ast.body.length,
            `${group}.${variant} layout length should match AST body length`
        );
    }
});

test("v2 app.simple imports serve from @hono/node-server and keeps export default", () => {
    const body = v2.templates.app.simple.body;
    const hasServeImport = body.some(
        (node) => node.type === "ImportDeclaration" && node.source?.value === "@hono/node-server"
    );
    const hasExportDefault = body.some((node) => node.type === "ExportDefaultDeclaration");
    assert.equal(hasServeImport, true, "app.simple should import serve from @hono/node-server");
    assert.equal(hasExportDefault, true, "app.simple should keep export default app;");
});
