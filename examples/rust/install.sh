#!/usr/bin/env bash

# numstore-rs carries numstore as a submodule and builds it with cargo
git clone --recursive https://github.com/NumstoreDB/numstore-rs
cd numstore-rs

# Run the example. It is in examples/quickstart.rs
cargo run --release --example quickstart
