module.exports = {
    root: true,
    env: {
        node: true,
    },
    "extends": [
        "plugin:vue/vu3-essential",
        "plugin:prettier/recommended",
        "@vue/typescript/recommended",
    ],
    parserOptions: {
        ecmaVersion: 2020,
    }
};