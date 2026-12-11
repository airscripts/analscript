# Contributing
When contributing to this repository, please first discuss the change you wish to make via issue, email, or any other method with the owners of this repository, ensuring you follow the [Code of Conduct](https://github.com/Airscripts/analscript/blob/main/CODE_OF_CONDUCT.md).  

## Dependencies
Development uses the Node.js version in `.nvmrc`. Dependabot proposes updates every week.

The `overrides` in `docs/package.json` force patched releases of packages that Docusaurus still requests in vulnerable versions: `css-what`, `serialize-javascript`, `tinypool`, `uuid` and `websocket-driver`. Dependabot does not maintain them. After a Docusaurus update, remove each one and run `npm audit` in `docs/`: keep only those the audit still asks for.
