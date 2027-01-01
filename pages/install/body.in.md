# Install Ursa

Ursa runs on [Node](https://nodejs.org/) 26. Once you have that, install Ursa with npm, which is part of Node:

```sh
npm install -g @ursalang/ursa
```

To check that it worked, run:

```sh
ursa --version
```

## Formatting code

To format Ursa code with `ursa fmt`, you also need [Topiary](https://topiary.tweag.io/). Install it with a [Rust](https://www.rust-lang.org/) toolchain:

```sh
cargo install topiary-cli
```

The first time you format some code, Topiary downloads and builds the Ursa grammar, which needs `git` and a C compiler.

## Next steps

* Learn Ursa with the [tutorial]($run(path-to-root.in.py,$path)/tutorial/index.html).
* Set up [your editor]($run(path-to-root.in.py,$path)/editor_support/index.html) for Ursa.
