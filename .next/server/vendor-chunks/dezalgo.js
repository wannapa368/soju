"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
exports.id = "vendor-chunks/dezalgo";
exports.ids = ["vendor-chunks/dezalgo"];
exports.modules = {

/***/ "(rsc)/../../../../node_modules/dezalgo/dezalgo.js":
/*!***************************************************!*\
  !*** ../../../../node_modules/dezalgo/dezalgo.js ***!
  \***************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("\nvar wrappy = __webpack_require__(/*! wrappy */ \"(rsc)/../../../../node_modules/wrappy/wrappy.js\");\nmodule.exports = wrappy(dezalgo);\nvar asap = __webpack_require__(/*! asap */ \"(rsc)/../../../../node_modules/asap/asap.js\");\nfunction dezalgo(cb) {\n    var sync = true;\n    asap(function() {\n        sync = false;\n    });\n    return function zalgoSafe() {\n        var args = arguments;\n        var me = this;\n        if (sync) asap(function() {\n            cb.apply(me, args);\n        });\n        else cb.apply(me, args);\n    };\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi4vLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2RlemFsZ28vZGV6YWxnby5qcyIsIm1hcHBpbmdzIjoiO0FBQUEsSUFBSUEsU0FBU0MsbUJBQU9BLENBQUM7QUFDckJDLE9BQU9DLE9BQU8sR0FBR0gsT0FBT0k7QUFFeEIsSUFBSUMsT0FBT0osbUJBQU9BLENBQUM7QUFFbkIsU0FBU0csUUFBU0UsRUFBRTtJQUNsQixJQUFJQyxPQUFPO0lBQ1hGLEtBQUs7UUFDSEUsT0FBTztJQUNUO0lBRUEsT0FBTyxTQUFTQztRQUNkLElBQUlDLE9BQU9DO1FBQ1gsSUFBSUMsS0FBSyxJQUFJO1FBQ2IsSUFBSUosTUFDRkYsS0FBSztZQUNIQyxHQUFHTSxLQUFLLENBQUNELElBQUlGO1FBQ2Y7YUFFQUgsR0FBR00sS0FBSyxDQUFDRCxJQUFJRjtJQUNqQjtBQUNGIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vc29qdS1haS8uLi8uLi8uLi8uLi9ub2RlX21vZHVsZXMvZGV6YWxnby9kZXphbGdvLmpzP2MxNjYiXSwic291cmNlc0NvbnRlbnQiOlsidmFyIHdyYXBweSA9IHJlcXVpcmUoJ3dyYXBweScpXG5tb2R1bGUuZXhwb3J0cyA9IHdyYXBweShkZXphbGdvKVxuXG52YXIgYXNhcCA9IHJlcXVpcmUoJ2FzYXAnKVxuXG5mdW5jdGlvbiBkZXphbGdvIChjYikge1xuICB2YXIgc3luYyA9IHRydWVcbiAgYXNhcChmdW5jdGlvbiAoKSB7XG4gICAgc3luYyA9IGZhbHNlXG4gIH0pXG5cbiAgcmV0dXJuIGZ1bmN0aW9uIHphbGdvU2FmZSgpIHtcbiAgICB2YXIgYXJncyA9IGFyZ3VtZW50c1xuICAgIHZhciBtZSA9IHRoaXNcbiAgICBpZiAoc3luYylcbiAgICAgIGFzYXAoZnVuY3Rpb24oKSB7XG4gICAgICAgIGNiLmFwcGx5KG1lLCBhcmdzKVxuICAgICAgfSlcbiAgICBlbHNlXG4gICAgICBjYi5hcHBseShtZSwgYXJncylcbiAgfVxufVxuIl0sIm5hbWVzIjpbIndyYXBweSIsInJlcXVpcmUiLCJtb2R1bGUiLCJleHBvcnRzIiwiZGV6YWxnbyIsImFzYXAiLCJjYiIsInN5bmMiLCJ6YWxnb1NhZmUiLCJhcmdzIiwiYXJndW1lbnRzIiwibWUiLCJhcHBseSJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/../../../../node_modules/dezalgo/dezalgo.js\n");

/***/ })

};
;