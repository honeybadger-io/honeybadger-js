# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [6.0.12](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@6.0.11...@honeybadger-io/nextjs@6.0.12) (2026-12-24)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [6.0.11](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@6.0.10...@honeybadger-io/nextjs@6.0.11) (2026-11-21)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [6.0.10](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@6.0.9...@honeybadger-io/nextjs@6.0.10) (2026-11-19)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [6.0.9](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@6.0.8...@honeybadger-io/nextjs@6.0.9) (2026-11-19)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [6.0.8](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@6.0.7...@honeybadger-io/nextjs@6.0.8) (2026-11-19)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [6.0.7](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@6.0.6...@honeybadger-io/nextjs@6.0.7) (2026-11-13)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [6.0.6](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@6.0.5...@honeybadger-io/nextjs@6.0.6) (2026-11-12)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [6.0.5](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@6.0.4...@honeybadger-io/nextjs@6.0.5) (2026-11-12)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [6.0.4](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@6.0.3...@honeybadger-io/nextjs@6.0.4) (2026-10-19)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [6.0.3](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@6.0.2...@honeybadger-io/nextjs@6.0.3) (2026-10-17)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [6.0.2](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@6.0.1...@honeybadger-io/nextjs@6.0.2) (2026-10-16)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [6.0.1](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@6.0.0...@honeybadger-io/nextjs@6.0.1) (2026-10-08)


### Bug Fixes

* **core:** apply filters to query strings wherever a URL is reported ([#1677](https://github.com/honeybadger-io/honeybadger-js/issues/1677)) ([d49aec8](https://github.com/honeybadger-io/honeybadger-js/commit/d49aec824312da0fe72e1db701a0992ec2905dd5))





# [6.0.0](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.11.6...@honeybadger-io/nextjs@6.0.0) (2026-10-08)


### Features

* **nextjs:** support Turbopack via Next.js instrumentation and post-compile hooks ([#1663](https://github.com/honeybadger-io/honeybadger-js/issues/1663)) ([a18c086](https://github.com/honeybadger-io/honeybadger-js/commit/a18c086180d311d2499debf962c6f28ec6d783e5)), closes [#1434](https://github.com/honeybadger-io/honeybadger-js/issues/1434)


### BREAKING CHANGES

* **nextjs:** requires Next.js >= 15.4 and Node.js >= 20.9.
* **nextjs:** `@honeybadger-io/react` is no longer a peer dependency, so package
managers no longer install it for you. Nothing in this package imports it. If you render
`HoneybadgerErrorBoundary`, add `@honeybadger-io/react` to your own dependencies.
* **nextjs:** `setupHoneybadger` is renamed `withHoneybadgerConfig` and no longer
returns a `webpack` key. `withHoneybadger` is removed — unwrap any handler using it,
since `onRequestError` now reports those errors automatically.
* **nextjs:** runtime setup moves to the `instrumentation.ts` and
`instrumentation-client.ts` conventions. Run `npx honeybadger-copy-config-files` to
generate them. `honeybadger.browser.config.js` is replaced by
`instrumentation-client.ts` and should be deleted; nothing imports it any more, so
leaving it in place means the browser is not instrumented.
* **nextjs:** source map options move from `webpackPluginOptions: { ... }` to the top
level of the `withHoneybadgerConfig` options object. The `HoneybadgerWebpackPluginOptions`
and `NextJsRuntime` types are removed.
* **nextjs:** source maps are uploaded after the production build rather than by the
webpack plugin, and `productionBrowserSourceMaps` and `experimental.serverSourceMaps` are
enabled automatically when upload is configured, unless either is set explicitly.
* **nextjs:** the deprecated edge route runtime no longer ships a configuration
template. `honeybadger.edge.config.js` is removed and `register()` no longer branches on
`NEXT_RUNTIME`. Middleware and instrumentation, which Next.js also compiles for an edge
context, are unaffected.
* **nextjs:** `projectRoot` is removed from the configuration templates. Source paths
are now normalised at upload time instead, so a hardcoded bundler prefix is unnecessary —
and a stale `webpack://` value is actively wrong under Turbopack. Remove it from your own
honeybadger config files.





## [5.11.6](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.11.5...@honeybadger-io/nextjs@5.11.6) (2026-09-27)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.11.5](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.11.4...@honeybadger-io/nextjs@5.11.5) (2026-09-22)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.11.4](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.11.3...@honeybadger-io/nextjs@5.11.4) (2026-09-09)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.11.3](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.11.2...@honeybadger-io/nextjs@5.11.3) (2026-09-09)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.11.2](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.11.1...@honeybadger-io/nextjs@5.11.2) (2026-08-19)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.11.1](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.11.0...@honeybadger-io/nextjs@5.11.1) (2026-08-17)

**Note:** Version bump only for package @honeybadger-io/nextjs





# [5.11.0](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.14...@honeybadger-io/nextjs@5.11.0) (2026-07-28)


### Features

* **core:** insights instrumentation ([#1497](https://github.com/honeybadger-io/honeybadger-js/issues/1497)) ([f6627b9](https://github.com/honeybadger-io/honeybadger-js/commit/f6627b96b5e76d63aabfe6b95a7087feb2187393))





## [5.10.14](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.13...@honeybadger-io/nextjs@5.10.14) (2026-07-20)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.10.13](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.12...@honeybadger-io/nextjs@5.10.13) (2026-07-20)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.10.12](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.11...@honeybadger-io/nextjs@5.10.12) (2026-07-20)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.10.11](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.10...@honeybadger-io/nextjs@5.10.11) (2026-07-17)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.10.10](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.9...@honeybadger-io/nextjs@5.10.10) (2026-06-18)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.10.9](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.8...@honeybadger-io/nextjs@5.10.9) (2026-05-06)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.10.8](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.7...@honeybadger-io/nextjs@5.10.8) (2026-04-29)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.10.7](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.6...@honeybadger-io/nextjs@5.10.7) (2025-10-23)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.10.6](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.5...@honeybadger-io/nextjs@5.10.6) (2025-09-17)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.10.5](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.4...@honeybadger-io/nextjs@5.10.5) (2025-09-16)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.10.4](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.3...@honeybadger-io/nextjs@5.10.4) (2025-09-16)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.10.3](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.2...@honeybadger-io/nextjs@5.10.3) (2025-09-08)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.10.2](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.1...@honeybadger-io/nextjs@5.10.2) (2025-08-11)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.10.1](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.10.0...@honeybadger-io/nextjs@5.10.1) (2025-06-30)

**Note:** Version bump only for package @honeybadger-io/nextjs





# [5.10.0](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.9.12...@honeybadger-io/nextjs@5.10.0) (2025-05-15)


### Features

* **nextjs:** withHoneybadger wrapper for route handlers and middleware ([#1435](https://github.com/honeybadger-io/honeybadger-js/issues/1435)) ([e610760](https://github.com/honeybadger-io/honeybadger-js/commit/e610760ed1fd2b840cddad883bd741d0135b28d0))





## [5.9.12](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.9.11...@honeybadger-io/nextjs@5.9.12) (2025-04-16)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.9.11](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.9.10...@honeybadger-io/nextjs@5.9.11) (2025-03-18)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.9.10](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.9.9...@honeybadger-io/nextjs@5.9.10) (2024-12-09)


### Bug Fixes

* nextjs version comparison ([#1415](https://github.com/honeybadger-io/honeybadger-js/issues/1415)) ([62684da](https://github.com/honeybadger-io/honeybadger-js/commit/62684da16e58ea5c34ada3a23a12c2223898aacd))


### Performance Improvements

* **nextjs:** update dependencies ([#1420](https://github.com/honeybadger-io/honeybadger-js/issues/1420)) ([ed432bc](https://github.com/honeybadger-io/honeybadger-js/commit/ed432bc858333b8956a9f6bb0a4a8ff06cd1e5cb))





## [5.9.9](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.9.8...@honeybadger-io/nextjs@5.9.9) (2024-11-25)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.9.8](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.9.7...@honeybadger-io/nextjs@5.9.8) (2024-10-22)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.9.7](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.9.6...@honeybadger-io/nextjs@5.9.7) (2024-10-21)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.9.6](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.9.5...@honeybadger-io/nextjs@5.9.6) (2024-10-07)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.9.5](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.9.4...@honeybadger-io/nextjs@5.9.5) (2024-08-25)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.9.4](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.9.3...@honeybadger-io/nextjs@5.9.4) (2024-06-26)


### Bug Fixes

* **js:** bin files as javascript ([#1363](https://github.com/honeybadger-io/honeybadger-js/issues/1363)) ([17b75ba](https://github.com/honeybadger-io/honeybadger-js/commit/17b75ba466bf6db4c50b07b187908a46c58b83f2))





## [5.9.3](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.9.2...@honeybadger-io/nextjs@5.9.3) (2024-06-15)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.9.2](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.9.1...@honeybadger-io/nextjs@5.9.2) (2024-06-03)


### Bug Fixes

* **nextjs:** return the correct result if file is missing ([#1356](https://github.com/honeybadger-io/honeybadger-js/issues/1356)) ([9ac2db8](https://github.com/honeybadger-io/honeybadger-js/commit/9ac2db82530ddc4a72c2df38f3cb2ddafd0c1754))





## [5.9.1](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.9.0...@honeybadger-io/nextjs@5.9.1) (2024-05-27)


### Bug Fixes

* **nextjs:** add honeybadger in external packages ([#1352](https://github.com/honeybadger-io/honeybadger-js/issues/1352)) ([5d73daf](https://github.com/honeybadger-io/honeybadger-js/commit/5d73daf7f0390b7f304091dbd7842d0a4ddd9489))





# [5.9.0](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.14...@honeybadger-io/nextjs@5.9.0) (2024-04-19)


### Features

* esbuild plugin ([#1318](https://github.com/honeybadger-io/honeybadger-js/issues/1318)) ([40ea7b4](https://github.com/honeybadger-io/honeybadger-js/commit/40ea7b4f9c27aecfd5a8051323fca3ab72c7a07a))





## [5.8.14](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.13...@honeybadger-io/nextjs@5.8.14) (2024-04-01)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.13](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.12...@honeybadger-io/nextjs@5.8.13) (2024-03-27)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.12](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.11...@honeybadger-io/nextjs@5.8.12) (2024-01-18)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.11](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.10...@honeybadger-io/nextjs@5.8.11) (2024-01-04)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.10](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.9...@honeybadger-io/nextjs@5.8.10) (2023-12-29)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.9](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.8...@honeybadger-io/nextjs@5.8.9) (2023-12-28)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.8](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.7...@honeybadger-io/nextjs@5.8.8) (2023-12-27)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.7](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.6...@honeybadger-io/nextjs@5.8.7) (2023-12-04)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.6](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.5...@honeybadger-io/nextjs@5.8.6) (2023-11-28)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.5](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.4...@honeybadger-io/nextjs@5.8.5) (2023-11-28)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.4](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.3...@honeybadger-io/nextjs@5.8.4) (2023-11-23)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.3](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.2...@honeybadger-io/nextjs@5.8.3) (2023-11-17)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.2](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.1...@honeybadger-io/nextjs@5.8.2) (2023-10-30)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.1](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.8.0...@honeybadger-io/nextjs@5.8.1) (2023-10-30)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.8.0](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.7.7...@honeybadger-io/nextjs@5.8.0) (2023-10-23)


### Features

* **nextjs:** simplify default configuration ([#1228](https://github.com/honeybadger-io/honeybadger-js/issues/1228)) ([9c80547](https://github.com/honeybadger-io/honeybadger-js/commit/9c805470e0abae5404be76557d35dd98f1f8162b))



## [5.7.7](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.7.6...@honeybadger-io/nextjs@5.7.7) (2023-10-09)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.7.6](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.7.5...@honeybadger-io/nextjs@5.7.6) (2023-09-25)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.7.5](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.7.4...@honeybadger-io/nextjs@5.7.5) (2023-09-12)


### Bug Fixes

* **nextjs:** build copy files script as a commonjs module with rollup ([#1187](https://github.com/honeybadger-io/honeybadger-js/issues/1187)) ([4e73df1](https://github.com/honeybadger-io/honeybadger-js/commit/4e73df1be32337694dc078e4a5359ea4ad6237e3))



## [5.7.4](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.7.3...@honeybadger-io/nextjs@5.7.4) (2023-09-07)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.7.3](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.7.2...@honeybadger-io/nextjs@5.7.3) (2023-09-04)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.7.2](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.7.1...@honeybadger-io/nextjs@5.7.2) (2023-08-21)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.7.1](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.7.0...@honeybadger-io/nextjs@5.7.1) (2023-08-07)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.7.0](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.6.3...@honeybadger-io/nextjs@5.7.0) (2023-07-25)


### Features

* **nextjs:** support project structure under src folder ([#1130](https://github.com/honeybadger-io/honeybadger-js/issues/1130)) ([1dc4e4f](https://github.com/honeybadger-io/honeybadger-js/commit/1dc4e4fc2d6ff9073a392868f84f8f913e4d3eb0))



## [5.6.3](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.6.2...@honeybadger-io/nextjs@5.6.3) (2023-07-17)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.6.2](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.6.1...@honeybadger-io/nextjs@5.6.2) (2023-07-03)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.6.1](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.6.0...@honeybadger-io/nextjs@5.6.1) (2023-06-19)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.6.0](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.5.1...@honeybadger-io/nextjs@5.6.0) (2023-06-02)


### Features

* **nextjs:** app router support ([#1071](https://github.com/honeybadger-io/honeybadger-js/issues/1071)) ([e3752f4](https://github.com/honeybadger-io/honeybadger-js/commit/e3752f4400cbd0222dafdbfd16f6dd84c3b67893))



## [5.5.1](https://github.com/honeybadger-io/honeybadger-js/compare/@honeybadger-io/nextjs@5.5.0...@honeybadger-io/nextjs@5.5.1) (2023-05-31)

**Note:** Version bump only for package @honeybadger-io/nextjs





## 5.5.0 (2023-05-29)

## 5.4.1 (2023-05-08)

## 5.3.2 (2023-04-14)


### Bug Fixes

* **nextjs:** move notify logic in _error.js ([0179ec4](https://github.com/honeybadger-io/honeybadger-js/commit/0179ec48db25760378342411bb3271272701a435))

## 5.3.1 (2023-04-14)


### Bug Fixes

* **nextjs:** copy _error.js component ([2fa5c7d](https://github.com/honeybadger-io/honeybadger-js/commit/2fa5c7dcb98cebd71998459b55d9cd59778c72c1))

## 5.3.0 (2023-04-14)


### Features

* nextjs integration ([#1030](https://github.com/honeybadger-io/honeybadger-js/issues/1030)) ([695abec](https://github.com/honeybadger-io/honeybadger-js/commit/695abecf6753c4d37b7ead517c13385d1a64eaf6))



## [5.4.1](https://github.com/honeybadger-io/honeybadger-js/compare/v5.4.0...v5.4.1) (2023-05-08)

**Note:** Version bump only for package @honeybadger-io/nextjs





## [5.3.2](https://github.com/honeybadger-io/honeybadger-js/compare/v5.3.1...v5.3.2) (2023-04-14)


### Bug Fixes

* **nextjs:** move notify logic in _error.js ([0179ec4](https://github.com/honeybadger-io/honeybadger-js/commit/0179ec48db25760378342411bb3271272701a435))



## [5.3.1](https://github.com/honeybadger-io/honeybadger-js/compare/v5.3.0...v5.3.1) (2023-04-14)


### Bug Fixes

* **nextjs:** copy _error.js component ([2fa5c7d](https://github.com/honeybadger-io/honeybadger-js/commit/2fa5c7dcb98cebd71998459b55d9cd59778c72c1))



## [5.3.0](https://github.com/honeybadger-io/honeybadger-js/compare/v5.2.0...v5.3.0) (2023-04-14)


### Features

* nextjs integration ([#1030](https://github.com/honeybadger-io/honeybadger-js/issues/1030)) ([695abec](https://github.com/honeybadger-io/honeybadger-js/commit/695abecf6753c4d37b7ead517c13385d1a64eaf6))
