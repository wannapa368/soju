"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/chat/route";
exports.ids = ["app/api/chat/route"];
exports.modules = {

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "domain":
/*!*************************!*\
  !*** external "domain" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("domain");

/***/ }),

/***/ "fs/promises":
/*!******************************!*\
  !*** external "fs/promises" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("fs/promises");

/***/ }),

/***/ "node:crypto":
/*!******************************!*\
  !*** external "node:crypto" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("node:crypto");

/***/ }),

/***/ "node:events":
/*!******************************!*\
  !*** external "node:events" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("node:events");

/***/ }),

/***/ "node:fs":
/*!**************************!*\
  !*** external "node:fs" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("node:fs");

/***/ }),

/***/ "node:fs/promises":
/*!***********************************!*\
  !*** external "node:fs/promises" ***!
  \***********************************/
/***/ ((module) => {

module.exports = require("node:fs/promises");

/***/ }),

/***/ "node:os":
/*!**************************!*\
  !*** external "node:os" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("node:os");

/***/ }),

/***/ "node:path":
/*!****************************!*\
  !*** external "node:path" ***!
  \****************************/
/***/ ((module) => {

module.exports = require("node:path");

/***/ }),

/***/ "node:stream":
/*!******************************!*\
  !*** external "node:stream" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("node:stream");

/***/ }),

/***/ "node:string_decoder":
/*!**************************************!*\
  !*** external "node:string_decoder" ***!
  \**************************************/
/***/ ((module) => {

module.exports = require("node:string_decoder");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fchat%2Froute&page=%2Fapi%2Fchat%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fchat%2Froute.js&appDir=C%3A%5CUsers%5CAdmin%5COneDrive%5CDesktop%5Csoju%5CSOJU%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CAdmin%5COneDrive%5CDesktop%5Csoju%5CSOJU&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fchat%2Froute&page=%2Fapi%2Fchat%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fchat%2Froute.js&appDir=C%3A%5CUsers%5CAdmin%5COneDrive%5CDesktop%5Csoju%5CSOJU%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CAdmin%5COneDrive%5CDesktop%5Csoju%5CSOJU&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   headerHooks: () => (/* binding */ headerHooks),\n/* harmony export */   originalPathname: () => (/* binding */ originalPathname),\n/* harmony export */   requestAsyncStorage: () => (/* binding */ requestAsyncStorage),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   staticGenerationAsyncStorage: () => (/* binding */ staticGenerationAsyncStorage),\n/* harmony export */   staticGenerationBailout: () => (/* binding */ staticGenerationBailout)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/future/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/future/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/future/route-kind */ \"(rsc)/./node_modules/next/dist/server/future/route-kind.js\");\n/* harmony import */ var C_Users_Admin_OneDrive_Desktop_soju_SOJU_src_app_api_chat_route_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./src/app/api/chat/route.js */ \"(rsc)/./src/app/api/chat/route.js\");\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/chat/route\",\n        pathname: \"/api/chat\",\n        filename: \"route\",\n        bundlePath: \"app/api/chat/route\"\n    },\n    resolvedPagePath: \"C:\\\\Users\\\\Admin\\\\OneDrive\\\\Desktop\\\\soju\\\\SOJU\\\\src\\\\app\\\\api\\\\chat\\\\route.js\",\n    nextConfigOutput,\n    userland: C_Users_Admin_OneDrive_Desktop_soju_SOJU_src_app_api_chat_route_js__WEBPACK_IMPORTED_MODULE_2__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { requestAsyncStorage, staticGenerationAsyncStorage, serverHooks, headerHooks, staticGenerationBailout } = routeModule;\nconst originalPathname = \"/api/chat/route\";\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIuanM/bmFtZT1hcHAlMkZhcGklMkZjaGF0JTJGcm91dGUmcGFnZT0lMkZhcGklMkZjaGF0JTJGcm91dGUmYXBwUGF0aHM9JnBhZ2VQYXRoPXByaXZhdGUtbmV4dC1hcHAtZGlyJTJGYXBpJTJGY2hhdCUyRnJvdXRlLmpzJmFwcERpcj1DJTNBJTVDVXNlcnMlNUNBZG1pbiU1Q09uZURyaXZlJTVDRGVza3RvcCU1Q3NvanUlNUNTT0pVJTVDc3JjJTVDYXBwJnBhZ2VFeHRlbnNpb25zPXRzeCZwYWdlRXh0ZW5zaW9ucz10cyZwYWdlRXh0ZW5zaW9ucz1qc3gmcGFnZUV4dGVuc2lvbnM9anMmcm9vdERpcj1DJTNBJTVDVXNlcnMlNUNBZG1pbiU1Q09uZURyaXZlJTVDRGVza3RvcCU1Q3NvanUlNUNTT0pVJmlzRGV2PXRydWUmdHNjb25maWdQYXRoPXRzY29uZmlnLmpzb24mYmFzZVBhdGg9JmFzc2V0UHJlZml4PSZuZXh0Q29uZmlnT3V0cHV0PSZwcmVmZXJyZWRSZWdpb249Jm1pZGRsZXdhcmVDb25maWc9ZTMwJTNEISIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7OztBQUFzRztBQUN2QztBQUM0QztBQUMzRztBQUNBO0FBQ0E7QUFDQSx3QkFBd0IsZ0hBQW1CO0FBQzNDO0FBQ0EsY0FBYyx5RUFBUztBQUN2QjtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0EsWUFBWTtBQUNaLENBQUM7QUFDRDtBQUNBO0FBQ0E7QUFDQSxRQUFRLHVHQUF1RztBQUMvRztBQUNpSjs7QUFFakoiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9zb2p1LWFpLz80MTdmIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcFJvdXRlUm91dGVNb2R1bGUgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9mdXR1cmUvcm91dGUtbW9kdWxlcy9hcHAtcm91dGUvbW9kdWxlLmNvbXBpbGVkXCI7XG5pbXBvcnQgeyBSb3V0ZUtpbmQgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9mdXR1cmUvcm91dGUta2luZFwiO1xuaW1wb3J0ICogYXMgdXNlcmxhbmQgZnJvbSBcIkM6XFxcXFVzZXJzXFxcXEFkbWluXFxcXE9uZURyaXZlXFxcXERlc2t0b3BcXFxcc29qdVxcXFxTT0pVXFxcXHNyY1xcXFxhcHBcXFxcYXBpXFxcXGNoYXRcXFxccm91dGUuanNcIjtcbi8vIFdlIGluamVjdCB0aGUgbmV4dENvbmZpZ091dHB1dCBoZXJlIHNvIHRoYXQgd2UgY2FuIHVzZSB0aGVtIGluIHRoZSByb3V0ZVxuLy8gbW9kdWxlLlxuY29uc3QgbmV4dENvbmZpZ091dHB1dCA9IFwiXCJcbmNvbnN0IHJvdXRlTW9kdWxlID0gbmV3IEFwcFJvdXRlUm91dGVNb2R1bGUoe1xuICAgIGRlZmluaXRpb246IHtcbiAgICAgICAga2luZDogUm91dGVLaW5kLkFQUF9ST1VURSxcbiAgICAgICAgcGFnZTogXCIvYXBpL2NoYXQvcm91dGVcIixcbiAgICAgICAgcGF0aG5hbWU6IFwiL2FwaS9jaGF0XCIsXG4gICAgICAgIGZpbGVuYW1lOiBcInJvdXRlXCIsXG4gICAgICAgIGJ1bmRsZVBhdGg6IFwiYXBwL2FwaS9jaGF0L3JvdXRlXCJcbiAgICB9LFxuICAgIHJlc29sdmVkUGFnZVBhdGg6IFwiQzpcXFxcVXNlcnNcXFxcQWRtaW5cXFxcT25lRHJpdmVcXFxcRGVza3RvcFxcXFxzb2p1XFxcXFNPSlVcXFxcc3JjXFxcXGFwcFxcXFxhcGlcXFxcY2hhdFxcXFxyb3V0ZS5qc1wiLFxuICAgIG5leHRDb25maWdPdXRwdXQsXG4gICAgdXNlcmxhbmRcbn0pO1xuLy8gUHVsbCBvdXQgdGhlIGV4cG9ydHMgdGhhdCB3ZSBuZWVkIHRvIGV4cG9zZSBmcm9tIHRoZSBtb2R1bGUuIFRoaXMgc2hvdWxkXG4vLyBiZSBlbGltaW5hdGVkIHdoZW4gd2UndmUgbW92ZWQgdGhlIG90aGVyIHJvdXRlcyB0byB0aGUgbmV3IGZvcm1hdC4gVGhlc2Vcbi8vIGFyZSB1c2VkIHRvIGhvb2sgaW50byB0aGUgcm91dGUuXG5jb25zdCB7IHJlcXVlc3RBc3luY1N0b3JhZ2UsIHN0YXRpY0dlbmVyYXRpb25Bc3luY1N0b3JhZ2UsIHNlcnZlckhvb2tzLCBoZWFkZXJIb29rcywgc3RhdGljR2VuZXJhdGlvbkJhaWxvdXQgfSA9IHJvdXRlTW9kdWxlO1xuY29uc3Qgb3JpZ2luYWxQYXRobmFtZSA9IFwiL2FwaS9jaGF0L3JvdXRlXCI7XG5leHBvcnQgeyByb3V0ZU1vZHVsZSwgcmVxdWVzdEFzeW5jU3RvcmFnZSwgc3RhdGljR2VuZXJhdGlvbkFzeW5jU3RvcmFnZSwgc2VydmVySG9va3MsIGhlYWRlckhvb2tzLCBzdGF0aWNHZW5lcmF0aW9uQmFpbG91dCwgb3JpZ2luYWxQYXRobmFtZSwgIH07XG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPWFwcC1yb3V0ZS5qcy5tYXAiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fchat%2Froute&page=%2Fapi%2Fchat%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fchat%2Froute.js&appDir=C%3A%5CUsers%5CAdmin%5COneDrive%5CDesktop%5Csoju%5CSOJU%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CAdmin%5COneDrive%5CDesktop%5Csoju%5CSOJU&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./src/app/api/chat/route.js":
/*!***********************************!*\
  !*** ./src/app/api/chat/route.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   POST: () => (/* binding */ POST),\n/* harmony export */   runtime: () => (/* binding */ runtime)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/web/exports/next-response */ \"(rsc)/./node_modules/next/dist/server/web/exports/next-response.js\");\n/* harmony import */ var formidable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! formidable */ \"(rsc)/../../../../node_modules/formidable/src/index.js\");\n/* harmony import */ var fs_promises__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! fs/promises */ \"fs/promises\");\n/* harmony import */ var fs_promises__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(fs_promises__WEBPACK_IMPORTED_MODULE_2__);\n\n\n\nasync function POST(request) {\n    try {\n        // Check if this is a multipart form request (file upload)\n        const contentType = request.headers.get(\"content-type\") || \"\";\n        if (contentType.includes(\"multipart/form-data\")) {\n            // Handle file upload\n            return handleFileUpload(request);\n        } else {\n            // Handle regular text message\n            const { message } = await request.json();\n            // ตรวจสอบ API key\n            const apiKey = process.env.OPENAI_API_KEY;\n            // เรียก OpenAI API\n            if (process.env.OPENAI_API_KEY) {\n                const response = await fetch(\"https://api.openai.com/v1/chat/completions\", {\n                    method: \"POST\",\n                    headers: {\n                        \"Authorization\": `Bearer ${process.env.OPENAI_API_KEY}`,\n                        \"Content-Type\": \"application/json\"\n                    },\n                    body: JSON.stringify({\n                        model: \"gpt-4o-mini\",\n                        messages: [\n                            {\n                                role: \"user\",\n                                content: message\n                            }\n                        ],\n                        max_tokens: 300\n                    })\n                });\n                if (!response.ok) {\n                    const error = await response.json();\n                    return next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__[\"default\"].json({\n                        error: \"OpenAI API Error: \" + (error.error?.message || response.statusText)\n                    }, {\n                        status: response.status\n                    });\n                }\n                const data = await response.json();\n                return next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__[\"default\"].json({\n                    reply: data.choices[0].message.content\n                });\n            }\n            return next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__[\"default\"].json({\n                error: \"ไม่รองรับ API provider นี้\"\n            }, {\n                status: 400\n            });\n        }\n    } catch (error) {\n        console.error(\"API Error:\", error);\n        return next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__[\"default\"].json({\n            error: \"เกิดข้อผิดพลาด: \" + error.message\n        }, {\n            status: 500\n        });\n    }\n}\nasync function handleFileUpload(request) {\n    try {\n        // For simplicity, we'll just acknowledge the file upload\n        // In a production app, you would process the file here\n        // Get form data\n        const formData = await request.formData();\n        const file = formData.get(\"file\");\n        const message = formData.get(\"message\") || \"\";\n        if (!file) {\n            return next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__[\"default\"].json({\n                error: \"ไม่พบไฟล์\"\n            }, {\n                status: 400\n            });\n        }\n        // Process the file (in a real app, you would save it or analyze it)\n        const fileName = file.name;\n        const fileType = file.type;\n        // For images, we could process them with vision API\n        // For other files, we could extract text or just acknowledge them\n        let reply = `ฉันได้รับไฟล์ \"${fileName}\" ประเภท ${fileType} แล้ว`;\n        if (message) {\n            reply += `\\n\\nพร้อมกับข้อความ: \"${message}\"`;\n        }\n        // If it's an image, we could add special handling\n        if (fileType.startsWith(\"image/\")) {\n            reply += \"\\n\\nนี่คือรูปภาพที่คุณส่งมา ฉันสามารถเห็นได้ว่ามันเป็นรูปภาพ แต่ในเวอร์ชันทดลองนี้ฉันยังไม่สามารถวิเคราะห์รูปภาพได้\";\n        }\n        return next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__[\"default\"].json({\n            reply: reply,\n            fileName: fileName,\n            fileType: fileType\n        });\n    } catch (error) {\n        console.error(\"File Upload Error:\", error);\n        return next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__[\"default\"].json({\n            error: \"เกิดข้อผิดพลาดในการอัปโหลดไฟล์: \" + error.message\n        }, {\n            status: 500\n        });\n    }\n}\n// Configure the runtime to use nodejs for file system operations\nconst runtime = \"nodejs\";\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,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USxDQUFDLENBQUM7UUFDOUM7UUFFQSxrREFBa0Q7UUFDbEQsSUFBSTZCLFNBQVNFLFVBQVUsQ0FBQyxXQUFXO1lBQ2pDVCxTQUFTO1FBQ1g7UUFFQSxPQUFPaEMsa0ZBQVlBLENBQUNXLElBQUksQ0FBQztZQUN2QnFCLE9BQU9BO1lBQ1BLLFVBQVVBO1lBQ1ZFLFVBQVVBO1FBQ1o7SUFDRixFQUFFLE9BQU9YLE9BQU87UUFDZE0sUUFBUU4sS0FBSyxDQUFDLHNCQUFzQkE7UUFDcEMsT0FBTzVCLGtGQUFZQSxDQUFDVyxJQUFJLENBQUM7WUFDdkJpQixPQUFPLHFDQUFxQ0EsTUFBTWxCLE9BQU87UUFDM0QsR0FBRztZQUFFb0IsUUFBUTtRQUFJO0lBQ25CO0FBQ0Y7QUFFQSxpRUFBaUU7QUFDMUQsTUFBTVksVUFBVSxTQUFTIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vc29qdS1haS8uL3NyYy9hcHAvYXBpL2NoYXQvcm91dGUuanM/Y2IyMCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBOZXh0UmVzcG9uc2UgfSBmcm9tICduZXh0L3NlcnZlcidcclxuaW1wb3J0IGZvcm1pZGFibGUgZnJvbSAnZm9ybWlkYWJsZSc7XHJcbmltcG9ydCBmcyBmcm9tICdmcy9wcm9taXNlcyc7XHJcblxyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gUE9TVChyZXF1ZXN0KSB7XHJcbiAgdHJ5IHtcclxuICAgIC8vIENoZWNrIGlmIHRoaXMgaXMgYSBtdWx0aXBhcnQgZm9ybSByZXF1ZXN0IChmaWxlIHVwbG9hZClcclxuICAgIGNvbnN0IGNvbnRlbnRUeXBlID0gcmVxdWVzdC5oZWFkZXJzLmdldCgnY29udGVudC10eXBlJykgfHwgJyc7XHJcbiAgICBcclxuICAgIGlmIChjb250ZW50VHlwZS5pbmNsdWRlcygnbXVsdGlwYXJ0L2Zvcm0tZGF0YScpKSB7XHJcbiAgICAgIC8vIEhhbmRsZSBmaWxlIHVwbG9hZFxyXG4gICAgICByZXR1cm4gaGFuZGxlRmlsZVVwbG9hZChyZXF1ZXN0KTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIC8vIEhhbmRsZSByZWd1bGFyIHRleHQgbWVzc2FnZVxyXG4gICAgICBjb25zdCB7IG1lc3NhZ2UgfSA9IGF3YWl0IHJlcXVlc3QuanNvbigpXHJcblxyXG4gICAgICAvLyDguJXguKPguKfguIjguKrguK3guJogQVBJIGtleVxyXG4gICAgICBjb25zdCBhcGlLZXkgPSBwcm9jZXNzLmVudi5PUEVOQUlfQVBJX0tFWVxyXG5cclxuICAgICAgLy8g4LmA4Lij4Li14Lii4LiBIE9wZW5BSSBBUElcclxuICAgICAgaWYgKHByb2Nlc3MuZW52Lk9QRU5BSV9BUElfS0VZKSB7XHJcbiAgICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaCgnaHR0cHM6Ly9hcGkub3BlbmFpLmNvbS92MS9jaGF0L2NvbXBsZXRpb25zJywge1xyXG4gICAgICAgICAgbWV0aG9kOiAnUE9TVCcsXHJcbiAgICAgICAgICBoZWFkZXJzOiB7XHJcbiAgICAgICAgICAgICdBdXRob3JpemF0aW9uJzogYEJlYXJlciAke3Byb2Nlc3MuZW52Lk9QRU5BSV9BUElfS0VZfWAsXHJcbiAgICAgICAgICAgICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicsXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xyXG4gICAgICAgICAgICBtb2RlbDogJ2dwdC00by1taW5pJyxcclxuICAgICAgICAgICAgbWVzc2FnZXM6IFt7IHJvbGU6ICd1c2VyJywgY29udGVudDogbWVzc2FnZSB9XSxcclxuICAgICAgICAgICAgbWF4X3Rva2VuczogMzAwLFxyXG4gICAgICAgICAgfSksXHJcbiAgICAgICAgfSlcclxuXHJcbiAgICAgICAgaWYgKCFyZXNwb25zZS5vaykge1xyXG4gICAgICAgICAgY29uc3QgZXJyb3IgPSBhd2FpdCByZXNwb25zZS5qc29uKClcclxuICAgICAgICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IFxyXG4gICAgICAgICAgICBlcnJvcjogJ09wZW5BSSBBUEkgRXJyb3I6ICcgKyAoZXJyb3IuZXJyb3I/Lm1lc3NhZ2UgfHwgcmVzcG9uc2Uuc3RhdHVzVGV4dClcclxuICAgICAgICAgIH0sIHsgc3RhdHVzOiByZXNwb25zZS5zdGF0dXMgfSlcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZXNwb25zZS5qc29uKClcclxuICAgICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyByZXBseTogZGF0YS5jaG9pY2VzWzBdLm1lc3NhZ2UuY29udGVudCB9KVxyXG4gICAgICB9XHJcblxyXG4gICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogJ+C5hOC4oeC5iOC4o+C4reC4h+C4o+C4seC4miBBUEkgcHJvdmlkZXIg4LiZ4Li14LmJJyB9LCB7IHN0YXR1czogNDAwIH0pXHJcbiAgICB9XHJcbiAgfSBjYXRjaCAoZXJyb3IpIHtcclxuICAgIGNvbnNvbGUuZXJyb3IoJ0FQSSBFcnJvcjonLCBlcnJvcilcclxuICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IFxyXG4gICAgICBlcnJvcjogJ+C5gOC4geC4tOC4lOC4guC5ieC4reC4nOC4tOC4lOC4nuC4peC4suC4lDogJyArIGVycm9yLm1lc3NhZ2UgXHJcbiAgICB9LCB7IHN0YXR1czogNTAwIH0pXHJcbiAgfVxyXG59XHJcblxyXG5hc3luYyBmdW5jdGlvbiBoYW5kbGVGaWxlVXBsb2FkKHJlcXVlc3QpIHtcclxuICB0cnkge1xyXG4gICAgLy8gRm9yIHNpbXBsaWNpdHksIHdlJ2xsIGp1c3QgYWNrbm93bGVkZ2UgdGhlIGZpbGUgdXBsb2FkXHJcbiAgICAvLyBJbiBhIHByb2R1Y3Rpb24gYXBwLCB5b3Ugd291bGQgcHJvY2VzcyB0aGUgZmlsZSBoZXJlXHJcbiAgICBcclxuICAgIC8vIEdldCBmb3JtIGRhdGFcclxuICAgIGNvbnN0IGZvcm1EYXRhID0gYXdhaXQgcmVxdWVzdC5mb3JtRGF0YSgpO1xyXG4gICAgY29uc3QgZmlsZSA9IGZvcm1EYXRhLmdldCgnZmlsZScpO1xyXG4gICAgY29uc3QgbWVzc2FnZSA9IGZvcm1EYXRhLmdldCgnbWVzc2FnZScpIHx8ICcnO1xyXG4gICAgXHJcbiAgICBpZiAoIWZpbGUpIHtcclxuICAgICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgZXJyb3I6ICfguYTguKHguYjguJ7guJrguYTguJ/guKXguYwnIH0sIHsgc3RhdHVzOiA0MDAgfSk7XHJcbiAgICB9XHJcbiAgICBcclxuICAgIC8vIFByb2Nlc3MgdGhlIGZpbGUgKGluIGEgcmVhbCBhcHAsIHlvdSB3b3VsZCBzYXZlIGl0IG9yIGFuYWx5emUgaXQpXHJcbiAgICBjb25zdCBmaWxlTmFtZSA9IGZpbGUubmFtZTtcclxuICAgIGNvbnN0IGZpbGVUeXBlID0gZmlsZS50eXBlO1xyXG4gICAgXHJcbiAgICAvLyBGb3IgaW1hZ2VzLCB3ZSBjb3VsZCBwcm9jZXNzIHRoZW0gd2l0aCB2aXNpb24gQVBJXHJcbiAgICAvLyBGb3Igb3RoZXIgZmlsZXMsIHdlIGNvdWxkIGV4dHJhY3QgdGV4dCBvciBqdXN0IGFja25vd2xlZGdlIHRoZW1cclxuICAgIFxyXG4gICAgbGV0IHJlcGx5ID0gYOC4ieC4seC4meC5hOC4lOC5ieC4o+C4seC4muC5hOC4n+C4peC5jCBcIiR7ZmlsZU5hbWV9XCIg4Lib4Lij4Liw4LmA4Lig4LiXICR7ZmlsZVR5cGV9IOC5geC4peC5ieC4p2A7XHJcbiAgICBcclxuICAgIGlmIChtZXNzYWdlKSB7XHJcbiAgICAgIHJlcGx5ICs9IGBcXG5cXG7guJ7guKPguYnguK3guKHguIHguLHguJrguILguYnguK3guITguKfguLLguKE6IFwiJHttZXNzYWdlfVwiYDtcclxuICAgIH1cclxuICAgIFxyXG4gICAgLy8gSWYgaXQncyBhbiBpbWFnZSwgd2UgY291bGQgYWRkIHNwZWNpYWwgaGFuZGxpbmdcclxuICAgIGlmIChmaWxlVHlwZS5zdGFydHNXaXRoKCdpbWFnZS8nKSkge1xyXG4gICAgICByZXBseSArPSAnXFxuXFxu4LiZ4Li14LmI4LiE4Li34Lit4Lij4Li54Lib4Lig4Liy4Lie4LiX4Li14LmI4LiE4Li44LiT4Liq4LmI4LiH4Lih4LiyIOC4ieC4seC4meC4quC4suC4oeC4suC4o+C4luC5gOC4q+C5h+C4meC5hOC4lOC5ieC4p+C5iOC4suC4oeC4seC4meC5gOC4m+C5h+C4meC4o+C4ueC4m+C4oOC4suC4niDguYHguJXguYjguYPguJnguYDguKfguK3guKPguYzguIrguLHguJnguJfguJTguKXguK3guIfguJnguLXguYnguInguLHguJnguKLguLHguIfguYTguKHguYjguKrguLLguKHguLLguKPguJbguKfguLTguYDguITguKPguLLguLDguKvguYzguKPguLnguJvguKDguLLguJ7guYTguJTguYknO1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBcclxuICAgICAgcmVwbHk6IHJlcGx5LFxyXG4gICAgICBmaWxlTmFtZTogZmlsZU5hbWUsXHJcbiAgICAgIGZpbGVUeXBlOiBmaWxlVHlwZVxyXG4gICAgfSk7XHJcbiAgfSBjYXRjaCAoZXJyb3IpIHtcclxuICAgIGNvbnNvbGUuZXJyb3IoJ0ZpbGUgVXBsb2FkIEVycm9yOicsIGVycm9yKTtcclxuICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IFxyXG4gICAgICBlcnJvcjogJ+C5gOC4geC4tOC4lOC4guC5ieC4reC4nOC4tOC4lOC4nuC4peC4suC4lOC5g+C4meC4geC4suC4o+C4reC4seC4m+C5guC4q+C4peC4lOC5hOC4n+C4peC5jDogJyArIGVycm9yLm1lc3NhZ2UgXHJcbiAgICB9LCB7IHN0YXR1czogNTAwIH0pO1xyXG4gIH1cclxufVxyXG5cclxuLy8gQ29uZmlndXJlIHRoZSBydW50aW1lIHRvIHVzZSBub2RlanMgZm9yIGZpbGUgc3lzdGVtIG9wZXJhdGlvbnNcclxuZXhwb3J0IGNvbnN0IHJ1bnRpbWUgPSAnbm9kZWpzJzsiXSwibmFtZXMiOlsiTmV4dFJlc3BvbnNlIiwiZm9ybWlkYWJsZSIsImZzIiwiUE9TVCIsInJlcXVlc3QiLCJjb250ZW50VHlwZSIsImhlYWRlcnMiLCJnZXQiLCJpbmNsdWRlcyIsImhhbmRsZUZpbGVVcGxvYWQiLCJtZXNzYWdlIiwianNvbiIsImFwaUtleSIsInByb2Nlc3MiLCJlbnYiLCJPUEVOQUlfQVBJX0tFWSIsInJlc3BvbnNlIiwiZmV0Y2giLCJtZXRob2QiLCJib2R5IiwiSlNPTiIsInN0cmluZ2lmeSIsIm1vZGVsIiwibWVzc2FnZXMiLCJyb2xlIiwiY29udGVudCIsIm1heF90b2tlbnMiLCJvayIsImVycm9yIiwic3RhdHVzVGV4dCIsInN0YXR1cyIsImRhdGEiLCJyZXBseSIsImNob2ljZXMiLCJjb25zb2xlIiwiZm9ybURhdGEiLCJmaWxlIiwiZmlsZU5hbWUiLCJuYW1lIiwiZmlsZVR5cGUiLCJ0eXBlIiwic3RhcnRzV2l0aCIsInJ1bnRpbWUiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./src/app/api/chat/route.js\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/formidable","vendor-chunks/@noble","vendor-chunks/asap","vendor-chunks/@paralleldrive","vendor-chunks/wrappy","vendor-chunks/once","vendor-chunks/dezalgo"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fchat%2Froute&page=%2Fapi%2Fchat%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fchat%2Froute.js&appDir=C%3A%5CUsers%5CAdmin%5COneDrive%5CDesktop%5Csoju%5CSOJU%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CAdmin%5COneDrive%5CDesktop%5Csoju%5CSOJU&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();