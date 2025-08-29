"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["app"],{

/***/ "./assets/app.ts":
/*!***********************!*\
  !*** ./assets/app.ts ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _styles_app_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles/app.scss */ "./assets/styles/app.scss");
/* harmony import */ var bootstrap_dist_css_bootstrap_min_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! bootstrap/dist/css/bootstrap.min.css */ "./node_modules/bootstrap/dist/css/bootstrap.min.css");
/* harmony import */ var bootstrap_dist_js_bootstrap_bundle_min_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! bootstrap/dist/js/bootstrap.bundle.min.js */ "./node_modules/bootstrap/dist/js/bootstrap.bundle.min.js");
/* harmony import */ var bootstrap_dist_js_bootstrap_bundle_min_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(bootstrap_dist_js_bootstrap_bundle_min_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _scripts_BookForm__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./scripts/BookForm */ "./assets/scripts/BookForm.ts");




document.addEventListener('DOMContentLoaded', function () {
  new _scripts_BookForm__WEBPACK_IMPORTED_MODULE_3__.BookForm();
});

/***/ }),

/***/ "./assets/scripts/Book.ts":
/*!********************************!*\
  !*** ./assets/scripts/Book.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Book: () => (/* binding */ Book)
/* harmony export */ });
/* harmony import */ var core_js_modules_es_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.symbol.js */ "./node_modules/core-js/modules/es.symbol.js");
/* harmony import */ var core_js_modules_es_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_symbol_description_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.symbol.description.js */ "./node_modules/core-js/modules/es.symbol.description.js");
/* harmony import */ var core_js_modules_es_symbol_description_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_description_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_symbol_iterator_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.symbol.iterator.js */ "./node_modules/core-js/modules/es.symbol.iterator.js");
/* harmony import */ var core_js_modules_es_symbol_iterator_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_iterator_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_es_symbol_to_primitive_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.symbol.to-primitive.js */ "./node_modules/core-js/modules/es.symbol.to-primitive.js");
/* harmony import */ var core_js_modules_es_symbol_to_primitive_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_to_primitive_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! core-js/modules/es.error.cause.js */ "./node_modules/core-js/modules/es.error.cause.js");
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var core_js_modules_es_error_to_string_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! core-js/modules/es.error.to-string.js */ "./node_modules/core-js/modules/es.error.to-string.js");
/* harmony import */ var core_js_modules_es_error_to_string_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_error_to_string_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/es.array.iterator.js */ "./node_modules/core-js/modules/es.array.iterator.js");
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! core-js/modules/es.date.to-primitive.js */ "./node_modules/core-js/modules/es.date.to-primitive.js");
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! core-js/modules/es.number.constructor.js */ "./node_modules/core-js/modules/es.number.constructor.js");
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! core-js/modules/es.object.define-property.js */ "./node_modules/core-js/modules/es.object.define-property.js");
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! core-js/modules/es.object.to-string.js */ "./node_modules/core-js/modules/es.object.to-string.js");
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! core-js/modules/es.string.iterator.js */ "./node_modules/core-js/modules/es.string.iterator.js");
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! core-js/modules/web.dom-collections.iterator.js */ "./node_modules/core-js/modules/web.dom-collections.iterator.js");
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_12__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }













function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
var Book = /*#__PURE__*/_createClass(function Book(title, author, targetGroup, publishYear, category, id) {
  _classCallCheck(this, Book);
  this.title = title;
  this.author = author;
  this.targetGroup = targetGroup;
  this.publishYear = publishYear;
  this.category = category;
  this.id = id;
});

/***/ }),

/***/ "./assets/scripts/BookForm.ts":
/*!************************************!*\
  !*** ./assets/scripts/BookForm.ts ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BookForm: () => (/* binding */ BookForm)
/* harmony export */ });
/* harmony import */ var core_js_modules_es_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.symbol.js */ "./node_modules/core-js/modules/es.symbol.js");
/* harmony import */ var core_js_modules_es_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_symbol_description_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.symbol.description.js */ "./node_modules/core-js/modules/es.symbol.description.js");
/* harmony import */ var core_js_modules_es_symbol_description_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_description_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_symbol_iterator_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.symbol.iterator.js */ "./node_modules/core-js/modules/es.symbol.iterator.js");
/* harmony import */ var core_js_modules_es_symbol_iterator_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_iterator_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_es_symbol_to_primitive_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.symbol.to-primitive.js */ "./node_modules/core-js/modules/es.symbol.to-primitive.js");
/* harmony import */ var core_js_modules_es_symbol_to_primitive_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_to_primitive_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! core-js/modules/es.error.cause.js */ "./node_modules/core-js/modules/es.error.cause.js");
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var core_js_modules_es_error_to_string_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! core-js/modules/es.error.to-string.js */ "./node_modules/core-js/modules/es.error.to-string.js");
/* harmony import */ var core_js_modules_es_error_to_string_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_error_to_string_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var core_js_modules_es_array_concat_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/es.array.concat.js */ "./node_modules/core-js/modules/es.array.concat.js");
/* harmony import */ var core_js_modules_es_array_concat_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_concat_js__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var core_js_modules_es_array_for_each_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! core-js/modules/es.array.for-each.js */ "./node_modules/core-js/modules/es.array.for-each.js");
/* harmony import */ var core_js_modules_es_array_for_each_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_for_each_js__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! core-js/modules/es.array.iterator.js */ "./node_modules/core-js/modules/es.array.iterator.js");
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! core-js/modules/es.date.to-primitive.js */ "./node_modules/core-js/modules/es.date.to-primitive.js");
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! core-js/modules/es.function.bind.js */ "./node_modules/core-js/modules/es.function.bind.js");
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! core-js/modules/es.number.constructor.js */ "./node_modules/core-js/modules/es.number.constructor.js");
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! core-js/modules/es.object.create.js */ "./node_modules/core-js/modules/es.object.create.js");
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! core-js/modules/es.object.define-property.js */ "./node_modules/core-js/modules/es.object.define-property.js");
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! core-js/modules/es.object.get-prototype-of.js */ "./node_modules/core-js/modules/es.object.get-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! core-js/modules/es.object.proto.js */ "./node_modules/core-js/modules/es.object.proto.js");
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! core-js/modules/es.object.set-prototype-of.js */ "./node_modules/core-js/modules/es.object.set-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_16___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_16__);
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! core-js/modules/es.object.to-string.js */ "./node_modules/core-js/modules/es.object.to-string.js");
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_17__);
/* harmony import */ var core_js_modules_es_parse_int_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! core-js/modules/es.parse-int.js */ "./node_modules/core-js/modules/es.parse-int.js");
/* harmony import */ var core_js_modules_es_parse_int_js__WEBPACK_IMPORTED_MODULE_18___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_parse_int_js__WEBPACK_IMPORTED_MODULE_18__);
/* harmony import */ var core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! core-js/modules/es.promise.js */ "./node_modules/core-js/modules/es.promise.js");
/* harmony import */ var core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_19___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_19__);
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! core-js/modules/es.string.iterator.js */ "./node_modules/core-js/modules/es.string.iterator.js");
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_20___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_20__);
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! core-js/modules/esnext.iterator.constructor.js */ "./node_modules/core-js/modules/esnext.iterator.constructor.js");
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_21___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_21__);
/* harmony import */ var core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! core-js/modules/esnext.iterator.for-each.js */ "./node_modules/core-js/modules/esnext.iterator.for-each.js");
/* harmony import */ var core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_22___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_22__);
/* harmony import */ var core_js_modules_web_dom_collections_for_each_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! core-js/modules/web.dom-collections.for-each.js */ "./node_modules/core-js/modules/web.dom-collections.for-each.js");
/* harmony import */ var core_js_modules_web_dom_collections_for_each_js__WEBPACK_IMPORTED_MODULE_23___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_dom_collections_for_each_js__WEBPACK_IMPORTED_MODULE_23__);
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! core-js/modules/web.dom-collections.iterator.js */ "./node_modules/core-js/modules/web.dom-collections.iterator.js");
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_24___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_24__);
/* harmony import */ var core_js_modules_web_timers_js__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! core-js/modules/web.timers.js */ "./node_modules/core-js/modules/web.timers.js");
/* harmony import */ var core_js_modules_web_timers_js__WEBPACK_IMPORTED_MODULE_25___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_timers_js__WEBPACK_IMPORTED_MODULE_25__);
/* harmony import */ var _Book__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./Book */ "./assets/scripts/Book.ts");
/* harmony import */ var _BookService__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./BookService */ "./assets/scripts/BookService.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }


























var __awaiter = undefined && undefined.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};


var BookForm = /*#__PURE__*/function () {
  function BookForm() {
    _classCallCheck(this, BookForm);
    this.books = [];
    this.bookService = new _BookService__WEBPACK_IMPORTED_MODULE_27__.BookService();
    this.handleSubmit();
    this.getBooks();
    this.close();
  }
  // Bewerk toevoeg functie
  return _createClass(BookForm, [{
    key: "handleSubmit",
    value: function handleSubmit() {
      return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator().m(function _callee2() {
        var _this = this;
        var button, closeButton;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              button = document.getElementById('submitButton');
              closeButton = document.querySelector('#bookModal [data-bs-dismiss="modal"]');
              button.addEventListener('click', function (event) {
                return __awaiter(_this, void 0, void 0, /*#__PURE__*/_regenerator().m(function _callee() {
                  var book, result;
                  return _regenerator().w(function (_context) {
                    while (1) switch (_context.n) {
                      case 0:
                        event.preventDefault();
                        book = new _Book__WEBPACK_IMPORTED_MODULE_26__.Book(document.getElementById('title').value, document.getElementById('author').value, document.getElementById('targetGroup').value, parseInt(document.getElementById('year').value), document.getElementById('category').value);
                        _context.n = 1;
                        return this.bookService.createBook(book);
                      case 1:
                        result = _context.v;
                        closeButton.click();
                        this.getBooks();
                        this.showAlert(result.message);
                      case 2:
                        return _context.a(2);
                    }
                  }, _callee, this);
                }));
              });
            case 1:
              return _context2.a(2);
          }
        }, _callee2);
      }));
    }
    // Boeken gegevens krijgen en show in de tabel
  }, {
    key: "getBooks",
    value: function getBooks() {
      return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator().m(function _callee3() {
        var result;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              _context3.n = 1;
              return this.bookService.getBooks();
            case 1:
              result = _context3.v;
              this.books = result;
              this.renderBooks();
            case 2:
              return _context3.a(2);
          }
        }, _callee3, this);
      }));
    }
    // renderen boeken in de tabel
  }, {
    key: "renderBooks",
    value: function renderBooks() {
      var _this2 = this;
      var tableBody = document.getElementById('bookcase');
      var emptyText = document.getElementById('empty');
      if (this.books.length >= 1) {
        emptyText.style.visibility = 'hidden';
      } else {
        emptyText.style.visibility = 'visible';
      }
      if (!tableBody) return;
      tableBody.innerHTML = '';
      this.books.forEach(function (book, index) {
        var tr = document.createElement('tr');
        tr.innerHTML = "\n                <td>".concat(index + 1, "</td>\n                <td>").concat(book.title, "</td>\n                <td>").concat(book.author, "</td>\n                <td>").concat(book.targetGroup, "</td>\n                <td>").concat(book.publishYear, "</td>\n                <td>").concat(book.category, "</td>\n                <td>\n                    <i class=\"bi bi-trash3-fill text-danger\" style=\"cursor: pointer;\" data-index=\"").concat(book.id, "\"></i>\n                </td>\n            ");
        tableBody.appendChild(tr);
      });
      // Als kliken, gebruiken van de verwijder functie
      var deleteIcons = tableBody.querySelectorAll('i.bi-trash3-fill');
      deleteIcons.forEach(function (icon) {
        icon.addEventListener('click', function (event) {
          var target = event.currentTarget;
          var index = parseInt(target.dataset.index || '-1');
          _this2.handleDeleteBook(index);
        });
      });
    }
    // Boeken verwijder functie
  }, {
    key: "handleDeleteBook",
    value: function handleDeleteBook(id) {
      return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator().m(function _callee4() {
        var result;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.n) {
            case 0:
              _context4.n = 1;
              return this.bookService.deleteBook(id);
            case 1:
              result = _context4.v;
              this.getBooks();
              this.showAlert(result.message);
            case 2:
              return _context4.a(2);
          }
        }, _callee4, this);
      }));
    }
    // reset formulier
  }, {
    key: "close",
    value: function close() {
      var form = document.getElementById('bookForm');
      var btns = document.querySelectorAll('.cancel-btn');
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          form.reset();
        });
      });
    }
  }, {
    key: "showAlert",
    value: function showAlert(message) {
      var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "success";
      var alertBox = document.getElementById("alertBox");
      alertBox.classList.add("alert-".concat(type));
      alertBox.textContent = message;
      alertBox.style.display = 'block';
      setTimeout(function () {
        return alertBox.classList.add('show');
      }, 10);
      setTimeout(function () {
        alertBox.classList.remove('show');
        setTimeout(function () {
          alertBox.style.display = 'none';
        }, 150);
      }, 3000);
    }
  }]);
}();

/***/ }),

/***/ "./assets/scripts/BookService.ts":
/*!***************************************!*\
  !*** ./assets/scripts/BookService.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BookService: () => (/* binding */ BookService)
/* harmony export */ });
/* harmony import */ var core_js_modules_es_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.symbol.js */ "./node_modules/core-js/modules/es.symbol.js");
/* harmony import */ var core_js_modules_es_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_symbol_description_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.symbol.description.js */ "./node_modules/core-js/modules/es.symbol.description.js");
/* harmony import */ var core_js_modules_es_symbol_description_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_description_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_symbol_iterator_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.symbol.iterator.js */ "./node_modules/core-js/modules/es.symbol.iterator.js");
/* harmony import */ var core_js_modules_es_symbol_iterator_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_iterator_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_es_symbol_to_primitive_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.symbol.to-primitive.js */ "./node_modules/core-js/modules/es.symbol.to-primitive.js");
/* harmony import */ var core_js_modules_es_symbol_to_primitive_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_to_primitive_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! core-js/modules/es.error.cause.js */ "./node_modules/core-js/modules/es.error.cause.js");
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var core_js_modules_es_error_to_string_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! core-js/modules/es.error.to-string.js */ "./node_modules/core-js/modules/es.error.to-string.js");
/* harmony import */ var core_js_modules_es_error_to_string_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_error_to_string_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var core_js_modules_es_array_concat_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/es.array.concat.js */ "./node_modules/core-js/modules/es.array.concat.js");
/* harmony import */ var core_js_modules_es_array_concat_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_concat_js__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! core-js/modules/es.array.iterator.js */ "./node_modules/core-js/modules/es.array.iterator.js");
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! core-js/modules/es.date.to-primitive.js */ "./node_modules/core-js/modules/es.date.to-primitive.js");
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! core-js/modules/es.function.bind.js */ "./node_modules/core-js/modules/es.function.bind.js");
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! core-js/modules/es.number.constructor.js */ "./node_modules/core-js/modules/es.number.constructor.js");
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! core-js/modules/es.object.create.js */ "./node_modules/core-js/modules/es.object.create.js");
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! core-js/modules/es.object.define-property.js */ "./node_modules/core-js/modules/es.object.define-property.js");
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! core-js/modules/es.object.get-prototype-of.js */ "./node_modules/core-js/modules/es.object.get-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! core-js/modules/es.object.proto.js */ "./node_modules/core-js/modules/es.object.proto.js");
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! core-js/modules/es.object.set-prototype-of.js */ "./node_modules/core-js/modules/es.object.set-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! core-js/modules/es.object.to-string.js */ "./node_modules/core-js/modules/es.object.to-string.js");
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_16___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_16__);
/* harmony import */ var core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! core-js/modules/es.promise.js */ "./node_modules/core-js/modules/es.promise.js");
/* harmony import */ var core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_17__);
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! core-js/modules/es.string.iterator.js */ "./node_modules/core-js/modules/es.string.iterator.js");
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_18___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_18__);
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! core-js/modules/web.dom-collections.iterator.js */ "./node_modules/core-js/modules/web.dom-collections.iterator.js");
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_19___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_19__);
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! axios */ "./node_modules/axios/lib/axios.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }




















var __awaiter = undefined && undefined.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};

var BookService = /*#__PURE__*/function () {
  function BookService() {
    _classCallCheck(this, BookService);
    this.apiUrl = 'http://127.0.0.1:8000/api';
  }
  // Boek gegevens toevoegen
  return _createClass(BookService, [{
    key: "createBook",
    value: function createBook(book) {
      return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator().m(function _callee() {
        var response;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              _context.n = 1;
              return axios__WEBPACK_IMPORTED_MODULE_20__["default"].post("".concat(this.apiUrl, "/postBook"), book, {
                headers: {
                  'Content-Type': 'application/json'
                }
              });
            case 1:
              response = _context.v;
              return _context.a(2, response.data);
          }
        }, _callee, this);
      }));
    }
    // Boek gegevens uithalen
  }, {
    key: "getBooks",
    value: function getBooks() {
      return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator().m(function _callee2() {
        var response;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              _context2.n = 1;
              return axios__WEBPACK_IMPORTED_MODULE_20__["default"].get("".concat(this.apiUrl, "/getBooks"));
            case 1:
              response = _context2.v;
              return _context2.a(2, response.data);
          }
        }, _callee2, this);
      }));
    }
    // Boek gegevens verwijderen
  }, {
    key: "deleteBook",
    value: function deleteBook(id) {
      return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator().m(function _callee3() {
        var response;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              _context3.n = 1;
              return axios__WEBPACK_IMPORTED_MODULE_20__["default"]["delete"]("".concat(this.apiUrl, "/deleteBook/").concat(id));
            case 1:
              response = _context3.v;
              return _context3.a(2, response.data);
          }
        }, _callee3, this);
      }));
    }
  }]);
}();

/***/ }),

/***/ "./assets/styles/app.scss":
/*!********************************!*\
  !*** ./assets/styles/app.scss ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendors-node_modules_bootstrap_dist_js_bootstrap_bundle_min_js-node_modules_bootstrap_dist_cs-8a0695"], () => (__webpack_exec__("./assets/app.ts")));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUFRQSxDQUFBOzs7Ozs7O2NBQ08sT0FBTXFFLDhDQUFLLENBQUNNLEdBQUcsSUFBQWhDLE1BQUEsQ0FBSSxJQUFJLENBQUMyQixNQUFNLGNBQVcsQ0FBQztZQUFBO2NBQXJERyxRQUFRLEdBQUE5QyxTQUFBLENBQUFMLENBQUE7Y0FBQSxPQUFBSyxTQUFBLENBQUFELENBQUEsSUFDUCtDLFFBQVEsQ0FBQ0MsSUFBSTtVQUFBO1FBQUEsR0FBQTlDLFFBQUE7TUFBQSxDQUN2Qjs7SUFFRDtFQUFBO0lBQUExQixHQUFBO0lBQUFDLEtBQUEsRUFDTSxTQUFBaUQsVUFBVUEsQ0FBQzFELEVBQVU7Ozs7Ozs7Y0FDTixPQUFNMkUsOENBQUssVUFBTyxJQUFBMUIsTUFBQSxDQUFJLElBQUksQ0FBQzJCLE1BQU0sa0JBQUEzQixNQUFBLENBQWVqRCxFQUFFLENBQUUsQ0FBQztZQUFBO2NBQWhFK0UsUUFBUSxHQUFBNUMsU0FBQSxDQUFBUCxDQUFBO2NBQUEsT0FBQU8sU0FBQSxDQUFBSCxDQUFBLElBQ1ArQyxRQUFRLENBQUNDLElBQUk7VUFBQTtRQUFBLEdBQUEzQyxRQUFBO01BQUEsQ0FDdkI7O0VBQUE7QUFBQSxJOzs7Ozs7Ozs7OztBQ3hCTCIsInNvdXJjZXMiOlsid2VicGFjazovLy8uL2Fzc2V0cy9hcHAudHMiLCJ3ZWJwYWNrOi8vLy4vYXNzZXRzL3NjcmlwdHMvQm9vay50cyIsIndlYnBhY2s6Ly8vLi9hc3NldHMvc2NyaXB0cy9Cb29rRm9ybS50cyIsIndlYnBhY2s6Ly8vLi9hc3NldHMvc2NyaXB0cy9Cb29rU2VydmljZS50cyIsIndlYnBhY2s6Ly8vLi9hc3NldHMvc3R5bGVzL2FwcC5zY3NzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCAnLi9zdHlsZXMvYXBwLnNjc3MnO1xuaW1wb3J0ICdib290c3RyYXAvZGlzdC9jc3MvYm9vdHN0cmFwLm1pbi5jc3MnO1xuaW1wb3J0ICdib290c3RyYXAvZGlzdC9qcy9ib290c3RyYXAuYnVuZGxlLm1pbi5qcyc7XG5cblxuaW1wb3J0IHsgQm9va0Zvcm0gfSBmcm9tICcuL3NjcmlwdHMvQm9va0Zvcm0nO1xuXG5kb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdET01Db250ZW50TG9hZGVkJywgKCkgPT4ge1xuICAgIG5ldyBCb29rRm9ybSgpO1xufSlcbiIsImV4cG9ydCBjbGFzcyBCb29rIHtcbiAgICBjb25zdHJ1Y3RvcihcbiAgICAgICAgcHVibGljIHRpdGxlOiBzdHJpbmcsXG4gICAgICAgIHB1YmxpYyBhdXRob3I6IHN0cmluZyxcbiAgICAgICAgcHVibGljIHRhcmdldEdyb3VwOiBzdHJpbmcsXG4gICAgICAgIHB1YmxpYyBwdWJsaXNoWWVhcjogbnVtYmVyLFxuICAgICAgICBwdWJsaWMgY2F0ZWdvcnk6IHN0cmluZyxcbiAgICAgICAgcHVibGljIGlkPzogbnVtYmVyXG4gICAgKSB7IH1cbn1cbiIsImltcG9ydCB7IEJvb2sgfSBmcm9tIFwiLi9Cb29rXCJcbmltcG9ydCB7IEJvb2tTZXJ2aWNlIH0gZnJvbSBcIi4vQm9va1NlcnZpY2VcIlxuXG5leHBvcnQgY2xhc3MgQm9va0Zvcm0ge1xuICAgIHByaXZhdGUgYm9va3M6IEJvb2tbXSA9IFtdXG4gICAgcHJpdmF0ZSBib29rU2VydmljZTogQm9va1NlcnZpY2VcblxuICAgIGNvbnN0cnVjdG9yKCkge1xuICAgICAgICB0aGlzLmJvb2tTZXJ2aWNlID0gbmV3IEJvb2tTZXJ2aWNlKClcbiAgICAgICAgdGhpcy5oYW5kbGVTdWJtaXQoKVxuICAgICAgICB0aGlzLmdldEJvb2tzKClcbiAgICAgICAgdGhpcy5jbG9zZSgpXG4gICAgfVxuXG4gICAgLy8gQmV3ZXJrIHRvZXZvZWcgZnVuY3RpZVxuICAgIHByaXZhdGUgYXN5bmMgaGFuZGxlU3VibWl0KCkge1xuICAgICAgICBjb25zdCBidXR0b24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VibWl0QnV0dG9uJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnRcbiAgICAgICAgY29uc3QgY2xvc2VCdXR0b24gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcjYm9va01vZGFsIFtkYXRhLWJzLWRpc21pc3M9XCJtb2RhbFwiXScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgICAgIGJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGFzeW5jIChldmVudCkgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuXG4gICAgICAgICAgICBjb25zdCBib29rID0gbmV3IEJvb2soXG4gICAgICAgICAgICAgICAgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlLFxuICAgICAgICAgICAgICAgIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXV0aG9yJykgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUsXG4gICAgICAgICAgICAgICAgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YXJnZXRHcm91cCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlLFxuICAgICAgICAgICAgICAgIHBhcnNlSW50KChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgneWVhcicpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlKSxcbiAgICAgICAgICAgICAgICAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhdGVnb3J5JykgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWVcbiAgICAgICAgICAgICk7XG5cbiAgICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IHRoaXMuYm9va1NlcnZpY2UuY3JlYXRlQm9vayhib29rKTtcbiAgICAgICAgICAgIGNsb3NlQnV0dG9uLmNsaWNrKCk7XG4gICAgICAgICAgICB0aGlzLmdldEJvb2tzKClcbiAgICAgICAgICAgIHRoaXMuc2hvd0FsZXJ0KHJlc3VsdC5tZXNzYWdlKVxuICAgICAgICB9KVxuICAgIH1cblxuICAgIC8vIEJvZWtlbiBnZWdldmVucyBrcmlqZ2VuIGVuIHNob3cgaW4gZGUgdGFiZWxcbiAgICBwcml2YXRlIGFzeW5jIGdldEJvb2tzKCkge1xuICAgICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCB0aGlzLmJvb2tTZXJ2aWNlLmdldEJvb2tzKCk7XG4gICAgICAgIHRoaXMuYm9va3MgPSByZXN1bHRcbiAgICAgICAgdGhpcy5yZW5kZXJCb29rcygpXG4gICAgfVxuXG4gICAgLy8gcmVuZGVyZW4gYm9la2VuIGluIGRlIHRhYmVsXG4gICAgcHJpdmF0ZSByZW5kZXJCb29rcygpIHtcbiAgICAgICAgY29uc3QgdGFibGVCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jvb2tjYXNlJyk7XG4gICAgICAgIGNvbnN0IGVtcHR5VGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbXB0eScpIGFzIEhUTUxFbGVtZW50XG5cbiAgICAgICAgaWYodGhpcy5ib29rcy5sZW5ndGggPj0gMSkge1xuICAgICAgICAgICAgZW1wdHlUZXh0LnN0eWxlLnZpc2liaWxpdHkgPSAnaGlkZGVuJ1xuICAgICAgICB9ZWxzZSB7XG4gICAgICAgICAgICBlbXB0eVRleHQuc3R5bGUudmlzaWJpbGl0eSA9ICd2aXNpYmxlJ1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCF0YWJsZUJvZHkpIHJldHVybjtcblxuICAgICAgICB0YWJsZUJvZHkuaW5uZXJIVE1MID0gJyc7XG5cbiAgICAgICAgdGhpcy5ib29rcy5mb3JFYWNoKChib29rLCBpbmRleCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgdHIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCd0cicpXG5cbiAgICAgICAgICAgIHRyLmlubmVySFRNTCA9IGBcbiAgICAgICAgICAgICAgICA8dGQ+JHtpbmRleCArIDF9PC90ZD5cbiAgICAgICAgICAgICAgICA8dGQ+JHtib29rLnRpdGxlfTwvdGQ+XG4gICAgICAgICAgICAgICAgPHRkPiR7Ym9vay5hdXRob3J9PC90ZD5cbiAgICAgICAgICAgICAgICA8dGQ+JHtib29rLnRhcmdldEdyb3VwfTwvdGQ+XG4gICAgICAgICAgICAgICAgPHRkPiR7Ym9vay5wdWJsaXNoWWVhcn08L3RkPlxuICAgICAgICAgICAgICAgIDx0ZD4ke2Jvb2suY2F0ZWdvcnl9PC90ZD5cbiAgICAgICAgICAgICAgICA8dGQ+XG4gICAgICAgICAgICAgICAgICAgIDxpIGNsYXNzPVwiYmkgYmktdHJhc2gzLWZpbGwgdGV4dC1kYW5nZXJcIiBzdHlsZT1cImN1cnNvcjogcG9pbnRlcjtcIiBkYXRhLWluZGV4PVwiJHtib29rLmlkfVwiPjwvaT5cbiAgICAgICAgICAgICAgICA8L3RkPlxuICAgICAgICAgICAgYDtcblxuICAgICAgICAgICAgdGFibGVCb2R5LmFwcGVuZENoaWxkKHRyKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgLy8gQWxzIGtsaWtlbiwgZ2VicnVpa2VuIHZhbiBkZSB2ZXJ3aWpkZXIgZnVuY3RpZVxuICAgICAgICBjb25zdCBkZWxldGVJY29ucyA9IHRhYmxlQm9keS5xdWVyeVNlbGVjdG9yQWxsKCdpLmJpLXRyYXNoMy1maWxsJyk7XG4gICAgICAgIGRlbGV0ZUljb25zLmZvckVhY2goaWNvbiA9PiB7XG4gICAgICAgICAgICBpY29uLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgdGFyZ2V0ID0gZXZlbnQuY3VycmVudFRhcmdldCBhcyBIVE1MRWxlbWVudDtcbiAgICAgICAgICAgICAgICBjb25zdCBpbmRleCA9IHBhcnNlSW50KHRhcmdldC5kYXRhc2V0LmluZGV4IHx8ICctMScpO1xuICAgICAgICAgICAgICAgIHRoaXMuaGFuZGxlRGVsZXRlQm9vayhpbmRleClcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBCb2VrZW4gdmVyd2lqZGVyIGZ1bmN0aWVcbiAgICBwcml2YXRlIGFzeW5jIGhhbmRsZURlbGV0ZUJvb2soaWQ6IG51bWJlcikge1xuICAgICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCB0aGlzLmJvb2tTZXJ2aWNlLmRlbGV0ZUJvb2soaWQpO1xuXG4gICAgICAgIHRoaXMuZ2V0Qm9va3MoKVxuICAgICAgICB0aGlzLnNob3dBbGVydChyZXN1bHQubWVzc2FnZSlcbiAgICB9XG5cbiAgICAvLyByZXNldCBmb3JtdWxpZXJcbiAgICBwcml2YXRlIGNsb3NlKCkge1xuICAgICAgICBjb25zdCBmb3JtID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jvb2tGb3JtJykgYXMgSFRNTEZvcm1FbGVtZW50XG4gICAgICAgIGNvbnN0IGJ0bnMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcuY2FuY2VsLWJ0bicpXG5cbiAgICAgICAgYnRucy5mb3JFYWNoKGJ0biA9PiB7XG4gICAgICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgZm9ybS5yZXNldCgpXG4gICAgICAgICAgICB9KVxuICAgICAgICB9KVxuICAgIH1cblxuICAgIHByaXZhdGUgc2hvd0FsZXJ0KG1lc3NhZ2U6IHN0cmluZywgdHlwZTogXCJzdWNjZXNzXCIgfCBcImRhbmdlclwiID0gXCJzdWNjZXNzXCIpIHtcbiAgICAgICAgY29uc3QgYWxlcnRCb3ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImFsZXJ0Qm94XCIpIGFzIEhUTUxFbGVtZW50XG5cbiAgICAgICAgYWxlcnRCb3guY2xhc3NMaXN0LmFkZChgYWxlcnQtJHt0eXBlfWApXG4gICAgICAgIGFsZXJ0Qm94LnRleHRDb250ZW50ID0gbWVzc2FnZVxuICAgICAgICBhbGVydEJveC5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJ1xuICAgICAgICBzZXRUaW1lb3V0KCgpID0+IGFsZXJ0Qm94LmNsYXNzTGlzdC5hZGQoJ3Nob3cnKSwgMTApXG5cbiAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgICBhbGVydEJveC5jbGFzc0xpc3QucmVtb3ZlKCdzaG93JylcbiAgICAgICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgICAgICAgIGFsZXJ0Qm94LnN0eWxlLmRpc3BsYXkgPSAnbm9uZSdcbiAgICAgICAgICAgIH0sIDE1MClcbiAgICAgICAgfSwgMzAwMCk7XG4gICAgfVxufVxuIiwiaW1wb3J0IGF4aW9zIGZyb20gXCJheGlvc1wiO1xuaW1wb3J0IHsgQm9vayB9IGZyb20gXCIuL0Jvb2tcIjtcblxuZXhwb3J0IGNsYXNzIEJvb2tTZXJ2aWNlIHtcbiAgICBwcml2YXRlIGFwaVVybCA9ICdodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpJ1xuXG4gICAgLy8gQm9layBnZWdldmVucyB0b2V2b2VnZW5cbiAgICBhc3luYyBjcmVhdGVCb29rKGJvb2s6IEJvb2spOiBQcm9taXNlPGFueT4ge1xuICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGF4aW9zLnBvc3QoYCR7dGhpcy5hcGlVcmx9L3Bvc3RCb29rYCwgYm9vaywge1xuICAgICAgICAgICAgaGVhZGVyczogeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0sXG4gICAgICAgIH0pXG4gICAgICAgIHJldHVybiByZXNwb25zZS5kYXRhXG4gICAgfVxuXG4gICAgLy8gQm9layBnZWdldmVucyB1aXRoYWxlblxuICAgIGFzeW5jIGdldEJvb2tzKCk6IFByb21pc2U8YW55PiB7XG4gICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgYXhpb3MuZ2V0KGAke3RoaXMuYXBpVXJsfS9nZXRCb29rc2ApXG4gICAgICAgIHJldHVybiByZXNwb25zZS5kYXRhXG4gICAgfVxuXG4gICAgLy8gQm9layBnZWdldmVucyB2ZXJ3aWpkZXJlblxuICAgIGFzeW5jIGRlbGV0ZUJvb2soaWQ6IG51bWJlcik6IFByb21pc2U8YW55PiB7XG4gICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgYXhpb3MuZGVsZXRlKGAke3RoaXMuYXBpVXJsfS9kZWxldGVCb29rLyR7aWR9YClcbiAgICAgICAgcmV0dXJuIHJlc3BvbnNlLmRhdGFcbiAgICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiXSwibmFtZXMiOlsiQm9va0Zvcm0iLCJkb2N1bWVudCIsImFkZEV2ZW50TGlzdGVuZXIiLCJCb29rIiwiX2NyZWF0ZUNsYXNzIiwidGl0bGUiLCJhdXRob3IiLCJ0YXJnZXRHcm91cCIsInB1Ymxpc2hZZWFyIiwiY2F0ZWdvcnkiLCJpZCIsIl9jbGFzc0NhbGxDaGVjayIsIkJvb2tTZXJ2aWNlIiwiYm9va3MiLCJib29rU2VydmljZSIsImhhbmRsZVN1Ym1pdCIsImdldEJvb2tzIiwiY2xvc2UiLCJrZXkiLCJ2YWx1ZSIsImJ1dHRvbiIsImdldEVsZW1lbnRCeUlkIiwiY2xvc2VCdXR0b24iLCJxdWVyeVNlbGVjdG9yIiwiZXZlbnQiLCJfX2F3YWl0ZXIiLCJfdGhpcyIsIl9yZWdlbmVyYXRvciIsIm0iLCJfY2FsbGVlIiwiYm9vayIsInJlc3VsdCIsInciLCJfY29udGV4dCIsIm4iLCJwcmV2ZW50RGVmYXVsdCIsInBhcnNlSW50IiwiY3JlYXRlQm9vayIsInYiLCJjbGljayIsInNob3dBbGVydCIsIm1lc3NhZ2UiLCJhIiwiX2NvbnRleHQyIiwiX2NhbGxlZTIiLCJfY29udGV4dDMiLCJyZW5kZXJCb29rcyIsIl9jYWxsZWUzIiwiX3RoaXMyIiwidGFibGVCb2R5IiwiZW1wdHlUZXh0IiwibGVuZ3RoIiwic3R5bGUiLCJ2aXNpYmlsaXR5IiwiaW5uZXJIVE1MIiwiZm9yRWFjaCIsImluZGV4IiwidHIiLCJjcmVhdGVFbGVtZW50IiwiY29uY2F0IiwiYXBwZW5kQ2hpbGQiLCJkZWxldGVJY29ucyIsInF1ZXJ5U2VsZWN0b3JBbGwiLCJpY29uIiwidGFyZ2V0IiwiY3VycmVudFRhcmdldCIsImRhdGFzZXQiLCJoYW5kbGVEZWxldGVCb29rIiwiZGVsZXRlQm9vayIsIl9jb250ZXh0NCIsIl9jYWxsZWU0IiwiZm9ybSIsImJ0bnMiLCJidG4iLCJyZXNldCIsInR5cGUiLCJhcmd1bWVudHMiLCJ1bmRlZmluZWQiLCJhbGVydEJveCIsImNsYXNzTGlzdCIsImFkZCIsInRleHRDb250ZW50IiwiZGlzcGxheSIsInNldFRpbWVvdXQiLCJyZW1vdmUiLCJheGlvcyIsImFwaVVybCIsInBvc3QiLCJoZWFkZXJzIiwicmVzcG9uc2UiLCJkYXRhIiwiZ2V0Il0sInNvdXJjZVJvb3QiOiIifQ==