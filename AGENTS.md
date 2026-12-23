# Pulse

Pulse targets Blood 0.0.19. Keep the CLI, JS/TS/JSX evaluator, bundler, event loop and installer in Blood. Use the pinned Blood packages for networking, TLS, image codecs and semver. Avoid invoking external interpreters, JS engines, shell commands or package managers. Only the explicit --compile mode starts the Blood compiler.

For a clean checkout run `blood pkg fetch`. Run `blood test` after edits. The registry tests use in-memory fixtures. Test actual npm downloads in a separate disposable project outside this source tree so downloaded package files and symlinks stay out of the compiler input.

For release run `blood check`, `blood lint pulse`, `blood lint`, `blood build -o bin/pulse`, then `env -i PATH=/nonexistent ./bin/pulse test examples`. The full lint includes advisories from pinned Blood libraries. When adding runtime modules, update the source list in `compile.blood` and verify a native build of `examples/async.tsx`.

Built-in modules resolve through compat.blood. Keep runtime files listed in compile.blood. For a compatibility smoke test, run examples/counter.tsx, examples/node.ts, and the bundled react.test.tsx test file. Start examples/site.tsx with PORT=0 to exercise the Node HTTP server and React server renderer on loopback. Only use test projects you own for filesystem operations.

Exercise the 0.5 rendering path with `env -i PATH=/nonexistent ./bin/pulse render examples/dashboard.tsx --height 600 -o week.png`, and try a second render with `--width 420 --height 630 --click '#toggle'`. Use a temporary directory for test output. The image depends on system fonts. Keep the PNG encoder and page CLI out of standalone builds. DOM layout and geometry must work in standalone programs. For stream and worker coverage run examples/runtime.test.tsx and compile the self-contained examples/dashboard.tsx. The file worker example needs its source at runtime.
