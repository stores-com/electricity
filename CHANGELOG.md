# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [5.0.0] - 2026-12-01
### Changed
- esbuild transforms JSX and minifies JavaScript, replacing Babel and UglifyJS. Processing a site's scripts takes about a seventh of the time (52 seconds to 8 on one site with 78 scripts, 38 to 4 on another), with output about 3% larger after gzip. Every script's content hash changes once.

### Removed
- The `babel` and `uglifyjs` options, and the `@babel/core`, `@babel/preset-react` and `uglify-js` dependencies. To upgrade, delete any `babel` or `uglifyjs` option you pass, replace `uglifyjs: { enabled: false }` with `esbuild: { minify: false }`, and pass other [esbuild transform options](https://esbuild.github.io/api/#transform) as `esbuild`.

## [4.2.0] - 2026-12-01
### Added
- `warmup` on the middleware reports cache warming progress as `{ ended, processed, started, total }`, so a health check can hold traffic until every file is cached. `started` and `ended` are milliseconds since the epoch, and `ended` is unset until the worker finishes.

## [4.1.1] - 2026-10-23
### Fixed
- Quoted CSS URLs that contain `)`, such as SVG data URIs with `rgba(...)` inside, keep their quotes. Electricity cut them short at the first `)` and wrote them back without the opening quote, and with 4.1.0's compressed single-line output the leftover quote hid every rule after it. A URL that doesn't match a file is now left exactly as written.

## [4.1.0] - 2026-10-23
### Changed
- Sass writes compressed CSS by default (`sass: { style: 'compressed' }`). Set `sass: { style: 'expanded' }` to serve unminified CSS.

### Removed
- UglifyCSS and the `uglifycss` option. Sass minifies `.scss` files as it compiles them, which is much faster on large stylesheets (one 600 KB stylesheet took 16 seconds in UglifyCSS and 0.1 seconds in Sass) and leaves `@supports (...) or (...)` conditions intact (UglifyCSS removed the space in `or (`, which browsers reject). `.css` files are now served as written; rename one to `.scss` to have Sass minify it. To upgrade, delete any `uglifycss` option you pass, and replace `uglifycss: { enabled: false }` with `sass: { style: 'expanded' }`.

## [4.0.0] - 2026-09-11
### Added
- Cache warming. Static files are processed on a worker thread when the middleware is created so the first request is served from cache. Disable it with `warmup: false`.

### Changed
- Watch mode invalidates stylesheets when a Sass `@use` or `@forward` import changes.

### Removed
- The `sass-graph` dependency.

## [3.6.1] - 2025-01-21
### Changed
- Use `module: false` option to uglify-js. Version 3.18.0+ assume ES6 modules.

## [3.6.0] - 2025-01-15
### Changed
- Switch from `sass.renderSync` to `sass.compile`.

## [3.5.1] - 2024-03-20
### Changed
- Bump chokidar from 3.5.0 to 3.6.0

## [3.5.0] - 2022-12-15
### Changed
- Remove option to eagerly fetch all files in the specified directory (recursively).

## [3.4.0] - 2022-06-03
### Changed
- Bump sass from 1.32.13 to 1.52.2 which introduces this breaking change: https://sass-lang.com/documentation/breaking-changes/slash-div

## [3.3.0] - 2022-03-23
### Changed
- Add option to disable gzip.

## [3.2.0] - 2022-03-22
### Changed
- Eagerly fetch all files in the specified directory (recursively) to help improve performance.

## [3.1.0] - 2022-03-18
### Changed
- Resolve symlinks when looking for SASS dependants to remove from local cache.

## [3.0.0] - 2021-11-17
### Changed
- Version 3.0.0 is a complete rewrite designed to improve application startup times by lazily processing files as they are requested (instead of eagerly processing all files at application start).
- Because files are processed lazily as they are requested, many users should experience reduced memory footprints for their apps.
- We dropped support for the `If-Modified-Since` HTTP header due to the complexities in calculating this accurately for Snockets and SASS dependency graphs. The ETag HTTP header is still supported.
- In v2.9.0 we replaced `react-tools` with `@babel/preset-react`. You can now pass along options to babel.
- When using a CDN hostname we always return absolute URLs with the https:// origin (instead of protocol-relative URLs since this is now an anti-pattern: https://www.paulirish.com/2010/the-protocol-relative-url/).
- We no longer GZip content that is less than 1500 bytes (the size of a single TCP packet).

## [2.9.0] - 2021-11-02
### Changed
- Replaced `react-tools` with `@babel/preset-react`.

## [2.8.0] - 2021-05-04
### Changed
- Replaced `uglify-es` with `uglify-js`.