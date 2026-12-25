// The sample of every comparison: JavaScript calls `greet`, a C++ or a Rust function, in each tool's own way. The
// measurements build these same files (benchmarks/compare/), so this module imports nothing.
const code = (file, text) => ({ type: 'code', file, code: text.trim() });

export const GREET_H = code('greet.h', `
#include <string>

inline std::string greet(const std::string& name) {
  return "Hello, " + name + "!";
}`);

export const GREET_RS = code('greet.rs', `
pub fn greet(name: &str) -> String {
  format!("Hello, {name}!")
}`);

const crossbindPage = (source) => code('main.js', `
import { initNative, greet } from './native/${source}';

await initNative();
console.log(await greet('crossbind'));`);
const crossbindNode = (source) => code('main.mjs', `
import { initNative, greet } from './native/${source}';

await initNative();
console.log(greet('crossbind'));`);
const crossbindPhone = (source) => code('App.tsx', `
import { initNative, greet } from './native/${source}';

initNative().then(() => {
  console.log(greet('crossbind'));
});`);
export const CROSSBIND = {
    cpp: crossbindPage('greet.h'),
    rust: crossbindPage('greet.rs'),
    nodeCpp: crossbindNode('greet.h'),
    nodeRust: crossbindNode('greet.rs'),
    phoneCpp: crossbindPhone('greet.h'),
    phoneRust: crossbindPhone('greet.rs'),
};

const ADDON = code('addon.cc', `
#include <napi.h>
#include "greet.h"

Napi::Value Greet(const Napi::CallbackInfo& info) {
  std::string name = info[0].As<Napi::String>();
  return Napi::String::New(info.Env(), greet(name));
}

Napi::Object Init(Napi::Env env, Napi::Object exports) {
  exports.Set("greet", Napi::Function::New(env, Greet));
  return exports;
}

NODE_API_MODULE(greet, Init)`);
const bindingOf = (source) => code('binding.gyp', `
{
  "targets": [{
    "target_name": "greet",
    "sources": ["${source}"],
    "dependencies": [
      "<!(node -p \\"require('node-addon-api').targets\\"):node_addon_api"
    ]
  }]
}`);

export const ELECTRON = [
    ADDON,
    bindingOf('native/addon.cc'),
    code('main.js', `
const { ipcMain } = require('electron');
const { greet } = require('./build/Release/greet.node');

ipcMain.handle('greet', (event, name) => greet(name));`),
    code('preload.js', `
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('native', {
  greet: (name) => ipcRenderer.invoke('greet', name),
});`),
    code('renderer.js', `
console.log(await window.native.greet('Electron'));`),
];

export const NODE_ADDON_API = [
    ADDON,
    bindingOf('addon.cc'),
    code('main.js', `
const { greet } = require('./build/Release/greet.node');

console.log(greet('node-addon-api'));`),
];

export const TAURI = [
    code('lib.rs', `
#[tauri::command]
fn greet(name: &str) -> String {
  format!("Hello, {name}!")
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
  tauri::Builder::default()
    .invoke_handler(tauri::generate_handler![greet])
    .run(tauri::generate_context!())
    .expect("error while running the app");
}`),
    code('main.ts', `
import { invoke } from '@tauri-apps/api/core';

console.log(await invoke('greet', { name: 'Tauri' }));`),
];

// `greet` behind a C interface, which the foreign function interfaces of Bun and Deno call. The page makes one call at a
// time, so the greeting can wait in one place until JavaScript has read it.
const C_INTERFACE = [
    code('greet_c.cpp', `
#include "greet.h"

extern "C" const char* greet_c(const char* name) {
  static std::string greeting;
  greeting = greet(name);
  return greeting.c_str();
}`),
    code('shell', `
clang++ -std=c++17 -dynamiclib \\
  greet_c.cpp -o libgreet.dylib`),
];

export const ELECTROBUN = [
    ...C_INTERFACE,
    code('src/rpc.ts', `
import type { RPCSchema } from 'electrobun/main';

export type AppRPC = {
  bun: RPCSchema<{
    requests: {
      greet: { params: { name: string }; response: string };
    };
    messages: {};
  }>;
  webview: RPCSchema<{ requests: {}; messages: {} }>;
};`),
    code('src/bun/index.ts', `
import { dlopen, suffix } from 'bun:ffi';
import {
  BrowserView, BrowserWindow, PATHS,
} from 'electrobun/main';
import type { AppRPC } from '../rpc';

const folder = \`\${PATHS.RESOURCES_FOLDER}/app\`;
const library = \`\${folder}/libgreet.\${suffix}\`;
const { symbols } = dlopen(library, {
  greet_c: { args: ['cstring'], returns: 'cstring' },
});
const rpc = BrowserView.defineRPC<AppRPC>({
  handlers: {
    requests: {
      greet: ({ name }) => String(symbols.greet_c(name)),
    },
    messages: {},
  },
});
new BrowserWindow({
  title: 'Greet',
  url: 'views://mainview/index.html',
  rpc,
});`),
    code('src/mainview/index.ts', `
import { Electroview } from 'electrobun/view';
import type { AppRPC } from '../rpc';

const rpc = Electroview.defineRPC<AppRPC>({
  handlers: { requests: {}, messages: {} },
});
new Electroview({ rpc });

const name = 'Electrobun';
console.log(await rpc.request.greet({ name }));`),
];

export const DENO = [
    ...C_INTERFACE,
    code('main.ts', `
const file = new URL('./libgreet.dylib', import.meta.url);
const { symbols } = Deno.dlopen(file, {
  greet_c: { parameters: ['buffer'], result: 'pointer' },
});
const encoder = new TextEncoder();

const win = new Deno.BrowserWindow();
win.bind('greet', async (name: string) => {
  const input = encoder.encode(\`\${name}\\0\`);
  const greeting = symbols.greet_c(input);
  return Deno.UnsafePointerView.getCString(greeting!);
});`),
    code('page.js', `
console.log(await bindings.greet('Deno'));`),
];

export const WAILS = [
    code('greet_c.cpp', `
#include <cstring>
#include "greet.h"

extern "C" char* greet_c(const char* name) {
  return strdup(greet(name).c_str());
}`),
    code('greetservice.go', `
package main

/*
#cgo CXXFLAGS: -std=c++17
#include <stdlib.h>
char* greet_c(const char* name);
*/
import "C"
import "unsafe"

type GreetService struct{}

func (g *GreetService) Greet(name string) string {
  cName := C.CString(name)
  defer C.free(unsafe.Pointer(cName))
  greeting := C.greet_c(cName)
  defer C.free(unsafe.Pointer(greeting))
  return C.GoString(greeting)
}`),
    code('main.js', `
import { GreetService } from '../bindings/changeme';

console.log(await GreetService.Greet('Wails'));`),
];

export const NEUTRALINO = [
    code('main.cpp', `
#include <iostream>
#include "greet.h"

int main(int argc, char** argv) {
  std::cout << greet(argv[1]);
}`),
    code('shell', 'clang++ -std=c++17 main.cpp -o greet'),
    code('main.js', `
Neutralino.init();

Neutralino.os
  .execCommand(\`"\${NL_PATH}/greet" Neutralinojs\`)
  .then(({ stdOut }) => console.log(stdOut));`),
];

// Capacitor's plugins hold the greeting itself, one in each phone's own language.
export const CAPACITOR = [
    code('GreetPlugin.swift', `
import Capacitor

@objc(GreetPlugin)
public class GreetPlugin: CAPPlugin, CAPBridgedPlugin {
  public let identifier = "GreetPlugin"
  public let jsName = "Greet"
  public let pluginMethods: [CAPPluginMethod] = [
    CAPPluginMethod(
      name: "greet", returnType: CAPPluginReturnPromise)
  ]

  @objc func greet(_ call: CAPPluginCall) {
    let name = call.getString("name") ?? ""
    call.resolve(["greeting": "Hello, \\(name)!"])
  }
}`),
    code('MyViewController.swift', `
import Capacitor

class MyViewController: CAPBridgeViewController {
  override open func capacitorDidLoad() {
    bridge?.registerPluginInstance(GreetPlugin())
  }
}`),
    code('GreetPlugin.java', `
package com.example.app;

import com.getcapacitor.*;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "Greet")
public class GreetPlugin extends Plugin {
  @PluginMethod()
  public void greet(PluginCall call) {
    String name = call.getString("name");
    JSObject result = new JSObject();
    result.put("greeting", "Hello, " + name + "!");
    call.resolve(result);
  }
}`),
    code('MainActivity.java', `
package com.example.app;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    registerPlugin(GreetPlugin.class);
    super.onCreate(savedInstanceState);
  }
}`),
    code('main.js', `
import { registerPlugin } from '@capacitor/core';

const Greet = registerPlugin('Greet');
const result = await Greet.greet({ name: 'Capacitor' });
console.log(result.greeting);`),
];

export const EMSCRIPTEN = [
    code('bindings.cpp', `
#include <emscripten/bind.h>
#include "greet.h"

EMSCRIPTEN_BINDINGS(greet) {
  emscripten::function("greet", &greet);
}`),
    code('shell', `
em++ bindings.cpp -lembind -O3 \\
  -sMODULARIZE -sEXPORT_ES6 \\
  --emit-tsd greet.d.ts -o greet.js`),
    code('main.js', `
import createModule from './greet.js';

const { greet } = await createModule();
console.log(greet('Emscripten'));`),
];

export const WASM_BINDGEN = [
    code('Cargo.toml', `
[lib]
crate-type = ["cdylib"]

[dependencies]
wasm-bindgen = "0.2"`),
    code('lib.rs', `
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn greet(name: &str) -> String {
  format!("Hello, {name}!")
}`),
    code('shell', 'wasm-pack build --target web'),
    code('main.js', `
import init, { greet } from './pkg/greet.js';

await init();
console.log(greet('wasm-bindgen'));`),
];

export const NITRO = [
    code('Greeter.nitro.ts', `
import type { HybridObject } from 'react-native-nitro-modules';

export interface Greeter
  extends HybridObject<{ ios: 'c++', android: 'c++' }> {
  greet(name: string): string;
}`),
    code('HybridGreeter.hpp', `
#pragma once
#include "HybridGreeterSpec.hpp"
#include "greet.h"

namespace margelo::nitro::greeter {

class HybridGreeter : public HybridGreeterSpec {
public:
  HybridGreeter() : HybridObject(TAG) {}

  std::string greet(const std::string& name) override {
    return ::greet(name);
  }
};

}`),
    code('nitro.json', `
"autolinking": {
  "Greeter": {
    "all": {
      "language": "c++",
      "implementationClassName": "HybridGreeter"
    }
  }
}`),
    code('index.ts', `
import { NitroModules } from 'react-native-nitro-modules';
import type { Greeter } from './specs/Greeter.nitro';

export const greeter =
  NitroModules.createHybridObject<Greeter>('Greeter');`),
    code('App.tsx', `
import { greeter } from 'react-native-greeter';

console.log(greeter.greet('Nitro'));`),
];

export const NAPI_RS = [
    code('lib.rs', `
use napi_derive::napi;

#[napi]
pub fn greet(name: String) -> String {
  format!("Hello, {name}!")
}`),
    code('main.mjs', `
import { greet } from './index.js';

console.log(greet('napi-rs'));`),
];

export const UNIFFI = [
    code('lib.rs', `
uniffi::setup_scaffolding!();

#[uniffi::export]
pub fn greet(name: String) -> String {
  format!("Hello, {name}!")
}`),
    code('App.tsx', `
import { greet } from 'react-native-greeter';

console.log(greet('UniFFI'));`),
];
