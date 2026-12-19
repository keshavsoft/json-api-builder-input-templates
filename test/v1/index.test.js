import test from "node:test";
import assert from "node:assert/strict";
import v1 from "../../src/v1/index.js";

const entries = [
    ["app", "sendInput"],
    ["app", "simple"],
    ["routes", "sendInput"],
    ["routes", "simple"],
    ["endPoints", "sendInput"]
];

test("v1 exposes every template and matching layout", () => {
    assert.equal(v1.version, "v1");

    for (const [group, variant] of entries) {
        const ast = v1.templates[group]?.[variant];
        const layout = v1.layouts[group]?.[variant];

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

test("app.simple does not contain empty VariableDeclaration nodes", () => {
    const emptyDecls = v1.templates.app.simple.body.filter(
        (node) => node.type === "VariableDeclaration" && node.declarations.length === 0
    );
    assert.equal(emptyDecls.length, 0);
});
