(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else if(typeof exports === 'object')
		exports["videopress"] = factory();
	else
		root["videopress"] = factory();
})(this, function() {
return /******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};

/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {

/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId])
/******/ 			return installedModules[moduleId].exports;

/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			exports: {},
/******/ 			id: moduleId,
/******/ 			loaded: false
/******/ 		};

/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);

/******/ 		// Flag the module as loaded
/******/ 		module.loaded = true;

/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}


/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;

/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;

/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";

/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(0);
/******/ })
/************************************************************************/
/******/ ([
/* 0 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = videopress;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _state = __webpack_require__(1);

	var _state2 = _interopRequireDefault(_state);

	var _vdRender = __webpack_require__(21);

	var _vdRender2 = _interopRequireDefault(_vdRender);

	var _rafDebounce = __webpack_require__(25);

	var _rafDebounce2 = _interopRequireDefault(_rafDebounce);

	var _hasH264 = __webpack_require__(28);

	var _hasH2642 = _interopRequireDefault(_hasH264);

	var _view = __webpack_require__(29);

	var _view2 = _interopRequireDefault(_view);

	var _fullScreen = __webpack_require__(84);

	var _fullScreen2 = _interopRequireDefault(_fullScreen);

	var _store = __webpack_require__(89);

	var _autoResize = __webpack_require__(90);

	var _autoResize2 = _interopRequireDefault(_autoResize);

	var _keyboard = __webpack_require__(91);

	var _keyboard2 = _interopRequireDefault(_keyboard);

	var _autoPlay = __webpack_require__(92);

	var _autoPlay2 = _interopRequireDefault(_autoPlay);

	var _preloadGrids = __webpack_require__(93);

	var _preloadGrids2 = _interopRequireDefault(_preloadGrids);

	var _report = __webpack_require__(94);

	var _report2 = _interopRequireDefault(_report);

	var _isMobileBrowser = __webpack_require__(71);

	var _isMobileBrowser2 = _interopRequireDefault(_isMobileBrowser);

	var _es6Promise = __webpack_require__(95);

	(0, _es6Promise.polyfill)();

	var mobile = (0, _isMobileBrowser2['default'])(navigator.userAgent);
	var iOS = /(iPad|iPhone|iPod)/g.test(navigator.userAgent);
	var safari = /Safari/i.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);
	var chrome = /Chrome/.test(navigator.userAgent);

	function videopress(id, el) {
	  var _ref = arguments.length <= 2 || arguments[2] === undefined ? {} : arguments[2];

	  var _ref$width = _ref.width;
	  var width = _ref$width === undefined ? 854 : _ref$width;
	  var _ref$height = _ref.height;
	  var height = _ref$height === undefined ? 480 : _ref$height;
	  var _ref$embedded = _ref.embedded;
	  var embedded = _ref$embedded === undefined ? true : _ref$embedded;
	  var _ref$at = _ref.at;
	  var at = _ref$at === undefined ? 0 : _ref$at;
	  var _ref$hd = _ref.hd;
	  var hd = _ref$hd === undefined ? true : _ref$hd;
	  var _ref$persistHd = _ref.persistHd;
	  var persistHd = _ref$persistHd === undefined ? true : _ref$persistHd;
	  var _ref$loop = _ref.loop;
	  var loop = _ref$loop === undefined ? false : _ref$loop;
	  var _ref$keys = _ref.keys;
	  var keys = _ref$keys === undefined ? true : _ref$keys;
	  var _ref$fsSupport = _ref.fsSupport;
	  var fsSupport = _ref$fsSupport === undefined ? true : _ref$fsSupport;
	  var _ref$permalink = _ref.permalink;
	  var permalink = _ref$permalink === undefined ? true : _ref$permalink;
	  var _ref$autoResize = _ref.autoResize;
	  var autoResize = _ref$autoResize === undefined ? true : _ref$autoResize;
	  var _ref$autoPlay = _ref.autoPlay;
	  var autoPlay = _ref$autoPlay === undefined ? false : _ref$autoPlay;
	  var _ref$muted = _ref.muted;
	  var muted = _ref$muted === undefined ? false : _ref$muted;
	  var _ref$volume = _ref.volume;
	  var volume = _ref$volume === undefined ? 50 : _ref$volume;
	  var _ref$persistVolume = _ref.persistVolume;
	  var persistVolume = _ref$persistVolume === undefined ? true : _ref$persistVolume;
	  var _ref$preloadGrids = _ref.preloadGrids;
	  var preloadGrids = _ref$preloadGrids === undefined ? true : _ref$preloadGrids;
	  var _ref$reporting = _ref.reporting;
	  var reporting = _ref$reporting === undefined ? true : _ref$reporting;
	  var _ref$defaultLangCode = _ref.defaultLangCode;
	  var defaultLangCode = _ref$defaultLangCode === undefined ? null : _ref$defaultLangCode;
	  var _ref$requestProvider = _ref.requestProvider;
	  var requestProvider = _ref$requestProvider === undefined ? null : _ref$requestProvider;
	  var _ref$posterUrl = _ref.posterUrl;
	  var posterUrl = _ref$posterUrl === undefined ? null : _ref$posterUrl;
	  var _ref$preloadContent = _ref.preloadContent;
	  var preloadContent = _ref$preloadContent === undefined ? null : _ref$preloadContent;
	  var _ref$controls = _ref.controls;
	  var controls = _ref$controls === undefined ? true : _ref$controls;
	  var _ref$playbackRate = _ref.playbackRate;
	  var playbackRate = _ref$playbackRate === undefined ? 1 : _ref$playbackRate;

	  var state = new _state2['default'](requestProvider);
	  state.id(id);
	  state.videoId(makeId());
	  state.width(width);
	  state.height(height);
	  state.thumbHeight(144);
	  state.thumbGridMax(100);
	  state.embedded(embedded);
	  state.permalink(permalink);
	  state.loop(loop);
	  state.h264(_hasH2642['default']);
	  state.hd(hd);
	  state.start(at);
	  state.setSub(defaultLangCode);
	  state.autoPlay(!!autoPlay);
	  state.volume(muted ? 0 : volume);
	  state.muted(muted);
	  state.posterUrl(posterUrl);
	  state.preloadContent(preloadContent);
	  state.controls(controls);
	  state.playbackRate(playbackRate);
	  state.playbackRateControlsShowing(false);

	  // Safari and iOS need to start muted in order to autoplay properly.
	  if (autoPlay && !muted && (safari || iOS)) {
	    console.error('Video was set to autoplay but Safari, and iOS actively blocks this from working when a video is not muted...');
	  }

	  if (autoPlay && chrome) {
	    console.error('Video was set to autoplay but Chrome will sometimes prevent videos from being autoplayed when on domains that the user does not frequent...');
	  }

	  var paint = (0, _vdRender2['default'])(el);

	  var _debounce = (0, _rafDebounce2['default'])(function () {
	    state.unobserve();
	    paint((0, _view2['default'])(state));
	  });

	  var onChange = _debounce.fn;
	  var abortRender = _debounce.abortRender;

	  // capture changes
	  state.on('change', onChange);

	  // initial paint
	  paint((0, _view2['default'])(state));

	  // + volume localStorage
	  if (persistVolume) {
	    (0, _store.storeVolume)(state);
	  }

	  // + hd enabled in localStorage
	  if (persistHd) {
	    (0, _store.storeHd)(state);
	  }

	  // + autoplay
	  var abortAP = undefined;
	  if (autoPlay) abortAP = (0, _autoPlay2['default'])(el, state, {
	    onScroll: 'scroll' == autoPlay
	  });

	  // + fullscreen
	  var abortFS = undefined;
	  if (fsSupport) abortFS = (0, _fullScreen2['default'])(el, state);

	  // + autoresizing
	  var abortResize = undefined;
	  if (autoResize) abortResize = (0, _autoResize2['default'])(el, state);

	  // + keys
	  var abortKeys = undefined;
	  if (keys) abortKeys = (0, _keyboard2['default'])(el, state);

	  // + grid preloading
	  var abortPreload = undefined;
	  if (preloadGrids) abortPreload = (0, _preloadGrids2['default'])(state);

	  // + reporting
	  var abortReport = undefined;
	  if (reporting) abortReport = (0, _report2['default'])(state);

	  return {
	    state: state,
	    destroy: function destroy() {
	      if (abortRender) abortRender();
	      if (abortFS) abortFS();
	      if (abortAP) abortAP();
	      if (abortKeys) abortKeys();
	      if (abortResize) abortResize();
	      if (abortReport) abortReport();
	      if (abortPreload) abortPreload();
	      state.destroy();
	    }
	  };
	}

	function makeId() {
	  var len = arguments.length <= 0 || arguments[0] === undefined ? 12 : arguments[0];

	  var text = "";
	  var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

	  for (var i = 0; i < len; i++) {
	    text += possible.charAt(Math.floor(Math.random() * possible.length));
	  }

	  return text;
	}
	module.exports = exports['default'];

/***/ },
/* 1 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	var _createDecoratedClass = (function () { function defineProperties(target, descriptors, initializers) { for (var i = 0; i < descriptors.length; i++) { var descriptor = descriptors[i]; var decorators = descriptor.decorators; var key = descriptor.key; delete descriptor.key; delete descriptor.decorators; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ('value' in descriptor || descriptor.initializer) descriptor.writable = true; if (decorators) { for (var f = 0; f < decorators.length; f++) { var decorator = decorators[f]; if (typeof decorator === 'function') { descriptor = decorator(target, key, descriptor) || descriptor; } else { throw new TypeError('The decorator for method ' + descriptor.key + ' is of the invalid type ' + typeof decorator); } } if (descriptor.initializer !== undefined) { initializers[key] = descriptor; continue; } } Object.defineProperty(target, key, descriptor); } } return function (Constructor, protoProps, staticProps, protoInitializers, staticInitializers) { if (protoProps) defineProperties(Constructor.prototype, protoProps, protoInitializers); if (staticProps) defineProperties(Constructor, staticProps, staticInitializers); return Constructor; }; })();

	var _get = function get(_x6, _x7, _x8) { var _again = true; _function: while (_again) { var object = _x6, property = _x7, receiver = _x8; _again = false; if (object === null) object = Function.prototype; var desc = Object.getOwnPropertyDescriptor(object, property); if (desc === undefined) { var parent = Object.getPrototypeOf(object); if (parent === null) { return undefined; } else { _x6 = parent; _x7 = property; _x8 = receiver; _again = true; desc = parent = undefined; continue _function; } } else if ('value' in desc) { return desc.value; } else { var getter = desc.get; if (getter === undefined) { return undefined; } return getter.call(receiver); } } };

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError('Cannot call a class as a function'); } }

	function _inherits(subClass, superClass) { if (typeof superClass !== 'function' && superClass !== null) { throw new TypeError('Super expression must either be null or a function, not ' + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass; }

	function _defineDecoratedPropertyDescriptor(target, key, descriptors) { var _descriptor = descriptors[key]; if (!_descriptor) return; var descriptor = {}; for (var _key in _descriptor) descriptor[_key] = _descriptor[_key]; descriptor.value = descriptor.initializer ? descriptor.initializer.call(target) : undefined; Object.defineProperty(target, key, descriptor); }

	var _dataSocket = __webpack_require__(2);

	var _dataSocket2 = _interopRequireDefault(_dataSocket);

	var _dataProgress = __webpack_require__(11);

	var _dataProgress2 = _interopRequireDefault(_dataProgress);

	var _dataRest = __webpack_require__(12);

	var _dataRest2 = _interopRequireDefault(_dataRest);

	var _dataImage = __webpack_require__(16);

	var _dataImage2 = _interopRequireDefault(_dataImage);

	var _watch = __webpack_require__(17);

	var _watch2 = _interopRequireDefault(_watch);

	var _thumbUrl = __webpack_require__(19);

	var _thumbUrl2 = _interopRequireDefault(_thumbUrl);

	var _observable = __webpack_require__(7);

	var _observable2 = _interopRequireDefault(_observable);

	var _data = __webpack_require__(20);

	var State = (function (_Data) {
	  var _instanceInitializers = {};
	  var _instanceInitializers = {};

	  _inherits(State, _Data);

	  _createDecoratedClass(State, [{
	    key: 'id',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'videoId',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'width',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'height',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'h264',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'hd',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'fs',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'sharing',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'hovered',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'embedded',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'toolbarHovered',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'seekDragging',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'playsCount',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'pausesCount',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'seeking',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'seekCount',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'userSeekCount',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'permalink',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'loop',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'birthDate',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'startAt',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'autoPlay',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'defaultLangCode',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'muted',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'hideShim',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'posterUrl',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'preloadContent',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'controls',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'playbackRate',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'playbackRateControlsShowing',
	    decorators: [_data.key],
	    initializer: null,

	    // subs
	    enumerable: true
	  }, {
	    key: 'subActive',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'subsShowing',
	    decorators: [_data.key],
	    initializer: null,

	    // video props
	    enumerable: true
	  }, {
	    key: 'videoAt',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'videoDuration',
	    decorators: [_data.key],
	    initializer: null,

	    // sharing options
	    enumerable: true
	  }, {
	    key: 'shareAt',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'shareLoop',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'shareAutoPlay',
	    decorators: [_data.key],
	    initializer: null,

	    // knob
	    enumerable: true
	  }, {
	    key: 'at',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'loaded',
	    decorators: [_data.key],
	    initializer: null,

	    // volume data
	    enumerable: true
	  }, {
	    key: 'volume',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'volumeOld',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'volumeHovering',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'volumeChanging',
	    decorators: [_data.key],
	    initializer: null,

	    // thumb data
	    enumerable: true
	  }, {
	    key: 'thumbData',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'thumbHoverAt',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'thumbHeight',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'thumbGridMax',
	    decorators: [_data.key],
	    initializer: null,

	    // playing intent state vs
	    // actual video playing state
	    enumerable: true
	  }, {
	    key: 'playing',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'videoPlaying',
	    decorators: [_data.key],
	    initializer: null,

	    // video playback waiting
	    enumerable: true
	  }, {
	    key: 'waiting',
	    decorators: [_data.key],
	    initializer: null,

	    // tooltips
	    enumerable: true
	  }, {
	    key: 'qualityTooltipShowing',
	    decorators: [_data.key],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'fullscreenTooltipShowing',
	    decorators: [_data.key],
	    initializer: null,

	    // one-time flags
	    enumerable: true
	  }, {
	    key: 'seekAt',
	    decorators: [_data.flag],
	    initializer: null,
	    enumerable: true
	  }, {
	    key: 'card',
	    decorators: [_data.flag],
	    initializer: null,
	    enumerable: true
	  }], null, _instanceInitializers);

	  function State() {
	    var requestProvider = arguments.length <= 0 || arguments[0] === undefined ? null : arguments[0];

	    _classCallCheck(this, State);

	    _get(Object.getPrototypeOf(State.prototype), 'constructor', this).call(this);

	    _defineDecoratedPropertyDescriptor(this, 'id', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'videoId', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'width', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'height', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'h264', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'hd', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'fs', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'sharing', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'hovered', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'embedded', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'toolbarHovered', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'seekDragging', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'playsCount', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'pausesCount', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'seeking', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'seekCount', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'userSeekCount', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'permalink', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'loop', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'birthDate', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'startAt', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'autoPlay', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'defaultLangCode', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'muted', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'hideShim', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'posterUrl', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'preloadContent', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'controls', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'playbackRate', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'playbackRateControlsShowing', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'subActive', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'subsShowing', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'videoAt', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'videoDuration', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'shareAt', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'shareLoop', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'shareAutoPlay', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'at', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'loaded', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'volume', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'volumeOld', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'volumeHovering', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'volumeChanging', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'thumbData', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'thumbHoverAt', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'thumbHeight', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'thumbGridMax', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'playing', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'videoPlaying', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'waiting', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'qualityTooltipShowing', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'fullscreenTooltipShowing', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'seekAt', _instanceInitializers);

	    _defineDecoratedPropertyDescriptor(this, 'card', _instanceInitializers);

	    this._requestProvider = requestProvider ? requestProvider(_observable2['default']) : _dataRest2['default'];
	  }

	  _createDecoratedClass(State, [{
	    key: 'url',
	    decorators: [(0, _data.depends)('id')],
	    value: function url(id) {
	      if (!id) return null;
	      return 'https://videopress.com/v/' + id;
	    }
	  }, {
	    key: 'data',
	    decorators: [(0, _data.depends)('id', 'birthDate')],
	    value: function data(id, birthDate) {
	      // XXX: handle errors that happen over time
	      // by overlaying them on top of the UI
	      var requestProvider = this._requestProvider;
	      return (0, _watch2['default'])(requestProvider(id, birthDate), { errors: false });
	    }
	  }, {
	    key: 'socket',
	    decorators: [(0, _data.depends)('id')],
	    value: function socket(id) {
	      return (0, _dataSocket2['default'])(id);
	    }
	  }, {
	    key: 'state',
	    decorators: [(0, _data.depends)('data', 'processing', 'converting', 'fetchingSubs', 'src')],
	    value: function state(data, processing, converting, fetchingSubs, src) {
	      if (!data || processing || fetchingSubs || !converting && !src) {

	        this.postMessage({
	          event: 'videopress_loading_state',
	          state: 'loading',
	          converting: converting,
	          processing: processing,
	          fetchingSubs: fetchingSubs,
	          src: src,
	          id: this.id()
	        });

	        return 'loading';
	      }

	      if (data instanceof Error || converting && this.conversionFailed()) {
	        this.postMessage({
	          event: 'videopress_loading_state',
	          state: 'error',
	          converting: converting,
	          processing: processing,
	          fetchingSubs: fetchingSubs,
	          src: src,
	          id: this.id()
	        });

	        return 'error';
	      } else {
	        this.postMessage({
	          event: 'videopress_loading_state',
	          state: 'loaded',
	          converting: converting,
	          processing: processing,
	          fetchingSubs: fetchingSubs,
	          src: src,
	          id: this.id()
	        });

	        this.setWaiting(false);

	        return 'loaded';
	      }
	    }
	  }, {
	    key: 'ageGated',
	    decorators: [(0, _data.depends)('data', 'birthDate')],
	    value: function ageGated(data, birthDate) {
	      if (birthDate && !data) return true;

	      if (data && data instanceof Error) {
	        return 'forbidden' == data.code || 'invalid_input' == data.code;
	      }

	      return false;
	    }
	  }, {
	    key: 'ageGateState',
	    decorators: [(0, _data.depends)('state', 'birthDate')],
	    value: function ageGateState(state, birthDate) {
	      if (!birthDate) return '';
	      if ('forbidden' == this.errorCode()) return 'denied';
	      return state;
	    }
	  }, {
	    key: 'conversionFailed',
	    decorators: [(0, _data.depends)('data', 'h624')],
	    value: function conversionFailed(data, h264) {
	      if (!data || !data.files_status) return false;
	      var status = data.files_status;
	      return Object.keys(status).filter(function (format) {
	        return null != status[format] && null != status[format].mp4;
	      }).every(function (format) {
	        return Object.keys(status[format]).filter(h264 ? function (type) {
	          return true;
	        } : function (type) {
	          return type == 'ogg';
	        }).every(function (type) {
	          return 'ERROR' == status[format][type];
	        });
	      });
	    }
	  }, {
	    key: 'duration',
	    decorators: [(0, _data.depends)('data', 'videoDuration')],
	    value: function duration(data, videoDuration) {
	      if (!data) return;
	      return videoDuration || data.duration / 1000;
	    }
	  }, {
	    key: 'title',
	    decorators: [(0, _data.depends)('data')],
	    value: function title(data) {
	      return data.title;
	    }
	  }, {
	    key: 'sharable',
	    decorators: [(0, _data.depends)('data')],
	    value: function sharable(data) {
	      return data.display_embed;
	    }
	  }, {
	    key: 'ready',
	    decorators: [(0, _data.depends)('state', 'converting', 'processing')],
	    value: function ready(state, converting, processing) {
	      return 'loaded' == state && !converting && !processing;
	    }
	  }, {
	    key: 'src',
	    decorators: [(0, _data.depends)('data', 'h264', 'hd')],
	    value: function src(data, h264, hd) {
	      if (data === undefined) data = {};

	      if (!data || !data.files || !data.files.std) return '';
	      var files = data.files;
	      var src = undefined;
	      if (h264) {
	        src = (hd ? files.hd || files.dvd || files.std : files.dvd || files.std).mp4;
	      } else {
	        src = data.files.std.ogg;
	      }
	      if (!src) return '';
	      var url = data.file_url_base.https;
	      return '' + url + src;
	    }
	  }, {
	    key: 'original',
	    decorators: [(0, _data.depends)('data')],
	    value: function original(data) {
	      return data.original;
	    }
	  }, {
	    key: 'mp4',
	    decorators: [(0, _data.depends)('data')],
	    value: function mp4(data) {
	      if (!data.files) return '';
	      var file = data.files.hd || data.files.dvd || data.files.std;
	      var src = file.mp4;
	      var url = data.file_url_base.https;
	      return '' + url + src;
	    }
	  }, {
	    key: 'ogg',
	    decorators: [(0, _data.depends)('data')],
	    value: function ogg(data) {
	      if (!data.files || !data.files.std) return '';
	      var src = data.files.std.ogg;
	      var url = data.file_url_base.https;
	      return '' + url + src;
	    }
	  }, {
	    key: 'poster',
	    decorators: [(0, _data.depends)('data', 'posterUrl')],
	    value: function poster(data, posterUrl) {
	      if (posterUrl) return posterUrl;
	      if (!data || !data.files || !data.files.std) return '';

	      var at = this.at();
	      var startAt = this.startAt();

	      if (at && at == startAt) {
	        return (0, _thumbUrl2['default'])(this.id(), at, // start
	        1, // max
	        1, // interval
	        500, // width
	        Math.round(500 * data.height / data.width));
	      }
	      var src = data.poster;
	      if (!src) return '';
	      return src;
	    }
	  }, {
	    key: 'preload',
	    decorators: [(0, _data.depends)('preloadContent', 'at')],
	    value: function preload(preloadContent, at) {
	      if (preloadContent) return preloadContent;
	      return at ? 'metadata' : 'none';
	    }
	  }, {
	    key: 'finished',
	    decorators: [(0, _data.depends)('data')],
	    value: function finished(data) {
	      return data && data.finished;
	    }
	  }, {
	    key: 'processing',
	    decorators: [(0, _data.depends)('data', 'finished')],
	    value: function processing(data, finished) {
	      return data && !finished && 0 === data.width && 0 === data.height;
	    }
	  }, {
	    key: 'converting',
	    decorators: [(0, _data.depends)('data')],
	    value: function converting(data) {
	      return data && !data.finished;
	    }
	  }, {
	    key: 'errorCode',
	    decorators: [(0, _data.depends)('data')],
	    value: function errorCode(err) {
	      return err && err.code;
	    }
	  }, {
	    key: 'errorMessage',
	    decorators: [(0, _data.depends)('data')],
	    value: function errorMessage(err) {
	      return err && err.errorMessage;
	    }
	  }, {
	    key: 'errorStatus',
	    decorators: [(0, _data.depends)('data')],
	    value: function errorStatus(err) {
	      return err.status;
	    }
	  }, {
	    key: 'progress',
	    decorators: [(0, _data.depends)('socket', 'h264')],
	    value: function progress(sock, h264) {
	      if (!sock) return;

	      // compiled supported filetypes
	      var status = this.data().files_status;
	      var supported = [];

	      if (h264) {
	        if (status.dvd) {
	          supported = ['dvd_mp4'];
	        } else {
	          supported = ['std_mp4'];
	        }
	      } else {
	        supported = ['std_ogg'];
	      }

	      this.postMessage({
	        event: 'videopress_progress',
	        status: status,
	        supported: supported,
	        id: this.id()
	      });

	      return (0, _dataProgress2['default'])(sock, supported);
	    }
	  }, {
	    key: 'supportsHD',
	    decorators: [(0, _data.depends)('data')],
	    value: function supportsHD(data) {
	      return data && data.files && null != data.files_status.hd;
	    }
	  }, {
	    key: 'hasHD',
	    decorators: [(0, _data.depends)('data')],
	    value: function hasHD(data) {
	      return data && data.files && data.files.hd;
	    }
	  }, {
	    key: 'ended',
	    decorators: [(0, _data.depends)('at', 'duration')],
	    value: function ended(at, dur) {
	      return at >= dur;
	    }
	  }, {
	    key: 'spinnerShowing',
	    decorators: [(0, _data.depends)('waiting', 'seeking', 'ended')],
	    value: function spinnerShowing(waiting, seeking, ended) {
	      return !ended && (waiting || seeking);
	    }
	  }, {
	    key: 'toolbarShowing',
	    decorators: [(0, _data.depends)('playing', 'fs', 'hovered', 'sharing', 'thumbAt', 'ended', 'autoPlay', 'controls')],
	    value: function toolbarShowing(playing, fs, hovered, sharing, thumbAt, ended, autoPlay, controls) {
	      if (!controls) return false;
	      if (autoPlay && !this.at() && !hovered) return false;
	      return !playing || hovered || sharing || ended || null != thumbAt;
	    }
	  }, {
	    key: 'titlebarShowing',
	    decorators: [(0, _data.depends)('title', 'sharable', 'playing', 'fs', 'hovered', 'sharing', 'thumbAt', 'ended', 'autoPlay', 'controls')],
	    value: function titlebarShowing(title, sharable, playing, fs, hovered, sharing, thumbAt, ended, autoPlay, controls) {
	      if (!controls) return false;
	      if (autoPlay && !this.at() && !hovered) return false;
	      return (null != title || sharable) && (!playing || hovered || sharing || ended || null != thumbAt);
	    }
	  }, {
	    key: 'volumeShown',
	    decorators: [(0, _data.depends)('volumeHovering', 'volumeChanging')],
	    value: function volumeShown(hovering, changing) {
	      return hovering || changing;
	    }
	  }, {
	    key: 'floatingBars',
	    decorators: [(0, _data.depends)('embedded', 'fs')],
	    value: function floatingBars(embedded, fs) {
	      return embedded || fs;
	    }
	  }, {
	    key: 'shimShowing',
	    decorators: [(0, _data.depends)('playing', 'userSeekCount', 'hideShim')],
	    value: function shimShowing(playing, userSeekCount, hideShim) {
	      var at = this.at();
	      var startAt = this.startAt();
	      if (hideShim) return false;
	      if (this.autoPlay() && !at) return false;
	      return !playing && userSeekCount == 1 && at == startAt;
	    }
	  }, {
	    key: 'posterShowing',
	    decorators: [(0, _data.depends)('playing', 'waiting', 'seekCount')],
	    value: function posterShowing(playing, waiting, seekCount) {
	      if (playing && !waiting) return false;
	      var at = this.at();
	      var startAt = this.startAt();
	      if (at == startAt) return true;
	      if (!seekCount && !playing && !at) return true;
	      return false;
	    }
	  }, {
	    key: 'toolbarZoomed',
	    decorators: [(0, _data.depends)('floatingBars', 'hovered', 'playing')],
	    value: function toolbarZoomed(floating, hovered, playing) {
	      return floating || hovered || !playing;
	    }
	  }, {
	    key: 'videoWidth',
	    decorators: [(0, _data.depends)('data')],
	    value: function videoWidth(data) {
	      return data.width;
	    }
	  }, {
	    key: 'videoHeight',
	    decorators: [(0, _data.depends)('data')],
	    value: function videoHeight(data) {
	      return data.height;
	    }
	  }, {
	    key: 'videoWidthFit',
	    decorators: [(0, _data.depends)('videoWidth', 'videoHeight', 'width', 'height')],
	    value: function videoWidthFit(vw, vh, w, h) {
	      if (vw > vh) {
	        return w;
	      } else {
	        return vw * h / vh;
	      }
	    }
	  }, {
	    key: 'videoHeightFit',
	    decorators: [(0, _data.depends)('videoHeight', 'videoWidth', 'height', 'width')],
	    value: function videoHeightFit(vh, vw, h, w) {
	      if (vh > vw) {
	        return h;
	      } else {
	        return vh * w / vw;
	      }
	    }
	  }, {
	    key: 'thumbURLLoaded',
	    decorators: [(0, _data.depends)('thumbURL')],
	    value: function thumbURLLoaded(url) {
	      if (!url) return;
	      return (0, _dataImage2['default'])(url);
	    }

	    // we optimize for generating a maximum of frames
	    // equivalent to the duration divided by 10 seconds
	    // in a way that it fits a square grid
	  }, {
	    key: 'thumbFramesCount',
	    decorators: [(0, _data.depends)('duration', 'thumbGridMax')],
	    value: function thumbFramesCount(dur, max) {
	      return Math.ceil(dur / 10 /*seconds*/ / max) * max;
	    }
	  }, {
	    key: 'thumbFramesInterval',
	    decorators: [(0, _data.depends)('duration', 'thumbFramesCount')],
	    value: function thumbFramesInterval(dur, count) {
	      return Math.max(1, Math.floor(dur / count));
	    }
	  }, {
	    key: 'thumbAt',
	    decorators: [(0, _data.depends)('thumbHoverAt', 'at', 'seekDragging')],
	    value: function thumbAt(hoverAt, at, seekDragging) {
	      return hoverAt ? hoverAt : seekDragging ? at : null;
	    }
	  }, {
	    key: 'thumbIndex',
	    decorators: [(0, _data.depends)('thumbAt', 'thumbFramesInterval', 'thumbGridMax')],
	    value: function thumbIndex(at, interval, max) {
	      return Math.floor(at / interval) % max;
	    }
	  }, {
	    key: 'thumbWidth',
	    decorators: [(0, _data.depends)('videoWidth', 'videoHeight', 'thumbHeight')],
	    value: function thumbWidth(w, h, th) {
	      return Math.floor(w * th / h);
	    }
	  }, {
	    key: 'thumbURL',
	    decorators: [(0, _data.depends)('id', 'thumbAt', 'thumbGridMax', 'thumbFramesInterval', 'thumbWidth', 'thumbHeight', 'birthDate')],
	    value: function thumbURL(id, at, max, interval, w, h, date) {
	      if (null == at) return;
	      var every = max * interval;
	      var start = Math.floor(at / every) * every;
	      return (0, _thumbUrl2['default'])(id, start, max, interval, w, h, date);
	    }
	  }, {
	    key: 'thumb',
	    decorators: [(0, _data.depends)('thumbAt', 'thumbURL', 'thumbURLLoaded', 'thumbWidth', 'thumbHeight', 'thumbIndex', 'thumbGridMax', 'videoWidthFit', 'videoHeightFit')],
	    value: function thumb(at, url, loaded, width, height, index, max, totalW, totalH) {
	      var dh = Math.min(height, totalH / 4 | 0);
	      var dw = Math.round(totalW * dh / totalH);

	      return {
	        at: at,
	        url: url,
	        index: index,
	        width: dw,
	        height: dh,
	        cols: Math.sqrt(max),
	        rows: Math.sqrt(max),
	        waiting: true !== loaded
	      };
	    }
	  }, {
	    key: 'subLangs',
	    decorators: [(0, _data.depends)('data')],
	    value: function subLangs(data) {
	      if (!data) return [];
	      var subs = data.subtitles;
	      var langs = [];
	      for (var code in subs) {
	        langs.push({
	          code: code,
	          name: subs[code].localized_label
	        });
	      }
	      return langs;
	    }
	  }, {
	    key: 'subTracks',
	    decorators: [(0, _data.depends)('data')],
	    value: function subTracks(data) {
	      if (!data) return [];
	      var subs = data.subtitles;
	      var tracks = [];
	      for (var code in subs) {
	        tracks.push({
	          code: code,
	          label: subs[code].localized_label,
	          src: subs[code].vtt
	        });
	      }
	      return tracks;
	    }
	  }, {
	    key: 'subActiveURL',
	    decorators: [(0, _data.depends)('data', 'subActive')],
	    value: function subActiveURL(data, active) {
	      if (data && active) {
	        var sub = data.subtitles[active];
	        return {
	          src: sub.vtt,
	          code: active,
	          label: sub.localized_label
	        };
	      } else {
	        return true;
	      }
	    }
	  }, {
	    key: 'subs',
	    decorators: [(0, _data.depends)('subLangs', 'subActive')],
	    value: function subs(languages, active) {
	      if (!languages.length) return;
	      return {
	        active: active,
	        languages: languages,
	        setSub: this.setSub
	      };
	    }
	  }, {
	    key: 'toggleFullScreen',
	    decorators: [_data.action],
	    value: function toggleFullScreen() {
	      var fullscreen = !this.fs();

	      this.fs(fullscreen);

	      this.postMessage({
	        event: 'videopress_toggle_fullscreen',
	        state: fullscreen,
	        id: this.id()
	      });
	    }
	  }, {
	    key: 'play',
	    decorators: [_data.action],
	    value: function play() {
	      var _ref = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	      var _ref$hover = _ref.hover;
	      var hover = _ref$hover === undefined ? true : _ref$hover;

	      if (!this.playing() || this.ended()) {
	        this.playsCount((this.playsCount() || 0) + 1);

	        if (this.ended()) {
	          this.seek(0);
	        }

	        this.sharing(false);
	        this.playing(true);
	        this.playPause(true);

	        this.postMessage({
	          event: 'videopress_play_video',
	          title: this.title(),
	          id: this.id()
	        });

	        // ensure blur timer
	        if (hover) this.hover();
	      }
	    }
	  }, {
	    key: 'pause',
	    decorators: [_data.action],
	    value: function pause() {
	      this.playing(false);
	      this.playPause(false);

	      this.pausesCount((this.pausesCount() || 0) + 1);

	      this.postMessage({
	        event: 'videopress_pause_video',
	        title: this.title(),
	        id: this.id()
	      });
	    }
	  }, {
	    key: 'togglePlay',
	    decorators: [_data.action],
	    value: function togglePlay() {
	      var showCards = arguments.length <= 0 || arguments[0] === undefined ? true : arguments[0];

	      if (this.subsShowing()) {
	        this.subsShowing(false);
	        return;
	      }

	      if (this.playbackRateControlsShowing()) {
	        this.playbackRateControlsShowing(false);
	      }

	      if (this.playing() && !this.ended()) {
	        this.pause();
	        if (showCards) this.card('pause');
	      } else {
	        this.play();
	        if (showCards) {
	          // show card if we had already
	          // been started
	          if (!this.seekDragging() && this.playsCount() > 1) {
	            this.card('play');
	          }
	        }
	      }
	    }
	  }, {
	    key: 'start',
	    decorators: [_data.action],
	    value: function start(v) {
	      this.startAt(v);
	      this.seek(v);
	    }
	  }, {
	    key: 'seek',
	    decorators: [_data.action],
	    value: function seek(v) {
	      if (v != this.at()) {
	        // optimistic waiting state
	        this.waiting(true);

	        this.at(v);
	        this.seekAt(v);
	        this.userSeekCount((this.userSeekCount() || 0) + 1);
	      }
	    }
	  }, {
	    key: 'setSeekDragging',
	    decorators: [_data.action],
	    value: function setSeekDragging(v) {
	      this.seekDragging(v);

	      // make sure that while seeking we
	      // stop the video, but that after
	      // we are done seeking we restore
	      // the previous playing state
	      if (v) {
	        this._seekPlaying = this.playing();
	        this.playPause(false);
	      } else if (this._seekPlaying) {
	        delete this._seekPlaying;
	        this.playPause(true);
	      }
	    }
	  }, {
	    key: 'setSubsShowing',
	    decorators: [_data.action],
	    value: function setSubsShowing(v) {
	      this.subsShowing(v);
	    }
	  }, {
	    key: 'toolbarHover',
	    decorators: [_data.action],
	    value: function toolbarHover() {
	      clearTimeout(this._hoverTimer);
	      this.toolbarHovered(true);
	    }
	  }, {
	    key: 'toolbarBlur',
	    decorators: [_data.action],
	    value: function toolbarBlur() {
	      this.toolbarHovered(false);
	    }
	  }, {
	    key: 'seekHover',
	    decorators: [_data.action],
	    value: function seekHover(v) {
	      this.thumbHoverAt(v);
	    }
	  }, {
	    key: 'seekBlur',
	    decorators: [_data.action],
	    value: function seekBlur() {
	      this.thumbHoverAt(null);
	    }
	  }, {
	    key: 'setHD',
	    decorators: [_data.action],
	    value: function setHD(v) {
	      this.postMessage({
	        event: 'videopress_toggle_hd',
	        state: v,
	        id: this.id()
	      });

	      this.hd(v);
	    }
	  }, {
	    key: 'toggleSharing',
	    decorators: [_data.action],
	    value: function toggleSharing() {
	      this.sharing(!this.sharing());
	    }
	  }, {
	    key: 'clickShareLink',
	    decorators: [_data.action],
	    value: function clickShareLink() {
	      this.pause();

	      var url = 'https://videopress.com/v/' + this.id();

	      // We run the open via JavaScript, so that the video will pause
	      // properly. Otherwise, the window changes and events are suspended
	      // until the window regains focus.

	      setTimeout(function () {
	        window.open(url, '_blank');
	      }, 100);

	      return false;
	    }
	  }, {
	    key: 'hover',
	    decorators: [_data.action],
	    value: function hover() {
	      var _this = this;

	      clearTimeout(this._hoverTimer);
	      this.hovered(true);
	      if (this.playing()) {
	        this._hoverTimer = setTimeout(function () {
	          _this.blur();
	        }, 5000);
	      }
	    }
	  }, {
	    key: 'blur',
	    decorators: [_data.action],
	    value: function blur() {
	      this.hovered(false);
	      clearTimeout(this._moveTimer);
	      delete this._moveTimer;
	    }
	  }, {
	    key: 'move',
	    decorators: [_data.action],
	    value: function move() {
	      var _this2 = this;

	      if (this._moveTimer) return;
	      this._moveTimer = setTimeout(function () {
	        _this2.hover();
	        delete _this2._moveTimer;
	      }, 150);
	    }
	  }, {
	    key: 'hoverVolume',
	    decorators: [_data.action],
	    value: function hoverVolume() {
	      clearTimeout(this._blurVolumeTimer);
	      this.volumeHovering(true);
	    }
	  }, {
	    key: 'blurVolume',
	    decorators: [_data.action],
	    value: function blurVolume() {
	      var _this3 = this;

	      this._blurVolumeTimer = setTimeout(function () {
	        _this3.volumeHovering(false);
	      }, 100);
	    }
	  }, {
	    key: 'retainHoverVolume',
	    decorators: [_data.action],
	    value: function retainHoverVolume() {
	      if (this.volumeHovering()) {
	        clearTimeout(this._blurVolumeTimer);
	      }
	    }
	  }, {
	    key: 'setVolume',
	    decorators: [_data.action],
	    value: function setVolume(v) {
	      this.volume(v);
	    }
	  }, {
	    key: 'setVolumeChanging',
	    decorators: [_data.action],
	    value: function setVolumeChanging(v) {
	      this.volumeChanging(v);
	    }
	  }, {
	    key: 'changeVolume',
	    decorators: [_data.action],
	    value: function changeVolume(e) {
	      var volume = e.target.volume;

	      if (volume === 0) {
	        this.muted(true);
	        e.target.muted = true;
	      } else {
	        this.muted(false);
	        e.target.muted = false;
	      }
	    }
	  }, {
	    key: 'toggleVolume',
	    decorators: [_data.action],
	    value: function toggleVolume() {
	      if (this.volume()) {
	        this.volumeOld(this.volume());
	        this.volume(0);
	      } else {
	        if (this.volumeOld()) {
	          this.volume(this.volumeOld());
	        } else {
	          this.volume(50);
	        }
	      }
	    }
	  }, {
	    key: 'setAt',
	    decorators: [_data.action],
	    value: function setAt(v) {
	      if (!this.seekDragging()) {
	        this.at(v);
	        this.videoAt(v);
	      }
	    }
	  }, {
	    key: 'setLoaded',
	    decorators: [_data.action],
	    value: function setLoaded(v) {
	      this.loaded(v);
	      this.setWaiting(!v);
	    }
	  }, {
	    key: 'setSeeking',
	    decorators: [_data.action],
	    value: function setSeeking(v) {
	      var wasSeeking = this.seeking();
	      this.seeking(v);
	      if (!v && wasSeeking) {
	        this.seekCount((this.seekCount() || 0) + 1);
	      }
	    }
	  }, {
	    key: 'setWaiting',
	    decorators: [_data.action],
	    value: function setWaiting(v) {
	      this.waiting(v);
	    }
	  }, {
	    key: 'setDuration',
	    decorators: [_data.action],
	    value: function setDuration(v) {
	      this.videoDuration(v);
	    }
	  }, {
	    key: 'setPlaying',
	    decorators: [_data.action],
	    value: function setPlaying(v) {
	      //this.videoPlaying(v);
	      this.playing(v);
	    }
	  }, {
	    key: 'setWidthConstrain',
	    decorators: [_data.action],
	    value: function setWidthConstrain(w) {
	      var W = this.width();
	      if (w == W) return;
	      var h = this.height();
	      this.width(w);
	      this.height(h * w / W);
	    }
	  }, {
	    key: 'back',
	    decorators: [_data.action],
	    value: function back() {
	      var n = arguments.length <= 0 || arguments[0] === undefined ? 1 : arguments[0];

	      this.seek(Math.max(0, this.at() - n));
	    }
	  }, {
	    key: 'forward',
	    decorators: [_data.action],
	    value: function forward() {
	      var n = arguments.length <= 0 || arguments[0] === undefined ? 1 : arguments[0];

	      var dur = this.duration();
	      this.seek(Math.min(dur, this.at() + n));
	    }
	  }, {
	    key: 'setShareAt',
	    decorators: [_data.action],
	    value: function setShareAt(v) {
	      this.shareAt(v);
	    }
	  }, {
	    key: 'setShareLoop',
	    decorators: [_data.action],
	    value: function setShareLoop(v) {
	      this.shareLoop(v);
	    }
	  }, {
	    key: 'setVideoError',
	    decorators: [_data.action],
	    value: function setVideoError() {
	      this.setWaiting(false);
	    }
	  }, {
	    key: 'setShareAutoPlay',
	    decorators: [_data.action],
	    value: function setShareAutoPlay(v) {
	      this.shareAutoPlay(v);
	    }
	  }, {
	    key: 'setBirthDate',
	    decorators: [_data.action],
	    value: function setBirthDate(m, d, y) {
	      this.birthDate({ m: m, d: d, y: y });
	    }
	  }, {
	    key: 'setSub',
	    decorators: [_data.action],
	    value: function setSub(sub) {
	      this.subActive(sub);
	      this.subsShowing(false);
	    }
	  }, {
	    key: 'enterQualityButton',
	    decorators: [_data.action],
	    value: function enterQualityButton() {
	      this.qualityTooltipShowing(true);
	    }
	  }, {
	    key: 'leaveQualityButton',
	    decorators: [_data.action],
	    value: function leaveQualityButton() {
	      this.qualityTooltipShowing(false);
	    }
	  }, {
	    key: 'qualityTooltipShown',
	    decorators: [(0, _data.depends)('qualityTooltipShowing')],
	    value: function qualityTooltipShown(qualityTooltipShowing) {
	      return qualityTooltipShowing;
	    }
	  }, {
	    key: 'qualityText',
	    decorators: [(0, _data.depends)('hd')],
	    value: function qualityText(hd) {
	      return hd ? 'HD' : 'SD';
	    }
	  }, {
	    key: 'oppositeQualityText',
	    decorators: [(0, _data.depends)('hd')],
	    value: function oppositeQualityText(hd) {
	      return hd ? 'SD' : 'HD';
	    }
	  }, {
	    key: 'qualityTooltipText',
	    decorators: [(0, _data.depends)('hd')],
	    value: function qualityTooltipText(hd) {
	      return hd ? 'Disable HD' : 'Enable HD';
	    }
	  }, {
	    key: 'showFullscreenTooltip',
	    decorators: [_data.action],
	    value: function showFullscreenTooltip() {
	      this.fullscreenTooltipShowing(true);
	    }
	  }, {
	    key: 'hideFullscreenTooltip',
	    decorators: [_data.action],
	    value: function hideFullscreenTooltip() {
	      this.fullscreenTooltipShowing(false);
	    }
	  }, {
	    key: 'fullscreenTooltipShown',
	    decorators: [(0, _data.depends)('fullscreenTooltipShowing')],
	    value: function fullscreenTooltipShown(fullscreenTooltipShowing) {
	      return fullscreenTooltipShowing;
	    }
	  }, {
	    key: 'fullscreenTooltipText',
	    decorators: [(0, _data.depends)('fs')],
	    value: function fullscreenTooltipText(fs) {
	      return fs ? 'Disable Fullscreen' : 'Enter Fullscreen';
	    }
	  }, {
	    key: 'postMessage',
	    value: function postMessage(msg) {
	      if (typeof window === 'undefined') {
	        return;
	      }
	      // Post a message inside this window.
	      window.postMessage(msg, '*');

	      // Also, if the parent differs, then post to the parent window as well.
	      // We do two of these so that both the iframe and the parent can listen
	      // for messages.
	      if (parent !== window) {
	        parent.postMessage(msg, '*');
	      }
	    }
	  }, {
	    key: 'destroy',
	    value: function destroy() {
	      _get(Object.getPrototypeOf(State.prototype), 'destroy', this).call(this);
	      clearTimeout(this._blurVolumeTimer);
	      clearTimeout(this._hoverTimer);
	      clearTimeout(this._moveTimer);
	    }
	  }, {
	    key: 'playPause',
	    value: function playPause(on) {
	      var _this4 = this;

	      var handleError = function handleError(e) {
	        var iOS = /(iPad|iPhone|iPod)/g.test(navigator.userAgent);
	        var safari = /Safari/i.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);

	        if (e.message === 'The operation was aborted.' && (safari || iOS)) {
	          console.log('AutoPlay is disabled in Safari');
	          return;
	        }

	        console.error(e);
	      };

	      try {
	        var v = document.getElementById(this.videoId());

	        // We use this block to handle situations where the element doesn't exist
	        // yet, this is mostly to handle auto play, which tries to run this before
	        // the element exists. So we offset the playing of this video into a setTimeout().
	        if (!v) {
	          var _ret = (function () {
	            var playPause = _this4.playPause.bind(_this4);
	            setTimeout(function () {
	              return playPause(on);
	            }, 0);
	            return {
	              v: undefined
	            };
	          })();

	          if (typeof _ret === 'object') return _ret.v;
	        }

	        var p = null;
	        if (on) {
	          p = v.play();
	          // IE doesn't support promises ...
	          if (p instanceof Promise) {
	            p['catch'](handleError);
	          }
	        } else {
	          p = v.pause();
	          // IE doesn't support promises ...
	          if (p instanceof Promise) {
	            p['catch'](handleError);
	          }
	        }
	      } catch (e) {
	        handleError(e);
	      }
	    }
	  }], null, _instanceInitializers);

	  return State;
	})(_data.Data);

	exports['default'] = State;
	module.exports = exports['default'];

/***/ },
/* 2 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = socket;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _socketLoadJs = __webpack_require__(3);

	var _socketLoadJs2 = _interopRequireDefault(_socketLoadJs);

	var _observable = __webpack_require__(7);

	var _observable2 = _interopRequireDefault(_observable);

	var IO = 'https://io.videopress.com';

	function socket(id) {
	  var url = IO + '/?guid=' + encodeURIComponent(id);
	  return (0, _observable2['default'])(function (set, reject) {
	    var sock = undefined;
	    var abort = (0, _socketLoadJs2['default'])(function (err, io) {
	      if (err) return reject(err);
	      sock = io(url, { upgrade: false });
	      sock.on('connect', function () {
	        return set(sock);
	      });
	    });
	    return function () {
	      abort();
	      if (sock) sock.disconnect();
	    };
	  });
	}

	module.exports = exports['default'];

/***/ },
/* 3 */
/***/ function(module, exports, __webpack_require__) {

	/* WEBPACK VAR INJECTION */(function(global, process) {'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = socket;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _socketIoClient = __webpack_require__(5);

	var _socketIoClient2 = _interopRequireDefault(_socketIoClient);

	var _loadScript = __webpack_require__(6);

	var _loadScript2 = _interopRequireDefault(_loadScript);

	function socket(fn) {
	  var aborted = undefined;
	  if (_socketIoClient.PENDING) {
	    var done = function done(err) {
	      if (aborted) return;
	      fn(err, global.io);
	    };

	    if (global.io) {
	      setTimeout(done.bind(null, null), 10);
	    } else {
	      (0, _loadScript2['default'])('https://cdn.socket.io/socket.io-1.3.5.js', done);
	    }
	  } else {
	    process.nextTick(function () {
	      return !aborted && fn(null, _socketIoClient2['default']);
	    });
	  }
	  return function () {
	    return aborted = true;
	  };
	}

	module.exports = exports['default'];
	/* WEBPACK VAR INJECTION */}.call(exports, (function() { return this; }()), __webpack_require__(4)))

/***/ },
/* 4 */
/***/ function(module, exports) {

	// shim for using process in browser
	var process = module.exports = {};

	// cached from whatever global is present so that test runners that stub it
	// don't break things.  But we need to wrap it in a try catch in case it is
	// wrapped in strict mode code which doesn't define any globals.  It's inside a
	// function because try/catches deoptimize in certain engines.

	var cachedSetTimeout;
	var cachedClearTimeout;

	function defaultSetTimout() {
	    throw new Error('setTimeout has not been defined');
	}
	function defaultClearTimeout () {
	    throw new Error('clearTimeout has not been defined');
	}
	(function () {
	    try {
	        if (typeof setTimeout === 'function') {
	            cachedSetTimeout = setTimeout;
	        } else {
	            cachedSetTimeout = defaultSetTimout;
	        }
	    } catch (e) {
	        cachedSetTimeout = defaultSetTimout;
	    }
	    try {
	        if (typeof clearTimeout === 'function') {
	            cachedClearTimeout = clearTimeout;
	        } else {
	            cachedClearTimeout = defaultClearTimeout;
	        }
	    } catch (e) {
	        cachedClearTimeout = defaultClearTimeout;
	    }
	} ())
	function runTimeout(fun) {
	    if (cachedSetTimeout === setTimeout) {
	        //normal enviroments in sane situations
	        return setTimeout(fun, 0);
	    }
	    // if setTimeout wasn't available but was latter defined
	    if ((cachedSetTimeout === defaultSetTimout || !cachedSetTimeout) && setTimeout) {
	        cachedSetTimeout = setTimeout;
	        return setTimeout(fun, 0);
	    }
	    try {
	        // when when somebody has screwed with setTimeout but no I.E. maddness
	        return cachedSetTimeout(fun, 0);
	    } catch(e){
	        try {
	            // When we are in I.E. but the script has been evaled so I.E. doesn't trust the global object when called normally
	            return cachedSetTimeout.call(null, fun, 0);
	        } catch(e){
	            // same as above but when it's a version of I.E. that must have the global object for 'this', hopfully our context correct otherwise it will throw a global error
	            return cachedSetTimeout.call(this, fun, 0);
	        }
	    }


	}
	function runClearTimeout(marker) {
	    if (cachedClearTimeout === clearTimeout) {
	        //normal enviroments in sane situations
	        return clearTimeout(marker);
	    }
	    // if clearTimeout wasn't available but was latter defined
	    if ((cachedClearTimeout === defaultClearTimeout || !cachedClearTimeout) && clearTimeout) {
	        cachedClearTimeout = clearTimeout;
	        return clearTimeout(marker);
	    }
	    try {
	        // when when somebody has screwed with setTimeout but no I.E. maddness
	        return cachedClearTimeout(marker);
	    } catch (e){
	        try {
	            // When we are in I.E. but the script has been evaled so I.E. doesn't  trust the global object when called normally
	            return cachedClearTimeout.call(null, marker);
	        } catch (e){
	            // same as above but when it's a version of I.E. that must have the global object for 'this', hopfully our context correct otherwise it will throw a global error.
	            // Some versions of I.E. have different rules for clearTimeout vs setTimeout
	            return cachedClearTimeout.call(this, marker);
	        }
	    }



	}
	var queue = [];
	var draining = false;
	var currentQueue;
	var queueIndex = -1;

	function cleanUpNextTick() {
	    if (!draining || !currentQueue) {
	        return;
	    }
	    draining = false;
	    if (currentQueue.length) {
	        queue = currentQueue.concat(queue);
	    } else {
	        queueIndex = -1;
	    }
	    if (queue.length) {
	        drainQueue();
	    }
	}

	function drainQueue() {
	    if (draining) {
	        return;
	    }
	    var timeout = runTimeout(cleanUpNextTick);
	    draining = true;

	    var len = queue.length;
	    while(len) {
	        currentQueue = queue;
	        queue = [];
	        while (++queueIndex < len) {
	            if (currentQueue) {
	                currentQueue[queueIndex].run();
	            }
	        }
	        queueIndex = -1;
	        len = queue.length;
	    }
	    currentQueue = null;
	    draining = false;
	    runClearTimeout(timeout);
	}

	process.nextTick = function (fun) {
	    var args = new Array(arguments.length - 1);
	    if (arguments.length > 1) {
	        for (var i = 1; i < arguments.length; i++) {
	            args[i - 1] = arguments[i];
	        }
	    }
	    queue.push(new Item(fun, args));
	    if (queue.length === 1 && !draining) {
	        runTimeout(drainQueue);
	    }
	};

	// v8 likes predictible objects
	function Item(fun, array) {
	    this.fun = fun;
	    this.array = array;
	}
	Item.prototype.run = function () {
	    this.fun.apply(null, this.array);
	};
	process.title = 'browser';
	process.browser = true;
	process.env = {};
	process.argv = [];
	process.version = ''; // empty string to avoid regexp issues
	process.versions = {};

	function noop() {}

	process.on = noop;
	process.addListener = noop;
	process.once = noop;
	process.off = noop;
	process.removeListener = noop;
	process.removeAllListeners = noop;
	process.emit = noop;
	process.prependListener = noop;
	process.prependOnceListener = noop;

	process.listeners = function (name) { return [] }

	process.binding = function (name) {
	    throw new Error('process.binding is not supported');
	};

	process.cwd = function () { return '/' };
	process.chdir = function (dir) {
	    throw new Error('process.chdir is not supported');
	};
	process.umask = function() { return 0; };


/***/ },
/* 5 */
/***/ function(module, exports) {

	/* socket.io will be lazy loaded by ./load.js */
	"use strict";

	Object.defineProperty(exports, "__esModule", {
	  value: true
	});
	var PENDING = true;
	exports.PENDING = PENDING;

/***/ },
/* 6 */
/***/ function(module, exports) {

	
	module.exports = function load (src, opts, cb) {
	  var head = document.head || document.getElementsByTagName('head')[0]
	  var script = document.createElement('script')

	  if (typeof opts === 'function') {
	    cb = opts
	    opts = {}
	  }

	  opts = opts || {}
	  cb = cb || function() {}

	  script.type = opts.type || 'text/javascript'
	  script.charset = opts.charset || 'utf8';
	  script.async = 'async' in opts ? !!opts.async : true
	  script.src = src

	  if (opts.attrs) {
	    setAttributes(script, opts.attrs)
	  }

	  if (opts.text) {
	    script.text = '' + opts.text
	  }

	  var onend = 'onload' in script ? stdOnEnd : ieOnEnd
	  onend(script, cb)

	  // some good legacy browsers (firefox) fail the 'in' detection above
	  // so as a fallback we always set onload
	  // old IE will ignore this and new IE will set onload
	  if (!script.onload) {
	    stdOnEnd(script, cb);
	  }

	  head.appendChild(script)
	}

	function setAttributes(script, attrs) {
	  for (var attr in attrs) {
	    script.setAttribute(attr, attrs[attr]);
	  }
	}

	function stdOnEnd (script, cb) {
	  script.onload = function () {
	    this.onerror = this.onload = null
	    cb(null, script)
	  }
	  script.onerror = function () {
	    // this.onload = null here is necessary
	    // because even IE9 works not like others
	    this.onerror = this.onload = null
	    cb(new Error('Failed to load ' + this.src), script)
	  }
	}

	function ieOnEnd (script, cb) {
	  script.onreadystatechange = function () {
	    if (this.readyState != 'complete' && this.readyState != 'loaded') return
	    this.onreadystatechange = null
	    cb(null, script) // there is no way to catch loading errors in IE8
	  }
	}


/***/ },
/* 7 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	var _createClass = (function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ('value' in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; })();

	var _get = function get(_x, _x2, _x3) { var _again = true; _function: while (_again) { var object = _x, property = _x2, receiver = _x3; _again = false; if (object === null) object = Function.prototype; var desc = Object.getOwnPropertyDescriptor(object, property); if (desc === undefined) { var parent = Object.getPrototypeOf(object); if (parent === null) { return undefined; } else { _x = parent; _x2 = property; _x3 = receiver; _again = true; desc = parent = undefined; continue _function; } } else if ('value' in desc) { return desc.value; } else { var getter = desc.get; if (getter === undefined) { return undefined; } return getter.call(receiver); } } };

	exports['default'] = observable;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError('Cannot call a class as a function'); } }

	function _inherits(subClass, superClass) { if (typeof superClass !== 'function' && superClass !== null) { throw new TypeError('Super expression must either be null or a function, not ' + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass; }

	var _nextTick = __webpack_require__(8);

	var _nextTick2 = _interopRequireDefault(_nextTick);

	var _nodeEventEmitter = __webpack_require__(10);

	var _nodeEventEmitter2 = _interopRequireDefault(_nodeEventEmitter);

	function observable(init) {
	  var obv = new Observable();
	  obv.on('observe', function () {
	    var abort = init(obv._set.bind(obv), obv._err.bind(obv), obv._end.bind(obv));
	    if (abort) obv.once('reset', abort);
	  });
	  return obv;
	}

	var Observable = (function (_Emitter) {
	  _inherits(Observable, _Emitter);

	  function Observable() {
	    _classCallCheck(this, Observable);

	    _get(Object.getPrototypeOf(Observable.prototype), 'constructor', this).call(this);
	    this._subs = 0;
	  }

	  _createClass(Observable, [{
	    key: '_maybeReset',
	    value: function _maybeReset() {
	      var _this = this;

	      if (this._nextTick) return;
	      this._nextTick = true;
	      (0, _nextTick2['default'])(function () {
	        if (!_this._subs) _this._reset();
	        delete _this._nextTick;
	      }, 0);
	    }
	  }, {
	    key: '_set',
	    value: function _set(val) {
	      if (this._ended) throw new Error('Ended');
	      this._val = val;
	      this.emit('val', val);
	    }
	  }, {
	    key: '_err',
	    value: function _err(err) {
	      if (this._ended) throw new Error('Ended');
	      this.error = err;
	      this.emit('err', err);
	    }
	  }, {
	    key: '_end',
	    value: function _end(val) {
	      if (this._ended) throw new Error('Ended');
	      if (arguments.length) this._set(val);
	      this._ended = true;
	      this.emit('end');
	    }
	  }, {
	    key: '_reset',
	    value: function _reset() {
	      delete this._val;
	      delete this._error;
	      delete this._ended;
	      this.emit('reset');
	    }
	  }, {
	    key: 'subscribe',
	    value: function subscribe() {
	      var _this2 = this;

	      if (! this._subs++ && !this._nextTick) this.emit('observe');
	      var sub = new Subscription(this, function () {
	        if (! --_this2._subs) _this2._maybeReset();
	      });
	      return sub;
	    }
	  }]);

	  return Observable;
	})(_nodeEventEmitter2['default']);

	exports.Observable = Observable;

	var Subscription = (function () {
	  function Subscription(obv, ondispose) {
	    _classCallCheck(this, Subscription);

	    this._obv = obv;
	    this._cleanup = [];
	    this._ondispose = ondispose;
	  }

	  _createClass(Subscription, [{
	    key: '_subscribe',
	    value: function _subscribe(ev, fn, once) {
	      var _this3 = this;

	      this._obv[once ? 'once' : 'on'](ev, fn);
	      this._cleanup.push(function () {
	        _this3._obv.removeListener(ev, fn);
	      });
	    }
	  }, {
	    key: 'val',
	    value: function val(fn) {
	      if (this._disposed) throw new Error('Disposed');
	      if ('_val' in this._obv) fn(this._obv._val);
	      this._subscribe('val', fn);
	      return this;
	    }
	  }, {
	    key: 'err',
	    value: function err(fn) {
	      if (this._disposed) throw new Error('Disposed');
	      if (this._obv._error) {
	        fn(this._obv._error);
	      } else {
	        this._subscribe('err', fn, true);
	      }
	      return this;
	    }
	  }, {
	    key: 'end',
	    value: function end(fn) {
	      if (this._disposed) throw new Error('Disposed');
	      if (this._obv._ended) {
	        fn();
	      } else {
	        this._subscribe('end', fn, true);
	      }
	      return this;
	    }
	  }, {
	    key: 'dispose',
	    value: function dispose() {
	      if (this._disposed) return;
	      var fn = undefined;
	      while (fn = this._cleanup.shift()) fn();
	      this._ondispose();
	      this._disposed = true;
	    }
	  }]);

	  return Subscription;
	})();

	exports.Subscription = Subscription;

/***/ },
/* 8 */
/***/ function(module, exports, __webpack_require__) {

	/* WEBPACK VAR INJECTION */(function(process, setImmediate) {'use strict';

	var callable, byObserver;

	callable = function (fn) {
		if (typeof fn !== 'function') throw new TypeError(fn + " is not a function");
		return fn;
	};

	byObserver = function (Observer) {
		var node = document.createTextNode(''), queue, i = 0;
		new Observer(function () {
			var data;
			if (!queue) return;
			data = queue;
			queue = null;
			if (typeof data === 'function') {
				data();
				return;
			}
			data.forEach(function (fn) { fn(); });
		}).observe(node, { characterData: true });
		return function (fn) {
			callable(fn);
			if (queue) {
				if (typeof queue === 'function') queue = [queue, fn];
				else queue.push(fn);
				return;
			}
			queue = fn;
			node.data = (i = ++i % 2);
		};
	};

	module.exports = (function () {
		// Node.js
		if ((typeof process !== 'undefined') && process &&
				(typeof process.nextTick === 'function')) {
			return process.nextTick;
		}

		// MutationObserver=
		if ((typeof document === 'object') && document) {
			if (typeof MutationObserver === 'function') {
				return byObserver(MutationObserver);
			}
			if (typeof WebKitMutationObserver === 'function') {
				return byObserver(WebKitMutationObserver);
			}
		}

		// W3C Draft
		// http://dvcs.w3.org/hg/webperf/raw-file/tip/specs/setImmediate/Overview.html
		if (typeof setImmediate === 'function') {
			return function (cb) { setImmediate(callable(cb)); };
		}

		// Wide available standard
		if (typeof setTimeout === 'function') {
			return function (cb) { setTimeout(callable(cb), 0); };
		}

		return null;
	}());

	/* WEBPACK VAR INJECTION */}.call(exports, __webpack_require__(4), __webpack_require__(9).setImmediate))

/***/ },
/* 9 */
/***/ function(module, exports, __webpack_require__) {

	/* WEBPACK VAR INJECTION */(function(setImmediate, clearImmediate) {var nextTick = __webpack_require__(4).nextTick;
	var apply = Function.prototype.apply;
	var slice = Array.prototype.slice;
	var immediateIds = {};
	var nextImmediateId = 0;

	// DOM APIs, for completeness

	exports.setTimeout = function() {
	  return new Timeout(apply.call(setTimeout, window, arguments), clearTimeout);
	};
	exports.setInterval = function() {
	  return new Timeout(apply.call(setInterval, window, arguments), clearInterval);
	};
	exports.clearTimeout =
	exports.clearInterval = function(timeout) { timeout.close(); };

	function Timeout(id, clearFn) {
	  this._id = id;
	  this._clearFn = clearFn;
	}
	Timeout.prototype.unref = Timeout.prototype.ref = function() {};
	Timeout.prototype.close = function() {
	  this._clearFn.call(window, this._id);
	};

	// Does not start the time, just sets up the members needed.
	exports.enroll = function(item, msecs) {
	  clearTimeout(item._idleTimeoutId);
	  item._idleTimeout = msecs;
	};

	exports.unenroll = function(item) {
	  clearTimeout(item._idleTimeoutId);
	  item._idleTimeout = -1;
	};

	exports._unrefActive = exports.active = function(item) {
	  clearTimeout(item._idleTimeoutId);

	  var msecs = item._idleTimeout;
	  if (msecs >= 0) {
	    item._idleTimeoutId = setTimeout(function onTimeout() {
	      if (item._onTimeout)
	        item._onTimeout();
	    }, msecs);
	  }
	};

	// That's not how node.js implements it but the exposed api is the same.
	exports.setImmediate = typeof setImmediate === "function" ? setImmediate : function(fn) {
	  var id = nextImmediateId++;
	  var args = arguments.length < 2 ? false : slice.call(arguments, 1);

	  immediateIds[id] = true;

	  nextTick(function onNextTick() {
	    if (immediateIds[id]) {
	      // fn.call() is faster so we optimize for the common use-case
	      // @see http://jsperf.com/call-apply-segu
	      if (args) {
	        fn.apply(null, args);
	      } else {
	        fn.call(null);
	      }
	      // Prevent ids from leaking
	      exports.clearImmediate(id);
	    }
	  });

	  return id;
	};

	exports.clearImmediate = typeof clearImmediate === "function" ? clearImmediate : function(id) {
	  delete immediateIds[id];
	};
	/* WEBPACK VAR INJECTION */}.call(exports, __webpack_require__(9).setImmediate, __webpack_require__(9).clearImmediate))

/***/ },
/* 10 */
/***/ function(module, exports) {

	/**
	 * Utility functions
	 */

	var util = {};

	util.isObject = function isObject(arg) {
	  return typeof arg === 'object' && arg !== null;
	}

	util.isNumber = function isNumber(arg) {
	  return typeof arg === 'number';
	}

	util.isUndefined = function isUndefined(arg) {
	  return arg === void 0;
	}

	util.isFunction = function isFunction(arg){
	  return typeof arg === 'function';
	}


	/**
	 * EventEmitter class
	 */

	function EventEmitter() {
	  EventEmitter.init.call(this);
	}
	module.exports = EventEmitter;

	// Backwards-compat with node 0.10.x
	EventEmitter.EventEmitter = EventEmitter;

	EventEmitter.prototype._events = undefined;
	EventEmitter.prototype._maxListeners = undefined;

	// By default EventEmitters will print a warning if more than 10 listeners are
	// added to it. This is a useful default which helps finding memory leaks.
	EventEmitter.defaultMaxListeners = 10;

	EventEmitter.init = function() {
	  this._events = this._events || {};
	  this._maxListeners = this._maxListeners || undefined;
	};

	// Obviously not all Emitters should be limited to 10. This function allows
	// that to be increased. Set to zero for unlimited.
	EventEmitter.prototype.setMaxListeners = function(n) {
	  if (!util.isNumber(n) || n < 0 || isNaN(n))
	    throw TypeError('n must be a positive number');
	  this._maxListeners = n;
	  return this;
	};

	EventEmitter.prototype.emit = function(type) {
	  var er, handler, len, args, i, listeners;

	  if (!this._events)
	    this._events = {};

	  // If there is no 'error' event listener then throw.
	  if (type === 'error' && !this._events.error) {
	    er = arguments[1];
	    if (er instanceof Error) {
	      throw er; // Unhandled 'error' event
	    } else {
	      throw Error('Uncaught, unspecified "error" event.');
	    }
	    return false;
	  }

	  handler = this._events[type];

	  if (util.isUndefined(handler))
	    return false;

	  if (util.isFunction(handler)) {
	    switch (arguments.length) {
	      // fast cases
	      case 1:
	        handler.call(this);
	        break;
	      case 2:
	        handler.call(this, arguments[1]);
	        break;
	      case 3:
	        handler.call(this, arguments[1], arguments[2]);
	        break;
	      // slower
	      default:
	        len = arguments.length;
	        args = new Array(len - 1);
	        for (i = 1; i < len; i++)
	          args[i - 1] = arguments[i];
	        handler.apply(this, args);
	    }
	  } else if (util.isObject(handler)) {
	    len = arguments.length;
	    args = new Array(len - 1);
	    for (i = 1; i < len; i++)
	      args[i - 1] = arguments[i];

	    listeners = handler.slice();
	    len = listeners.length;
	    for (i = 0; i < len; i++)
	      listeners[i].apply(this, args);
	  }

	  return true;
	};

	EventEmitter.prototype.addListener = function(type, listener) {
	  var m;

	  if (!util.isFunction(listener))
	    throw TypeError('listener must be a function');

	  if (!this._events)
	    this._events = {};

	  // To avoid recursion in the case that type === "newListener"! Before
	  // adding it to the listeners, first emit "newListener".
	  if (this._events.newListener)
	    this.emit('newListener', type,
	              util.isFunction(listener.listener) ?
	              listener.listener : listener);

	  if (!this._events[type])
	    // Optimize the case of one listener. Don't need the extra array object.
	    this._events[type] = listener;
	  else if (util.isObject(this._events[type]))
	    // If we've already got an array, just append.
	    this._events[type].push(listener);
	  else
	    // Adding the second element, need to change to array.
	    this._events[type] = [this._events[type], listener];

	  // Check for listener leak
	  if (util.isObject(this._events[type]) && !this._events[type].warned) {
	    var m;
	    if (!util.isUndefined(this._maxListeners)) {
	      m = this._maxListeners;
	    } else {
	      m = EventEmitter.defaultMaxListeners;
	    }

	    if (m && m > 0 && this._events[type].length > m) {
	      this._events[type].warned = true;

	      if (util.isFunction(console.error)) {
	        console.error('(node) warning: possible EventEmitter memory ' +
	                      'leak detected. %d listeners added. ' +
	                      'Use emitter.setMaxListeners() to increase limit.',
	                      this._events[type].length);
	      }
	      if (util.isFunction(console.trace))
	        console.trace();
	    }
	  }

	  return this;
	};

	EventEmitter.prototype.on = EventEmitter.prototype.addListener;

	EventEmitter.prototype.once = function(type, listener) {
	  if (!util.isFunction(listener))
	    throw TypeError('listener must be a function');

	  var fired = false;

	  function g() {
	    this.removeListener(type, g);

	    if (!fired) {
	      fired = true;
	      listener.apply(this, arguments);
	    }
	  }

	  g.listener = listener;
	  this.on(type, g);

	  return this;
	};

	// emits a 'removeListener' event iff the listener was removed
	EventEmitter.prototype.removeListener = function(type, listener) {
	  var list, position, length, i;

	  if (!util.isFunction(listener))
	    throw TypeError('listener must be a function');

	  if (!this._events || !this._events[type])
	    return this;

	  list = this._events[type];
	  length = list.length;
	  position = -1;

	  if (list === listener ||
	      (util.isFunction(list.listener) && list.listener === listener)) {
	    delete this._events[type];
	    if (this._events.removeListener)
	      this.emit('removeListener', type, listener);

	  } else if (util.isObject(list)) {
	    for (i = length; i-- > 0;) {
	      if (list[i] === listener ||
	          (list[i].listener && list[i].listener === listener)) {
	        position = i;
	        break;
	      }
	    }

	    if (position < 0)
	      return this;

	    if (list.length === 1) {
	      list.length = 0;
	      delete this._events[type];
	    } else {
	      list.splice(position, 1);
	    }

	    if (this._events.removeListener)
	      this.emit('removeListener', type, listener);
	  }

	  return this;
	};

	EventEmitter.prototype.removeAllListeners = function(type) {
	  var key, listeners;

	  if (!this._events)
	    return this;

	  // not listening for removeListener, no need to emit
	  if (!this._events.removeListener) {
	    if (arguments.length === 0)
	      this._events = {};
	    else if (this._events[type])
	      delete this._events[type];
	    return this;
	  }

	  // emit removeListener for all listeners on all events
	  if (arguments.length === 0) {
	    for (key in this._events) {
	      if (key === 'removeListener') continue;
	      this.removeAllListeners(key);
	    }
	    this.removeAllListeners('removeListener');
	    this._events = {};
	    return this;
	  }

	  listeners = this._events[type];

	  if (util.isFunction(listeners)) {
	    this.removeListener(type, listeners);
	  } else if (Array.isArray(listeners)) {
	    // LIFO order
	    while (listeners.length)
	      this.removeListener(type, listeners[listeners.length - 1]);
	  }
	  delete this._events[type];

	  return this;
	};

	EventEmitter.prototype.listeners = function(type) {
	  var ret;
	  if (!this._events || !this._events[type])
	    ret = [];
	  else if (util.isFunction(this._events[type]))
	    ret = [this._events[type]];
	  else
	    ret = this._events[type].slice();
	  return ret;
	};

	EventEmitter.listenerCount = function(emitter, type) {
	  var ret;
	  if (!emitter._events || !emitter._events[type])
	    ret = 0;
	  else if (util.isFunction(emitter._events[type]))
	    ret = 1;
	  else
	    ret = emitter._events[type].length;
	  return ret;
	};


/***/ },
/* 11 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = progress;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _observable = __webpack_require__(7);

	var _observable2 = _interopRequireDefault(_observable);

	function progress(socket, types) {
	  return (0, _observable2['default'])(function (set, reject, done) {
	    // keep track of the progress matching
	    // each independent filetype
	    var prog = {};
	    types.forEach(function (type) {
	      return prog[type] = 0;
	    });

	    var ondata = function ondata(data) {
	      // ignore events for filetypes this
	      // client is not interested in
	      if (!(data.type in prog)) return;

	      // cache progress
	      prog[data.type] = data.progress;

	      // compute average of all the expected
	      // filetypes we compute for this video
	      var sum = 0;
	      for (var i in prog) {
	        sum += prog[i];
	      }var p = Math.floor(sum / types.length);

	      // if we reached 100%, unsubscribe
	      if (100 == p) {
	        socket.off('conversion status', ondata);
	        done(p);
	      } else {
	        set(p);
	      }
	    };
	    socket.on('conversion status', ondata);

	    return function () {
	      socket.off('conversion status', ondata);
	    };
	  });
	}

	module.exports = exports['default'];

/***/ },
/* 12 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = rest;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _superagent = __webpack_require__(13);

	var _superagent2 = _interopRequireDefault(_superagent);

	var _observable = __webpack_require__(7);

	var _observable2 = _interopRequireDefault(_observable);

	var API = 'https://public-api.wordpress.com/rest/v1.1/videos';

	function rest(id) {
	  var _ref = arguments.length <= 1 || arguments[1] === undefined ? {} : arguments[1];

	  var m = _ref.m;
	  var d = _ref.d;
	  var y = _ref.y;

	  var url = API + '/' + id;
	  if (d && m && y) {
	    url = url + '?birth_month=' + m + '&birth_day=' + d + '&birth_year=' + y;
	  }

	  return (0, _observable2['default'])(function (set, reject, done) {
	    var req = (0, _superagent2['default'])(url, function (err, res) {
	      if (err && !err.status) return reject(err);
	      var body = res.body;
	      if (!body || null == body.upload_date) {
	        var _err = new Error(body ? body.message : 'Unknown');
	        _err.code = body ? body.error : null;
	        _err.errorMessage = body ? body.errorMessage : null;
	        _err.status = res.status;
	        reject(_err);
	      } else {
	        done(body);
	      }
	    });
	    return function () {
	      req.abort();
	    };
	  });
	}

	module.exports = exports['default'];

/***/ },
/* 13 */
/***/ function(module, exports, __webpack_require__) {

	/**
	 * Module dependencies.
	 */

	var Emitter = __webpack_require__(14);
	var reduce = __webpack_require__(15);

	/**
	 * Root reference for iframes.
	 */

	var root = 'undefined' == typeof window
	  ? (this || self)
	  : window;

	/**
	 * Noop.
	 */

	function noop(){};

	/**
	 * Check if `obj` is a host object,
	 * we don't want to serialize these :)
	 *
	 * TODO: future proof, move to compoent land
	 *
	 * @param {Object} obj
	 * @return {Boolean}
	 * @api private
	 */

	function isHost(obj) {
	  var str = {}.toString.call(obj);

	  switch (str) {
	    case '[object File]':
	    case '[object Blob]':
	    case '[object FormData]':
	      return true;
	    default:
	      return false;
	  }
	}

	/**
	 * Determine XHR.
	 */

	request.getXHR = function () {
	  if (root.XMLHttpRequest
	      && (!root.location || 'file:' != root.location.protocol
	          || !root.ActiveXObject)) {
	    return new XMLHttpRequest;
	  } else {
	    try { return new ActiveXObject('Microsoft.XMLHTTP'); } catch(e) {}
	    try { return new ActiveXObject('Msxml2.XMLHTTP.6.0'); } catch(e) {}
	    try { return new ActiveXObject('Msxml2.XMLHTTP.3.0'); } catch(e) {}
	    try { return new ActiveXObject('Msxml2.XMLHTTP'); } catch(e) {}
	  }
	  return false;
	};

	/**
	 * Removes leading and trailing whitespace, added to support IE.
	 *
	 * @param {String} s
	 * @return {String}
	 * @api private
	 */

	var trim = ''.trim
	  ? function(s) { return s.trim(); }
	  : function(s) { return s.replace(/(^\s*|\s*$)/g, ''); };

	/**
	 * Check if `obj` is an object.
	 *
	 * @param {Object} obj
	 * @return {Boolean}
	 * @api private
	 */

	function isObject(obj) {
	  return obj === Object(obj);
	}

	/**
	 * Serialize the given `obj`.
	 *
	 * @param {Object} obj
	 * @return {String}
	 * @api private
	 */

	function serialize(obj) {
	  if (!isObject(obj)) return obj;
	  var pairs = [];
	  for (var key in obj) {
	    if (null != obj[key]) {
	      pairs.push(encodeURIComponent(key)
	        + '=' + encodeURIComponent(obj[key]));
	    }
	  }
	  return pairs.join('&');
	}

	/**
	 * Expose serialization method.
	 */

	 request.serializeObject = serialize;

	 /**
	  * Parse the given x-www-form-urlencoded `str`.
	  *
	  * @param {String} str
	  * @return {Object}
	  * @api private
	  */

	function parseString(str) {
	  var obj = {};
	  var pairs = str.split('&');
	  var parts;
	  var pair;

	  for (var i = 0, len = pairs.length; i < len; ++i) {
	    pair = pairs[i];
	    parts = pair.split('=');
	    obj[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1]);
	  }

	  return obj;
	}

	/**
	 * Expose parser.
	 */

	request.parseString = parseString;

	/**
	 * Default MIME type map.
	 *
	 *     superagent.types.xml = 'application/xml';
	 *
	 */

	request.types = {
	  html: 'text/html',
	  json: 'application/json',
	  xml: 'application/xml',
	  urlencoded: 'application/x-www-form-urlencoded',
	  'form': 'application/x-www-form-urlencoded',
	  'form-data': 'application/x-www-form-urlencoded'
	};

	/**
	 * Default serialization map.
	 *
	 *     superagent.serialize['application/xml'] = function(obj){
	 *       return 'generated xml here';
	 *     };
	 *
	 */

	 request.serialize = {
	   'application/x-www-form-urlencoded': serialize,
	   'application/json': JSON.stringify
	 };

	 /**
	  * Default parsers.
	  *
	  *     superagent.parse['application/xml'] = function(str){
	  *       return { object parsed from str };
	  *     };
	  *
	  */

	request.parse = {
	  'application/x-www-form-urlencoded': parseString,
	  'application/json': JSON.parse
	};

	/**
	 * Parse the given header `str` into
	 * an object containing the mapped fields.
	 *
	 * @param {String} str
	 * @return {Object}
	 * @api private
	 */

	function parseHeader(str) {
	  var lines = str.split(/\r?\n/);
	  var fields = {};
	  var index;
	  var line;
	  var field;
	  var val;

	  lines.pop(); // trailing CRLF

	  for (var i = 0, len = lines.length; i < len; ++i) {
	    line = lines[i];
	    index = line.indexOf(':');
	    field = line.slice(0, index).toLowerCase();
	    val = trim(line.slice(index + 1));
	    fields[field] = val;
	  }

	  return fields;
	}

	/**
	 * Return the mime type for the given `str`.
	 *
	 * @param {String} str
	 * @return {String}
	 * @api private
	 */

	function type(str){
	  return str.split(/ *; */).shift();
	};

	/**
	 * Return header field parameters.
	 *
	 * @param {String} str
	 * @return {Object}
	 * @api private
	 */

	function params(str){
	  return reduce(str.split(/ *; */), function(obj, str){
	    var parts = str.split(/ *= */)
	      , key = parts.shift()
	      , val = parts.shift();

	    if (key && val) obj[key] = val;
	    return obj;
	  }, {});
	};

	/**
	 * Initialize a new `Response` with the given `xhr`.
	 *
	 *  - set flags (.ok, .error, etc)
	 *  - parse header
	 *
	 * Examples:
	 *
	 *  Aliasing `superagent` as `request` is nice:
	 *
	 *      request = superagent;
	 *
	 *  We can use the promise-like API, or pass callbacks:
	 *
	 *      request.get('/').end(function(res){});
	 *      request.get('/', function(res){});
	 *
	 *  Sending data can be chained:
	 *
	 *      request
	 *        .post('/user')
	 *        .send({ name: 'tj' })
	 *        .end(function(res){});
	 *
	 *  Or passed to `.send()`:
	 *
	 *      request
	 *        .post('/user')
	 *        .send({ name: 'tj' }, function(res){});
	 *
	 *  Or passed to `.post()`:
	 *
	 *      request
	 *        .post('/user', { name: 'tj' })
	 *        .end(function(res){});
	 *
	 * Or further reduced to a single call for simple cases:
	 *
	 *      request
	 *        .post('/user', { name: 'tj' }, function(res){});
	 *
	 * @param {XMLHTTPRequest} xhr
	 * @param {Object} options
	 * @api private
	 */

	function Response(req, options) {
	  options = options || {};
	  this.req = req;
	  this.xhr = this.req.xhr;
	  // responseText is accessible only if responseType is '' or 'text' and on older browsers
	  this.text = ((this.req.method !='HEAD' && (this.xhr.responseType === '' || this.xhr.responseType === 'text')) || typeof this.xhr.responseType === 'undefined')
	     ? this.xhr.responseText
	     : null;
	  this.statusText = this.req.xhr.statusText;
	  this.setStatusProperties(this.xhr.status);
	  this.header = this.headers = parseHeader(this.xhr.getAllResponseHeaders());
	  // getAllResponseHeaders sometimes falsely returns "" for CORS requests, but
	  // getResponseHeader still works. so we get content-type even if getting
	  // other headers fails.
	  this.header['content-type'] = this.xhr.getResponseHeader('content-type');
	  this.setHeaderProperties(this.header);
	  this.body = this.req.method != 'HEAD'
	    ? this.parseBody(this.text ? this.text : this.xhr.response)
	    : null;
	}

	/**
	 * Get case-insensitive `field` value.
	 *
	 * @param {String} field
	 * @return {String}
	 * @api public
	 */

	Response.prototype.get = function(field){
	  return this.header[field.toLowerCase()];
	};

	/**
	 * Set header related properties:
	 *
	 *   - `.type` the content type without params
	 *
	 * A response of "Content-Type: text/plain; charset=utf-8"
	 * will provide you with a `.type` of "text/plain".
	 *
	 * @param {Object} header
	 * @api private
	 */

	Response.prototype.setHeaderProperties = function(header){
	  // content-type
	  var ct = this.header['content-type'] || '';
	  this.type = type(ct);

	  // params
	  var obj = params(ct);
	  for (var key in obj) this[key] = obj[key];
	};

	/**
	 * Parse the given body `str`.
	 *
	 * Used for auto-parsing of bodies. Parsers
	 * are defined on the `superagent.parse` object.
	 *
	 * @param {String} str
	 * @return {Mixed}
	 * @api private
	 */

	Response.prototype.parseBody = function(str){
	  var parse = request.parse[this.type];
	  return parse && str && (str.length || str instanceof Object)
	    ? parse(str)
	    : null;
	};

	/**
	 * Set flags such as `.ok` based on `status`.
	 *
	 * For example a 2xx response will give you a `.ok` of __true__
	 * whereas 5xx will be __false__ and `.error` will be __true__. The
	 * `.clientError` and `.serverError` are also available to be more
	 * specific, and `.statusType` is the class of error ranging from 1..5
	 * sometimes useful for mapping respond colors etc.
	 *
	 * "sugar" properties are also defined for common cases. Currently providing:
	 *
	 *   - .noContent
	 *   - .badRequest
	 *   - .unauthorized
	 *   - .notAcceptable
	 *   - .notFound
	 *
	 * @param {Number} status
	 * @api private
	 */

	Response.prototype.setStatusProperties = function(status){
	  // handle IE9 bug: http://stackoverflow.com/questions/10046972/msie-returns-status-code-of-1223-for-ajax-request
	  if (status === 1223) {
	    status = 204;
	  }

	  var type = status / 100 | 0;

	  // status / class
	  this.status = status;
	  this.statusType = type;

	  // basics
	  this.info = 1 == type;
	  this.ok = 2 == type;
	  this.clientError = 4 == type;
	  this.serverError = 5 == type;
	  this.error = (4 == type || 5 == type)
	    ? this.toError()
	    : false;

	  // sugar
	  this.accepted = 202 == status;
	  this.noContent = 204 == status;
	  this.badRequest = 400 == status;
	  this.unauthorized = 401 == status;
	  this.notAcceptable = 406 == status;
	  this.notFound = 404 == status;
	  this.forbidden = 403 == status;
	};

	/**
	 * Return an `Error` representative of this response.
	 *
	 * @return {Error}
	 * @api public
	 */

	Response.prototype.toError = function(){
	  var req = this.req;
	  var method = req.method;
	  var url = req.url;

	  var msg = 'cannot ' + method + ' ' + url + ' (' + this.status + ')';
	  var err = new Error(msg);
	  err.status = this.status;
	  err.method = method;
	  err.url = url;

	  return err;
	};

	/**
	 * Expose `Response`.
	 */

	request.Response = Response;

	/**
	 * Initialize a new `Request` with the given `method` and `url`.
	 *
	 * @param {String} method
	 * @param {String} url
	 * @api public
	 */

	function Request(method, url) {
	  var self = this;
	  Emitter.call(this);
	  this._query = this._query || [];
	  this.method = method;
	  this.url = url;
	  this.header = {};
	  this._header = {};
	  this.on('end', function(){
	    var err = null;
	    var res = null;

	    try {
	      res = new Response(self);
	    } catch(e) {
	      err = new Error('Parser is unable to parse the response');
	      err.parse = true;
	      err.original = e;
	      return self.callback(err);
	    }

	    self.emit('response', res);

	    if (err) {
	      return self.callback(err, res);
	    }

	    if (res.status >= 200 && res.status < 300) {
	      return self.callback(err, res);
	    }

	    var new_err = new Error(res.statusText || 'Unsuccessful HTTP response');
	    new_err.original = err;
	    new_err.response = res;
	    new_err.status = res.status;

	    self.callback(err || new_err, res);
	  });
	}

	/**
	 * Mixin `Emitter`.
	 */

	Emitter(Request.prototype);

	/**
	 * Allow for extension
	 */

	Request.prototype.use = function(fn) {
	  fn(this);
	  return this;
	}

	/**
	 * Set timeout to `ms`.
	 *
	 * @param {Number} ms
	 * @return {Request} for chaining
	 * @api public
	 */

	Request.prototype.timeout = function(ms){
	  this._timeout = ms;
	  return this;
	};

	/**
	 * Clear previous timeout.
	 *
	 * @return {Request} for chaining
	 * @api public
	 */

	Request.prototype.clearTimeout = function(){
	  this._timeout = 0;
	  clearTimeout(this._timer);
	  return this;
	};

	/**
	 * Abort the request, and clear potential timeout.
	 *
	 * @return {Request}
	 * @api public
	 */

	Request.prototype.abort = function(){
	  if (this.aborted) return;
	  this.aborted = true;
	  this.xhr.abort();
	  this.clearTimeout();
	  this.emit('abort');
	  return this;
	};

	/**
	 * Set header `field` to `val`, or multiple fields with one object.
	 *
	 * Examples:
	 *
	 *      req.get('/')
	 *        .set('Accept', 'application/json')
	 *        .set('X-API-Key', 'foobar')
	 *        .end(callback);
	 *
	 *      req.get('/')
	 *        .set({ Accept: 'application/json', 'X-API-Key': 'foobar' })
	 *        .end(callback);
	 *
	 * @param {String|Object} field
	 * @param {String} val
	 * @return {Request} for chaining
	 * @api public
	 */

	Request.prototype.set = function(field, val){
	  if (isObject(field)) {
	    for (var key in field) {
	      this.set(key, field[key]);
	    }
	    return this;
	  }
	  this._header[field.toLowerCase()] = val;
	  this.header[field] = val;
	  return this;
	};

	/**
	 * Remove header `field`.
	 *
	 * Example:
	 *
	 *      req.get('/')
	 *        .unset('User-Agent')
	 *        .end(callback);
	 *
	 * @param {String} field
	 * @return {Request} for chaining
	 * @api public
	 */

	Request.prototype.unset = function(field){
	  delete this._header[field.toLowerCase()];
	  delete this.header[field];
	  return this;
	};

	/**
	 * Get case-insensitive header `field` value.
	 *
	 * @param {String} field
	 * @return {String}
	 * @api private
	 */

	Request.prototype.getHeader = function(field){
	  return this._header[field.toLowerCase()];
	};

	/**
	 * Set Content-Type to `type`, mapping values from `request.types`.
	 *
	 * Examples:
	 *
	 *      superagent.types.xml = 'application/xml';
	 *
	 *      request.post('/')
	 *        .type('xml')
	 *        .send(xmlstring)
	 *        .end(callback);
	 *
	 *      request.post('/')
	 *        .type('application/xml')
	 *        .send(xmlstring)
	 *        .end(callback);
	 *
	 * @param {String} type
	 * @return {Request} for chaining
	 * @api public
	 */

	Request.prototype.type = function(type){
	  this.set('Content-Type', request.types[type] || type);
	  return this;
	};

	/**
	 * Set Accept to `type`, mapping values from `request.types`.
	 *
	 * Examples:
	 *
	 *      superagent.types.json = 'application/json';
	 *
	 *      request.get('/agent')
	 *        .accept('json')
	 *        .end(callback);
	 *
	 *      request.get('/agent')
	 *        .accept('application/json')
	 *        .end(callback);
	 *
	 * @param {String} accept
	 * @return {Request} for chaining
	 * @api public
	 */

	Request.prototype.accept = function(type){
	  this.set('Accept', request.types[type] || type);
	  return this;
	};

	/**
	 * Set Authorization field value with `user` and `pass`.
	 *
	 * @param {String} user
	 * @param {String} pass
	 * @return {Request} for chaining
	 * @api public
	 */

	Request.prototype.auth = function(user, pass){
	  var str = btoa(user + ':' + pass);
	  this.set('Authorization', 'Basic ' + str);
	  return this;
	};

	/**
	* Add query-string `val`.
	*
	* Examples:
	*
	*   request.get('/shoes')
	*     .query('size=10')
	*     .query({ color: 'blue' })
	*
	* @param {Object|String} val
	* @return {Request} for chaining
	* @api public
	*/

	Request.prototype.query = function(val){
	  if ('string' != typeof val) val = serialize(val);
	  if (val) this._query.push(val);
	  return this;
	};

	/**
	 * Write the field `name` and `val` for "multipart/form-data"
	 * request bodies.
	 *
	 * ``` js
	 * request.post('/upload')
	 *   .field('foo', 'bar')
	 *   .end(callback);
	 * ```
	 *
	 * @param {String} name
	 * @param {String|Blob|File} val
	 * @return {Request} for chaining
	 * @api public
	 */

	Request.prototype.field = function(name, val){
	  if (!this._formData) this._formData = new root.FormData();
	  this._formData.append(name, val);
	  return this;
	};

	/**
	 * Queue the given `file` as an attachment to the specified `field`,
	 * with optional `filename`.
	 *
	 * ``` js
	 * request.post('/upload')
	 *   .attach(new Blob(['<a id="a"><b id="b">hey!</b></a>'], { type: "text/html"}))
	 *   .end(callback);
	 * ```
	 *
	 * @param {String} field
	 * @param {Blob|File} file
	 * @param {String} filename
	 * @return {Request} for chaining
	 * @api public
	 */

	Request.prototype.attach = function(field, file, filename){
	  if (!this._formData) this._formData = new root.FormData();
	  this._formData.append(field, file, filename);
	  return this;
	};

	/**
	 * Send `data`, defaulting the `.type()` to "json" when
	 * an object is given.
	 *
	 * Examples:
	 *
	 *       // querystring
	 *       request.get('/search')
	 *         .end(callback)
	 *
	 *       // multiple data "writes"
	 *       request.get('/search')
	 *         .send({ search: 'query' })
	 *         .send({ range: '1..5' })
	 *         .send({ order: 'desc' })
	 *         .end(callback)
	 *
	 *       // manual json
	 *       request.post('/user')
	 *         .type('json')
	 *         .send('{"name":"tj"})
	 *         .end(callback)
	 *
	 *       // auto json
	 *       request.post('/user')
	 *         .send({ name: 'tj' })
	 *         .end(callback)
	 *
	 *       // manual x-www-form-urlencoded
	 *       request.post('/user')
	 *         .type('form')
	 *         .send('name=tj')
	 *         .end(callback)
	 *
	 *       // auto x-www-form-urlencoded
	 *       request.post('/user')
	 *         .type('form')
	 *         .send({ name: 'tj' })
	 *         .end(callback)
	 *
	 *       // defaults to x-www-form-urlencoded
	  *      request.post('/user')
	  *        .send('name=tobi')
	  *        .send('species=ferret')
	  *        .end(callback)
	 *
	 * @param {String|Object} data
	 * @return {Request} for chaining
	 * @api public
	 */

	Request.prototype.send = function(data){
	  var obj = isObject(data);
	  var type = this.getHeader('Content-Type');

	  // merge
	  if (obj && isObject(this._data)) {
	    for (var key in data) {
	      this._data[key] = data[key];
	    }
	  } else if ('string' == typeof data) {
	    if (!type) this.type('form');
	    type = this.getHeader('Content-Type');
	    if ('application/x-www-form-urlencoded' == type) {
	      this._data = this._data
	        ? this._data + '&' + data
	        : data;
	    } else {
	      this._data = (this._data || '') + data;
	    }
	  } else {
	    this._data = data;
	  }

	  if (!obj || isHost(data)) return this;
	  if (!type) this.type('json');
	  return this;
	};

	/**
	 * Invoke the callback with `err` and `res`
	 * and handle arity check.
	 *
	 * @param {Error} err
	 * @param {Response} res
	 * @api private
	 */

	Request.prototype.callback = function(err, res){
	  var fn = this._callback;
	  this.clearTimeout();
	  fn(err, res);
	};

	/**
	 * Invoke callback with x-domain error.
	 *
	 * @api private
	 */

	Request.prototype.crossDomainError = function(){
	  var err = new Error('Origin is not allowed by Access-Control-Allow-Origin');
	  err.crossDomain = true;
	  this.callback(err);
	};

	/**
	 * Invoke callback with timeout error.
	 *
	 * @api private
	 */

	Request.prototype.timeoutError = function(){
	  var timeout = this._timeout;
	  var err = new Error('timeout of ' + timeout + 'ms exceeded');
	  err.timeout = timeout;
	  this.callback(err);
	};

	/**
	 * Enable transmission of cookies with x-domain requests.
	 *
	 * Note that for this to work the origin must not be
	 * using "Access-Control-Allow-Origin" with a wildcard,
	 * and also must set "Access-Control-Allow-Credentials"
	 * to "true".
	 *
	 * @api public
	 */

	Request.prototype.withCredentials = function(){
	  this._withCredentials = true;
	  return this;
	};

	/**
	 * Initiate request, invoking callback `fn(res)`
	 * with an instanceof `Response`.
	 *
	 * @param {Function} fn
	 * @return {Request} for chaining
	 * @api public
	 */

	Request.prototype.end = function(fn){
	  var self = this;
	  var xhr = this.xhr = request.getXHR();
	  var query = this._query.join('&');
	  var timeout = this._timeout;
	  var data = this._formData || this._data;

	  // store callback
	  this._callback = fn || noop;

	  // state change
	  xhr.onreadystatechange = function(){
	    if (4 != xhr.readyState) return;

	    // In IE9, reads to any property (e.g. status) off of an aborted XHR will
	    // result in the error "Could not complete the operation due to error c00c023f"
	    var status;
	    try { status = xhr.status } catch(e) { status = 0; }

	    if (0 == status) {
	      if (self.timedout) return self.timeoutError();
	      if (self.aborted) return;
	      return self.crossDomainError();
	    }
	    self.emit('end');
	  };

	  // progress
	  var handleProgress = function(e){
	    if (e.total > 0) {
	      e.percent = e.loaded / e.total * 100;
	    }
	    self.emit('progress', e);
	  };
	  if (this.hasListeners('progress')) {
	    xhr.onprogress = handleProgress;
	  }
	  try {
	    if (xhr.upload && this.hasListeners('progress')) {
	      xhr.upload.onprogress = handleProgress;
	    }
	  } catch(e) {
	    // Accessing xhr.upload fails in IE from a web worker, so just pretend it doesn't exist.
	    // Reported here:
	    // https://connect.microsoft.com/IE/feedback/details/837245/xmlhttprequest-upload-throws-invalid-argument-when-used-from-web-worker-context
	  }

	  // timeout
	  if (timeout && !this._timer) {
	    this._timer = setTimeout(function(){
	      self.timedout = true;
	      self.abort();
	    }, timeout);
	  }

	  // querystring
	  if (query) {
	    query = request.serializeObject(query);
	    this.url += ~this.url.indexOf('?')
	      ? '&' + query
	      : '?' + query;
	  }

	  // initiate request
	  xhr.open(this.method, this.url, true);

	  // CORS
	  if (this._withCredentials) xhr.withCredentials = true;

	  // body
	  if ('GET' != this.method && 'HEAD' != this.method && 'string' != typeof data && !isHost(data)) {
	    // serialize stuff
	    var serialize = request.serialize[this.getHeader('Content-Type')];
	    if (serialize) data = serialize(data);
	  }

	  // set header fields
	  for (var field in this.header) {
	    if (null == this.header[field]) continue;
	    xhr.setRequestHeader(field, this.header[field]);
	  }

	  // send stuff
	  this.emit('request', this);
	  xhr.send(data);
	  return this;
	};

	/**
	 * Expose `Request`.
	 */

	request.Request = Request;

	/**
	 * Issue a request:
	 *
	 * Examples:
	 *
	 *    request('GET', '/users').end(callback)
	 *    request('/users').end(callback)
	 *    request('/users', callback)
	 *
	 * @param {String} method
	 * @param {String|Function} url or callback
	 * @return {Request}
	 * @api public
	 */

	function request(method, url) {
	  // callback
	  if ('function' == typeof url) {
	    return new Request('GET', method).end(url);
	  }

	  // url first
	  if (1 == arguments.length) {
	    return new Request('GET', method);
	  }

	  return new Request(method, url);
	}

	/**
	 * GET `url` with optional callback `fn(res)`.
	 *
	 * @param {String} url
	 * @param {Mixed|Function} data or fn
	 * @param {Function} fn
	 * @return {Request}
	 * @api public
	 */

	request.get = function(url, data, fn){
	  var req = request('GET', url);
	  if ('function' == typeof data) fn = data, data = null;
	  if (data) req.query(data);
	  if (fn) req.end(fn);
	  return req;
	};

	/**
	 * HEAD `url` with optional callback `fn(res)`.
	 *
	 * @param {String} url
	 * @param {Mixed|Function} data or fn
	 * @param {Function} fn
	 * @return {Request}
	 * @api public
	 */

	request.head = function(url, data, fn){
	  var req = request('HEAD', url);
	  if ('function' == typeof data) fn = data, data = null;
	  if (data) req.send(data);
	  if (fn) req.end(fn);
	  return req;
	};

	/**
	 * DELETE `url` with optional callback `fn(res)`.
	 *
	 * @param {String} url
	 * @param {Function} fn
	 * @return {Request}
	 * @api public
	 */

	request.del = function(url, fn){
	  var req = request('DELETE', url);
	  if (fn) req.end(fn);
	  return req;
	};

	/**
	 * PATCH `url` with optional `data` and callback `fn(res)`.
	 *
	 * @param {String} url
	 * @param {Mixed} data
	 * @param {Function} fn
	 * @return {Request}
	 * @api public
	 */

	request.patch = function(url, data, fn){
	  var req = request('PATCH', url);
	  if ('function' == typeof data) fn = data, data = null;
	  if (data) req.send(data);
	  if (fn) req.end(fn);
	  return req;
	};

	/**
	 * POST `url` with optional `data` and callback `fn(res)`.
	 *
	 * @param {String} url
	 * @param {Mixed} data
	 * @param {Function} fn
	 * @return {Request}
	 * @api public
	 */

	request.post = function(url, data, fn){
	  var req = request('POST', url);
	  if ('function' == typeof data) fn = data, data = null;
	  if (data) req.send(data);
	  if (fn) req.end(fn);
	  return req;
	};

	/**
	 * PUT `url` with optional `data` and callback `fn(res)`.
	 *
	 * @param {String} url
	 * @param {Mixed|Function} data or fn
	 * @param {Function} fn
	 * @return {Request}
	 * @api public
	 */

	request.put = function(url, data, fn){
	  var req = request('PUT', url);
	  if ('function' == typeof data) fn = data, data = null;
	  if (data) req.send(data);
	  if (fn) req.end(fn);
	  return req;
	};

	/**
	 * Expose `request`.
	 */

	module.exports = request;


/***/ },
/* 14 */
/***/ function(module, exports) {

	
	/**
	 * Expose `Emitter`.
	 */

	module.exports = Emitter;

	/**
	 * Initialize a new `Emitter`.
	 *
	 * @api public
	 */

	function Emitter(obj) {
	  if (obj) return mixin(obj);
	};

	/**
	 * Mixin the emitter properties.
	 *
	 * @param {Object} obj
	 * @return {Object}
	 * @api private
	 */

	function mixin(obj) {
	  for (var key in Emitter.prototype) {
	    obj[key] = Emitter.prototype[key];
	  }
	  return obj;
	}

	/**
	 * Listen on the given `event` with `fn`.
	 *
	 * @param {String} event
	 * @param {Function} fn
	 * @return {Emitter}
	 * @api public
	 */

	Emitter.prototype.on =
	Emitter.prototype.addEventListener = function(event, fn){
	  this._callbacks = this._callbacks || {};
	  (this._callbacks[event] = this._callbacks[event] || [])
	    .push(fn);
	  return this;
	};

	/**
	 * Adds an `event` listener that will be invoked a single
	 * time then automatically removed.
	 *
	 * @param {String} event
	 * @param {Function} fn
	 * @return {Emitter}
	 * @api public
	 */

	Emitter.prototype.once = function(event, fn){
	  var self = this;
	  this._callbacks = this._callbacks || {};

	  function on() {
	    self.off(event, on);
	    fn.apply(this, arguments);
	  }

	  on.fn = fn;
	  this.on(event, on);
	  return this;
	};

	/**
	 * Remove the given callback for `event` or all
	 * registered callbacks.
	 *
	 * @param {String} event
	 * @param {Function} fn
	 * @return {Emitter}
	 * @api public
	 */

	Emitter.prototype.off =
	Emitter.prototype.removeListener =
	Emitter.prototype.removeAllListeners =
	Emitter.prototype.removeEventListener = function(event, fn){
	  this._callbacks = this._callbacks || {};

	  // all
	  if (0 == arguments.length) {
	    this._callbacks = {};
	    return this;
	  }

	  // specific event
	  var callbacks = this._callbacks[event];
	  if (!callbacks) return this;

	  // remove all handlers
	  if (1 == arguments.length) {
	    delete this._callbacks[event];
	    return this;
	  }

	  // remove specific handler
	  var cb;
	  for (var i = 0; i < callbacks.length; i++) {
	    cb = callbacks[i];
	    if (cb === fn || cb.fn === fn) {
	      callbacks.splice(i, 1);
	      break;
	    }
	  }
	  return this;
	};

	/**
	 * Emit `event` with the given args.
	 *
	 * @param {String} event
	 * @param {Mixed} ...
	 * @return {Emitter}
	 */

	Emitter.prototype.emit = function(event){
	  this._callbacks = this._callbacks || {};
	  var args = [].slice.call(arguments, 1)
	    , callbacks = this._callbacks[event];

	  if (callbacks) {
	    callbacks = callbacks.slice(0);
	    for (var i = 0, len = callbacks.length; i < len; ++i) {
	      callbacks[i].apply(this, args);
	    }
	  }

	  return this;
	};

	/**
	 * Return array of callbacks for `event`.
	 *
	 * @param {String} event
	 * @return {Array}
	 * @api public
	 */

	Emitter.prototype.listeners = function(event){
	  this._callbacks = this._callbacks || {};
	  return this._callbacks[event] || [];
	};

	/**
	 * Check if this emitter has `event` handlers.
	 *
	 * @param {String} event
	 * @return {Boolean}
	 * @api public
	 */

	Emitter.prototype.hasListeners = function(event){
	  return !! this.listeners(event).length;
	};


/***/ },
/* 15 */
/***/ function(module, exports) {

	
	/**
	 * Reduce `arr` with `fn`.
	 *
	 * @param {Array} arr
	 * @param {Function} fn
	 * @param {Mixed} initial
	 *
	 * TODO: combatible error handling?
	 */

	module.exports = function(arr, fn, initial){  
	  var idx = 0;
	  var len = arr.length;
	  var curr = arguments.length == 3
	    ? initial
	    : arr[idx++];

	  while (idx < len) {
	    curr = fn.call(null, curr, arr[idx], ++idx, arr);
	  }
	  
	  return curr;
	};

/***/ },
/* 16 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = image;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _observable = __webpack_require__(7);

	var _observable2 = _interopRequireDefault(_observable);

	function image(url) {
	  return (0, _observable2['default'])(function (set, reject, done) {
	    var img = new Image();
	    var loading = true;

	    img.onerror = function (e) {
	      loading = false;
	      reject(new Error('Failed to load ' + url));
	    };

	    img.onload = function () {
	      loading = false;
	      done(true);
	    };

	    img.src = url;

	    return function () {
	      if (loading) {
	        // by resetting the `src` we ensure
	        // the image is not loaded further
	        img.src = '';
	      }
	    };
	  });
	}

	module.exports = exports['default'];

/***/ },
/* 17 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = watch;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _objEql = __webpack_require__(18);

	var _objEql2 = _interopRequireDefault(_objEql);

	var _observable = __webpack_require__(7);

	var _observable2 = _interopRequireDefault(_observable);

	var equals = _objEql2['default'].bind(null, function (a, b) {
	  return equals(a, b);
	});

	function watch(rest) {
	  var _ref = arguments.length <= 1 || arguments[1] === undefined ? {} : arguments[1];

	  var _ref$every = _ref.every;
	  var every = _ref$every === undefined ? 3000 : _ref$every;
	  var _ref$errors = _ref.errors;
	  var errors = _ref$errors === undefined ? true : _ref$errors;

	  return (0, _observable2['default'])(function (set, reject, done) {
	    var sub = undefined;
	    var last = undefined;
	    var timer = undefined;

	    var maybeSet = function maybeSet(data) {
	      if (last) {
	        if (!equals(last, data)) set(data);
	      } else {
	        set(data);
	      }

	      // memorize data
	      last = data;
	    };

	    var ondata = function ondata(data) {
	      maybeSet(data);

	      // abort when we get back `finished=true`
	      // XXX: get rid of this, make `watch` generic
	      if (data && !data.finished) refetch();
	    };

	    var onerror = function onerror(err) {
	      if (!last || errors) maybeSet(err);
	      if (errors) refetch();
	    };

	    var refetch = function refetch() {
	      // clean up sub
	      sub.dispose();

	      // we dispose so that by re-subscribing
	      // we trigger fresh data
	      timer = setTimeout(fetch, every);
	    };

	    var fetch = function fetch() {
	      sub = rest.subscribe();
	      sub.val(ondata).err(onerror);
	    };

	    fetch();

	    return function () {
	      sub.dispose();
	      clearTimeout(timer);
	    };
	  });
	}

	module.exports = exports['default'];

/***/ },
/* 18 */
/***/ function(module, exports) {

	'use strict'

	/**
	 * Compare two objects for shallow equality.
	 * @param {Function} [compFn] optional comparison function(a, b) => Boolean
	 * @param {Object} a
	 * @param {Object} b
	 * @return {Boolean}
	 * @api public
	 */
	function objEql(compFn, a, b) {
	  var keys, len, i

	  if (arguments.length < 3) {
	    b = a
	    a = compFn
	    compFn = null
	  }

	  if (a === b) {
	    return true
	  }

	  if (!(a instanceof Object && b instanceof Object)) {
	    return false
	  }

	  keys = Object.keys(a)
	  len = keys.length

	  if (len !== Object.keys(b).length) {
	    return false
	  }

	  for (i = 0; i < len; ++i) {
	    if (compFn ? !compFn(a[keys[i]], b[keys[i]]) : a[keys[i]] !== b[keys[i]]) {
	      return false
	    }
	  }

	  return true
	}

	objEql.deep = objEql.bind(null, function (a, b) { return objEql.deep(a, b) })

	module.exports = objEql



/***/ },
/* 19 */
/***/ function(module, exports) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = url;
	var URL = 'https://thumbs.videopress.com';

	function url(id, start, max, interval, w, h, date) {
	  // compile birth date
	  var birth = '';
	  if (date) {
	    birth += 'bd=' + date.d + '&bm=' + date.m + '&by=' + date.y + '&';
	  }

	  return URL + '/' + id + '?' + birth + ('w=' + w + '&') + ('h=' + h + '&') + ('i=' + interval + '&') + ('s=' + start + '&') + ('c=' + max + '&') + 'vq=20&' + 'q=60';
	}

	module.exports = exports['default'];

/***/ },
/* 20 */
/***/ function(module, exports, __webpack_require__) {

	/* WEBPACK VAR INJECTION */(function(global) {'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	var _createClass = (function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ('value' in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; })();

	var _get = function get(_x2, _x3, _x4) { var _again = true; _function: while (_again) { var object = _x2, property = _x3, receiver = _x4; _again = false; if (object === null) object = Function.prototype; var desc = Object.getOwnPropertyDescriptor(object, property); if (desc === undefined) { var parent = Object.getPrototypeOf(object); if (parent === null) { return undefined; } else { _x2 = parent; _x3 = property; _x4 = receiver; _again = true; desc = parent = undefined; continue _function; } } else if ('value' in desc) { return desc.value; } else { var getter = desc.get; if (getter === undefined) { return undefined; } return getter.call(receiver); } } };

	exports.key = key;
	exports.depends = depends;
	exports.action = action;
	exports.flag = flag;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError('Cannot call a class as a function'); } }

	function _inherits(subClass, superClass) { if (typeof superClass !== 'function' && superClass !== null) { throw new TypeError('Super expression must either be null or a function, not ' + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass; }

	var _observable2 = __webpack_require__(7);

	var _observable3 = _interopRequireDefault(_observable2);

	var _nodeEventEmitter = __webpack_require__(10);

	var _nodeEventEmitter2 = _interopRequireDefault(_nodeEventEmitter);

	var Data = (function (_Emitter) {
	  _inherits(Data, _Emitter);

	  function Data() {
	    _classCallCheck(this, Data);

	    _get(Object.getPrototypeOf(Data.prototype), 'constructor', this).call(this);
	    this._obj = {};
	    this._obs = {};
	    this._sub = {};
	    this._deps = {};
	    this._observing = {};
	    this._userSet = {};
	    this._keys = new _nodeEventEmitter2['default']();
	    this._keys.setMaxListeners(Infinity);
	  }

	  _createClass(Data, [{
	    key: '_get',
	    value: function _get(k) {
	      return this._obj[k];
	    }
	  }, {
	    key: '_set',
	    value: function _set(k, v) {
	      var emit = arguments.length <= 2 || arguments[2] === undefined ? true : arguments[2];

	      var old = this._get(k);
	      if (v !== old) {
	        this._obj[k] = v;
	        if (emit) {
	          this.emit('change', k, v);
	          this.emit('change ' + k, v);
	        }
	        this._keys.emit(k, v);
	      }
	    }
	  }, {
	    key: '_wrapComputed',
	    value: function _wrapComputed(k, deps, fn) {
	      var _this = this;

	      // we only create the observable once
	      this._observable(k, deps, fn);
	      return function () {
	        for (var _len = arguments.length, args = Array(_len), _key = 0; _key < _len; _key++) {
	          args[_key] = arguments[_key];
	        }

	        if (args.length) {
	          _this._userSet[k] = true;
	          return _this._set(k, args[0]);
	        } else {
	          // we ensure we're subscribed
	          // to recompute values
	          _this._subscribe(k);
	          _this._observe(k);
	          return _this._get(k);
	        }
	      };
	    }
	  }, {
	    key: '_subscribe',
	    value: function _subscribe(k) {
	      var _this2 = this;

	      // trigger the accessor so that an
	      // observable defined through decorators
	      // is instantiated
	      this[k];

	      // ensure subscribe to deps
	      if (this._deps[k]) {
	        this._deps[k].forEach(this._subscribe, this);
	      }

	      // avoid repeated subscription
	      if (this._sub[k]) return;

	      if (this._obs[k]) {
	        var obv = this._obs[k];
	        var sub = obv.subscribe().val(function (v) {
	          // prevent emitting an event
	          // if we are computing the value
	          // for the first time
	          var emit = (k in _this2._observing);
	          _this2._set(k, v, emit);
	        });
	        this._sub[k] = sub;
	      }
	    }
	  }, {
	    key: '_observe',
	    value: function _observe(k) {
	      if (!this._observing[k] && !this._computing) {
	        this._observing[k] = true;
	      }
	    }
	  }, {
	    key: 'unobserve',
	    value: function unobserve() {
	      for (var i in this._observing) {
	        if (this._userSet[i]) continue;
	        delete this._observing[i];
	      }

	      for (var i in this._sub) {
	        if (this._userSet[i]) continue;
	        this._sub[i].dispose();
	        delete this._sub[i];
	      }
	    }
	  }, {
	    key: 'destroy',
	    value: function destroy() {
	      this.unobserve();
	    }

	    // generates an observable based on
	    // the deps and the return value of
	    // the given fn
	  }, {
	    key: '_observable',
	    value: function _observable(k, deps, fn) {
	      var _this3 = this;

	      if (this._obs[k]) return;
	      this._deps[k] = deps;
	      this._obs[k] = (0, _observable3['default'])(function (set, reject, done) {
	        var sub = undefined;

	        var compute = function compute() {
	          // in case we are re-computing
	          if (sub) {
	            sub.dispose();
	          }

	          // get dep values without subscribing
	          var depVals = deps.map(function (dep) {
	            return _this3._get(dep);
	          });

	          // get computed value without observing
	          // to prevent events on values the user
	          // did not retrieve directly
	          _this3._computing = true;
	          var val = undefined;
	          try {
	            val = fn.apply(_this3, depVals);
	          } catch (e) {
	            if (global.console) console.error(e);
	          }
	          delete _this3._computing;

	          // if computed is an observable
	          // subscribe to its changes
	          if (val && val.subscribe) {
	            if (sub) {
	              // ensure we clean up the previous value
	              set(null);
	            }

	            sub = val.subscribe();
	            sub.val(set);
	            sub.err(set);
	          } else {
	            set(val);
	          }
	        };

	        // re-compute this value once a dep changes
	        deps.forEach(function (dep) {
	          return _this3._keys.on(dep, compute);
	        });

	        // compute the value right away
	        compute();

	        return function () {
	          deps.forEach(function (dep) {
	            _this3._keys.removeListener(dep, compute);
	          });
	          if (sub) sub.dispose();
	        };
	      });
	    }
	  }, {
	    key: '_wrapAction',
	    value: function _wrapAction(k, fn) {
	      var _this4 = this;

	      return function () {
	        for (var _len2 = arguments.length, args = Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
	          args[_key2] = arguments[_key2];
	        }

	        _this4.emit('action', k, args);
	        fn.apply(_this4, args);
	      };
	    }
	  }]);

	  return Data;
	})(_nodeEventEmitter2['default']);

	exports.Data = Data;
	exports['default'] = Data;

	function key(prot, k, descriptor) {
	  descriptor.initializer = function () {
	    return function (val) {
	      if (arguments.length) {
	        return this._set(k, val);
	      } else {
	        this._observe(k);
	        return this._get(k);
	      }
	    };
	  };
	}

	function depends() {
	  for (var _len3 = arguments.length, on = Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
	    on[_key3] = arguments[_key3];
	  }

	  return function key(prot, k, descriptor) {
	    var fn = descriptor.value;
	    return {
	      configurable: true,
	      get: function get() {
	        var wrapped = this._wrapComputed(k, on, fn);
	        Object.defineProperty(this, k, {
	          value: wrapped,
	          writable: true,
	          configurable: true
	        });
	        return wrapped;
	      }
	    };
	  };
	}

	// autobinds and summons `runAction`
	// so that an `action` event is emitted

	function action(prot, k, descriptor) {
	  var fn = descriptor.value;
	  return {
	    configurable: true,
	    get: function get() {
	      var wrap = this._wrapAction(k, fn);
	      Object.defineProperty(this, k, {
	        value: wrap,
	        writable: true,
	        configurable: true
	      });
	      return wrap;
	    }
	  };
	}

	function flag(prot, k, descriptor) {
	  descriptor.initializer = function () {
	    return function (val) {
	      if (arguments.length) {
	        return this._set(k, val);
	      } else {
	        var _val = this._get(k);
	        delete this._obj[k];
	        return _val;
	      }
	    };
	  };
	}
	/* WEBPACK VAR INJECTION */}.call(exports, (function() { return this; }())))

/***/ },
/* 21 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = render;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vdiff = __webpack_require__(22);

	var _vdiff2 = _interopRequireDefault(_vdiff);

	var _css = __webpack_require__(23);

	var _css2 = _interopRequireDefault(_css);

	var _event = __webpack_require__(24);

	var _event2 = _interopRequireDefault(_event);

	var RENDER_EVENTS = {
	  onremove: 1,
	  onattrdel: 1,
	  onattrset: 1,
	  onattradd: 1
	};

	function render(div) {
	  var _ref = arguments[1] === undefined ? {} : arguments[1];

	  var _ref$prefix = _ref.prefix;
	  var prefix = _ref$prefix === undefined ? true : _ref$prefix;

	  var evs = {};
	  var fns = {};

	  // keys for private DOM properties
	  var key = '__vd_' + rand();
	  var keyNS = key + '_NS';
	  var keyRemoved = key + '_removed';
	  var keyEvs = {};
	  for (var i in RENDER_EVENTS) {
	    keyEvs[i] = key + '_' + i;
	  }if (true === prefix) prefix = key + '_';
	  if (null == prefix || false === prefix) prefix = '';

	  var sheet = (0, _css2['default'])(prefix);
	  var last = undefined,
	      el = undefined;

	  function paint(tree) {
	    if (last) {
	      patch(el, (0, _vdiff2['default'])(last, tree));
	    } else {
	      el = toDOM(tree);
	      div.appendChild(el);
	    }
	    last = tree;
	  }

	  function toDOM(vd, ns) {
	    if (vd.props) {
	      var _ret = (function () {
	        ns = ns || vd.props.xmlns;
	        var dom = ns ? document.createElementNS(ns, vd.name) : document.createElement(vd.name);
	        var atts = vd.attrs();

	        // prioritize add attr event
	        if (atts.onattradd) {
	          addEvent(dom, 'onattradd', atts.onattradd);
	          delete atts.onattrset;
	        }

	        for (var i in atts) {
	          if ('key' == i) continue;
	          if (/^xmlns/.test(i)) continue;
	          var val = atts[i];
	          if (/^on/i.test(i)) {
	            addEvent(dom, i, val);
	            continue;
	          }
	          if (ns) dom[keyNS] = ns;
	          setAttribute(dom, i, val, true);
	        }

	        if (vd.sheet) {
	          dom.textContent = sheet(vd.sheet);
	        } else {
	          vd.children.forEach(function (c) {
	            dom.appendChild(toDOM(c, ns));
	          });
	        }
	        return {
	          v: dom
	        };
	      })();

	      if (typeof _ret === 'object') return _ret.v;
	    } else {
	      return document.createTextNode(vd.value());
	    }
	  }

	  function setAttribute(dom, key, val) {
	    var add = arguments[3] === undefined ? false : arguments[3];

	    var ev = keyEvs[add ? 'onattradd' : 'onattrset'];

	    if (dom[ev]) {
	      dom[ev](dom, key, val, set);
	    } else {
	      set();
	    }

	    function set() {
	      if (dom[keyNS]) {
	        dom.setAttributeNS(null, key, val);
	      } else {
	        if ('class' === key && '' !== prefix) {
	          val = val.split(/\s+/).map(function (v) {
	            return prefix + v;
	          }).join(' ');
	        }
	        dom.setAttribute(key, val);
	      }
	    }
	  }

	  function delAttribute(dom, key) {
	    var ev = keyEvs.onattrdel;

	    if (dom[ev]) {
	      dom[ev](dom, key, del);
	    } else {
	      del();
	    }

	    function del() {
	      if (dom[keyNS]) {
	        dom.removeAttributeNS(null, key);
	      } else {
	        dom.removeAttribute(key);
	      }
	    }
	  }

	  function listen(ev) {
	    div.addEventListener(ev, fns[ev] = function (e) {
	      if (e.bubbles) return;
	      check(e.target, new _event2['default'](e));
	    }, true);

	    div.addEventListener(ev, fns['b' + ev] = function (e) {
	      check(e.target, new _event2['default'](e), true);
	    }, false);

	    function check(el, e, checkParent, orig) {
	      if (checkParent === undefined) checkParent = false;

	      if (!el) return;
	      var data = el[key];
	      if (data) {
	        var fn = data[ev];
	        if (fn) {
	          // disguise the event as if global
	          // event delegation hadn't been used
	          e.target = el;
	          e.currentTarget = orig || el;

	          // call event
	          fn(e);

	          // check that `stopPropagation` wasn't called
	          if (e.isPropagationStopped()) return;
	        }
	      }
	      if (checkParent) check(el.parentNode, e, true, el);
	    }
	  }

	  function unlisten(ev) {
	    div.removeEventListener(ev, fns[ev], true);
	    div.removeEventListener(ev, fns['b' + ev], false);
	  }

	  function addEvent(dom, ev, fn) {
	    if (RENDER_EVENTS[ev]) {
	      dom[keyEvs[ev]] = fn;
	    } else {
	      var type = ev.toLowerCase().replace(/^on/, '');
	      if (!dom[key]) dom[key] = {};
	      var data = dom[key];
	      if (!fn || data[type] === fn) return;
	      data[type] = fn;
	      if (!evs[type]) listen(type);
	      evs[type] = (evs[type] || 0) + 1;
	    }
	  }

	  function removeEvent(dom, ev) {
	    var skipCheck = arguments[2] === undefined ? false : arguments[2];

	    if (RENDER_EVENTS[ev]) {
	      delete dom[keyEvs[ev]];
	    } else {
	      var type = ev.toLowerCase().replace(/^on/, '');
	      var data = dom[key];
	      delete data[type];
	      if (!skipCheck) --evs[type] || unlisten(type);
	    }
	  }

	  function patch(dom, ops) {
	    var get = function get(t) {
	      return t.reduce(function (p, n) {
	        var o = 0;
	        for (var i = 0; i < p.childNodes.length; i++) {
	          if (p.childNodes[i][keyRemoved]) continue;
	          if (o++ == n) return p.childNodes[i];
	        }
	      }, dom);
	    };

	    ops.forEach(function (op) {
	      // get `target` (present on all ops)
	      var target = get(op.target);

	      // process ops
	      switch (op.type) {
	        case 'attr-add':
	        case 'attr-set':
	          if ('key' == op.key) break;
	          if (/^on/i.test(op.key)) {
	            if (op.old) removeEvent(target, op.key, true);
	            addEvent(target, op.key, op.val);
	          } else {
	            setAttribute(target, op.key, op.val, 'attr-add' == op.type);
	          }
	          break;

	        case 'attr-del':
	          if (/^on/i.test(op.key)) {
	            removeEvent(target, op.key);
	          } else {
	            delAttribute(target, op.key);
	          }
	          break;

	        case 'class-add':
	          target.classList.add(prefix + op.val);
	          break;

	        case 'class-del':
	          target.classList.remove(prefix + op.val);
	          break;

	        case 'style-add':
	        case 'style-set':
	          target.style[op.key] = op.val;
	          break;

	        case 'style-del':
	          target.style.removeProperty(op.key);
	          break;

	        case 'add':
	          splice(target, op.index, 0, toDOM(op.node));
	          break;

	        case 'del':
	          var dp = get(op.target.slice(0, -1));
	          splice(dp, op.target.slice(-1)[0], 1);
	          break;

	        case 'replace':
	          var rp = get(op.target.slice(0, -1));
	          splice(rp, op.target.slice(-1)[0], 1, toDOM(op.node));
	          break;

	        case 'move':
	          var mp = get(op.target.slice(0, -1));
	          var node = splice(mp, op.target.slice(-1), 1)[0];
	          splice(mp, op.index, 0, toDOM(node));
	      }
	    });
	  }

	  function splice(el, start, del) {
	    for (var _len = arguments.length, items = Array(_len > 3 ? _len - 3 : 0), _key = 3; _key < _len; _key++) {
	      items[_key - 3] = arguments[_key];
	    }

	    var children = [];
	    for (var i = 0; i < el.childNodes.length; i++) {
	      var child = el.childNodes[i];
	      if (child[keyRemoved]) continue;
	      children.push(child);
	    }

	    // if negative we start from the end
	    if (start < 0) start = children.length + start;
	    start = Math.max(0, start);

	    var sel = children[start];
	    var ret = [];

	    if (sel) {
	      // if deletion count is not specified
	      // and neither is insertion, all the
	      // elements following `start` are removed
	      if (!del && !items.length) {
	        del = children.length - start;
	      }

	      del = Math.max(0, del);
	      if (del) {
	        var _loop = function (i) {
	          var child = children[start + i];
	          if (child) {
	            var removeFn = child[keyEvs.onremove];
	            if (removeFn) {
	              removeFn(child, function () {
	                return el.removeChild(child);
	              });
	              child[keyRemoved] = true;
	              delete child[keyEvs.onremove];
	            } else {
	              el.removeChild(child);
	            }
	            ret.push(child);
	          }
	        };

	        for (var i = 0; i < del; i++) {
	          _loop(i);
	        }
	      }

	      if (items.length) {
	        sel = children[start + del];
	        if (sel) {
	          items.forEach(function (item) {
	            el.insertBefore(item, sel);
	          });
	        } else {
	          append();
	        }
	      }
	    } else {
	      append();
	    }

	    function append() {
	      items.forEach(el.appendChild, el);
	    }

	    return ret;
	  }

	  return paint;
	}

	function rand() {
	  return Math.random().toString(36).substr(7);
	}
	module.exports = exports['default'];



/***/ },
/* 22 */
/***/ function(module, exports) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = diff;

	function diff(origEl, newEl) {
	  var ops = [];

	  compare(origEl, newEl, []);

	  function compare(o, n, i) {
	    // if they're both elements
	    if (isElement(o) && isElement(n)) {
	      if (o.name == n.name) {
	        if ('style' == o.name && o.toHTML() !== n.toHTML()) {
	          op('replace', i, { node: n, old: o });
	        } else {
	          compareAttrs(o, n, i);
	          compareChildren(o, n, i);
	        }
	      } else {
	        op('replace', i, { node: n, old: o });
	      }
	    } else {
	      // if they're both text we compare their values
	      // otherwise we assume replacement
	      if (isText(o) && isText(n) && o.value() === n.value()) {
	        return;
	      }

	      op('replace', i, { node: n, old: o });
	    }
	  }

	  function compareAttrs(o, n, i) {
	    var oattrs = o.props;
	    var nattrs = n.props;

	    // iterate over all old attributes to detect
	    // removals and replacements
	    for (var key in oattrs) {
	      if (!has(oattrs, key)) continue;
	      if ('class' === key || 'style' === key) continue;
	      if (has(nattrs, key)) {
	        if (nattrs[key] !== oattrs[key]) {
	          // we consider setting an attribute as
	          // `null` as a form of unsetting
	          if (null == nattrs[key]) {
	            op('attr-del', i, { key: key });
	          } else {
	            op('attr-set', i, {
	              key: key,
	              old: oattrs[key],
	              val: nattrs[key]
	            });
	          }
	        }
	      } else {
	        op('attr-del', i, { key: key });
	      }
	    }

	    // walk through the new properties to determine
	    // which ones were not present in the original
	    for (var key in nattrs) {
	      if (!has(oattrs, key)) {
	        op('attr-add', i, { key: key, val: nattrs[key] });
	      }
	    }

	    compareClasses(o.classList, n.classList, i);
	    compareStyles(o.style, n.style, i);
	  }

	  function compareClasses(o, n, i) {
	    o = o.value;
	    n = n.value;

	    if (!o.length && !n.length) {
	      // ignore no classes
	      return;
	    }

	    for (var k = 0; k < Math.max(o.length, n.length); k++) {
	      var orig = o[k];
	      var newc = n[k];
	      if (null == orig) {
	        // append
	        op('class-add', i, { val: newc });
	      } else if (orig !== newc) {
	        op('class-del', i, { val: orig });
	        if (null != newc) {
	          op('class-add', i, { val: newc });
	        }
	      }
	    }
	  }

	  function compareStyles(o, n, i) {
	    for (var prop in o) {
	      if (!has(o, prop)) continue;
	      if (has(n, prop)) {
	        if (o[prop] !== n[prop]) {
	          // we consider setting an attribute as
	          // `null` as a form of unsetting
	          if (null == n[prop]) {
	            op('style-del', i, { key: prop });
	          } else {
	            op('style-set', i, {
	              key: prop,
	              old: o[prop],
	              val: n[prop]
	            });
	          }
	        }
	      } else {
	        op('style-del', i, { key: prop });
	      }
	    }

	    for (var prop in n) {
	      if (!has(n, prop)) continue;
	      if (!has(o, prop)) {
	        op('style-add', i, { key: prop, val: n[prop] });
	      }
	    }
	  }

	  function compareChildren(o, n, i) {
	    var ignoreKeys = arguments[3] === undefined ? false : arguments[3];

	    // special case a situation where neither
	    // element has children and thus didn't change
	    if (!o.children.length && !n.children.length) {
	      return;
	    }

	    // we determine if we're in "key" mode,
	    // which allows us to make comparisons
	    // based on a hash table of elements
	    var key = undefined;
	    if (!ignoreKeys) {
	      var el = o.children[0] || n.children[0];
	      if (isElement(el)) {
	        var props = el.props;
	        key = props.key ? 'key' : props.id ? 'id' : props.name ? 'name' : null;
	      }
	    }

	    // attempt key mode
	    if (key) {
	      // if we are in key mode we build hash
	      // tables of the children elements
	      var t1 = {},
	          t2 = {};

	      // in case key mode doesn't hold and we
	      // have a mix of keyed and unkeyed (rare)
	      var fallback = function fallback() {
	        t1 = t2 = null;
	        compareChildren(o, n, i, true);
	      };

	      // get longest list length
	      var max = Math.max(o.children.length, n.children.length);

	      // build hash table
	      for (var k = 0; k < max; k++) {
	        var oc = o.children[k];
	        var nc = n.children[k];
	        if (oc) {
	          if (!isElement(oc) || null == oc.props[key]) return fallback();
	          t1[oc.props[key]] = { el: oc, index: k };
	        }
	        if (nc) {
	          if (!isElement(nc) || null == nc.props[key]) return fallback();
	          t2[nc.props[key]] = { el: nc, index: k };
	        }
	      }

	      // keep track of deletions and additions
	      // to make accurate move operations
	      var added = {};
	      var deleted = {};
	      var d = 0;

	      // detect removals and additions
	      // we walk the longest list to do it
	      // in the least number of steps
	      for (var k = 0; k < max; k++) {
	        var oc = o.children[k];
	        var nc = n.children[k];

	        var isDeleted = oc && !t2[oc.props[key]];
	        var isNew = nc && !t1[nc.props[key]];

	        if (isDeleted && isNew) {
	          deleted[k] = true;
	          added[k] = true;
	          op('replace', i.concat(k - d), { node: nc, old: oc });
	          continue;
	        }

	        // if an old child is missing on the new
	        // list, we push a delete operation
	        if (isDeleted) {
	          deleted[k] = true;
	          op('del', i.concat(k - d), { node: oc });
	          d++;
	        }

	        // detect an addition if the child from
	        // the new list is not present on the old
	        if (isNew) {
	          added[k] = true;
	          op('add', i, { node: nc, index: k });
	        }
	      }

	      // on the last step we detect movements
	      // attribute changes, and child changes (if any)
	      var x = 0; // els count
	      var m = 0; // moves count
	      var a = 0; // appends count
	      var D = 0; // deletes count
	      var moved = {};

	      for (var k = 0; k < max; k++) {
	        // replacement case
	        if (deleted[k] && added[k]) x++;

	        // deletion case
	        else if (deleted[k]) D++;

	        // addition case
	        if (!deleted[k] && added[k]) a++;

	        // skip if not an old element
	        if (added[k]) continue;

	        // working index
	        var j = x++;

	        // target index for operation
	        var ii = j - m + a;

	        // the ref to the elent on old list
	        var el = o.children[j + D];
	        if (!el) {
	          x--;
	          continue;
	        }

	        // the corresponding element (same index)
	        // but on the new list
	        var nel = n.children[k - D];
	        if (!nel) {
	          x--;
	          continue;
	        }

	        // the matching element (same key)
	        var mel = t2[el.props[key]];
	        if (!mel) {
	          x--;
	          continue;
	        }

	        // if we encounter that more of one items
	        // have been moved to this position, adjust
	        if (moved[j]) m -= moved[j];

	        // we check that the index is the eventual
	        // correct one but we also check that even
	        // if it's wrong that it won't be "corrected"
	        // by a movement that's coming later thus
	        // remaining in place
	        if (ii != mel.index && el.props[key] != nel.props[key]) {

	          op('move', i.concat(ii), { index: mel.index });
	          compare(el, mel.el, i.concat(mel.index));

	          var at = mel.index + m;
	          if (at < max) {
	            moved[at] = (moved[at] || 0) + 1;
	            m++;
	          }

	          // moving backwards means we're making
	          // the list "longer" moving forward
	          if (mel.index < ii) m--;
	        } else {
	          compare(el, mel.el, i.concat(ii));
	        }
	      }
	    } else {
	      // the naive approach involves walking the
	      // length of the larger set and forcing a
	      // transformation of each element into the
	      // corresponding element in the other set
	      var len = Math.max(o.children.length, n.children.length);
	      var d = 0;

	      for (var k = 0; k < len; k++) {
	        var orig = o.children[k];
	        var repl = n.children[k];

	        if (orig) {
	          if (repl) {
	            // we transform
	            compare(orig, repl, i.concat(k));
	          } else {
	            op('del', i.concat(k - d), { node: orig });
	            d++;
	          }
	        } else {
	          // we append
	          op('add', i, { node: repl, index: k });
	        }
	      }
	    }
	  }

	  function op(type, target) {
	    var attrs = arguments[2] === undefined ? {} : arguments[2];

	    attrs.type = type;
	    attrs.target = target;
	    ops.push(attrs);
	  }

	  return ops;
	}

	function isElement(el) {
	  return !!el.props;
	}

	function isText(el) {
	  return el.value && !el.props;
	}

	function has(obj, key) {
	  return obj.hasOwnProperty(key);
	}
	module.exports = exports['default'];



/***/ },
/* 23 */
/***/ function(module, exports) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = css;

	function css(prefix) {
	  function serialize(obj) {
	    if (obj.params) {
	      return media(obj);
	    } else if (obj.name) {
	      return animation(obj);
	    } else if (obj.children) {
	      return scope(obj);
	    } else {
	      return ruleset(obj);
	    }
	  }

	  function scope(obj) {
	    return obj.children.map(function (c) {
	      return serialize(c);
	    }).join('');
	  }

	  function media(obj) {
	    return '@media ' + obj.params + '{' + scope(obj) + '}';
	  }

	  function animation(obj) {
	    return '@keyframes ' + prefix + obj.name + '{' + scope(obj) + '}' + ('@-webkit-keyframes ' + prefix + obj.name + '{' + scope(obj) + '}');
	  }

	  function ruleset(obj) {
	    var decs = obj.decs;
	    var str = '';

	    for (var key in decs) {
	      if (str.length) str += ';';
	      var val = decs[key];

	      // prefix animation names
	      if ('' !== prefix) {
	        var anim = key.match(/^(-webkit-|-moz-|-o-|-ms-)?animation(-name)?$/);
	        if (anim) {
	          (function () {
	            var name = function name(n) {
	              return /^(none|inherit)$/i.test(n) ? n : prefix + n;
	            };
	            if (anim[2]) {
	              val = name(val);
	            } else {
	              (function () {
	                var replaced = undefined;
	                val = val.split(/\s+/).map(function (v) {
	                  if (!replaced && v.length) {
	                    v = name(v);
	                    replaced = true;
	                  }
	                  return v;
	                }).join(' ');
	              })();
	            }
	          })();
	        }
	      }

	      str += key + ':' + val;
	    }

	    return selector(obj.sel) + '{' + str + '}';
	  }

	  // prefix classes (`.`) in selectors
	  function selector(sel) {
	    var str = '';
	    var expect = undefined;
	    for (var i = 0; i < sel.length; i++) {
	      var chr = sel.charAt(i);
	      // ignore attributes portion
	      if (expect && chr == expect) expect = null;
	      if ('[' == chr) expect = ']';
	      if (!expect && '.' === chr) {
	        str += '.' + prefix;
	      } else {
	        str += chr;
	      }
	    }
	    return str;
	  }

	  return serialize;
	}

	module.exports = exports['default'];



/***/ },
/* 24 */
/***/ function(module, exports) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	var _createClass = (function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ('value' in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; })();

	function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError('Cannot call a class as a function'); } }

	var Event = (function () {
	  function Event(ev) {
	    _classCallCheck(this, Event);

	    this.originalEvent = ev;
	    this.stopped = false;

	    for (var i in ev) {
	      if ('webkitMovementX' != i && 'webkitMovementY' != i && 'function' != typeof ev[i]) {
	        this[i] = ev[i];
	      }
	    }
	  }

	  _createClass(Event, [{
	    key: 'stopPropagation',
	    value: function stopPropagation() {
	      if (this.stopped) return;
	      this.stopped = true;
	    }
	  }, {
	    key: 'preventDefault',
	    value: function preventDefault() {
	      return this.originalEvent.preventDefault();
	    }
	  }, {
	    key: 'isPropagationStopped',
	    value: function isPropagationStopped() {
	      return this.stopped;
	    }
	  }]);

	  return Event;
	})();

	exports['default'] = Event;
	module.exports = exports['default'];



/***/ },
/* 25 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = debounce;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	function _toConsumableArray(arr) { if (Array.isArray(arr)) { for (var i = 0, arr2 = Array(arr.length); i < arr.length; i++) arr2[i] = arr[i]; return arr2; } else { return Array.from(arr); } }

	var _raf = __webpack_require__(26);

	var _raf2 = _interopRequireDefault(_raf);

	function debounce(fn) {
	  var args = undefined;
	  var next = undefined;
	  function loop() {
	    next = _raf2['default'](function () {
	      next = null;
	      fn.apply(undefined, _toConsumableArray(args));
	    });
	  }
	  return {
	    fn: function fn() {
	      for (var _len = arguments.length, argv = Array(_len), _key = 0; _key < _len; _key++) {
	        argv[_key] = arguments[_key];
	      }

	      if (!next) loop();
	      args = argv;
	    },
	    cancel: function cancel() {
	      if (next) _raf2['default'].cancel(next);
	    }
	  };
	}

	module.exports = exports['default'];



/***/ },
/* 26 */
/***/ function(module, exports, __webpack_require__) {

	var now = __webpack_require__(27)
	  , global = typeof window === 'undefined' ? {} : window
	  , vendors = ['moz', 'webkit']
	  , suffix = 'AnimationFrame'
	  , raf = global['request' + suffix]
	  , caf = global['cancel' + suffix] || global['cancelRequest' + suffix]
	  , isNative = true

	for(var i = 0; i < vendors.length && !raf; i++) {
	  raf = global[vendors[i] + 'Request' + suffix]
	  caf = global[vendors[i] + 'Cancel' + suffix]
	      || global[vendors[i] + 'CancelRequest' + suffix]
	}

	// Some versions of FF have rAF but not cAF
	if(!raf || !caf) {
	  isNative = false

	  var last = 0
	    , id = 0
	    , queue = []
	    , frameDuration = 1000 / 60

	  raf = function(callback) {
	    if(queue.length === 0) {
	      var _now = now()
	        , next = Math.max(0, frameDuration - (_now - last))
	      last = next + _now
	      setTimeout(function() {
	        var cp = queue.slice(0)
	        // Clear queue here to prevent
	        // callbacks from appending listeners
	        // to the current frame's queue
	        queue.length = 0
	        for(var i = 0; i < cp.length; i++) {
	          if(!cp[i].cancelled) {
	            try{
	              cp[i].callback(last)
	            } catch(e) {
	              setTimeout(function() { throw e }, 0)
	            }
	          }
	        }
	      }, Math.round(next))
	    }
	    queue.push({
	      handle: ++id,
	      callback: callback,
	      cancelled: false
	    })
	    return id
	  }

	  caf = function(handle) {
	    for(var i = 0; i < queue.length; i++) {
	      if(queue[i].handle === handle) {
	        queue[i].cancelled = true
	      }
	    }
	  }
	}

	module.exports = function(fn) {
	  // Wrap in a new function to prevent
	  // `cancel` potentially being assigned
	  // to the native rAF function
	  if(!isNative) {
	    return raf.call(global, fn)
	  }
	  return raf.call(global, function() {
	    try{
	      fn.apply(this, arguments)
	    } catch(e) {
	      setTimeout(function() { throw e }, 0)
	    }
	  })
	}
	module.exports.cancel = function() {
	  caf.apply(global, arguments)
	}


/***/ },
/* 27 */
/***/ function(module, exports, __webpack_require__) {

	/* WEBPACK VAR INJECTION */(function(process) {// Generated by CoffeeScript 1.6.3
	(function() {
	  var getNanoSeconds, hrtime, loadTime;

	  if ((typeof performance !== "undefined" && performance !== null) && performance.now) {
	    module.exports = function() {
	      return performance.now();
	    };
	  } else if ((typeof process !== "undefined" && process !== null) && process.hrtime) {
	    module.exports = function() {
	      return (getNanoSeconds() - loadTime) / 1e6;
	    };
	    hrtime = process.hrtime;
	    getNanoSeconds = function() {
	      var hr;
	      hr = hrtime();
	      return hr[0] * 1e9 + hr[1];
	    };
	    loadTime = getNanoSeconds();
	  } else if (Date.now) {
	    module.exports = function() {
	      return Date.now() - loadTime;
	    };
	    loadTime = Date.now();
	  } else {
	    module.exports = function() {
	      return new Date().getTime() - loadTime;
	    };
	    loadTime = new Date().getTime();
	  }

	}).call(this);

	/*
	//@ sourceMappingURL=performance-now.map
	*/

	/* WEBPACK VAR INJECTION */}.call(exports, __webpack_require__(4)))

/***/ },
/* 28 */
/***/ function(module, exports) {

	/* WEBPACK VAR INJECTION */(function(global) {// based on
	// https://developer.mozilla.org/en-US/Apps/Build/Audio_and_video_delivery/H.264_support_in_Firefox
	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = hasH264;

	function hasH264() {
	  if (!global.document) return false;
	  var v = document.createElement('video');
	  return !!(v.canPlayType && v.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"').replace(/no/, ''));
	}

	module.exports = exports['default'];
	/* WEBPACK VAR INJECTION */}.call(exports, (function() { return this; }())))

/***/ },
/* 29 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = mainView;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _viewsPlayer = __webpack_require__(30);

	var _viewsPlayer2 = _interopRequireDefault(_viewsPlayer);

	var _selectView = __webpack_require__(83);

	var _selectView2 = _interopRequireDefault(_selectView);

	function mainView(st) {
	  return (0, _viewsPlayer2['default'])((0, _selectView2['default'])(st));
	}

	module.exports = exports['default'];

/***/ },
/* 30 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = player;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _video = __webpack_require__(49);

	var _video2 = _interopRequireDefault(_video);

	var _error = __webpack_require__(78);

	var _error2 = _interopRequireDefault(_error);

	var _ageGate = __webpack_require__(79);

	var _ageGate2 = _interopRequireDefault(_ageGate);

	var _loading = __webpack_require__(81);

	var _loading2 = _interopRequireDefault(_loading);

	var _converting = __webpack_require__(82);

	var _converting2 = _interopRequireDefault(_converting);

	function player(_ref) {
	  var view = _ref.view;
	  var data = _ref.data;
	  var width = _ref.width;
	  var height = _ref.height;

	  var main = (0, _vd2['default'])('.videopress', {
	    style: {
	      width: width + 'px',
	      height: height + 'px',
	      'max-width': '100%',
	      'max-height': '100%',
	      margin: '0 auto'
	    }
	  }, css);

	  switch (view) {
	    case 'video':
	      render(_video2['default']);
	      break;

	    case 'converting':
	      render(_converting2['default']);
	      break;

	    case 'age-gate':
	      render(_ageGate2['default']);
	      break;

	    case 'error':
	      render(_error2['default']);
	      break;

	    default:
	      render(_loading2['default']);
	  }

	  function render(v) {
	    var el = v(data);
	    el.props.key = view;
	    main.add(el);
	  }

	  return main;
	}

	var css = _vd2['default'].style();

	css.add('.videopress, .videopress *', {
	  'box-sizing': 'border-box',
	  'user-drag': 'none',
	  'user-select': 'none'
	});

	css.add('.videopress input', {
	  'user-select': 'text'
	});

	css.add('.videopress, .videopress button', {
	  'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif',
	  'font-weight': '400',
	  overflow: 'hidden'
	});
	module.exports = exports['default'];

/***/ },
/* 31 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	var _interopRequireWildcard = function (obj) { return obj && obj.__esModule ? obj : { 'default': obj }; };

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	var _Node = __webpack_require__(32);

	var _Node2 = _interopRequireWildcard(_Node);

	var _Text = __webpack_require__(33);

	var _Text2 = _interopRequireWildcard(_Text);

	var _Style = __webpack_require__(34);

	var _Style2 = _interopRequireWildcard(_Style);

	var _Element = __webpack_require__(42);

	var _Element2 = _interopRequireWildcard(_Element);

	var _parse2 = __webpack_require__(48);

	var _parse3 = _interopRequireWildcard(_parse2);

	exports['default'] = build;
	exports.Node = _Node2['default'];
	exports.Text = _Text2['default'];
	exports.Element = _Element2['default'];
	exports.Style = _Style2['default'];
	exports.style = style;

	function build(sel) {
	  for (var _len = arguments.length, children = Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
	    children[_key - 1] = arguments[_key];
	  }

	  var _parse = _parse3['default'](sel);

	  var tag = _parse.tag;
	  var attrs = _parse.attrs;

	  var el = new _Element2['default'](tag);

	  if (isProperties(children[0])) {
	    var props = children.shift();
	    for (var i in props) {
	      var prop = props[i];
	      switch (i) {
	        case 'class':
	          if (null != attrs['class']) {
	            attrs['class'] += ' ' + prop;
	          } else {
	            attrs['class'] = prop;
	          }
	          break;

	        case 'classes':
	          var classes = props.classes;
	          if (classes && 'object' == typeof classes) {
	            for (var c in classes) {
	              if (!prop[c]) continue;
	              if (null != attrs['class']) {
	                attrs['class'] += ' ' + c;
	              } else {
	                attrs['class'] = c;
	              }
	            }
	          } else {
	            attrs[i] = prop;
	          }
	          break;

	        default:
	          attrs[i] = prop;
	      }
	    }
	  }

	  if (attrs) el.set(attrs);
	  if (children) el.add(children);

	  return el;
	}

	build.style = style;

	// differentiates plain object from children
	function isProperties(obj) {
	  return obj && 'object' == typeof obj && !Array.isArray(obj) && !(obj instanceof _Node2['default']);
	}

	// style helper
	function style() {
	  return new _Style2['default']();
	}



/***/ },
/* 32 */
/***/ function(module, exports) {

	"use strict";

	var _classCallCheck = function (instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } };

	Object.defineProperty(exports, "__esModule", {
	  value: true
	});

	var Node = function Node() {
	  _classCallCheck(this, Node);
	};

	exports["default"] = Node;
	module.exports = exports["default"];



/***/ },
/* 33 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	var _interopRequireWildcard = function (obj) { return obj && obj.__esModule ? obj : { 'default': obj }; };

	var _classCallCheck = function (instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError('Cannot call a class as a function'); } };

	var _createClass = (function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ('value' in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; })();

	var _get = function get(object, property, receiver) { var desc = Object.getOwnPropertyDescriptor(object, property); if (desc === undefined) { var parent = Object.getPrototypeOf(object); if (parent === null) { return undefined; } else { return get(parent, property, receiver); } } else if ('value' in desc) { return desc.value; } else { var getter = desc.get; if (getter === undefined) { return undefined; } return getter.call(receiver); } };

	var _inherits = function (subClass, superClass) { if (typeof superClass !== 'function' && superClass !== null) { throw new TypeError('Super expression must either be null or a function, not ' + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) subClass.__proto__ = superClass; };

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	var _Node2 = __webpack_require__(32);

	var _Node3 = _interopRequireWildcard(_Node2);

	var Text = (function (_Node) {
	  function Text(value) {
	    _classCallCheck(this, Text);

	    _get(Object.getPrototypeOf(Text.prototype), 'constructor', this).call(this);
	    this._value = value;
	  }

	  _inherits(Text, _Node);

	  _createClass(Text, [{
	    key: 'value',
	    value: function value() {
	      return this._value;
	    }
	  }, {
	    key: 'toHTML',
	    value: function toHTML() {
	      return this.value();
	    }
	  }]);

	  return Text;
	})(_Node3['default']);

	exports['default'] = Text;
	module.exports = exports['default'];



/***/ },
/* 34 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	var _interopRequireWildcard = function (obj) { return obj && obj.__esModule ? obj : { 'default': obj }; };

	var _classCallCheck = function (instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError('Cannot call a class as a function'); } };

	var _createClass = (function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ('value' in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; })();

	var _get = function get(object, property, receiver) { var desc = Object.getOwnPropertyDescriptor(object, property); if (desc === undefined) { var parent = Object.getPrototypeOf(object); if (parent === null) { return undefined; } else { return get(parent, property, receiver); } } else if ('value' in desc) { return desc.value; } else { var getter = desc.get; if (getter === undefined) { return undefined; } return getter.call(receiver); } };

	var _inherits = function (subClass, superClass) { if (typeof superClass !== 'function' && superClass !== null) { throw new TypeError('Super expression must either be null or a function, not ' + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) subClass.__proto__ = superClass; };

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	var _Sheet = __webpack_require__(35);

	var _Sheet2 = _interopRequireWildcard(_Sheet);

	var _Text = __webpack_require__(33);

	var _Text2 = _interopRequireWildcard(_Text);

	var _Element2 = __webpack_require__(42);

	var _Element3 = _interopRequireWildcard(_Element2);

	var Style = (function (_Element) {
	  function Style() {
	    var _this = this;

	    _classCallCheck(this, Style);

	    _get(Object.getPrototypeOf(Style.prototype), 'constructor', this).call(this, 'style');

	    this.sheet = new _Sheet2['default']();

	    {
	      var text = new _Text2['default']();
	      text.value = function () {
	        return _this.sheet.serialize();
	      };
	      this.children.push(text);
	    }
	  }

	  _inherits(Style, _Element);

	  _createClass(Style, [{
	    key: 'add',
	    value: function add() {
	      var _sheet;

	      for (var _len = arguments.length, props = Array(_len), _key = 0; _key < _len; _key++) {
	        props[_key] = arguments[_key];
	      }

	      (_sheet = this.sheet).add.apply(_sheet, props);
	      return this;
	    }
	  }, {
	    key: 'remove',
	    value: function remove(dec) {
	      this.sheet.remove(dec);
	      return this;
	    }
	  }, {
	    key: 'anim',
	    value: function anim(name, frames) {
	      return this.sheet.anim(name, frames);
	    }
	  }, {
	    key: 'media',
	    value: function media(params) {
	      return this.sheet.media(params);
	    }
	  }]);

	  return Style;
	})(_Element3['default']);

	exports['default'] = Style;
	module.exports = exports['default'];



/***/ },
/* 35 */
/***/ function(module, exports, __webpack_require__) {

	"use strict";

	var _interopRequire = function (obj) {
	  return obj && (obj["default"] || obj);
	};

	var Sheet = _interopRequire(__webpack_require__(36));

	var Block = _interopRequire(__webpack_require__(38));

	var Scope = _interopRequire(__webpack_require__(37));

	var Media = _interopRequire(__webpack_require__(40));

	var Animation = _interopRequire(__webpack_require__(41));

	var Ruleset = _interopRequire(__webpack_require__(39));

	exports = module.exports = Sheet;
	exports.Block = Block;
	exports.Scope = Scope;
	exports.Media = Media;
	exports.Animation = Animation;
	exports.Ruleset = Ruleset;



/***/ },
/* 36 */
/***/ function(module, exports, __webpack_require__) {

	"use strict";

	var _inherits = function (child, parent) {
	  child.prototype = Object.create(parent && parent.prototype, {
	    constructor: {
	      value: child,
	      enumerable: false,
	      writable: true,
	      configurable: true
	    }
	  });
	  if (parent) child.__proto__ = parent;
	};

	var _interopRequire = function (obj) {
	  return obj && (obj["default"] || obj);
	};

	var Scope = _interopRequire(__webpack_require__(37));

	var Media = _interopRequire(__webpack_require__(40));

	var Animation = _interopRequire(__webpack_require__(41));

	var Sheet = function Sheet() {
	  if (Scope) {
	    Scope.apply(this, arguments);
	  }
	};

	_inherits(Sheet, Scope);

	Sheet.prototype.anim = function (name, frames, serializePrefixes) {
	  var anim = new Animation(name, serializePrefixes);
	  for (var i in frames) {
	    anim.add(i, frames[i]);
	  }
	  this.add(anim);
	  return anim;
	};

	Sheet.prototype.media = function (params) {
	  var _media = new Media(params);
	  this.add(_media);
	  return _media;
	};

	module.exports = Sheet;



/***/ },
/* 37 */
/***/ function(module, exports, __webpack_require__) {

	"use strict";

	var _inherits = function (child, parent) {
	  child.prototype = Object.create(parent && parent.prototype, {
	    constructor: {
	      value: child,
	      enumerable: false,
	      writable: true,
	      configurable: true
	    }
	  });
	  if (parent) child.__proto__ = parent;
	};

	var _interopRequire = function (obj) {
	  return obj && (obj["default"] || obj);
	};

	var Block = _interopRequire(__webpack_require__(38));

	var Ruleset = _interopRequire(__webpack_require__(39));

	var Scope = function Scope() {
	  this.children = [];
	};

	_inherits(Scope, Block);

	Scope.prototype.add = function (sel, decs) {
	  if (sel instanceof Block) {
	    this.children.push(sel);
	  } else {
	    var rule = new Ruleset(sel, decs);
	    this.children.push(rule);
	  }
	  return this;
	};

	Scope.prototype.remove = function (dec) {
	  this.children = this.children.filter(function (v) {
	    return dec == v;
	  });
	};

	Scope.prototype.serialize = function () {
	  return this.children.map(function (child) {
	    return child.serialize();
	  }).join("");
	};

	module.exports = Scope;



/***/ },
/* 38 */
/***/ function(module, exports) {

	"use strict";

	var Block = function Block() {};

	module.exports = Block;



/***/ },
/* 39 */
/***/ function(module, exports, __webpack_require__) {

	"use strict";

	var _inherits = function (child, parent) {
	  child.prototype = Object.create(parent && parent.prototype, {
	    constructor: {
	      value: child,
	      enumerable: false,
	      writable: true,
	      configurable: true
	    }
	  });
	  if (parent) child.__proto__ = parent;
	};

	var _interopRequire = function (obj) {
	  return obj && (obj["default"] || obj);
	};

	var Block = _interopRequire(__webpack_require__(38));

	var Ruleset = function Ruleset(sel, decs) {
	  this.sel = sel;
	  this.decs = decs;
	};

	_inherits(Ruleset, Block);

	Ruleset.prototype.serialize = function () {
	  var decs = this.decs;
	  var str = "";
	  for (var key in decs) {
	    if (str.length) str += ";";
	    str += "" + key + ":" + decs[key];
	  }
	  return "" + this.sel + "{" + str + "}";
	};

	module.exports = Ruleset;



/***/ },
/* 40 */
/***/ function(module, exports, __webpack_require__) {

	"use strict";

	var _inherits = function (child, parent) {
	  child.prototype = Object.create(parent && parent.prototype, {
	    constructor: {
	      value: child,
	      enumerable: false,
	      writable: true,
	      configurable: true
	    }
	  });
	  if (parent) child.__proto__ = parent;
	};

	var _interopRequire = function (obj) {
	  return obj && (obj["default"] || obj);
	};

	var Scope = _interopRequire(__webpack_require__(37));

	var Media = function Media(params) {
	  Scope.call(this);
	  this.params = params;
	};

	_inherits(Media, Scope);

	Media.prototype.serialize = function () {
	  return "@media " + this.params + " {\n  " + Scope.prototype.serialize.call(this) + "\n}";
	};

	module.exports = Media;



/***/ },
/* 41 */
/***/ function(module, exports, __webpack_require__) {

	"use strict";

	var _inherits = function (child, parent) {
	  child.prototype = Object.create(parent && parent.prototype, {
	    constructor: {
	      value: child,
	      enumerable: false,
	      writable: true,
	      configurable: true
	    }
	  });
	  if (parent) child.__proto__ = parent;
	};

	var _interopRequire = function (obj) {
	  return obj && (obj["default"] || obj);
	};

	var Scope = _interopRequire(__webpack_require__(37));

	var prefixes = ["-webkit", "-moz", "-o"];

	var Animation = function Animation(name, serializePrefixes) {
	  if (serializePrefixes === undefined) serializePrefixes = true;
	  Scope.call(this);
	  this.name = name;
	  this.serializePrefixes = serializePrefixes;
	};

	_inherits(Animation, Scope);

	Animation.prototype.serialize = function () {
	  var _this = this;
	  var css = "@keyframes " + this.name + "{" + Scope.prototype.serialize.call(this) + "}";

	  if (this.serializePrefixes) {
	    prefixes.forEach(function (p) {
	      css += "@" + p + "-keyframes " + _this.name + "{" + Scope.prototype.serialize.call(_this) + "}";
	    });
	  }

	  return css;
	};

	module.exports = Animation;



/***/ },
/* 42 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	var _interopRequireWildcard = function (obj) { return obj && obj.__esModule ? obj : { 'default': obj }; };

	var _classCallCheck = function (instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError('Cannot call a class as a function'); } };

	var _createClass = (function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ('value' in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; })();

	var _get = function get(object, property, receiver) { var desc = Object.getOwnPropertyDescriptor(object, property); if (desc === undefined) { var parent = Object.getPrototypeOf(object); if (parent === null) { return undefined; } else { return get(parent, property, receiver); } } else if ('value' in desc) { return desc.value; } else { var getter = desc.get; if (getter === undefined) { return undefined; } return getter.call(receiver); } };

	var _inherits = function (subClass, superClass) { if (typeof superClass !== 'function' && superClass !== null) { throw new TypeError('Super expression must either be null or a function, not ' + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) subClass.__proto__ = superClass; };

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	var _Text = __webpack_require__(33);

	var _Text2 = _interopRequireWildcard(_Text);

	var _Node2 = __webpack_require__(32);

	var _Node3 = _interopRequireWildcard(_Node2);

	var _voidTags = __webpack_require__(43);

	var _voidTags2 = _interopRequireWildcard(_voidTags);

	var _flatten = __webpack_require__(45);

	var _flatten2 = _interopRequireWildcard(_flatten);

	var _parseCSS = __webpack_require__(46);

	var _parseCSS2 = _interopRequireWildcard(_parseCSS);

	var _ClassList = __webpack_require__(47);

	var _ClassList2 = _interopRequireWildcard(_ClassList);

	var Element = (function (_Node) {
	  function Element(tagName, isVoid) {
	    _classCallCheck(this, Element);

	    _get(Object.getPrototypeOf(Element.prototype), 'constructor', this).call(this);

	    this.name = tagName;
	    if (null != isVoid) {
	      this['void'] = isVoid;
	    } else {
	      this['void'] = null != _voidTags2['default'][tagName];
	    }
	    this.style = {};
	    this.classList = new _ClassList2['default']();
	    this.children = [];

	    // privates
	    this.props = {};
	  }

	  _inherits(Element, _Node);

	  _createClass(Element, [{
	    key: 'add',
	    value: function add() {
	      var _this = this;

	      for (var _len = arguments.length, children = Array(_len), _key = 0; _key < _len; _key++) {
	        children[_key] = arguments[_key];
	      }

	      _flatten2['default'](children).filter(function (v) {
	        return null != v && 'boolean' != typeof v;
	      }).map(function (v) {
	        if ('string' == typeof v || 'number' == typeof v) {
	          return new _Text2['default'](String(v));
	        } else {
	          return v;
	        }
	      }).forEach(function (v) {
	        return _this.children.push(v);
	      });
	      return this;
	    }
	  }, {
	    key: 'set',
	    value: function set(prop, val) {
	      if ('object' == typeof prop) {
	        for (var key in prop) {
	          this.set(key, prop[key]);
	        }
	      } else {
	        if ('text' == prop) {
	          this.add(null == val ? '' : val);
	        } else if ('style' == prop && val) {
	          if ('object' == typeof val) {
	            this.style = val;
	          } else {
	            this.style = _parseCSS2['default'](val);
	          }
	        } else if ('class' == prop) {
	          var cl = this.classList;
	          var add = cl.add.bind(cl);
	          val.split(/\s+/).forEach(add);
	        } else {
	          if (val == null || val === false) {
	            delete this.props[prop];
	          } else {
	            this.props[prop] = val;
	          }
	        }
	      }
	      return this;
	    }
	  }, {
	    key: 'attrs',
	    value: (function (_attrs) {
	      function attrs() {
	        return _attrs.apply(this, arguments);
	      }

	      attrs.toString = function () {
	        return _attrs.toString();
	      };

	      return attrs;
	    })(function () {
	      var attrs = this.props;

	      if (!empty(this.style)) {
	        attrs.style = toCSS(this.style);
	      } else {
	        delete attrs.style;
	      }

	      if (this.classList.length) {
	        attrs['class'] = this.classList.toString();
	      } else {
	        delete attrs['class'];
	      }

	      return attrs;
	    })
	  }, {
	    key: 'toHTML',
	    value: function toHTML() {
	      var tag = this.name.toLowerCase();
	      var html = '<' + tag;

	      // attributes
	      var attrs = this.attrs();
	      for (var key in attrs) {
	        if (attrs.hasOwnProperty(key)) {
	          html += ' ' + key + '=' + JSON.stringify(attrs[key]);
	        }
	      }

	      html += '>';

	      // children
	      var contentLength = 0;
	      this.children.forEach(function (el) {
	        var add = el.toHTML();
	        contentLength += add.length;
	        html += add;
	      });

	      // closing
	      if (contentLength || !this['void']) {
	        html += '</' + tag + '>';
	      }

	      return html;
	    }
	  }]);

	  return Element;
	})(_Node3['default']);

	exports['default'] = Element;

	// determines if an obj is empty
	function empty(obj) {
	  for (var i in obj) {
	    if (obj.hasOwnProperty(i)) {
	      return false;
	    }
	  }
	  return true;
	}

	// converts a style obj into a css str
	function toCSS(obj) {
	  var css = '';
	  for (var k in obj) {
	    if (css.length) css += ';';
	    css += '' + k + ':' + obj[k];
	  }
	  return css;
	}
	module.exports = exports['default'];



/***/ },
/* 43 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	var _interopRequireWildcard = function (obj) { return obj && obj.__esModule ? obj : { 'default': obj }; };

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	var _voidElements = __webpack_require__(44);

	var _voidElements2 = _interopRequireWildcard(_voidElements);

	var tags = {};

	_voidElements2['default'].forEach(function (el) {
	  tags[el] = 1;
	});

	exports['default'] = tags;
	module.exports = exports['default'];



/***/ },
/* 44 */
/***/ function(module, exports) {

	/**
	 * This file automatically generated from `build.js`.
	 * Do not manually edit.
	 */

	module.exports = [
	  "area",
	  "base",
	  "br",
	  "col",
	  "embed",
	  "hr",
	  "img",
	  "input",
	  "keygen",
	  "link",
	  "menuitem",
	  "meta",
	  "param",
	  "source",
	  "track",
	  "wbr"
	];


/***/ },
/* 45 */
/***/ function(module, exports) {

	/**
	 * Recursive flatten function. Fastest implementation for array flattening.
	 *
	 * @param  {Array}  array
	 * @param  {Array}  result
	 * @param  {Number} depth
	 * @return {Array}
	 */
	var flatten = function (array, result, depth) {
	  depth--;

	  for (var i = 0; i < array.length; i++) {
	    if (depth > -1 && Array.isArray(array[i])) {
	      flatten(array[i], result, depth);
	    } else {
	      result.push(array[i]);
	    }
	  }

	  return result;
	};

	/**
	 * Flatten an array, with the ability to define a depth.
	 *
	 * @param  {Array}  array
	 * @param  {Number} depth
	 * @return {Array}
	 */
	module.exports = function (array, depth) {
	  if (depth < 1) {
	    return Array.prototype.slice.call(array);
	  }

	  return flatten(array, [], depth || Infinity);
	};


/***/ },
/* 46 */
/***/ function(module, exports) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	// parses something like
	// a: b; c: d;
	// into
	// { a: "b", c: "d" }

	exports['default'] = parse;

	// wrapping characters
	var wraps = {
	  '(': ')',
	  '"': '"',
	  '\'': '\''
	};
	function parse(css) {
	  var ret = {};
	  var key = '';
	  var val = undefined;
	  var wrap = undefined;

	  for (var i = 0; i < css.length; i++) {
	    var chr = css[i];

	    if (null == val) {
	      if (':' !== chr) {
	        // accumulate key
	        if (!/\s/.test(chr)) {
	          key += chr;
	        }
	      } else {
	        val = '';
	      }
	    } else {
	      if (null == wrap) {
	        if (wraps.hasOwnProperty(chr)) {
	          wrap = wraps[chr];
	        }
	      } else {
	        if (chr === wrap && '\\' !== css[i - 1]) {
	          wrap = null;
	        }
	      }

	      // accumulate val
	      if (wrap || ';' !== chr) {
	        val += chr;
	      }

	      // if we reached ; or EOF and we are not
	      // inside quoted text
	      if (!wrap && (';' === chr || i + 1 === css.length)) {
	        ret[key] = val.trim();

	        // reset state
	        key = '';
	        val = null;
	      }
	    }
	  }

	  return ret;
	}

	module.exports = exports['default'];



/***/ },
/* 47 */
/***/ function(module, exports) {

	'use strict';

	var _classCallCheck = function (instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError('Cannot call a class as a function'); } };

	var _createClass = (function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ('value' in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; })();

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	var ClassList = (function () {
	  function ClassList() {
	    _classCallCheck(this, ClassList);

	    this.value = [];
	  }

	  _createClass(ClassList, [{
	    key: 'add',
	    value: function add(c) {
	      c = ('' + c).trim();
	      if (c.length && !this.contains(c)) {
	        this.value.push(c);
	        updateLength(this);
	      }
	    }
	  }, {
	    key: 'remove',
	    value: function remove(c) {
	      if (this.contains(c)) {
	        this.value.splice(this.value.indexOf(c), 1);
	        updateLength(this);
	      }
	    }
	  }, {
	    key: 'item',
	    value: function item(i) {
	      return this.value[i];
	    }
	  }, {
	    key: 'toggle',
	    value: function toggle(c) {
	      var force = arguments[1] === undefined ? null : arguments[1];

	      if (null == force) {
	        if (this.contains(c)) {
	          this.remove(c);
	        } else {
	          this.add(c);
	        }
	      } else {
	        this[force ? 'add' : 'remove'](c);
	      }
	    }
	  }, {
	    key: 'contains',
	    value: function contains(c) {
	      return !! ~this.value.indexOf(c);
	    }
	  }, {
	    key: 'toString',
	    value: function toString() {
	      return this.value.join(' ');
	    }
	  }]);

	  return ClassList;
	})();

	exports['default'] = ClassList;

	function updateLength(cl) {
	  cl.length = cl.value.length;
	}
	module.exports = exports['default'];



/***/ },
/* 48 */
/***/ function(module, exports) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	// parses:
	// <a href="#">
	// a href="#" title=woot
	// div.main
	// div.left.red
	// div.left.red class=woot
	// .left.red

	exports['default'] = parse;

	function parse(str) {
	  var pieces = str.replace(/^</, '').replace(/>$/, '').split(/\s+/);

	  var _parseTag = parseTag(pieces.shift());

	  var tag = _parseTag.tag;
	  var classes = _parseTag.classes;
	  var id = _parseTag.id;

	  var attrs = parseAttrs(pieces.join(' '));

	  if (null != id) attrs.id = id;

	  // merge classes
	  if (classes.length || null != attrs['class']) {
	    attrs['class'] = classes.join(' ') + (null == attrs['class'] ? '' : attrs['class']);
	  }

	  return { tag: tag, attrs: attrs };
	}

	function parseTag(str) {
	  var ret = {};
	  var tag = str.match(/^[^\.#]+/);
	  var id = str.match(/#([^\.#]+)/);
	  var classes = str.match(/\.([^\.#]+)/g);

	  // defaults
	  tag = tag ? tag[0] : 'div';
	  id = id ? id[1] : null;
	  classes = classes || [];

	  // remove leading `.`
	  classes = classes.map(function (v) {
	    return v.substr(1);
	  });

	  return { tag: tag, id: id, classes: classes };
	}

	function parseAttrs(str) {
	  var attrs = {};
	  var key = undefined,
	      val = undefined,
	      stop = undefined;

	  for (var i = 0; i < str.length; i++) {
	    var chr = str[i];

	    if (null == val) {
	      // accumulating key
	      if (null == key) key = '';
	      if ('=' == chr) {
	        val = '';
	      } else if (/\s/.test(chr)) {
	        if (key.length) {
	          attrs[key] = true;
	          key = null;
	        }
	      } else {
	        key += chr;
	      }
	    } else {
	      // accumulating value
	      var stopped = undefined;

	      if (!stop) {
	        if (/['"]/.test(chr)) {
	          stop = new RegExp(chr);
	        } else {
	          stop = /\s/;
	          val += chr;
	        }
	      } else {
	        stopped = stop.test(chr);
	        if (!stopped) val += chr;
	      }

	      if (stopped || i + 1 == str.length) {
	        attrs[key] = val;
	        key = val = stop = null;
	      }
	    }
	  }

	  // use `true` for missing values
	  if (null != key) attrs[key] = true;

	  return attrs;
	}
	module.exports = exports['default'];



/***/ },
/* 49 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _toolbar2 = __webpack_require__(50);

	var _toolbar3 = _interopRequireDefault(_toolbar2);

	var _titlebar2 = __webpack_require__(68);

	var _titlebar3 = _interopRequireDefault(_titlebar2);

	var _playShim = __webpack_require__(72);

	var _playShim2 = _interopRequireDefault(_playShim);

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _onAnimationEnd = __webpack_require__(73);

	var _onAnimationEnd2 = _interopRequireDefault(_onAnimationEnd);

	var _videoElement = __webpack_require__(74);

	var _videoElement2 = _interopRequireDefault(_videoElement);

	var _play = __webpack_require__(75);

	var _play2 = _interopRequireDefault(_play);

	var _pause = __webpack_require__(77);

	var _pause2 = _interopRequireDefault(_pause);

	var _spinner = __webpack_require__(57);

	var _spinner2 = _interopRequireDefault(_spinner);

	var iOS = /(iPad|iPhone|iPod)/g.test(navigator.userAgent);
	var safari = /Safari/i.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);
	var android = /android/i.test(navigator.userAgent);

	exports['default'] = function (_ref) {
	  var at = _ref.at;
	  var fs = _ref.fs;
	  var src = _ref.src;
	  var loop = _ref.loop;
	  var width = _ref.width;
	  var height = _ref.height;
	  var volume = _ref.volume;
	  var poster = _ref.poster;
	  var hovered = _ref.hovered;
	  var toolbar = _ref.toolbar;
	  var toolbarShowing = _ref.toolbarShowing;
	  var posterShowing = _ref.posterShowing;
	  var shimShowing = _ref.shimShowing;
	  var playing = _ref.playing;
	  var sharing = _ref.sharing;
	  var spinnerShowing = _ref.spinnerShowing;
	  var ended = _ref.ended;
	  var titlebar = _ref.titlebar;
	  var titlebarShowing = _ref.titlebarShowing;
	  var subActiveURL = _ref.subActiveURL;
	  var subTracks = _ref.subTracks;
	  var subDefaultCode = _ref.subDefaultCode;
	  var togglePlay = _ref.togglePlay;
	  var floatingBars = _ref.floatingBars;
	  var seekDragging = _ref.seekDragging;
	  var seekAt = _ref.seekAt;
	  var card = _ref.card;
	  var hover = _ref.hover;
	  var blur = _ref.blur;
	  var move = _ref.move;
	  var setAt = _ref.setAt;
	  var setLoaded = _ref.setLoaded;
	  var setWaiting = _ref.setWaiting;
	  var setSeeking = _ref.setSeeking;
	  var setPlaying = _ref.setPlaying;
	  var setDuration = _ref.setDuration;
	  var setError = _ref.setError;
	  var videoId = _ref.videoId;
	  var autoplay = _ref.autoplay;
	  var muted = _ref.muted;
	  var changeVolume = _ref.changeVolume;
	  var preload = _ref.preload;
	  var playbackRate = _ref.playbackRate;

	  if (android) {
	    toolbarShowing = false;
	    if (!playing) shimShowing = true;
	  }

	  // never show toolbar nor spinner if showing shim
	  if (shimShowing) {
	    spinnerShowing = false;
	    toolbarShowing = false;
	    titlebarShowing = false;
	  }

	  if (sharing) {
	    toolbarShowing = false;
	  }

	  var seekbarHeight = toolbar.zoomed ? 7 : 2;

	  var videoData = {
	    key: 'video',
	    src: src,
	    onwaiting: function onwaiting() {
	      setWaiting(true);
	    },
	    onloadedmetadata: function onloadedmetadata(e) {
	      setDuration(e.target.duration);
	    },
	    onplaying: function onplaying() {
	      setWaiting(false);
	      setSeeking(false);
	      setPlaying(true);
	    },
	    onseeking: function onseeking() {
	      setSeeking(true);
	    },
	    onseeked: function onseeked() {
	      setWaiting(false);
	      setSeeking(false);
	    },
	    onerror: setError,
	    onpause: function onpause() {
	      return setPlaying(false);
	    },
	    onprogress: function onprogress(ev) {
	      var el = ev.target;
	      if (el.duration) {
	        var buf = el.buffered;
	        // prevent `IndexError` when calling
	        // `end` with negative or zero value
	        if (buf.length > 0) {
	          setLoaded(buf.end(buf.length - 1));
	        }
	      }
	    },
	    ontimeupdate: function ontimeupdate(ev) {
	      var el = ev.target;
	      // for some browsers we have to _defer seek_
	      // and we can safely ignore in-between states
	      // seee: video-element.js `seekTo`
	      if (!el.__willSeekTo && el.duration) {
	        setAt(el.currentTime);
	      }
	    },
	    volume: volume / 100,
	    playing: playing && !ended,
	    playbackRate: playbackRate || 1,
	    width: width,
	    height: height - (!floatingBars ? 28 : 0),
	    style: {
	      background: 'transparent',
	      'max-width': '100%',
	      'max-height': '100%'
	    },
	    subtitle: subActiveURL,
	    subtracks: subTracks,
	    subdefault: subDefaultCode,
	    id: videoId,
	    muted: muted
	  };

	  if (autoplay) videoData.autoplay = '1';
	  if (loop) videoData.loop = true;
	  if (null != seekAt) videoData.currentTime = seekAt;
	  if (android) videoData.onclick = androidPlay;
	  if (!safari) videoData.preload = preload;

	  var stop = function stop(e) {
	    e.stopPropagation();
	    if (toolbar.subsShowing) toolbar.setSubsShowing(false);
	  };

	  var div = (0, _vd2['default'])('.video', {
	    style: {
	      width: width + 'px',
	      height: height + 'px',
	      'max-width': '100%',
	      'max-height': '100%',
	      'background-color': spinnerShowing || fs ? '#000' : 'transparent'
	    },
	    // we don't want to capture a click
	    // that comes from dragging the seekbar
	    // and releasing the mouse on the video
	    onclick: function onclick() {
	      return !seekDragging && togglePlay();
	    },
	    onmouseenter: hover,
	    onmouseleave: blur,
	    onmousemove: move
	  }, (0, _vd2['default'])('.video-title.video-bar', {
	    key: 'titlebar',
	    onclick: stop,
	    classes: { shown: titlebarShowing },
	    style: floatingBars ? {
	      position: 'absolute',
	      top: 0,
	      'z-index': 2
	    } : {}
	  }, (0, _titlebar3['default'])(titlebar), (0, _vd2['default'])('.gradient', {
	    style: {
	      width: width + 'px',
	      height: height + 20 + 'px'
	    }
	  })), shimShowing && (0, _vd2['default'])('.video-shim', {
	    key: 'shim',
	    style: {
	      cursor: 'pointer',
	      position: 'absolute',
	      width: width + 'px',
	      height: height + 'px',
	      'max-width': '100%',
	      'max-height': '100%',
	      'z-index': 1,
	      'pointer-events': android ? 'none' : ''
	    }
	  }, (0, _playShim2['default'])({
	    width: width,
	    height: height,
	    hovered: hovered
	  })), posterShowing && (0, _vd2['default'])('.video-poster', {
	    key: 'poster',
	    style: {
	      'background-color': '#000',
	      'background-image': 'url(' + poster + ')',
	      'background-size': 'cover',
	      'background-position': 'center',
	      position: 'absolute',
	      width: width + 'px',
	      height: height + 'px',
	      'max-width': '100%',
	      'max-height': '100%'
	    }
	  }), (0, _vd2['default'])('.video-waiting', {
	    key: 'waiting',
	    classes: {
	      'shown': spinnerShowing
	    }
	  }, (0, _spinner2['default'])({ size: 50 })), (0, _videoElement2['default'])(videoData), (0, _vd2['default'])('.video-toolbar.video-bar', {
	    key: 'toolbar',
	    onclick: stop,
	    classes: { shown: toolbarShowing },
	    style: floatingBars ? {
	      position: 'absolute',
	      bottom: 0,
	      'z-index': 2
	    } : {
	      'z-index': 2
	    }
	  }, (0, _toolbar3['default'])(toolbar)), 'play' == card && (0, _vd2['default'])('.video-card', { key: 'card', onremove: _onAnimationEnd2['default'] }, (0, _play2['default'])()), 'pause' == card && (0, _vd2['default'])('.video-card', { key: 'card', onremove: _onAnimationEnd2['default'] }, (0, _pause2['default'])()), style());

	  return div;
	};

	var css = undefined;
	function style() {
	  if (css) return css;

	  css = _vd2['default'].style();
	  css.set('key', 'style');

	  css.add('.video', {
	    position: 'relative'
	  });

	  css.add('.video-bar', {
	    opacity: 0,
	    transform: 'translateY(10px)',
	    transition: 'opacity .3s cubic-bezier(0.4, 0, 0.6, 1) .04s, transform .4s cubic-bezier(0.4, 0, 0.6, 1)'
	  });

	  css.add('.video-bar.shown', {
	    opacity: 1,
	    transform: 'translateY(0)'
	  });

	  css.anim('bar-hide', {
	    from: { opacity: 1 },
	    to: { opacity: 0 }
	  });

	  css.add('.video-waiting', {
	    position: 'absolute',
	    left: '50%',
	    top: '50%',
	    'margin-left': '-25px',
	    'margin-top': '-10px',
	    opacity: 0,
	    transition: 'opacity 200ms ease-out'
	  });

	  css.add('.video-waiting.shown', {
	    'animation': 'spinner-appear 200ms ease-out 1',
	    'animation-fill-mode': 'forwards',
	    'animation-delay': '300ms'
	  });

	  css.anim('spinner-appear', {
	    from: { opacity: 0 },
	    to: { opacity: .7 }
	  });

	  css.add('.video-card', {
	    position: 'absolute',
	    width: '1px',
	    height: '1px',
	    top: '50%',
	    left: '50%',
	    'margin-top': '-60px',
	    'margin-left': '-60px',
	    'z-index': '10'
	  });

	  css.add('.gradient', {
	    display: 'block',
	    position: 'absolute',
	    left: '0',
	    bottom: '0',
	    right: '0',
	    top: '-20px',
	    'background-image': 'linear-gradient(rgba(0,0,0,0.24), rgba(0,0,0,0.66))',
	    'background-position': 'bottom',
	    'pointer-events': 'none'
	  });

	  return css;
	}

	function androidPlay(e) {
	  var el = e.target;
	  e.stopPropagation();
	  if (el.paused) {
	    (function () {
	      el.play();
	      if (el.requestFullscreen) {
	        el.requestFullscreen();
	      } else {
	        el.webkitRequestFullscreen();
	      }
	      var pause = function pause() {
	        if (!document.webkitIsFullScreen) {
	          el.pause();
	          document.removeEventListener('webkitfullscreenchange', pause);
	        }
	      };
	      document.addEventListener('webkitfullscreenchange', pause);
	    })();
	  } else {
	    el.pause();
	  }
	}
	module.exports = exports['default'];

/***/ },
/* 50 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = toolbar;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _timeFormat = __webpack_require__(51);

	var _timeFormat2 = _interopRequireDefault(_timeFormat);

	// views

	var _seekbar = __webpack_require__(53);

	var _seekbar2 = _interopRequireDefault(_seekbar);

	var _subsTip = __webpack_require__(54);

	var _subsTip2 = _interopRequireDefault(_subsTip);

	var _playbackRateTipJs = __webpack_require__(55);

	var _playbackRateTipJs2 = _interopRequireDefault(_playbackRateTipJs);

	var _thumbTip = __webpack_require__(56);

	var _thumbTip2 = _interopRequireDefault(_thumbTip);

	// icons

	var _iconsPlay = __webpack_require__(58);

	var _iconsPlay2 = _interopRequireDefault(_iconsPlay);

	var _iconsPause = __webpack_require__(60);

	var _iconsPause2 = _interopRequireDefault(_iconsPause);

	var _iconsEditorExpand = __webpack_require__(61);

	var _iconsEditorExpand2 = _interopRequireDefault(_iconsEditorExpand);

	var _iconsEditorContract = __webpack_require__(62);

	var _iconsEditorContract2 = _interopRequireDefault(_iconsEditorContract);

	var _iconsVolume = __webpack_require__(63);

	var _iconsVolume2 = _interopRequireDefault(_iconsVolume);

	var _iconsReload = __webpack_require__(64);

	var _iconsReload2 = _interopRequireDefault(_iconsReload);

	var _iconsCaptions = __webpack_require__(65);

	var _iconsCaptions2 = _interopRequireDefault(_iconsCaptions);

	var _iconsQualityButton = __webpack_require__(66);

	var _iconsQualityButton2 = _interopRequireDefault(_iconsQualityButton);

	var _iconsPlaybackSpeed = __webpack_require__(67);

	var _iconsPlaybackSpeed2 = _interopRequireDefault(_iconsPlaybackSpeed);

	// toolbar height
	var height = 50;

	function toolbar(_ref) {
	  var _ref$at = _ref.at;
	  var at = _ref$at === undefined ? 0 : _ref$at;
	  var total = _ref.total;
	  var ended = _ref.ended;
	  var playing = _ref.playing;
	  var width = _ref.width;
	  var _ref$loaded = _ref.loaded;
	  var loaded = _ref$loaded === undefined ? 0 : _ref$loaded;
	  var zoomed = _ref.zoomed;
	  var volume = _ref.volume;
	  var volumeShown = _ref.volumeShown;
	  var sub = _ref.sub;
	  var subs = _ref.subs;
	  var subsShowing = _ref.subsShowing;
	  var hd = _ref.hd;
	  var hasHD = _ref.hasHD;
	  var fs = _ref.fs;
	  var thumb = _ref.thumb;
	  var thumbAt = _ref.thumbAt;
	  var hoverVolume = _ref.hoverVolume;
	  var blurVolume = _ref.blurVolume;
	  var setVolume = _ref.setVolume;
	  var volumeChanging = _ref.volumeChanging;
	  var toggleVolume = _ref.toggleVolume;
	  var togglePlay = _ref.togglePlay;
	  var retainHoverVolume = _ref.retainHoverVolume;
	  var setVolumeChanging = _ref.setVolumeChanging;
	  var toggleFullScreen = _ref.toggleFullScreen;
	  var setHD = _ref.setHD;
	  var seek = _ref.seek;
	  var setSeekDragging = _ref.setSeekDragging;
	  var setSubsShowing = _ref.setSubsShowing;
	  var seekHover = _ref.seekHover;
	  var seekBlur = _ref.seekBlur;
	  var toolbarHover = _ref.toolbarHover;
	  var toolbarBlur = _ref.toolbarBlur;
	  var qualityTooltipShown = _ref.qualityTooltipShown;
	  var qualityText = _ref.qualityText;
	  var oppositeQualityText = _ref.oppositeQualityText;
	  var qualityTooltipText = _ref.qualityTooltipText;
	  var playbackSpeedTooltipText = _ref.playbackSpeedTooltipText;
	  var setPlaybackRate = _ref.setPlaybackRate;
	  var playbackRate = _ref.playbackRate;
	  var playbackRateControlsShowing = _ref.playbackRateControlsShowing;
	  var setPlaybackRateControlsShowing = _ref.setPlaybackRateControlsShowing;
	  var enterQualityButton = _ref.enterQualityButton;
	  var leaveQualityButton = _ref.leaveQualityButton;
	  var fullscreenTooltipShown = _ref.fullscreenTooltipShown;
	  var fullscreenTooltipText = _ref.fullscreenTooltipText;
	  var showFullscreenTooltip = _ref.showFullscreenTooltip;
	  var hideFullscreenTooltip = _ref.hideFullscreenTooltip;

	  var state = arguments[0];

	  // if we are displaying a thumb tooltip
	  // or we are paused we assumed zooming
	  if (thumb || !playing) {
	    zoomed = true;
	  }

	  // thumb tip
	  var thTip = undefined;
	  if (null != thumbAt) {
	    // make sure knob position does not
	    // exceed right edge of toolbar
	    // 6 = half the knob
	    var left = undefined;

	    if (at == thumbAt) {
	      left = Math.min(Math.round(thumbAt / total * width) - 6, width - 12);
	    } else {
	      left = Math.min(Math.round(thumbAt / total * width), width);
	    }

	    // ensure we don't go offscreen
	    left = Math.max(0, left);

	    // consider padding in total thumb
	    // width computation
	    var tw = thumb.width + 3 * 2;

	    // calculate thumb left offset
	    var tl = undefined;
	    if (at == thumbAt) {
	      // 6 = half knob width
	      tl = Math.max(0, left - Math.ceil(tw / 2) + 6);
	    } else {
	      tl = Math.max(0, left - Math.ceil(tw / 2));
	    }

	    // calculate if we go offscreen
	    var t = tl + tw;
	    if (t > width) tl -= t - width;

	    // compute tip offset left
	    if (at != thumbAt) {
	      // if we are not positioning the tip
	      // around the knob, we want the most
	      // precision we can get
	      thumb.tipLeft = left - tl;
	    } else {
	      // we consider positioning the tip at
	      // the middle of the knob (6px = half knob)
	      thumb.tipLeft = left - tl + 6;
	    }

	    thTip = (0, _vd2['default'])('.thumb-tip', {
	      style: {
	        transform: 'translateX(' + tl + 'px)'
	      }
	    }, (0, _thumbTip2['default'])(thumb));
	  }

	  // Move active captions language to the top
	  subs && subs.languages.forEach(function (lang, i) {
	    if (lang.code === subs.active) {
	      subs.languages.splice(i, 1);
	      subs.languages.unshift(lang);
	    }
	  });

	  var div = (0, _vd2['default'])('.toolbar', {
	    style: { width: width + 'px' },
	    onmouseenter: toolbarHover,
	    onmouseleave: toolbarBlur
	  }, (0, _vd2['default'])('.controls', (0, _vd2['default'])('.left', (0, _vd2['default'])('button.button', {
	    onclick: togglePlay,
	    'class': playing ? 'pause' : 'play'
	  }, ended ? (0, _iconsReload2['default'])() : playing ? (0, _iconsPause2['default'])() : (0, _iconsPlay2['default'])()), (0, _vd2['default'])('.button.volume', {
	    onmouseenter: hoverVolume,
	    onmouseleave: blurVolume,
	    onmousedown: toggleVolume
	  }, (0, _iconsVolume2['default'])({ level: !volume ? 0 : volume < 40 ? 1 : volume < 70 ? 2 : 3 })),

	  // volume
	  (0, _vd2['default'])('.volume-bar', {
	    onmouseenter: hoverVolume,
	    onmouseleave: blurVolume,
	    onmousedown: volumeDrag(state),
	    classes: { showing: volumeShown }
	  }, (0, _vd2['default'])('.volume-inner', (0, _vd2['default'])('.volume-line'), (0, _vd2['default'])('.volume-level', {
	    style: {
	      width: Math.floor(45 * (volume / 100) + 2) + 'px'
	    }
	  }), (0, _vd2['default'])('.volume-knob', {
	    classes: { changing: volumeChanging },
	    style: {
	      left: Math.floor(45 * (volume / 100)) + 'px'
	    }
	  }))), (0, _vd2['default'])('.at', {
	    onmouseenter: retainHoverVolume,
	    onmouseleave: blurVolume
	  }, (0, _timeFormat2['default'])(at), total && (0, _vd2['default'])('span.total', ' / ', (0, _timeFormat2['default'])(total)))), (0, _vd2['default'])('.right', (0, _iconsPlaybackSpeed2['default'])({
	    playbackSpeedTooltipText: playbackSpeedTooltipText,
	    setPlaybackRate: setPlaybackRate,
	    playbackRate: playbackRate,
	    playbackRateControlsShowing: playbackRateControlsShowing,
	    setPlaybackRateControlsShowing: setPlaybackRateControlsShowing
	  }), (0, _iconsQualityButton2['default'])({ hd: hd, hasHD: hasHD, setHD: setHD, qualityTooltipText: qualityTooltipText, enterQualityButton: enterQualityButton, leaveQualityButton: leaveQualityButton }), hasHD && (0, _vd2['default'])('.tooltip.quality', {
	    classes: { showing: qualityTooltipShown },
	    text: qualityTooltipText
	  }), subs && (0, _vd2['default'])('button.button.text.subs', {
	    classes: { active: subs.active },
	    onclick: function onclick() {
	      return setSubsShowing(!subsShowing);
	    }
	  }, (0, _iconsCaptions2['default'])()), (0, _vd2['default'])('button.button.fs', {
	    onclick: toggleFullScreen,
	    classes: { active: fs },
	    onmouseenter: showFullscreenTooltip,
	    onmouseleave: hideFullscreenTooltip
	  }, (fs ? _iconsEditorContract2['default'] : _iconsEditorExpand2['default'])({ width: 24, height: 24 })), (0, _vd2['default'])('.tooltip.fullscreen', {
	    classes: { showing: fullscreenTooltipShown },
	    text: fullscreenTooltipText
	  }))), (0, _vd2['default'])('.toolbar-seekbar', { style: { bottom: '0' } }, (0, _seekbar2['default'])({
	    width: width,
	    total: total,
	    at: at,
	    loaded: loaded,
	    seek: seek,
	    setSeekDragging: setSeekDragging,
	    seekHover: seekHover,
	    seekBlur: seekBlur,
	    zoomed: zoomed
	  })), subsShowing && (0, _vd2['default'])('.video-subs', { onclick: stop }, (0, _subsTip2['default'])(subs)), playbackRateControlsShowing && (0, _vd2['default'])('.playback-rate-controls', {
	    onmouseleave: function onmouseleave() {
	      if (playbackRateControlsShowing) {
	        setPlaybackRateControlsShowing(false);
	      }
	    }
	  }, (0, _playbackRateTipJs2['default'])({ active: playbackRateControlsShowing, setActive: setPlaybackRateControlsShowing, playbackRate: playbackRate, setPlaybackRate: setPlaybackRate })), thTip, style());

	  return div;
	}

	function stop(e) {
	  e.stopPropagation();
	}

	function volumeDrag(_ref2) {
	  var setVolume = _ref2.setVolume;
	  var setVolumeChanging = _ref2.setVolumeChanging;

	  if (!setVolume) return;
	  return function (e) {
	    var el = e.target;
	    var rect = el.getBoundingClientRect();
	    var calc = function calc(ev) {
	      var click = ev.clientX - rect.left;
	      var vol = Math.round(click / 50 * 100);
	      vol = Math.max(0, vol);
	      vol = Math.min(100, vol);
	      setVolume(vol);
	    };

	    calc(e);
	    setVolumeChanging(true);

	    var move = function move(ev) {
	      return calc(ev);
	    };
	    var up = function up() {
	      document.removeEventListener('mouseup', up, true);
	      document.removeEventListener('mousemove', move, true);
	      setVolumeChanging(false);
	    };

	    document.addEventListener('mouseup', up, true);
	    document.addEventListener('mousemove', move, true);
	  };
	}

	// css
	var safari = /Safari/.test(navigator.userAgent);
	var flex = safari ? '-webkit-flex' : /MSIE 10/.test(navigator.userAgent) ? '-ms-flexbox' : 'flex';

	var css = undefined;

	function style() {
	  if (css) return css;

	  css = _vd2['default'].style();

	  css.add('.toolbar', {
	    'position': 'relative',
	    'color': '#fff',
	    'height': height + 'px',
	    'font-size': '10px',
	    'user-select': 'none'
	  });

	  css.add('.toolbar-seekbar', {
	    position: 'absolute'
	  });

	  css.add('.button', {
	    'cursor': 'pointer'
	  });

	  css.add('.controls', {
	    'display': flex
	  });

	  css.add('.left, .right', {
	    flex: 1,
	    height: '24px',
	    'display': flex
	  });

	  css.add('.button', {
	    'height': '24px',
	    'margin': '0 8px',
	    'display': flex,
	    'padding': '0'
	  });

	  css.add('button.button', {
	    'background-color': 'transparent',
	    'border': 'none'
	  });

	  css.add('button.button:focus', {
	    'outline': 'none'
	  });

	  // first and last get extra padding
	  css.add('.play, .pause', {
	    'padding-left': '8px'
	  });

	  css.add('.fs', {
	    'padding-right': '8px'
	  });

	  css.add('.left', {
	    'flex-grow': '3'
	  });

	  css.add('.right', {
	    'flex-grow': '1',
	    'justify-content': 'flex-end'
	  });

	  css.add('.thumb-tip', {
	    'position': 'absolute',
	    'bottom': '24px',
	    'z-index': '30',
	    'pointer-events': 'none'
	  });

	  css.add('.button.text', {
	    'color': '#fff',
	    'font-weight': '400',
	    'letter-spacing': '-0.5px'
	  });

	  css.add('.button.text.active', {
	    'color': '#fff'
	  });

	  css.add('.button svg', {
	    filter: 'drop-shadow(1px 1px 1px rgba(0, 0, 0, .1))'
	  });

	  css.add('.button.fs svg path', {
	    'fill': '#fff'
	  });

	  css.add('.button.fs.active svg path', {
	    'fill': '#fff'
	  });

	  css.add('.at', {
	    'line-height': '24px',
	    'font-size': '13px',
	    'cursor': 'default'
	  });

	  css.add('.volume', {
	    'padding-left': '2px',
	    'padding-right': '12px',
	    'margin-right': '0'
	  });

	  css.add('.volume-bar', {
	    'width': '0',
	    'height': height + 'px',
	    'transition': 'width .2s cubic-bezier(0.0,0.0,0.2,1), margin .2s cubic-bezier(0.0,0.0,0.2,1)',
	    'position': 'relative',
	    'overflow': 'hidden'
	  });

	  css.add('.volume:hover + .volume-bar, .volume:focus + .volume-bar, .volume-bar.showing, .volume-bar:hover, .volume-bar:focus', {
	    'width': '60px',
	    'cursor': 'pointer',
	    'transition': 'width .2s cubic-bezier(0.4,0.0,1,1), margin .2s cubic-bezier(0.4,0.0,1,1)',
	    'margin-right': '12px'
	  });

	  css.add('.volume-inner', {
	    'padding-right': '10px',
	    'width': '60px',
	    'position': 'relative'
	  });

	  css.add('.volume-line', {
	    height: '4px',
	    width: '50px',
	    position: 'absolute',
	    top: '10px',
	    background: 'rgba(26,26,26,1)',
	    'border-radius': '4px'
	  });

	  css.add('.volume-level', {
	    height: '4px',
	    position: 'absolute',
	    top: '10px',
	    background: 'rgb(255,255,255)',
	    'border-radius': '4px 0 0 4px'
	  });

	  css.add('.volume-knob', {
	    position: 'absolute',
	    height: '8px',
	    width: '8px',
	    'border-radius': '50%',
	    top: '8px',
	    background: 'rgba(255,255,255,1)',
	    transition: 'background 200ms ease-in'
	  });

	  css.add('.volume-knob.changing', {
	    background: 'rgba(255,255,255,1)'
	  });

	  css.add('.hd', {
	    opacity: '0.4'
	  });

	  css.add('.hd.active', {
	    opacity: '1'
	  });

	  css.add('.video-subs', {
	    'position': 'absolute',
	    'right': '12px',
	    'padding-bottom': '10px',
	    'z-index': '30',
	    'opacity': 0,
	    'bottom': height + 'px',
	    'animation': 'appear 150ms ease-out',
	    'animation-fill-mode': 'both'
	  });

	  css.add('.playback-rate-controls', {
	    'position': 'absolute',
	    'right': '12px',
	    'padding-bottom': '0',
	    'z-index': '30',
	    'opacity': 0,
	    'bottom': height + 24 + 'px',
	    'animation': 'appear 150ms ease-out',
	    'animation-fill-mode': 'both'
	  });

	  css.add('.playback-rate-text', {
	    'border-bottom': '1px solid transparent',
	    color: 'white',
	    'font-size': '13px',
	    'font-weight': '500',
	    'line-height': '24px',
	    height: '24px',
	    width: '24px'
	  });

	  css.add('.playback-rate-text.speeded', {
	    'border-color': '#fff'
	  });

	  css.add('.screen-reader-text', {
	    display: 'none'
	  });

	  css.add('.tooltip', {
	    display: 'none'
	  });

	  css.add('.tooltip.showing', {
	    display: 'block',
	    position: 'absolute',
	    right: '8px',
	    bottom: '52px',
	    'background-color': 'rgb(24,24,24)',
	    padding: '5px 7px',
	    color: '#fff',
	    'z-index': 10,
	    'animation': 'appear 150ms ease-out',
	    'animation-fill-mode': 'both'
	  });

	  css.add('.tooltip', {
	    'background-color': 'rgb(24,24,24)',
	    color: '#fff',
	    'border-radius': '2px',
	    'font-size': '11px'
	  });

	  css.anim('appear', {
	    from: {
	      'transform': 'translateY(0)',
	      'opacity': 0
	    },
	    to: {
	      'transform': 'translateY(-5px)',
	      'opacity': 1
	    }
	  });

	  return css;
	}
	module.exports = exports['default'];

/***/ },
/* 51 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = format;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _timecodeutils = __webpack_require__(52);

	var _timecodeutils2 = _interopRequireDefault(_timecodeutils);

	function format(n) {
	  var s = Math.round(n * 100) / 100;
	  var fmt = _timecodeutils2['default'].secondsToTC(s);

	  // trim leading 00:
	  fmt = fmt.replace(/^00:/, '');

	  // trim leading 0
	  fmt = fmt.replace(/^0(\d)/, '$1');

	  return fmt;
	}

	module.exports = exports['default'];

/***/ },
/* 52 */
/***/ function(module, exports) {

	// Generated by CoffeeScript 1.6.3
	var TimecodeUtils;

	TimecodeUtils = (function() {
	  function TimecodeUtils() {}

	  TimecodeUtils._pad = function(i) {
	    if (i < 10) {
	      return "0" + i;
	    } else {
	      return i;
	    }
	  };

	  TimecodeUtils.secondsToTC = function(seconds) {
	    var hours, mins, secs;
	    if (seconds == null) {
	      return void 0;
	    }
	    if (seconds === "") {
	      return void 0;
	    }
	    if (seconds >= 0) {
	      hours = this._pad(parseInt(seconds / (60 * 60), 10));
	      seconds -= hours * 60 * 60;
	      mins = this._pad(parseInt(seconds / 60, 10));
	      secs = this._pad(parseInt(seconds % 60, 10));
	      return "" + hours + ":" + mins + ":" + secs;
	    } else {
	      return void 0;
	    }
	  };

	  TimecodeUtils.TCToSeconds = function(tc) {
	    var hours, matches, mins, secs, tcregex;
	    tcregex = /^(?:(?:([01]?\d|2[0-3]):)?([0-5]?\d):)?([0-5]?\d)$/;
	    if (typeof tc !== "string") {
	      return void 0;
	    }
	    matches = tc.match(tcregex);
	    if (matches != null) {
	      hours = parseInt(matches[1], 10);
	      mins = parseInt(matches[2], 10);
	      secs = parseInt(matches[3], 10);
	      return (hours * 60 * 60) + (mins * 60) + secs;
	    } else {
	      return void 0;
	    }
	  };

	  return TimecodeUtils;

	})();

	module.exports = TimecodeUtils;


/***/ },
/* 53 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = seekbar;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	function seekbar(_ref) {
	  var at = _ref.at;
	  var seek = _ref.seek;
	  var total = _ref.total;
	  var width = _ref.width;
	  var loaded = _ref.loaded;
	  var zoomed = _ref.zoomed;
	  var seekHover = _ref.seekHover;
	  var seekBlur = _ref.seekBlur;
	  var setSeekDragging = _ref.setSeekDragging;

	  // make sure knob position does not
	  // exceed right edge of toolbar
	  // 6 = half the knob
	  var left = Math.max(0, Math.min(Math.round(at / total * width) - 6, width - 12));

	  return (0, _vd2['default'])('.seekbar', {
	    classes: { zoomed: zoomed },
	    onmousedown: drag({ width: width, total: total, seek: seek, setSeekDragging: setSeekDragging }),
	    onmouseenter: hover({ width: width, total: total, seekHover: seekHover, seekBlur: seekBlur }),
	    style: { width: width + 'px' }
	  }, (0, _vd2['default'])('.wrap', (0, _vd2['default'])('.knob', { style: { left: left + 'px' } }, (0, _vd2['default'])('div', (0, _vd2['default'])('div'))), (0, _vd2['default'])('.played.bar', {
	    style: {
	      width: Math.round(at / total * 100) + '%'
	    }
	  }), (0, _vd2['default'])('.loaded.bar', {
	    style: {
	      width: Math.round(loaded / total * 100) + '%'
	    }
	  })), style());
	}

	function hover(_ref2) {
	  var width = _ref2.width;
	  var total = _ref2.total;
	  var seekHover = _ref2.seekHover;
	  var seekBlur = _ref2.seekBlur;

	  return function (e) {
	    var el = e.target;
	    var rect = el.getBoundingClientRect();
	    var leave = function leave() {
	      seekBlur();
	      el.removeEventListener('mouseleave', leave, true);
	      el.removeEventListener('mousemove', move, true);
	    };

	    var move = function move(ev) {
	      var p = (ev.clientX - rect.left) / width;
	      var to = Math.max(0, Math.min(Math.round(p * total), total));
	      seekHover(to);
	    };

	    el.addEventListener('mouseleave', leave, true);
	    el.addEventListener('mousemove', move, true);
	  };
	}

	function drag(_ref3) {
	  var width = _ref3.width;
	  var total = _ref3.total;
	  var seek = _ref3.seek;
	  var setSeekDragging = _ref3.setSeekDragging;

	  return function (e) {
	    var el = e.target;
	    var rect = el.getBoundingClientRect();

	    var calc = function calc(ev) {
	      var p = (ev.clientX - rect.left) / width;
	      var to = Math.max(0, Math.min(Math.round(p * total), total));
	      seek(to);
	    };

	    var dragging = false;
	    calc(e);

	    // this makes sure a selection on the page doesn't
	    // get accidentally dragged alongside the knob
	    try {
	      window.getSelection().removeAllRanges();
	    } catch (e) {}

	    var move = function move(ev) {
	      if (!dragging) setSeekDragging(true);
	      calc(ev);
	      dragging = true;
	    };
	    var up = function up(ev) {
	      document.removeEventListener('mouseup', up, true);
	      document.removeEventListener('mousemove', move, true);
	      setSeekDragging(false);
	    };

	    document.addEventListener('mouseup', up, true);
	    document.addEventListener('mousemove', move, true);
	  };
	}

	var css = undefined;

	function style() {
	  if (css) return css;

	  css = _vd2['default'].style();

	  css.add('.seekbar', {
	    height: '24px',
	    cursor: 'pointer'
	  });

	  css.add('.wrap', {
	    position: 'absolute',
	    left: 0,
	    right: 0,
	    bottom: 0,
	    background: 'rgba(255,255,255,1)',
	    transition: '.2s cubic-bezier(0.0,0.0,0.2,1)',
	    'pointer-events': 'none'
	  });

	  css.add('.bar', {
	    bottom: 0,
	    height: '100%',
	    position: 'absolute'
	  });

	  css.add('.seekbar.zoomed .wrap', {
	    height: '8px'
	  });

	  css.add('.seekbar.zoomed:hover .wrap', {
	    height: '18px'
	  });

	  css.add('.played', {
	    background: 'rgb(26, 26, 26)',
	    'z-index': 10,
	    'pointer-events': 'none'
	  });

	  css.add('.loaded', {
	    background: '#d9d9d9'
	  });

	  return css;
	}
	module.exports = exports['default'];

/***/ },
/* 54 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = subTip;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	function subTip(_ref) {
	  var languages = _ref.languages;
	  var active = _ref.active;
	  var setSub = _ref.setSub;

	  var div = (0, _vd2['default'])('.subs-tip', (0, _vd2['default'])('.subs-title', 'Subtitles'), (0, _vd2['default'])('.subs-langs', languages.map(function (sub) {
	    return (0, _vd2['default'])('.sub', {
	      classes: { active: active == sub.code },
	      onclick: function onclick() {
	        // if clicking the currently selected sub
	        // turn off subs completely
	        setSub(active == sub.code ? null : sub.code);
	      }
	    }, active == sub.code && (0, _vd2['default'])('span.remove', '×'), (0, _vd2['default'])('span.name', sub.name));
	  })), style());

	  return div;
	}

	var css = undefined;

	function style() {
	  if (css) return css;

	  css = _vd2['default'].style();

	  css.add('.subs-off', {
	    float: 'right',
	    padding: '4px 8px',
	    'font-size': '11px',
	    color: 'white',
	    cursor: 'pointer'
	  });

	  css.add('.subs-off:hover, .subs-off:focus', {});

	  css.add('.subs-tip', {
	    'background': 'rgba(24, 24, 24,1)',
	    'border-radius': '2px',
	    'width': '130px',
	    'position': 'relative',
	    'color': '#fff',
	    'font-size': '12px',
	    'padding': '8px'
	  });

	  css.add('.subs-langs', {
	    'max-height': '90px',
	    'overflow-y': 'scroll'
	  });

	  css.add('.subs-title', {
	    'padding': '0 2px',
	    'font-size': '11px',
	    'margin-bottom': '8px'
	  });

	  css.add('.sub', {
	    'padding': '0 10px',
	    'height': '26px',
	    'line-height': '27px',
	    'vertical-align': 'middle',
	    'cursor': 'pointer',
	    'font-size': '11px',
	    position: 'relative'
	  });

	  css.add('.sub.active', {
	    'background-color': 'white',
	    'border-radius': '2px',
	    color: 'black'
	  });

	  css.add('.sub.active:hover, .sub.active:focus, .sub.active:hover span', {
	    color: '#000'
	  });

	  css.add('.sub:hover span, .sub:focus span', {
	    color: 'rgba(255,255,255,0.6)'
	  });

	  css.add('.sub .name', {
	    display: 'inline-block',
	    'text-overflow': 'ellipsis',
	    overflow: 'hidden',
	    'white-space': 'nowrap',
	    'vertical-align': 'top'
	  });

	  css.add('.sub .remove', {
	    position: 'absolute',
	    right: '10px',
	    bottom: '1px'
	  });

	  return css;
	}
	module.exports = exports['default'];

/***/ },
/* 55 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = playbackRateTip;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var rates = [0.5, 1, 1.5, 2];

	function playbackRateTip(_ref) {
	  var active = _ref.active;
	  var setActive = _ref.setActive;
	  var setPlaybackRate = _ref.setPlaybackRate;
	  var playbackRate = _ref.playbackRate;

	  var div = (0, _vd2['default'])('.rates-tip', (0, _vd2['default'])('.rates-title', 'Speed'), (0, _vd2['default'])('.rates-items', rates.map(function (rate) {
	    var rateActive = playbackRate === rate;
	    return (0, _vd2['default'])('.rate', {
	      classes: { active: rateActive },
	      onclick: function onclick() {
	        setPlaybackRate(rate);
	        setActive(false);
	      }
	    }, (0, _vd2['default'])('span.code', rate.toString()));
	  })), style());

	  return div;
	}

	var css = undefined;

	function style() {
	  if (css) return css;

	  css = _vd2['default'].style();

	  css.add('.rates-tip', {
	    'background': 'rgb(24, 24, 24)',
	    'border-radius': '2px',
	    'width': '60px',
	    'position': 'relative',
	    'color': '#fff',
	    'font-size': '12px',
	    'margin-bottom': '0px', // size of tip
	    'padding-bottom': '0px'
	  });

	  css.add('.rates-items', {
	    'max-height': '155px',
	    padding: '4px',
	    'overflow-y': 'hidden',
	    'text-align': 'center'
	  });

	  css.add('.rates-title', {
	    'padding': '10px 10px 5px',
	    'text-transform': 'uppercase',
	    'font-size': '10px',
	    'display': 'none'
	  });

	  css.add('.rate', {
	    'padding': '0',
	    'height': '26px',
	    'line-height': '27px',
	    'vertical-align': 'middle',
	    'cursor': 'pointer',
	    'font-size': '12px',
	    position: 'relative',
	    'font-weight': '300',
	    margin: '0',
	    'border-radius': '2px'
	  });

	  css.add('.rate.active', {
	    'background-color': 'white',
	    'color': '#000'
	  });

	  css.add('.rate.active:hover, .rate.active:focus', {
	    'background-color': '#eee',
	    'text-decoration': 'line-through'
	  });

	  css.add('.rate:hover span, .rate:focus span', {});

	  css.add('.rate .code', {
	    'text-transform': 'uppercase',
	    'display': 'inline-block'
	  });

	  return css;
	}
	module.exports = exports['default'];

/***/ },
/* 56 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = tip;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _spinner = __webpack_require__(57);

	var _spinner2 = _interopRequireDefault(_spinner);

	var _timeFormat = __webpack_require__(51);

	var _timeFormat2 = _interopRequireDefault(_timeFormat);

	var PADDING = 2;

	function tip(_ref) {
	  var at = _ref.at;
	  var

	  /* size of the actual thumb */
	  width = _ref.width;
	  var height = _ref.height;
	  var tipLeft = _ref.tipLeft;
	  var

	  /* waiting state */
	  waiting = _ref.waiting;
	  var

	  /* image params */
	  url = _ref.url;
	  var rows = _ref.rows;
	  var cols = _ref.cols;
	  var index = _ref.index;

	  // the supplied width and height are of
	  // the image, and not the container
	  var totalWidth = width + PADDING * 2;
	  var totalHeight = height + PADDING * 2;

	  // markup
	  var box = (0, _vd2['default'])('.box', {
	    style: {
	      height: totalHeight + 'px'
	    }
	  });

	  if (at) {
	    box.add((0, _vd2['default'])('.thumb-at', (0, _vd2['default'])('span', (0, _timeFormat2['default'])(at))));
	  }

	  var div = (0, _vd2['default'])('.tip', {
	    style: {
	      width: totalWidth + 'px',
	      // consider tip height (5)
	      height: totalHeight + 5 + 'px',
	      position: 'relative'
	    }
	  }, box, style());

	  // states
	  if (waiting) {
	    var tw = 40;
	    box.add((0, _vd2['default'])('.tip-spinner', {
	      key: 'spinner',
	      style: {
	        width: tw + 'px',
	        margin: 'auto',
	        'margin-top': (height + PADDING * 2) / 2 - 18 + 'px'
	      }
	    }, (0, _spinner2['default'])({ size: tw })));
	  } else if (url) {
	    // offsets
	    var left = index % cols * width;
	    var _top = Math.floor(index / rows) * height;

	    box.add((0, _vd2['default'])('.tip-image', {
	      key: 'image',
	      style: {
	        width: width + 'px',
	        height: height + 'px',
	        'background-size': width * cols + 'px ' + height * rows + 'px',
	        'background-image': 'url(' + url + ')',
	        'background-position': '-' + left + 'px -' + _top + 'px'
	      }
	    }));
	  }

	  return div;
	}

	var css = undefined;

	function style() {
	  if (css) return css;

	  css = _vd2['default'].style();

	  css.add('.tip-spinner', {
	    'animation': 'spinner 200ms ease-out 1',
	    'animation-fill-mode': 'forwards',
	    'animation-delay': '300ms',
	    opacity: 0
	  });

	  css.add('.box', {
	    overflow: 'hidden',
	    background: 'rgba(0,0,0,1)',
	    'border-radius': '2px'
	  });

	  css.add('.thumb-at', {
	    color: '#fff',
	    position: 'absolute',
	    bottom: '10px',
	    right: '0px'
	  });

	  css.add('.thumb-at span', {
	    background: 'black',
	    'border-radius': '2px 0 0 0',
	    padding: '4px 12px',
	    'font-size': '12px'
	  });

	  css.add('.tip-image', {
	    overflow: 'hidden',
	    margin: '2px 0 0 2px',
	    'background-repeat': 'no-repeat'
	  });

	  css.anim('spinner', {
	    from: {
	      opacity: 0
	    },
	    to: {
	      opacity: 1
	    }
	  });

	  return css;
	}
	module.exports = exports['default'];

/***/ },
/* 57 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = spinner;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _vd3 = _interopRequireDefault(_vd);

	function spinner(data) {
	  data = data || {};

	  var size = data.size || 70;
	  var bs = {
	    style: {
	      width: size + 'px',
	      height: size + 'px'
	    }
	  };

	  var vector = (0, _vd3['default'])('svg', {
	    version: '1.1',
	    xmlns: 'http://www.w3.org/2000/svg',
	    width: size + 'px',
	    height: size + 'px',
	    viewBox: '0 0 50 50'
	  }, (0, _vd3['default'])('path', {
	    fill: 'white',
	    d: 'M25.251,6.461c-10.318,0-18.683,8.365-18.683,18.683h4.068c0-8.071,6.543-14.615,14.615-14.615V6.461z'
	  }));

	  // markup
	  var div = (0, _vd2['default'])('.spinner', { style: { width: size + 'px' } }, vector, style());

	  return div;
	}

	var css = undefined;

	function style() {
	  if (css) return css;

	  css = _vd2['default'].style();

	  // style
	  css.add('.spinner', {
	    'text-align': 'center'
	  });

	  css.add('.spinner svg', {
	    'animation': 'rotate linear 0.75s infinite'
	  });

	  // bounce animation
	  css.anim('rotate', {
	    '0%': {
	      'transform': 'rotate(0deg)'
	    },
	    '100%': {
	      'transform': 'rotate(360deg)'
	    }
	  });

	  return css;
	}
	module.exports = exports['default'];

/***/ },
/* 58 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = play;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _screenReaderTextStyle = __webpack_require__(59);

	var _screenReaderTextStyle2 = _interopRequireDefault(_screenReaderTextStyle);

	function play() {
	  var _ref = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var _ref$color = _ref.color;
	  var color = _ref$color === undefined ? '#ffffff' : _ref$color;
	  var _ref$width = _ref.width;
	  var width = _ref$width === undefined ? 24 : _ref$width;
	  var _ref$height = _ref.height;
	  var height = _ref$height === undefined ? 24 : _ref$height;

	  return (0, _vd2['default'])('svg', {
	    version: '1.1',
	    xmlns: 'http://www.w3.org/2000/svg',
	    width: width,
	    height: height,
	    viewBox: '0 0 24 24'
	  }, (0, _vd2['default'])('title.screen-reader-text', {
	    text: 'Play Video'
	  }), (0, _vd2['default'])('path', {
	    fill: color,
	    d: 'M6.25725 2.57125C6.10278 2.47857 5.9104 2.47615 5.75365 2.5649C5.5969 2.65365 5.5 2.81986 5.5 3V21C5.5 21.1801 5.5969 21.3463 5.75365 21.4351C5.9104 21.5239 6.10278 21.5214 6.25725 21.4287L21.2572 12.4287C21.4079 12.3384 21.5 12.1756 21.5 12C21.5 11.8244 21.4079 11.6616 21.2572 11.5713L6.25725 2.57125Z',
	    'fill-rule': 'evenodd',
	    'clip-rule': 'evenodd'
	  }), (0, _screenReaderTextStyle2['default'])());
	}

	module.exports = exports['default'];

/***/ },
/* 59 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = screen_reader_text_style;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	function screen_reader_text_style() {
	  if (css) return css;

	  var css = _vd2['default'].style();

	  css.add('.screen-reader-text', {
	    clip: 'rect(1px, 1px, 1px, 1px)',
	    position: 'absolute !important',
	    height: '1px',
	    width: '1px',
	    overflow: 'hidden'
	  });

	  return css;
	}

	module.exports = exports['default'];

/***/ },
/* 60 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = pause;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _screenReaderTextStyle = __webpack_require__(59);

	var _screenReaderTextStyle2 = _interopRequireDefault(_screenReaderTextStyle);

	function pause() {
	  var _ref = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var _ref$color = _ref.color;
	  var color = _ref$color === undefined ? '#ffffff' : _ref$color;
	  var _ref$width = _ref.width;
	  var width = _ref$width === undefined ? 24 : _ref$width;
	  var _ref$height = _ref.height;
	  var height = _ref$height === undefined ? 24 : _ref$height;

	  return (0, _vd2['default'])('svg', {
	    version: '1.1',
	    xmlns: 'http://www.w3.org/2000/svg',
	    width: width,
	    height: height,
	    viewBox: '0 0 24 24'
	  }, (0, _vd2['default'])('title.screen-reader-text', {
	    text: 'Pause Video'
	  }), (0, _vd2['default'])('path', {
	    fill: color,
	    d: 'M4 20C4 20.5523 4.44772 21 5 21H9C9.55229 21 10 20.5523 10 20L10 4C10 3.44772 9.55228 3 9 3H5C4.44771 3 4 3.44772 4 4V20Z M14 20C14 20.5523 14.4477 21 15 21H19C19.5523 21 20 20.5523 20 20V4C20 3.44772 19.5523 3 19 3H15C14.4477 3 14 3.44772 14 4L14 20Z'
	  }), (0, _screenReaderTextStyle2['default'])());
	}

	module.exports = exports['default'];

/***/ },
/* 61 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = editorExpand;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _screenReaderTextStyle = __webpack_require__(59);

	var _screenReaderTextStyle2 = _interopRequireDefault(_screenReaderTextStyle);

	function editorExpand() {
	  var _ref = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var _ref$color = _ref.color;
	  var color = _ref$color === undefined ? '#ffffff' : _ref$color;
	  var _ref$width = _ref.width;
	  var width = _ref$width === undefined ? 24 : _ref$width;
	  var _ref$height = _ref.height;
	  var height = _ref$height === undefined ? 24 : _ref$height;

	  return (0, _vd2['default'])('svg', {
	    version: '1.1',
	    xmlns: 'http://www.w3.org/2000/svg',
	    width: width,
	    height: height,
	    viewBox: '0 0 24 24'
	  }, (0, _vd2['default'])('title.screen-reader-text', {
	    text: 'Enter Full Screen'
	  }), (0, _vd2['default'])('path', {
	    fill: color,
	    'fill-rule': 'evenodd',
	    'clip-rule': 'evenodd',
	    d: 'M3.5 5.75C3.5 5.05964 4.05964 4.5 4.75 4.5H6.86047V3H4.75C3.23122 3 2 4.23122 2 5.75V7.87378H3.5V5.75Z M20.4971 18.2451C20.4971 18.9355 19.9375 19.4951 19.2471 19.4951H17.1366V20.9951H19.2471C20.7659 20.9951 21.9971 19.7639 21.9971 18.2451V16.1213H20.4971V18.2451Z M20.4971 5.75C20.4971 5.05964 19.9375 4.5 19.2471 4.5L17.1366 4.5V3H19.2471C20.7659 3 21.9971 4.23122 21.9971 5.75V7.87378H20.4971V5.75Z M4.75 19.4951C4.05964 19.4951 3.5 18.9355 3.5 18.2451L3.5 16.1213H2V18.2451C2 19.7639 3.23122 20.9951 4.75 20.9951H6.86047V19.4951H4.75Z'
	  }), (0, _screenReaderTextStyle2['default'])());
	}

	module.exports = exports['default'];

/***/ },
/* 62 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = editorContract;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _screenReaderTextStyle = __webpack_require__(59);

	var _screenReaderTextStyle2 = _interopRequireDefault(_screenReaderTextStyle);

	function editorContract() {
	  var _ref = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var _ref$color = _ref.color;
	  var color = _ref$color === undefined ? '#ffffff' : _ref$color;
	  var _ref$width = _ref.width;
	  var width = _ref$width === undefined ? 24 : _ref$width;
	  var _ref$height = _ref.height;
	  var height = _ref$height === undefined ? 24 : _ref$height;

	  return (0, _vd2['default'])('svg', {
	    version: '1.1',
	    xmlns: 'http://www.w3.org/2000/svg',
	    width: width,
	    height: height,
	    viewBox: '0 0 24 24'
	  }, (0, _vd2['default'])('title.screen-reader-text', {
	    text: 'Exit Full Screen'
	  }), (0, _vd2['default'])('path', {
	    fill: color,
	    'fill-rule': 'evenodd',
	    'clip-rule': 'evenodd',
	    d: 'M7.03571 3L7.03572 6C7.03572 7.20774 6.0944 8.25 4.85714 8.25L2 8.25V6.75L4.85714 6.75C5.19785 6.75 5.53572 6.44912 5.53572 6L5.53571 3H7.03571ZM18.4643 3V6C18.4643 6.44912 18.8022 6.75 19.1429 6.75H22V8.25H19.1429C17.9056 8.25 16.9643 7.20774 16.9643 6V3H18.4643ZM4.85714 17.25H2V15.75H4.85714C6.0944 15.75 7.03571 16.7923 7.03571 18L7.03571 21H5.53571L5.53571 18C5.53571 17.5509 5.19785 17.25 4.85714 17.25ZM16.9643 18C16.9643 16.7923 17.9056 15.75 19.1429 15.75H22V17.25H19.1429C18.8022 17.25 18.4643 17.5509 18.4643 18V21H16.9643V18Z'
	  }), (0, _screenReaderTextStyle2['default'])());
	}

	module.exports = exports['default'];

/***/ },
/* 63 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = volumeOn;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _screenReaderTextStyle = __webpack_require__(59);

	var _screenReaderTextStyle2 = _interopRequireDefault(_screenReaderTextStyle);

	function volumeOn() {
	  var _ref = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var _ref$color = _ref.color;
	  var color = _ref$color === undefined ? '#ffffff' : _ref$color;
	  var _ref$level = _ref.level;
	  var level = _ref$level === undefined ? 0 : _ref$level;
	  var _ref$width = _ref.width;
	  var width = _ref$width === undefined ? 24 : _ref$width;
	  var _ref$height = _ref.height;
	  var height = _ref$height === undefined ? 24 : _ref$height;

	  var path = 'M3.25 12C3.25 11.5858 3.58579 11.25 4 11.25H20C20.4142 11.25 20.75 11.5858 20.75 12C20.75 12.4142 20.4142 12.75 20 12.75H4C3.58579 12.75 3.25 12.4142 3.25 12Z';
	  if (level > 2) {
	    path = 'M13.6001 4.97682C13.43 4.89274 13.2298 4.89575 13.0623 4.98491C12.8701 5.08722 12.75 5.2872 12.75 5.50493V18.3787C12.75 19.1441 12.3415 19.8513 11.6784 20.2337L11.6529 20.2484L11.285 19.6106L11.6528 20.2484C10.9849 20.6336 10.1592 20.6201 9.50418 20.2133C8.8896 19.8317 8.51583 19.1596 8.51583 18.4362V8.82456C8.51583 8.64461 8.43878 8.47327 8.30417 8.35385C8.07842 8.15358 7.74228 8.14177 7.50304 8.32571L7.4781 8.34489C7.30479 8.47814 7.19852 8.69625 7.20239 8.93624C7.21201 9.53296 7.21183 10.2803 7.20772 10.9906C7.19786 12.6994 5.88621 14.4266 3.96074 14.3256C3.54709 14.3039 3.22935 13.951 3.25103 13.5374C3.27272 13.1237 3.62562 12.806 4.03927 12.8277C4.89904 12.8727 5.70151 12.0621 5.70775 10.9819C5.71183 10.2749 5.71193 9.54054 5.70258 8.96043C5.69141 8.26777 5.99765 7.59103 6.56381 7.15574L6.58875 7.13656C7.39829 6.51414 8.53573 6.55409 9.29962 7.23176C9.75513 7.63586 10.0158 8.21564 10.0158 8.82456V18.4362C10.0158 18.6409 10.1216 18.8311 10.2955 18.9391C10.4809 19.0542 10.7145 19.058 10.9035 18.949C10.9035 18.949 10.9035 18.949 10.9035 18.949L10.9291 18.9343L10.9291 18.9343C11.1277 18.8198 11.25 18.608 11.25 18.3787V5.50493C11.25 4.73279 11.6759 4.02361 12.3575 3.66081C12.9515 3.34461 13.6615 3.33393 14.2648 3.63211L14.2901 3.64462C15.0213 4.00605 15.4842 4.7511 15.4842 5.56679V15.333C15.4842 15.5729 15.6352 15.7867 15.8612 15.8669C15.9837 15.9104 16.1175 15.9104 16.2401 15.8669C16.4661 15.7867 16.6171 15.5729 16.6171 15.333V12.9395C16.6171 11.0711 18.1317 9.55657 20 9.55657C20.4142 9.55657 20.75 9.89235 20.75 10.3066C20.75 10.7208 20.4142 11.0566 20 11.0566C18.9601 11.0566 18.1171 11.8996 18.1171 12.9395V15.333C18.1171 16.2079 17.5662 16.9879 16.7417 17.2805C16.2947 17.4392 15.8066 17.4392 15.3596 17.2805C14.5351 16.9879 13.9842 16.2079 13.9842 15.333V5.56679C13.9842 5.32174 13.8451 5.09792 13.6255 4.98934L13.6001 4.97682Z';
	  } else if (level > 1) {
	    path = 'M13.6001 6.97682C13.43 6.89274 13.2298 6.89575 13.0623 6.98491C12.8701 7.08722 12.75 7.2872 12.75 7.50493V16.3787C12.75 17.1442 12.3415 17.8513 11.6784 18.2337L11.6784 18.2337L11.6528 18.2484C11.6528 18.2484 11.6528 18.2484 11.6528 18.2484C10.9849 18.6336 10.1592 18.6201 9.50418 18.2133C8.8896 17.8317 8.51583 17.1596 8.51583 16.4362V10.8246C8.51583 10.6446 8.43878 10.4733 8.30417 10.3538C8.07842 10.1536 7.74228 10.1418 7.50304 10.3257L7.4781 10.3449L7.02095 9.75032L7.4781 10.3449C7.30645 10.4769 7.20056 10.6942 7.20483 10.9355C7.20767 11.0967 7.2093 11.2595 7.20999 11.4206C7.21653 12.9459 6.04428 14.2859 4.45733 14.3285C4.28374 14.3332 4.1121 14.3335 3.96074 14.3256C3.5471 14.3039 3.22935 13.951 3.25103 13.5374C3.27272 13.1237 3.62562 12.806 4.03927 12.8277C4.13511 12.8327 4.26303 12.8332 4.41709 12.8291C5.1276 12.81 5.71332 12.2001 5.71 11.4271C5.70934 11.2716 5.70777 11.1155 5.70506 10.962C5.69285 10.2708 5.99599 9.59231 6.56381 9.15574L6.58875 9.13656C7.39829 8.51414 8.53573 8.55409 9.29962 9.23176C9.75513 9.63586 10.0158 10.2156 10.0158 10.8246V16.4362C10.0158 16.6409 10.1216 16.8311 10.2955 16.9391C10.4809 17.0542 10.7145 17.058 10.9035 16.949L10.9035 16.949L10.9291 16.9343C10.9291 16.9343 10.9291 16.9343 10.9291 16.9343C11.1277 16.8198 11.25 16.608 11.25 16.3787V7.50493C11.25 6.73279 11.6759 6.02361 12.3575 5.66081C12.9515 5.34461 13.6615 5.33393 14.2648 5.63211L13.9325 6.30446L14.2648 5.63211L14.2901 5.64462C15.0213 6.00605 15.4842 6.7511 15.4842 7.5668V13.333C15.4842 13.5729 15.6352 13.7867 15.8612 13.8669C15.9837 13.9104 16.1175 13.9104 16.2401 13.8669C16.4661 13.7867 16.6171 13.5729 16.6171 13.333V12.6252C16.6171 10.9305 17.991 9.55657 19.6858 9.55657H20C20.4142 9.55657 20.75 9.89235 20.75 10.3066C20.75 10.7208 20.4142 11.0566 20 11.0566H19.6858C18.8194 11.0566 18.1171 11.7589 18.1171 12.6252V13.333C18.1171 14.2079 17.5662 14.9879 16.7417 15.2805C16.2947 15.4392 15.8066 15.4392 15.3596 15.2805C14.5351 14.9879 13.9842 14.2079 13.9842 13.333V7.5668C13.9842 7.32174 13.8451 7.09792 13.6255 6.98934L13.9567 6.31919L13.6255 6.98933L13.6001 6.97682Z';
	  } else if (level > 0) {
	    path = 'M13.6001 8.97682C13.43 8.89274 13.2298 8.89575 13.0623 8.98491C12.8701 9.08722 12.75 9.2872 12.75 9.50493V14.3787C12.75 15.1441 12.3415 15.8513 11.6784 16.2337L11.6528 16.2484C10.9849 16.6336 10.1592 16.6201 9.50418 16.2133C8.8896 15.8317 8.51583 15.1596 8.51583 14.4362V11.8246C8.51583 11.6446 8.43878 11.4733 8.30417 11.3538C8.07842 11.1536 7.74228 11.1418 7.50304 11.3257L7.4781 11.3449C7.30784 11.4758 7.20212 11.6926 7.20657 11.9354C7.20731 11.976 7.20794 12.0159 7.20845 12.0553C7.2241 13.2523 6.30069 14.2141 5.12877 14.2946C4.72769 14.3221 4.28456 14.3426 3.96074 14.3256C3.5471 14.3039 3.22935 13.951 3.25103 13.5374C3.27272 13.1237 3.62562 12.806 4.03927 12.8277C4.26419 12.8395 4.62783 12.8255 5.02599 12.7981C5.42619 12.7706 5.71353 12.4535 5.70858 12.0749L5.70682 11.9629C5.69418 11.2731 5.99461 10.5934 6.56381 10.1557L6.58875 10.1366C7.39829 9.51414 8.53573 9.55409 9.29962 10.2318C9.75513 10.6359 10.0158 11.2156 10.0158 11.8246V14.4362C10.0158 14.6409 10.1216 14.8311 10.2955 14.9391C10.4809 15.0542 10.7145 15.058 10.9035 14.949L10.9291 14.9343L11.3037 15.584L10.9291 14.9343C11.1277 14.8198 11.25 14.608 11.25 14.3787V9.50493C11.25 8.73279 11.6759 8.02361 12.3575 7.66081C12.9515 7.34461 13.6615 7.33393 14.2648 7.63211L13.9325 8.30446L14.2648 7.63211L14.2901 7.64462C15.0213 8.00605 15.4842 8.7511 15.4842 9.5668V12.333C15.4842 12.5729 15.6352 12.7867 15.8612 12.8669C15.9837 12.9104 16.1175 12.9104 16.2401 12.8669C16.4661 12.7867 16.6171 12.5729 16.6171 12.333V12.0392C16.6171 10.6681 17.7286 9.55657 19.0997 9.55657H20C20.4142 9.55657 20.75 9.89236 20.75 10.3066C20.75 10.7208 20.4142 11.0566 20 11.0566H19.0997C18.557 11.0566 18.1171 11.4965 18.1171 12.0392V12.333C18.1171 13.2079 17.5662 13.9879 16.7417 14.2805C16.2947 14.4392 15.8066 14.4392 15.3596 14.2805C14.5351 13.9879 13.9842 13.2079 13.9842 12.333V9.5668C13.9842 9.32174 13.8451 9.09792 13.6255 8.98934L13.9567 8.31919L13.6255 8.98933L13.6001 8.97682Z';
	  }

	  return (0, _vd2['default'])('svg', {
	    version: '1.1',
	    xmlns: 'http://www.w3.org/2000/svg',
	    width: width,
	    height: height,
	    viewBox: '0 0 24 24'
	  }, (0, _vd2['default'])('title.screen-reader-text', {
	    text: 'Open Volume Control'
	  }), (0, _vd2['default'])('path', {
	    fill: color,
	    d: path,
	    'fill-rule': 'evenodd',
	    'clip-rule': 'evenodd'
	  }), (0, _screenReaderTextStyle2['default'])());
	}

	module.exports = exports['default'];

/***/ },
/* 64 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = reload;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _screenReaderTextStyle = __webpack_require__(59);

	var _screenReaderTextStyle2 = _interopRequireDefault(_screenReaderTextStyle);

	function reload() {
	  var _ref = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var _ref$color = _ref.color;
	  var color = _ref$color === undefined ? '#ffffff' : _ref$color;
	  var _ref$width = _ref.width;
	  var width = _ref$width === undefined ? 24 : _ref$width;
	  var _ref$height = _ref.height;
	  var height = _ref$height === undefined ? 24 : _ref$height;

	  return (0, _vd2['default'])('svg', {
	    version: '1.1',
	    xmlns: 'http://www.w3.org/2000/svg',
	    width: width,
	    height: height,
	    viewBox: '0 0 24 24'
	  }, (0, _vd2['default'])('title.screen-reader-text', {
	    text: 'Reload Video'
	  }), (0, _vd2['default'])('path', {
	    stroke: color,
	    strokeWidth: '1.5',
	    fill: 'none',
	    d: 'M9 5L5 9.5M5 9.5L9 13.5M5 9.5C8.33333 9.5 12.7976 9.5 15.9976 9.5C15.9976 9.5 20 9.5 20 14.5C20 19.5 17.5 19.5 12 19.5'
	  }), (0, _screenReaderTextStyle2['default'])());
	}

	module.exports = exports['default'];

/***/ },
/* 65 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = play;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _screenReaderTextStyle = __webpack_require__(59);

	var _screenReaderTextStyle2 = _interopRequireDefault(_screenReaderTextStyle);

	function play() {
	  var _ref = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var _ref$color = _ref.color;
	  var color = _ref$color === undefined ? '#ffffff' : _ref$color;
	  var _ref$width = _ref.width;
	  var width = _ref$width === undefined ? 24 : _ref$width;
	  var _ref$height = _ref.height;
	  var height = _ref$height === undefined ? 24 : _ref$height;

	  return (0, _vd2['default'])('svg', {
	    version: '1.1',
	    xmlns: 'http://www.w3.org/2000/svg',
	    width: width,
	    height: height,
	    viewBox: '0 0 24 24'
	  }, (0, _vd2['default'])('title.screen-reader-text', {
	    text: 'Captions & Subtitles'
	  }), (0, _vd2['default'])('path', {
	    fill: color,
	    d: 'M20 4.5H4C3.72386 4.5 3.5 4.72386 3.5 5V19C3.5 19.2761 3.72386 19.5 4 19.5H20C20.2761 19.5 20.5 19.2761 20.5 19V5C20.5 4.72386 20.2761 4.5 20 4.5ZM4 3C2.89543 3 2 3.89543 2 5V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V5C22 3.89543 21.1046 3 20 3H4ZM8 15H16V16.5H8V15ZM16 12H8V13.5H16V12Z',
	    'fill-rule': 'evenodd',
	    'clip-rule': 'evenodd'
	  }), (0, _screenReaderTextStyle2['default'])());
	}

	module.exports = exports['default'];

/***/ },
/* 66 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = qualityButton;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _vd3 = _interopRequireDefault(_vd);

	var _screenReaderTextStyle = __webpack_require__(59);

	var _screenReaderTextStyle2 = _interopRequireDefault(_screenReaderTextStyle);

	function qualityButton() {
	  var _ref = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var setHD = _ref.setHD;
	  var hd = _ref.hd;
	  var hasHD = _ref.hasHD;
	  var enterQualityButton = _ref.enterQualityButton;
	  var leaveQualityButton = _ref.leaveQualityButton;
	  var qualityTooltipText = _ref.qualityTooltipText;

	  if (!hasHD) {
	    return false;
	  }

	  return (0, _vd2['default'])('button.button.text.hd', {
	    onclick: function onclick() {
	      return setHD(!hd);
	    },
	    classes: { active: hd },
	    onmouseenter: enterQualityButton,
	    onmouseleave: leaveQualityButton
	  }, hdSvg(), (0, _vd2['default'])('span.screen-reader-text', qualityTooltipText));
	}

	function hdSvg() {
	  var _ref2 = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var _ref2$color = _ref2.color;
	  var color = _ref2$color === undefined ? '#ffffff' : _ref2$color;
	  var _ref2$width = _ref2.width;
	  var width = _ref2$width === undefined ? 24 : _ref2$width;
	  var _ref2$height = _ref2.height;
	  var height = _ref2$height === undefined ? 24 : _ref2$height;

	  return (0, _vd3['default'])('svg', {
	    version: '1.1',
	    encoding: 'UTF-8',
	    xmlns: 'http://www.w3.org/2000/svg',
	    width: width,
	    height: height,
	    viewBox: '0 0 24 24'
	  }, (0, _vd3['default'])('path', {
	    fill: color,
	    d: 'M11.2591 16.5038V7H9.27003V10.8595H4.98902V7H3V16.5038H4.98902V12.4995H9.27003V16.5038H11.2591Z M12.8397 7V16.5038H16.4687C19.3205 16.5038 21 14.7322 21 11.7157C21 8.69923 19.3205 7 16.4687 7H12.8397ZM14.8288 8.63996H16.2316C17.9835 8.63996 18.9715 9.73326 18.9715 11.7223C18.9715 13.7772 18.0099 14.8573 16.2316 14.8573H14.8288V8.63996Z'
	  }), (0, _screenReaderTextStyle2['default'])());
	}
	module.exports = exports['default'];

/***/ },
/* 67 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = playbackSpeedIcon;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _vd3 = _interopRequireDefault(_vd);

	var _screenReaderTextStyle = __webpack_require__(59);

	var _screenReaderTextStyle2 = _interopRequireDefault(_screenReaderTextStyle);

	function playbackSpeedIcon() {
	  var _ref = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var setPlaybackRate = _ref.setPlaybackRate;
	  var setPlaybackRateControlsShowing = _ref.setPlaybackRateControlsShowing;
	  var playbackRate = _ref.playbackRate;
	  var playbackRateControlsShowing = _ref.playbackRateControlsShowing;

	  return (0, _vd2['default'])('button.button', {
	    onclick: function onclick() {
	      setPlaybackRateControlsShowing(!playbackRateControlsShowing);
	    }
	  }, (0, _vd2['default'])('span.playback-rate-text', {
	    classes: { speeded: playbackRate !== 1 }
	  }, playbackRate + 'x'), (0, _vd2['default'])('span.screen-reader-text', 'playback speed adjustment'));
	}

	function playbackSpeedSvg() {
	  var _ref2 = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var _ref2$color = _ref2.color;
	  var color = _ref2$color === undefined ? '#ffffff' : _ref2$color;
	  var _ref2$width = _ref2.width;
	  var width = _ref2$width === undefined ? 20 : _ref2$width;
	  var _ref2$height = _ref2.height;
	  var height = _ref2$height === undefined ? 20 : _ref2$height;

	  return (0, _vd3['default'])('svg', {
	    version: '1.1',
	    encoding: 'UTF-8',
	    xmlns: 'http://www.w3.org/2000/svg',
	    width: width,
	    height: height,
	    viewBox: '0 0 20 20'
	  }, (0, _vd3['default'])('title.screen-reader-text', {
	    text: 'Playback Speed'
	  }), (0, _vd3['default'])('path', {
	    fill: color,
	    strokeWidth: '1',
	    fillRule: 'nonzero',
	    transform: 'scale(0.80)',
	    d: 'M12,4 C6.48730229,4 2,8.49988781 2,14.0279719 C2,16.2622035 2.73581657,18.3308589 3.97321429,20 L5.25,18.8628856 C4.28167114,17.5028924 3.71428571,15.8316025 3.71428571,14.0279719 C3.71428571,9.42893617 7.41377771,5.71908041 12,5.71908041 C16.5862223,5.71908041 20.2857143,9.42893617 20.2857143,14.0279719 C20.2857143,15.8316025 19.7183289,17.5028924 18.75,18.8628856 L20.0267857,20 C21.2641834,18.3308589 22,16.2622035 22,14.0279719 C22,8.49988781 17.5126977,4 12,4 Z M15.5714286,10.4017924 L11.6071429,15.2277468 C11.2635803,15.3264507 10.9517286,15.5554322 10.7589286,15.8903091 C10.3644283,16.5755059 10.6024351,17.4555318 11.2857143,17.8511495 C11.9689886,18.2467385 12.8465709,18.0080729 13.2410714,17.3228761 C13.4338709,16.9879992 13.470464,16.6051313 13.3839286,16.25739 L15.5714286,10.4017924 Z'
	  }), (0, _screenReaderTextStyle2['default'])());
	}
	module.exports = exports['default'];

/***/ },
/* 68 */
/***/ function(module, exports, __webpack_require__) {

	/* WEBPACK VAR INJECTION */(function(global) {'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = titlebar;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _iconsLink = __webpack_require__(69);

	var _iconsLink2 = _interopRequireDefault(_iconsLink);

	var _iconsClose = __webpack_require__(70);

	var _iconsClose2 = _interopRequireDefault(_iconsClose);

	var _timeFormat = __webpack_require__(51);

	var _timeFormat2 = _interopRequireDefault(_timeFormat);

	var _isMobileBrowser = __webpack_require__(71);

	var _isMobileBrowser2 = _interopRequireDefault(_isMobileBrowser);

	var shareIcon = (0, _iconsLink2['default'])();
	var closeIcon = (0, _iconsClose2['default'])();

	var mobile = (0, _isMobileBrowser2['default'])(navigator.userAgent);
	var safari = /Safari/.test(navigator.userAgent);
	var iPad = /iPad/.test(navigator.userAgent);
	var flex = safari ? '-webkit-flex' : /MSIE 10/.test(navigator.userAgent) ? '-ms-flexbox' : 'flex';

	function titlebar(_ref) {
	  var _ref$title = _ref.title;
	  var title = _ref$title === undefined ? '' : _ref$title;
	  var width = _ref.width;
	  var height = _ref.height;
	  var guid = _ref.guid;
	  var at = _ref.at;
	  var url = _ref.url;
	  var urlMP4 = _ref.urlMP4;
	  var urlOGG = _ref.urlOGG;
	  var shareAt = _ref.shareAt;
	  var shareLoop = _ref.shareLoop;
	  var shareAutoPlay = _ref.shareAutoPlay;
	  var sharing = _ref.sharing;
	  var _ref$sharable = _ref.sharable;
	  var sharable = _ref$sharable === undefined ? true : _ref$sharable;
	  var _ref$permalink = _ref.permalink;
	  var permalink = _ref$permalink === undefined ? true : _ref$permalink;
	  var ontoggle = _ref.ontoggle;
	  var onshareopen = _ref.onshareopen;
	  var setShareAt = _ref.setShareAt;
	  var setShareLoop = _ref.setShareLoop;
	  var setShareAutoPlay = _ref.setShareAutoPlay;

	  var href = 'https://videopress.com/v/' + guid;
	  var qry = {};
	  if (shareAt && at) qry.at = Math.round(at);
	  if (shareLoop) qry.loop = 1;
	  if (shareAutoPlay) qry.autoPlay = 1;
	  qry = stringify(qry);
	  var shareHref = href + qry;
	  var embedHref = 'https://videopress.com/embed/' + guid + qry;

	  var minimal = height < 265;
	  var showShareLink = !mobile && !iPad && sharable && width >= 380;

	  // If we have no title and sharing is off, then let's exit.
	  // Otherwise, we'll show a blank bar.
	  if (!sharing && !title) {
	    return;
	  }

	  // markup
	  var div = (0, _vd2['default'])('.titlebar', { style: { width: width + 'px' } }, (0, _vd2['default'])('.title', (0, _vd2['default'])('.title-left', (0, _vd2['default'])('span.title', {
	    style: {
	      // 60 = ~width of right side link
	      // + 10 padding
	      // + 30 icon
	      'max-width': width - (showShareLink ? 100 : 0) + 'px'
	    }
	  }, sharable && permalink ? (0, _vd2['default'])('button.share', {
	    onclick: onshareopen
	  }, title && (0, _vd2['default'])('span', title)) : (0, _vd2['default'])('span', title))), (0, _vd2['default'])('.title-right', sharable && showShareLink && (0, _vd2['default'])('button.text.toggle', {
	    onclick: ontoggle,
	    classes: { sharing: sharing }
	  }, (0, _vd2['default'])('span.video-title', title), shareIcon))), sharing && (0, _vd2['default'])('.share', {
	    classes: { minimal: minimal },
	    style: {
	      'height': height + 'px'
	    }
	  }, (0, _vd2['default'])('button.close', {
	    onclick: ontoggle
	  }, closeIcon), (0, _vd2['default'])('.share-inner', (0, _vd2['default'])('.share-title', 'Link'), (0, _vd2['default'])('.share-permalink', (0, _vd2['default'])('.pre-wrap', { onclick: copy }, (0, _vd2['default'])('.pre', shareHref))), !minimal && (0, _vd2['default'])('.options', (0, _vd2['default'])('label', (0, _vd2['default'])('input type=checkbox', {
	    checked: true === shareAt,
	    onclick: function onclick(e) {
	      return setShareAt(e.target.checked);
	    }
	  }), (0, _vd2['default'])('span', 'Start at: ' + (0, _timeFormat2['default'])(at))), (0, _vd2['default'])('label', (0, _vd2['default'])('input type=checkbox', {
	    checked: true === shareLoop,
	    onclick: function onclick(e) {
	      return setShareLoop(e.target.checked);
	    }
	  }), (0, _vd2['default'])('span', 'Loop')), (0, _vd2['default'])('label', (0, _vd2['default'])('input type=checkbox', {
	    checked: true === shareAutoPlay,
	    onclick: function onclick(e) {
	      return setShareAutoPlay(e.target.checked);
	    }
	  }), (0, _vd2['default'])('span', 'Autoplay'))), (0, _vd2['default'])('.share-title', 'Embed (HTML)'), (0, _vd2['default'])('.pre-wrap.embed', { onclick: copy }, (0, _vd2['default'])('.pre', '<iframe width="560" height="315" src="' + embedHref + '" frameborder="0" allowfullscreen></iframe>\n', '<script src="https://videopress.com/videopress-iframe.js"></script>')))), style());

	  return div;
	}

	var css = undefined;

	function style() {
	  if (css) return css;

	  css = _vd2['default'].style();

	  // css
	  css.add('.titlebar', {
	    position: 'relative',
	    'font-size': '13px',
	    'z-index': '1'
	  });

	  css.add('div.title', {
	    height: '32px',
	    padding: '12px'
	  });

	  css.add('span.video-title', {
	    color: '#fff',
	    display: 'inline-block',
	    overflow: 'hidden',
	    'text-overflow': 'ellipsis',
	    'white-space': 'nowrap',
	    position: 'absolute',
	    right: '56px',
	    'max-width': '220px',
	    'text-align': 'left',
	    'line-height': '24px',
	    'font-size': '13px',
	    'height': '24px',
	    'top': '4px',
	    opacity: '0',
	    transition: 'opacity .1s linear'
	  });

	  css.add('span.title button', {
	    background: 'transparent',
	    'text-decoration': 'none',
	    'padding-right': '5px',
	    color: '#fff',
	    'line-height': '14px',
	    position: 'inherit',
	    display: 'inline-block',
	    cursor: 'pointer',
	    top: 'inherit',
	    width: 'inherit',
	    height: 'inherit',
	    'animation-fill-mode': 'none',
	    animation: 'none'
	  });

	  css.add('span.title button span', {
	    'padding-right': '5px'
	  });

	  css.add('span.title button svg', {
	    'vertical-align': 'middle',
	    position: 'relative',
	    top: '-1px'
	  });

	  css.add('span.title button:hover, span.title button:focus', {
	    'color': 'rgb(0, 170, 220)'
	  });

	  css.add('span.title button:hover path, span.title button:focus path', {
	    'fill': 'rgb(0, 170, 220)'
	  });

	  css.add('.title-left span', {
	    'user-select': 'text'
	  });

	  css.add('.title-left, .title-right', {
	    display: flex,
	    'align-items': 'center',
	    height: '32px'
	  });

	  css.add('.title-left', {
	    float: 'left',
	    display: 'none'
	  });

	  css.add('.title-right', {
	    float: 'right'
	  });

	  css.add('.text', {
	    'letter-spacing': '-0.5px'
	  });

	  css.add('.toggle', {
	    cursor: 'pointer',
	    display: 'flex',
	    'color': 'white',
	    'user-select': 'none',
	    'font-weight': '300',
	    padding: '5px',
	    position: 'relative',
	    height: '34px',
	    width: '34px',
	    transition: 'width .2s cubic-bezier(0.0,0.0,0.2,1)'
	  });

	  css.add('.toggle svg', {
	    filter: 'drop-shadow(1px 1px 1px rgba(0, 0, 0, .1))'
	  });

	  css.add('.toggle.sharing', {
	    display: 'none'
	  });

	  css.add('.toggle:hover', {
	    width: '300px',
	    transition: 'width .2s cubic-bezier(0.4,0.0,1,1)'
	  });

	  css.add('.toggle:hover .video-title', {
	    opacity: '1',
	    transition: 'opacity .3s linear'
	  });

	  css.add('button', {
	    border: 'none',
	    'background-color': 'transparent'
	  });

	  css.add('button:focus', {
	    outline: 'none'
	  });

	  css.add('.toggle:hover, .toggle:focus', {
	    'color': 'rgb(0, 170, 220)'
	  });

	  css.add('.toggle svg', {
	    position: 'absolute',
	    right: '0',
	    width: '34px',
	    height: '34px',
	    padding: '5px',
	    top: '0'
	  });

	  css.add('button.close', {
	    position: 'absolute',
	    right: '12px',
	    padding: '5px',
	    top: '12px',
	    cursor: 'pointer'
	  });

	  css.add('.share', {
	    position: 'absolute',
	    top: '0',
	    bottom: '0',
	    width: '100%',
	    display: 'flex',
	    'align-items': 'center',
	    'justify-content': 'center',
	    animation: 'reveal 300ms ease-out 1',
	    'animation-fill-mode': 'both',
	    overflow: 'hidden',
	    'background-image': 'linear-gradient(rgba(0,0,0,0.54), rgba(0,0,0,0.66))',
	    'z-index': 100
	  });

	  css.add('.share.minimal', {
	    animation: 'reveal-minimal 300ms ease-out 1',
	    'animation-fill-mode': 'both'
	  });

	  css.add('.share .options', {
	    'margin-bottom': '24px'
	  });

	  css.add('.share .options span.title', {
	    color: '#fff',
	    'line-height': '18px',
	    'vertical-align': 'top'
	  });

	  css.add('.share .options label', {
	    color: '#fff',
	    display: flex,
	    'align-items': 'center',
	    'padding-right': '15px',
	    'vertical-align': 'top',
	    margin: '12px 0'
	  });

	  css.add('input[type="checkbox"]', {
	    margin: '0 8px 0 0'
	  });

	  css.add('.share-inner', {
	    'max-width': '300px',
	    'font-size': '11px',
	    'box-sizing': 'border-box'
	  });

	  css.anim('reveal', {
	    from: { opacity: '0' },
	    to: { opacity: '1' }
	  });

	  css.anim('reveal-minimal', {
	    from: { height: '0' },
	    to: { height: '150px' }
	  });

	  css.add('.pre-wrap', {
	    position: 'relative',
	    background: 'white',
	    color: 'black',
	    padding: '12px',
	    'border-radius': '2px',
	    margin: '0 0 15px',
	    cursor: 'text',
	    width: '100%'
	  });

	  css.add('.pre-wrap.copied', {
	    animation: 'flash .5s ease-out 1'
	  });

	  css.add('.pre-wrap:after', {
	    position: 'absolute',
	    content: '"Copy"',
	    display: 'block',
	    top: '0',
	    right: '0',
	    color: 'white',
	    background: 'black',
	    padding: '12px 0',
	    'text-align': 'center',
	    'width': '60px',
	    'border-radius': '0 2px 2px 0',
	    cursor: 'pointer'
	  });

	  css.add('.pre-wrap.copied:after', {
	    content: '"Copied"'
	  });

	  css.add('.pre-wrap.embed:after', {
	    display: 'none'
	  });

	  css.anim('flash', {
	    0: {
	      background: '#fff'
	    },
	    '50%': {
	      background: '#9B9B9B'
	    },
	    '100%': {
	      background: '#fff'
	    }
	  });

	  css.add('.pre', {
	    'font-size': '11px',
	    'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif',
	    color: '#000',
	    overflow: 'hidden',
	    'white-space': 'pre',
	    margin: 0,
	    'user-select': 'text'
	  });

	  css.add('.share-permalink .pre-wrap', {
	    display: 'inline-block'
	  });

	  css.add('.minimal .share-title', {
	    margin: '0 0 5px'
	  });

	  css.add('.minimal .pre-wrap', {
	    padding: '5px',
	    'margin-bottom': '15px'
	  });

	  css.add('.share-title', {
	    color: '#fff',
	    cursor: 'default',
	    'user-select': 'none',
	    margin: '0 0 10px'
	  });

	  css.add('.download, .share .links', {
	    display: 'inline-block'
	  });

	  css.add('.share .links a', {
	    'text-decoration': 'none',
	    color: '#d8d8d8',
	    'text-transform': 'uppercase',
	    'margin-left': '30px'
	  });

	  css.add('.share.minimal .links a', {
	    'margin-left': '15px'
	  });

	  css.add('.share .links a:hover, .share .links a:focus', {
	    'color': 'rgb(0, 170, 220)'
	  });

	  return css;
	}

	// make the text within the `<pre>` selected
	// and if we can, copy to clipboard
	// XXX: refactor to use a flag!
	function copy(ev) {
	  try {
	    (function () {
	      var el = ev.target;
	      var pr = el.className.match(/(.+)pre-wrap/)[1];
	      var className = pr + 'copied';

	      clearTimeout(el._copyTimeout);
	      el.classList.remove(className);

	      var range = document.createRange();
	      var pre = el.childNodes[0];
	      range.selectNode(pre);
	      window.getSelection().addRange(range);
	      if (document.execCommand('copy')) {
	        window.getSelection().removeAllRanges();
	        var div = document.createElement('div');
	        el.classList.add(className);
	        el._copyTimeout = setTimeout(function () {
	          try {
	            el.classList.remove(className);
	          } catch (e) {
	            if (global.console) console.error(e);
	          }
	        }, 1000);
	      }
	    })();
	  } catch (e) {
	    if (global.console) console.error(e);
	  }
	}

	// helper for download links
	function dl(url, title) {
	  if (!url) return;
	  return (0, _vd2['default'])('a', {
	    href: url,
	    download: url.split('/').pop(),
	    target: '_blank',
	    title: 'Download ' + title + ' for this video.',
	    text: title
	  });
	}

	// stringify a query obj
	function stringify(obj) {
	  var str = '';
	  for (var i in obj) {
	    if (str.length) str += '&';
	    str += i + '=' + encodeURIComponent(obj[i]);
	  }
	  return str.length ? '?' + str : '';
	}
	module.exports = exports['default'];
	/* WEBPACK VAR INJECTION */}.call(exports, (function() { return this; }())))

/***/ },
/* 69 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = link;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _screenReaderTextStyle = __webpack_require__(59);

	var _screenReaderTextStyle2 = _interopRequireDefault(_screenReaderTextStyle);

	function link() {
	  var _ref = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var _ref$color = _ref.color;
	  var color = _ref$color === undefined ? '#ffffff' : _ref$color;
	  var _ref$width = _ref.width;
	  var width = _ref$width === undefined ? 24 : _ref$width;
	  var _ref$height = _ref.height;
	  var height = _ref$height === undefined ? 24 : _ref$height;

	  return (0, _vd2['default'])('svg', {
	    version: '1.1',
	    xmlns: 'http://www.w3.org/2000/svg',
	    width: width,
	    height: height,
	    viewBox: '0 0 24 24'
	  }, (0, _vd2['default'])('title.screen-reader-text', {
	    text: 'Share Video'
	  }), (0, _vd2['default'])('path', {
	    fill: color,
	    d: 'M10 6.24998L17.75 6.25005L17.75 13.9999L16.25 13.9999L16.25 8.80146L7.20623 17.7799L6.14943 16.7154L15.18 7.75003L10 7.74998L10 6.24998Z'
	  }), (0, _screenReaderTextStyle2['default'])());
	}

	module.exports = exports['default'];

/***/ },
/* 70 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = close;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _screenReaderTextStyle = __webpack_require__(59);

	var _screenReaderTextStyle2 = _interopRequireDefault(_screenReaderTextStyle);

	function close() {
	  var _ref = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var _ref$color = _ref.color;
	  var color = _ref$color === undefined ? '#ffffff' : _ref$color;
	  var _ref$width = _ref.width;
	  var width = _ref$width === undefined ? 24 : _ref$width;
	  var _ref$height = _ref.height;
	  var height = _ref$height === undefined ? 24 : _ref$height;

	  return (0, _vd2['default'])('svg', {
	    version: '1.1',
	    xmlns: 'http://www.w3.org/2000/svg',
	    width: width,
	    height: height,
	    viewBox: '0 0 24 24'
	  }, (0, _vd2['default'])('title.screen-reader-text', {
	    text: 'Close'
	  }), (0, _vd2['default'])('path', {
	    fill: color,
	    d: 'M10.9546 11.8809L7.46196 15.4775L8.53805 16.5225L12 12.9575L15.462 16.5225L16.5381 15.4775L13.0455 11.8809L16.3069 8.52248L15.2308 7.47748L12 10.8044L8.76923 7.47748L7.69314 8.52248L10.9546 11.8809Z'
	  }), (0, _screenReaderTextStyle2['default'])());
	}

	module.exports = exports['default'];

/***/ },
/* 71 */
/***/ function(module, exports) {

	/**
	 * Expose 'isMobileUser'
	 */

	module.exports = isMobileUser

	/**
	 * Return true if user-agent     represents a mobile user
	 * @param  {String}  useragent   user-agent from header
	 * @return {Boolean}           
	 */ 
	function isMobileUser(useragent) {
	  if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(useragent)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(useragent.substr(0,4))) {
	    return true
	  }
	  return false
	}


/***/ },
/* 72 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = playShim;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _iconsPlay = __webpack_require__(58);

	var _iconsPlay2 = _interopRequireDefault(_iconsPlay);

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	function playShim(_ref) {
	  var height = _ref.height;
	  var width = _ref.width;
	  var hovered = _ref.hovered;

	  var playSize = Math.min(height / 3 | 0, 130);

	  return (0, _vd2['default'])('.play-shim', { style: { height: height + 'px', width: width + 'px', 'max-height': '100%', 'max-width': '100%' } }, (0, _vd2['default'])('.play-shim-bg', {
	    classes: { hovered: hovered },
	    style: { height: height + 'px', width: width + 'px', 'max-height': '100%', 'max-width': '100%' }
	  }), (0, _vd2['default'])('.play-shim-icon', {
	    style: { top: 0, left: 0, bottom: 0, right: 0 }
	  }, (0, _iconsPlay2['default'])({ width: playSize, height: playSize })), style());
	}

	var css = undefined;

	function style() {
	  if (css) return css;

	  css = _vd2['default'].style();

	  css.add('.play-shim', {
	    position: 'relative'
	  });

	  css.add('.play-shim-bg', {
	    background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.34) 0%, rgba(0,0,0,0.34) 0%, rgba(0,0,0,.6) 100%)',
	    width: '100%',
	    position: 'absolute',
	    transition: 'opacity 300ms ease-out'
	  });

	  css.add('.play-shim-bg.hovered', {
	    opacity: '0.8'
	  });

	  css.add('.play-shim-icon', {
	    position: 'absolute',
	    left: 0,
	    width: '100%'
	  });

	  css.add('.play-shim-icon svg', {
	    display: 'block',
	    margin: 'auto',
	    height: '100%'
	  });

	  return css;
	}
	module.exports = exports['default'];

/***/ },
/* 73 */
/***/ function(module, exports) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = animationEnd;

	function animationEnd(el, fn) {
	  el.addEventListener('animationEnd', done, false);
	  el.addEventListener('webkitAnimationEnd', done, false);

	  function done() {
	    el.removeEventListener('animationEnd', done, false);
	    el.removeEventListener('webkitAnimationEnd', done, false);
	    fn();
	  }
	}

	module.exports = exports['default'];

/***/ },
/* 74 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = videoElement;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	function videoElement() {
	  var props = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	  var iOS = /(iPad|iPhone|iPod)/g.test(navigator.userAgent);
	  var safari = /Safari/i.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);

	  props.onattrset = set;
	  props.onattradd = set;
	  props.onattrdel = del;
	  var subtracks = props.subtracks;

	  if (subtracks.length) {
	    props.crossorigin = 'anonymous';
	  }

	  return (0, _vd2['default'])('video', props, subtracks.length && subtracks.map(function (subtrack) {
	    return (0, _vd2['default'])('track', {
	      src: subtrack.src,
	      srclang: subtrack.code,
	      label: subtrack.label,
	      kind: 'subtitles'
	    });
	  }));
	}

	function set(el, key, val, fn) {
	  if ('src' == key) {
	    (function () {
	      var play = function play() {
	        seekTo(el, time);
	        if (wasPlaying) el.play();
	      };

	      // if the source was changed
	      // we need to maintain the existing state,
	      // which is discarded by the UA
	      var wasPlaying = !el.paused;
	      var time = el.currentTime;

	      el.src = val;

	      if (wasPlaying && /8\.0\.. Safari/.test(navigator.userAgent)) {
	        // on Safari 8.0.6 we defer to ensure that
	        // onseeking and onplaying fire in the right order
	        setTimeout(play, 0);
	      } else {
	        play();
	      }
	    })();
	  } else if ('playing' == key) {
	    // In order to solve an issue with videos in Safari, I've moved the play()
	    // to be triggered directly in the state controller, as opposed to being
	    // a state consequence. This seems to have solved to issue with Safari
	    // treating videos as "autoplaying" and thus, ads.
	    if (val) {
	      //el.play();
	    } else {
	        //el.pause();
	      }
	  } else if ('currentTime' == key) {
	      seekTo(el, val);
	    } else if ('volume' == key) {
	      el.volume = val;
	    } else if ('playbackRate' == key) {
	      setTimeout(function () {
	        el.playbackRate = val;
	      }, 0);
	    } else if ('subtitle' == key) {
	      setTimeout(function () {
	        changeTrack(el, val.code);
	      }, 0);
	    } else {
	      fn();
	    }
	}

	var ua = navigator.userAgent;
	var safari = /Safari/.test(ua) && !/Chrome/.test(ua);

	function seekTo(el, time) {
	  if (safari && el.readyState < 1) {
	    defer();
	  } else {
	    try {
	      el.currentTime = time;
	    } catch (e) {
	      defer();
	    }
	  }

	  function defer() {
	    if (null == el.__willSeekTo) {
	      (function () {
	        el.load();

	        // on ff, we might get an
	        // InvalidStateError if we try
	        // to seek prior to metadata
	        var seek = function seek() {
	          el.currentTime = el.__willSeekTo;
	          el.removeEventListener('loadedmetadata', seek, true);
	          delete el.__willSeekTo;
	        };

	        el.addEventListener('loadedmetadata', seek, true);
	      })();
	    }

	    el.__willSeekTo = time;
	  }
	}

	function del(el, key, fn) {
	  if ('playing' == key) {
	    el.pause();
	  } else if ('volume' == key) {
	    el.volume = 0;
	  } else if ('subtitle' == key) {
	    changeTrack(el, null);
	    fn();
	  } else {
	    fn();
	  }
	}

	function changeTrack(el, code) {
	  for (var i = 0; i < el.textTracks.length; i++) {
	    el.textTracks[i].mode = el.textTracks[i].language == code ? 'showing' : 'hidden';
	  }
	}
	module.exports = exports['default'];

/***/ },
/* 75 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _card = __webpack_require__(76);

	var _card2 = _interopRequireDefault(_card);

	var _iconsPlay = __webpack_require__(58);

	var _iconsPlay2 = _interopRequireDefault(_iconsPlay);

	exports['default'] = (0, _card2['default'])(_iconsPlay2['default']);
	module.exports = exports['default'];

/***/ },
/* 76 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = card;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var safari = /Safari/.test(navigator.userAgent);
	var flex = safari ? '-webkit-flex' : /MSIE 10/.test(navigator.userAgent) ? '-ms-flexbox' : 'flex';

	// meta view generator

	function card(icon) {
	  return function () {
	    var _ref = arguments.length <= 0 || arguments[0] === undefined ? {} : arguments[0];

	    var still = _ref.still;

	    var css = _vd2['default'].style();
	    var div = (0, _vd2['default'])('.card', icon({ width: 80, height: 80 }), css);

	    css.add('.card', {
	      'width': '120px',
	      'height': '120px',
	      'border-radius': '10px',
	      'display': flex,
	      'align-items': 'center',
	      'justify-content': 'center'
	    });

	    if (!still) {
	      css.add('.card', {
	        'opacity': 0,
	        'animation': 'expand 600ms ease-in-out 0s 1',
	        'animation-fill-mode': 'forward'
	      });

	      css.anim('expand', {
	        'from': {
	          'transform': 'scale(.85)',
	          'opacity': 0.8
	        },
	        'to': {
	          'transform': 'scale(1)',
	          'opacity': 0
	        }
	      });
	    }

	    return div;
	  };
	}

	module.exports = exports['default'];

/***/ },
/* 77 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _card = __webpack_require__(76);

	var _card2 = _interopRequireDefault(_card);

	var _iconsPause = __webpack_require__(60);

	var _iconsPause2 = _interopRequireDefault(_iconsPause);

	exports['default'] = (0, _card2['default'])(_iconsPause2['default']);
	module.exports = exports['default'];

/***/ },
/* 78 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = error;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	function error(_ref) {
	  var msg = _ref.msg;
	  var code = _ref.code;
	  var width = _ref.width;
	  var height = _ref.height;

	  // data
	  var url = 'https://videopress.com/help/' + (code ? code : '');

	  // markup
	  var css = _vd2['default'].style();
	  var div = (0, _vd2['default'])('.error', [(0, _vd2['default'])('.wrap', [(0, _vd2['default'])('span', msg + '.'), ' ', (0, _vd2['default'])('a target=_blank', { href: url }, 'Learn more')]), css]);

	  // style
	  css.add('.error', {
	    'width': width + 'px',
	    'height': height + 'px',
	    'background': '#000'
	  });

	  css.add('.wrap', {
	    'line-height': height + 'px',
	    'vertical-align': 'middle',
	    'font-size': '16px',
	    'color': 'white',
	    'text-align': 'center'
	  });

	  css.add('.wrap a', {
	    'color': 'white'
	  });

	  return div;
	}

	module.exports = exports['default'];

/***/ },
/* 79 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = ageGate;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	var _spinner = __webpack_require__(57);

	var _spinner2 = _interopRequireDefault(_spinner);

	var _errorMessage = __webpack_require__(80);

	var _errorMessage2 = _interopRequireDefault(_errorMessage);

	function ageGate(_ref) {
	  var code = _ref.code;
	  var state = _ref.state;
	  var width = _ref.width;
	  var height = _ref.height;
	  var setBirthDate = _ref.setBirthDate;

	  // markup
	  var css = _vd2['default'].style();
	  var wrap = (0, _vd2['default'])('.wrap', [(0, _vd2['default'])('.p', 'This video might display mature content')]);
	  var div = (0, _vd2['default'])('.age-gate', [wrap, css]);

	  // loading state
	  if ('loading' == state) {
	    wrap.add((0, _vd2['default'])('div', {
	      style: {
	        width: '40px',
	        margin: 'auto'
	      }
	    }, (0, _spinner2['default'])({ size: 40 })));
	  }

	  // not allowed
	  if ('denied' == state) {
	    wrap.add((0, _vd2['default'])('.p.error', 'Content Unavailable'));
	  }

	  // error
	  if ('error' == state) {
	    wrap.add((0, _vd2['default'])('.p.error', 'Error occurred'));
	  }

	  // default
	  if (!state) {
	    var submit = function submit(e) {
	      e.preventDefault();
	      var el = e.target;
	      var val = function val(n) {
	        return el.querySelector('input[name=' + n + ']').value;
	      };
	      setBirthDate(val('mm'), val('dd'), val('yyyy'));
	    };

	    wrap.add((0, _vd2['default'])('.p', 'Please enter your birth date'), (0, _vd2['default'])('form', { onsubmit: submit }, [(0, _vd2['default'])('input.mm autocomplete=off name=mm type=text maxlength=2 placeholder=MM pattern=[0-9]+'), (0, _vd2['default'])('input.dd autocomplete=off name=dd type=text maxlength=2 placeholder=DD pattern=[0-9]+'), (0, _vd2['default'])('input.yyyy autocomplete=off name=yyyy type=text maxlength=4 placeholder=YYYY pattern=[0-9][0-9][0-9][0-9]'), (0, _vd2['default'])('button', 'Go')]));
	  }

	  // style
	  css.add('.age-gate', {
	    'width': width + 'px',
	    'height': height + 'px',
	    'background': 'rgba(0,0,0,0.9)',
	    'position': 'relative',
	    display: 'flex',
	    'align-items': 'center',
	    'justify-items': 'center'
	  });

	  css.add('.wrap', {
	    'height': '125px',
	    'width': '50%',
	    margin: '0 auto',
	    'text-align': 'left'
	  });

	  css.add('.p', {
	    'color': '#fff',
	    'font-size': '13px',
	    'margin': '0'
	  });

	  css.add('.p.error', {
	    'color': '#D0021B'
	  });

	  css.add('.age-gate input', {
	    'background': '#fff',
	    'color': '#000',
	    'font-size': '13px',
	    'border-width': '0',
	    'margin': '0',
	    'padding': '8px 0',
	    'border': '1px solid #000',
	    'border-right': 'none',
	    '-webkit-appearance': 'none',
	    'text-align': 'center'
	  });

	  css.add('.age-gate input:nth-child(1)', {
	    'border-radius': '2px 0 0 2px'
	  });

	  css.add('.age-gate input:nth-child(3)', {
	    'width': '40%'
	  });

	  css.add('.age-gate input:invalid', {
	    'color': '#fff',
	    'background': 'red'
	  });

	  css.add('.age-gate button', {
	    background: 'black',
	    border: '1px solid #000',
	    color: '#fff',
	    padding: '8px 0',
	    'margin': '0',
	    'border-radius': '0 2px 2px 0',
	    cursor: 'pointer',
	    width: '20%'
	  });

	  css.add('.age-gate button:hover', {
	    outline: 'none'
	  });

	  css.add('.age-gate form', {
	    margin: '24px 0 0',
	    display: 'flex',
	    padding: 0
	  });

	  css.add('input.mm, input.dd', {
	    'width': '20%'
	  });

	  placeholder(css, '.age-gate input', {
	    color: '#000',
	    transition: 'color .2s ease'
	  });

	  placeholder(css, '.age-gate input:focus', {
	    color: '#ddd'
	  });

	  css.add('.age-gate input:focus', {
	    'outline': 'none'
	  });

	  return div;
	}

	// style input placeholders for all browsers
	var prefixes = [':-webkit-input', '-moz', ':-moz', '-ms-input'];
	function placeholder(css, sel, props) {
	  prefixes.forEach(function (prefix) {
	    css.add(sel + ':' + prefix + '-placeholder', props);
	  });
	}
	module.exports = exports['default'];

/***/ },
/* 80 */
/***/ function(module, exports) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});

	var httpStatusCodeMessages = {
	  400: 'Bad Request',
	  401: 'Unauthorized',
	  403: 'Forbidden',
	  404: 'Not Found',
	  500: 'Server Error'
	};

	exports['default'] = function (state) {
	  if (state.conversionFailed()) {
	    return 'Conversion Error';
	  }

	  var code = state.errorCode();
	  var status = state.errorStatus();
	  var maybeErrorMessage = state.errorMessage();

	  if ('unknown_media' === code) {
	    return 'Not Found';
	  }

	  if (maybeErrorMessage) {
	    return maybeErrorMessage;
	  }

	  if (undefined !== httpStatusCodeMessages[status]) {
	    return httpStatusCodeMessages[status];
	  }

	  return 'Unknown Error';
	};

	;
	module.exports = exports['default'];

/***/ },
/* 81 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = loading;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	function loading(_ref) {
	  var width = _ref.width;
	  var height = _ref.height;

	  var div = (0, _vd2['default'])('.loading', { style: {
	      width: width + 'px',
	      height: height + 'px' } }, (0, _vd2['default'])('p', { style: { 'line-height': height + 'px' } }, 'Loading…'), style());

	  return div;
	}

	var css = undefined;

	function style() {
	  if (css) return css;

	  css = _vd2['default'].style();

	  css.add('.loading', {
	    'text-align': 'center',
	    'background-color': '#000',
	    'font-size': '13px',
	    'animation': 'appear 300ms ease-in-out 1',
	    '-webkit-animation': 'appear 300ms ease-in-out 1',
	    'animation-fill-mode': 'forwards',
	    '-webkit-animation-fill-mode': 'forwards',
	    'animation-delay': '300ms',
	    '-webkit-animation-delay': '300ms'
	  });

	  css.add('.loading p', {
	    'vertical-align': 'middle',
	    'margin': 0
	  });

	  css.anim('appear', {
	    from: {
	      color: '#000'
	    },
	    to: {
	      color: '#666'
	    }
	  });

	  return css;
	}
	module.exports = exports['default'];

/***/ },
/* 82 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = converting;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _vd = __webpack_require__(31);

	var _vd2 = _interopRequireDefault(_vd);

	function converting(_ref) {
	  var _ref$title = _ref.title;
	  var title = _ref$title === undefined ? 'Untitled' : _ref$title;
	  var width = _ref.width;
	  var height = _ref.height;
	  var bgurl = _ref.bgurl;
	  var progress = _ref.progress;

	  // markup
	  var css = _vd2['default'].style();
	  var div = (0, _vd2['default'])('.converting', (0, _vd2['default'])('.title', (0, _vd2['default'])('.conversion', (0, _vd2['default'])('span.text', progress === 100 ? 'Conversion complete!' : '\n          Please wait.\n          We are converting this video\n        '), ' ', progress && (0, _vd2['default'])('span.progress', '(' + progress + '%)')), title && (0, _vd2['default'])('span', title), progress && (0, _vd2['default'])('.title-bar', {
	    style: { width: progress + '%' }
	  })), css);

	  // style
	  css.add('.converting', {
	    'width': width + 'px',
	    'height': height + 'px',
	    'background-color': '#000',
	    'font-family': 'Helvetica Neue, Helvetica, Arial'
	  });

	  if (bgurl) {
	    div.add((0, _vd2['default'])('.bg'));
	    css.add('.converting', {
	      'position': 'relative',
	      'overflow': 'hidden',
	      'z-index': -2
	    });
	    css.add('.bg', {
	      'position': 'absolute',
	      'top': '-50px',
	      'left': '-50px',
	      'right': '-50px',
	      'bottom': '-50px',
	      'background-image': 'url(' + bgurl + ')',
	      'background-size': 'cover',
	      'filter': 'blur(15px)',
	      '-webkit-filter': 'blur(15px)',
	      'z-index': -1
	    });
	  }

	  css.add('.title', {
	    'height': '32px',
	    'line-height': '32px',
	    'vertical-align': 'middle',
	    'font-size': '12px',
	    'padding': '0 14px',
	    'background': 'rgba(0,0,0,.7)',
	    'position': 'relative'
	  });

	  css.add('.title-bar', {
	    'display': 'block',
	    'content': '" "',
	    'position': 'absolute',
	    'left': 0,
	    'bottom': '-2px',
	    'border-bottom': '2px solid rgba(255,255,255,.7)',
	    'box-shadow': '0 0 3px rgba(0,0,0,.7)',
	    'transition': 'width 100ms ease-out'
	  });

	  {
	    // we calculate the max width of the title text
	    // to be almost the entire container minus the
	    // converting text, which gets shorter at the
	    // 400px threshold (see below)
	    var mw = width - (width <= 450 ? 120 : 250);
	    css.add('.title span', {
	      'color': '#fff',
	      'display': 'inline-block',
	      'max-width': mw + 'px',
	      'overflow': 'hidden',
	      'text-overflow': 'ellipsis',
	      'white-space': 'nowrap'
	    });
	  }

	  css.add('.conversion', {
	    'float': 'right',
	    'font-size': '10px',
	    'font-family': 'Helvetica, Arial'
	  });

	  css.add('.conversion span', {
	    'color': 'rgba(255,255,255,.68)'
	  });

	  if (width <= 450) {
	    css.add('.conversion .text', {
	      display: 'none'
	    });

	    css.add('.conversion .progress:before', {
	      display: 'inline',
	      content: '"Converting "'
	    });
	  }

	  return div;
	}

	module.exports = exports['default'];

/***/ },
/* 83 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = selectView;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _errorMessage = __webpack_require__(80);

	var _errorMessage2 = _interopRequireDefault(_errorMessage);

	function selectView(st) {
	  var view = undefined;
	  var data = {};
	  var width = st.width();
	  var height = st.height();

	  if ('loaded' == st.state()) {
	    if (st.converting()) {
	      view = 'converting';
	      data = {
	        width: width,
	        height: height,
	        title: st.title(),
	        progress: st.progress(),
	        bgurl: st.poster()
	      };
	    } else {
	      view = 'video';

	      var toolbar = {
	        width: width,
	        height: height,
	        at: st.at(),
	        fs: st.fs(),
	        hd: st.hd(),
	        hasHD: st.hasHD(),
	        ended: st.ended(),
	        playing: st._seekPlaying || st.playing(),
	        loaded: st.loaded(),
	        volume: st.volume(),
	        volumeShown: st.volumeShown(),
	        zoomed: st.toolbarZoomed(),
	        total: st.duration(),
	        thumb: null != st.thumbAt() ? st.thumb() : null,
	        thumbAt: st.thumbAt(),
	        hoverVolume: st.hoverVolume,
	        blurVolume: st.blurVolume,
	        volumeChanging: st.volumeChanging(),
	        retainHoverVolume: st.retainHoverVolume,
	        toggleVolume: st.toggleVolume,
	        togglePlay: function togglePlay() {
	          return st.togglePlay(false);
	        },
	        subs: st.subs(),
	        subsShowing: st.subsShowing(),
	        setVolume: st.setVolume,
	        setVolumeChanging: st.setVolumeChanging,
	        toggleFullScreen: st.toggleFullScreen,
	        seek: st.seek,
	        setHD: st.setHD,
	        setSeekDragging: st.setSeekDragging,
	        seekHover: st.seekHover,
	        seekBlur: st.seekBlur,
	        toolbarHover: st.toolbarHover,
	        toolbarBlur: st.toolbarBlur,
	        setSubsShowing: st.setSubsShowing,

	        playbackRate: st.playbackRate(),
	        setPlaybackRate: st.playbackRate.bind(st),
	        setPlaybackRateControlsShowing: st.playbackRateControlsShowing.bind(st),
	        playbackRateControlsShowing: st.playbackRateControlsShowing(),
	        qualityTooltipShown: st.qualityTooltipShown(),
	        qualityText: st.qualityText(),
	        oppositeQualityText: st.oppositeQualityText(),
	        qualityTooltipText: st.qualityTooltipText(),
	        enterQualityButton: st.enterQualityButton,
	        leaveQualityButton: st.leaveQualityButton,
	        fullscreenTooltipShown: st.fullscreenTooltipShown(),
	        showFullscreenTooltip: st.showFullscreenTooltip,
	        hideFullscreenTooltip: st.hideFullscreenTooltip,
	        fullscreenTooltipText: st.fullscreenTooltipText()
	      };

	      var titlebar = {
	        at: st.at(),
	        width: width,
	        height: height,
	        title: st.title(),
	        url: st.original(),
	        urlMP4: st.mp4(),
	        urlOGG: st.ogg(),
	        guid: st.id(),
	        sharing: st.sharing(),
	        sharable: st.sharable(),
	        shareAt: st.shareAt(),
	        shareLoop: st.shareLoop(),
	        shareAutoPlay: st.shareAutoPlay(),
	        permalink: st.permalink(),
	        ontoggle: st.toggleSharing,
	        onshareopen: st.clickShareLink,
	        setShareAt: st.setShareAt,
	        setShareLoop: st.setShareLoop,
	        setShareAutoPlay: st.setShareAutoPlay
	      };

	      data = {
	        width: width,
	        height: height,
	        titlebar: titlebar,
	        toolbar: toolbar,
	        at: st.at(),
	        fs: st.fs(),
	        seekDragging: st.seekDragging(),
	        seekAt: st.seekAt(),
	        src: st.src(),
	        loop: st.loop(),
	        poster: st.poster(),
	        volume: st.volume(),
	        hovered: st.hovered(),
	        ended: st.ended(),
	        playing: st.videoPlaying(),
	        waiting: st.waiting(),
	        sharing: st.sharing(),
	        togglePlay: st.togglePlay,
	        shimShowing: st.shimShowing(),
	        posterShowing: st.posterShowing(),
	        floatingBars: st.floatingBars(),
	        toolbarShowing: st.toolbarShowing(),
	        titlebarShowing: st.titlebarShowing(),
	        spinnerShowing: st.spinnerShowing(),
	        subActiveURL: st.subActiveURL(),
	        subTracks: st.subTracks(),
	        subDefaultCode: st.defaultLangCode(),
	        card: st.card(),
	        move: st.move,
	        hover: st.hover,
	        blur: st.blur,
	        setAt: st.setAt,
	        setLoaded: st.setLoaded,
	        setWaiting: st.setWaiting,
	        setSeeking: st.setSeeking,
	        setPlaying: st.setPlaying,
	        setDuration: st.setDuration,
	        setError: st.setVideoError,
	        videoId: st.videoId(),
	        muted: st.muted(),
	        autoplay: st.autoPlay(),
	        changeVolume: st.changeVolume,
	        preload: st.preload(),
	        playbackRate: st.playbackRate(),
	        setPlaybackRate: st.playbackRate.bind(st),
	        setPlaybackRateControlsShowing: st.playbackRateControlsShowing.bind(st),
	        playbackRateControlsShowing: st.playbackRateControlsShowing()

	      };
	    }
	  }

	  if (st.ageGated()) {
	    view = 'age-gate';
	    data = {
	      width: width,
	      height: height,
	      state: st.ageGateState(),
	      setBirthDate: st.setBirthDate
	    };
	  } else {
	    if ('error' == st.state()) {
	      view = 'error';
	      data = {
	        width: width,
	        height: height,
	        code: st.errorCode(),
	        msg: (0, _errorMessage2['default'])(st)
	      };
	    }

	    if ('loading' == st.state()) {
	      view = 'loading';
	      data = { width: width, height: height };
	    }
	  }

	  return { view: view, data: data, width: width, height: height };
	}

	module.exports = exports['default'];

/***/ },
/* 84 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = fullScreen;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _requestFullScreen = __webpack_require__(85);

	var _requestFullScreen2 = _interopRequireDefault(_requestFullScreen);

	var _exitFullScreen = __webpack_require__(86);

	var _exitFullScreen2 = _interopRequireDefault(_exitFullScreen);

	var _isFullScreen = __webpack_require__(87);

	var _isFullScreen2 = _interopRequireDefault(_isFullScreen);

	var _onFullScreen = __webpack_require__(88);

	var _onFullScreen2 = _interopRequireDefault(_onFullScreen);

	function fullScreen(el, state) {
	  var _this = this;

	  var on = undefined;
	  var summoned = undefined;

	  state.on('change fs', function (v) {
	    if (v) {
	      if (!(0, _isFullScreen2['default'])()) {
	        summoned = true;
	        w = state.width();
	        h = state.height();
	        (0, _requestFullScreen2['default'])(el);
	      }
	    } else if ((0, _isFullScreen2['default'])()) {
	      (0, _exitFullScreen2['default'])();
	    }
	  });

	  // we have to set up the handler separately
	  // because the full screen exist might
	  // be triggered by pressing escape
	  var w = undefined,
	      h = undefined;
	  var cancel = (0, _onFullScreen2['default'])(function (ev) {
	    if (summoned) {
	      on = !on;
	      if (on) {
	        state.width(window.screen.width);
	        state.height(window.screen.height);
	      } else {
	        state.fs(false);
	        state.width(w);
	        state.height(h);
	        setTimeout((function (w, h) {
	          state.width(w);
	          state.height(h);
	        }).bind(_this, w, h), 0);
	        summoned = w = h = on = null;
	      }
	    }
	  });

	  return function () {
	    if (state.fs() && (0, _isFullScreen2['default'])()) (0, _exitFullScreen2['default'])();
	    cancel();
	  };
	}

	module.exports = exports['default'];

/***/ },
/* 85 */
/***/ function(module, exports) {

	"use strict";

	Object.defineProperty(exports, "__esModule", {
	  value: true
	});
	exports["default"] = setFullScreen;

	function setFullScreen(el) {
	  if (el.requestFullscreen) {
	    el.requestFullscreen();
	  } else if (el.msRequestFullscreen) {
	    el.msRequestFullscreen();
	  } else if (el.mozRequestFullScreen) {
	    el.mozRequestFullScreen();
	  } else if (el.webkitRequestFullscreen) {
	    el.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT);
	  }
	}

	module.exports = exports["default"];



/***/ },
/* 86 */
/***/ function(module, exports) {

	"use strict";

	Object.defineProperty(exports, "__esModule", {
	  value: true
	});
	exports["default"] = exitFullScreen;

	function exitFullScreen() {
	  if (document.exitFullscreen) {
	    document.exitFullscreen();
	  } else if (document.msExitFullscreen) {
	    document.msExitFullscreen();
	  } else if (document.mozCancelFullScreen) {
	    document.mozCancelFullScreen();
	  } else if (document.webkitExitFullscreen) {
	    document.webkitExitFullscreen();
	  }
	}

	module.exports = exports["default"];



/***/ },
/* 87 */
/***/ function(module, exports) {

	"use strict";

	Object.defineProperty(exports, "__esModule", {
	  value: true
	});
	exports["default"] = isFullScreen;

	function isFullScreen() {
	  return document.webkitIsFullScreen || document.mozFullScreen || document.msFullscreenElement != null;
	}

	module.exports = exports["default"];



/***/ },
/* 88 */
/***/ function(module, exports) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = fullScreenChange;
	var evs = ['webkitfullscreenchange', 'mozfullscreenchange', 'fullscreenchange', 'MSFullscreenChange'];

	function fullScreenChange(fn) {
	  evs.forEach(function (e) {
	    return document.addEventListener(e, fn, false);
	  });
	  return function () {
	    evs.forEach(function (e2) {
	      return document.removeEventListener(e2, fn, false);
	    });
	  };
	}

	module.exports = exports['default'];



/***/ },
/* 89 */
/***/ function(module, exports) {

	/* WEBPACK VAR INJECTION */(function(global) {// factories for creating persistent stores in localStorage.

	// Creates a persisten store for a specific state key.
	// applies the stored value, optionally validating it.
	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	var persistentStore = function persistentStore(stateKey, accessor) {
	  var validator = arguments.length <= 2 || arguments[2] === undefined ? null : arguments[2];

	  var validate = validator ? validator : function (v) {
	    return true;
	  };
	  return function (state) {
	    var persistedValue = accessor();
	    if (validate(persistedValue)) {
	      state[stateKey](persistedValue);
	    }
	    state.on('change ' + stateKey, accessor);
	  };
	};

	// creates a storage accessor (getter and setter) for {name}
	var makeStorageAccessor = function makeStorageAccessor(name, options) {
	  return function (newValue) {
	    if (arguments.length) {
	      try {
	        localStorage[name] = newValue;
	      } catch (e) {
	        // quota exceeded?
	        if (global.console) {
	          console.error(e);
	        }
	      }
	    } else {
	      try {
	        if (global.localStorage && name in localStorage) {
	          var storedValue = localStorage[name];
	          return options.valueTransformer ? options.valueTransformer(storedValue) : storedValue;
	        }
	      } catch (e) {
	        // possible security error from browser permissions
	        if (global.console) console.error(e);
	      }
	    }
	  };
	};

	var volume = makeStorageAccessor('volume', { valueTransformer: Number });

	var hd = makeStorageAccessor('hd', { valueTransformer: Boolean });

	var storeVolume = persistentStore('volume', volume, isFinite);

	exports.storeVolume = storeVolume;
	var storeHd = persistentStore('hd', hd);
	exports.storeHd = storeHd;
	/* WEBPACK VAR INJECTION */}.call(exports, (function() { return this; }())))

/***/ },
/* 90 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = autoresize;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _rafDebounce = __webpack_require__(25);

	var _rafDebounce2 = _interopRequireDefault(_rafDebounce);

	function autoresize(el, state) {
	  var width = state.width();

	  var resize = function resize() {
	    if (!state.fs()) {
	      state.setWidthConstrain(Math.min(el.offsetWidth, width));
	    }
	  };

	  var _debounce = (0, _rafDebounce2['default'])(resize);

	  var onresize = _debounce.fn;
	  var cancel = _debounce.cancel;

	  resize();
	  window.addEventListener('resize', onresize, false);

	  return function () {
	    cancel();
	    window.removeEventListener('resize', onresize, false);
	  };
	}

	module.exports = exports['default'];

/***/ },
/* 91 */
/***/ function(module, exports) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = keyboard;

	function keyboard(el, state) {
	  var focused = false;
	  var focus = function focus() {
	    return focused = true;
	  };
	  var blur = function blur() {
	    return focused = false;
	  };

	  // get the actual rendered video
	  el = el.childNodes[0];

	  // the order of these capture events is key
	  // (no pun intended) to maintain the correct
	  // `focused` state flag
	  el.addEventListener('click', focus, true);
	  document.addEventListener('click', blur, true);

	  document.addEventListener('keydown', key, true);

	  function key(e) {
	    if (!focused || e.metaKey || e.ctrlKey || e.altKey) return;
	    if (32 === e.keyCode) state.togglePlay(); // spacebar
	    else if (37 === e.keyCode) state.back(); // left arrow
	      else if (39 === e.keyCode) state.forward(); // right arrow
	        else if (70 === e.keyCode) state.toggleFullScreen(); // `f`
	          else if (77 === e.keyCode) state.toggleVolume(); // `m`
	            else return;
	    e.preventDefault();
	  }

	  return function () {
	    document.removeEventListener('keydown', key, true);
	    el.removeEventListener('click', focus, true);
	    document.removeEventListener('click', blur, true);
	  };
	}

	module.exports = exports['default'];

/***/ },
/* 92 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = autoplay;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _rafDebounce = __webpack_require__(25);

	var _rafDebounce2 = _interopRequireDefault(_rafDebounce);

	var supportsVisibility = 'boolean' == typeof isPageVisible();

	function autoplay(el, state) {
	  var _ref = arguments.length <= 2 || arguments[2] === undefined ? {} : arguments[2];

	  var _ref$onScroll = _ref.onScroll;
	  var onScroll = _ref$onScroll === undefined ? false : _ref$onScroll;

	  var play = function play() {
	    // avoid toolbars!
	    state.play({ hover: false });
	  };

	  var pause = function pause() {
	    state.pause();
	    state.setWaiting(false);
	  };

	  var isVisible = function isVisible() {
	    if (supportsVisibility && !isPageVisible()) return false;

	    var rect = el.children[0].getBoundingClientRect();
	    var height = window.innerHeight || document.documentElement.clientHeight;
	    var width = window.innerWidth || document.documentElement.clientWidth;

	    return rect.top >= 0 && rect.left >= 0 && rect.bottom <= height && rect.right <= width;
	  };

	  var cleanupSetup = undefined;
	  var setup = function setup() {
	    // If the player is already visible, then do nothing.
	    if (isVisible()) {
	      return;
	    }

	    // We don't want videos to autoplay when they're below the fold.
	    pause();

	    var checkPlay = function checkPlay() {
	      if (isVisible()) {
	        play();
	        cleanupSetup();
	      }
	    };

	    var _debounce = (0, _rafDebounce2['default'])(checkPlay);

	    var onscroll = _debounce.fn;
	    var cancel = _debounce.cancel;

	    cleanupSetup = function () {
	      cancel();
	      window.removeEventListener('scroll', onscroll);
	      window.removeEventListener('resize', onscroll);
	      document.removeEventListener('msvisibilitychange', checkPlay);
	      document.removeEventListener('mozvisibilitychange', checkPlay);
	      document.removeEventListener('webkitvisibilitychange', checkPlay);
	    };

	    window.addEventListener('scroll', onscroll);
	    window.addEventListener('resize', onscroll);
	    document.addEventListener('msvisibilitychange', checkPlay);
	    document.addEventListener('mozvisibilitychange', checkPlay);
	    document.addEventListener('webkitvisibilitychange', checkPlay);
	  };

	  function checkSetup() {
	    if ('loaded' == state.state()) {
	      setup();
	    } else if (cleanupSetup) {
	      // in case we change state and
	      // were previously setup
	      cleanupSetup();
	    }
	  }

	  function cleanup() {
	    state.removeListener('change state', checkSetup);
	    if (cleanupSetup) cleanupSetup();
	  };

	  // We only need to run this if we're set to autoload on-scroll.
	  if (onScroll) checkSetup();
	  state.on('change state', checkSetup);

	  return cleanup;
	}

	function isPageVisible() {
	  if (null == document.msHidden && null == document.webkitHidden && null == document.mozHidden && null == document.msHidden) return;
	  return false === document.webkitHidden || false === document.msHidden || false === document.mozHidden || false === document.msHidden;
	}
	module.exports = exports['default'];

/***/ },
/* 93 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = preloadGrids;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _thumbUrl = __webpack_require__(19);

	var _thumbUrl2 = _interopRequireDefault(_thumbUrl);

	function preloadGrids(state) {
	  var imgs = [];
	  var onchange = function onchange(d) {
	    if ('loaded' == d && state.duration()) {
	      // in case the `id` changed and the
	      // same state fires `loaded` twice
	      imgs.forEach(function (img) {
	        return img.src = '';
	      });

	      var id = state.id();
	      var dur = state.duration();
	      var max = state.thumbGridMax();
	      var cnt = Math.ceil(dur / 10 / max) * max;
	      var inv = Math.max(1, Math.floor(dur / cnt));
	      var every = max * inv;
	      var w = state.thumbWidth();
	      var h = state.thumbHeight();
	      var _d = state.birthDate();
	      var s = 0;
	      var urls = [];

	      while (s < dur) {
	        urls.push((0, _thumbUrl2['default'])(id, s, max, inv, w, h, _d));
	        s += inv * max;
	      }

	      // load in reverse order to prioritize the areas
	      // where the user is most likely to start seeking
	      imgs = urls.reverse().map(function (url) {
	        var img = new Image();
	        img.src = url;
	        return img;
	      });
	    }
	  };

	  state.on('change state', onchange);

	  return function () {
	    imgs.forEach(function (img) {
	      return img.src = '';
	    });
	    state.removeListener('change state', onchange);
	  };
	}

	module.exports = exports['default'];

/***/ },
/* 94 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
	  value: true
	});
	exports['default'] = report;

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	var _superagent = __webpack_require__(13);

	var _superagent2 = _interopRequireDefault(_superagent);

	var URL = 'https://pixel.wp.com/v.gif';

	function report(state) {
	  var beatTimer = undefined;
	  var beating = false;

	  state.on('change state', function (v) {
	    if ('loaded' == state.state()) impression();
	  });

	  state.on('change playing', function (v) {
	    if (v) {
	      play();
	      beating = true;
	      beatTimer = setTimeout(beat, 10000);
	    } else {
	      cancelBeat();
	    }
	  });

	  state.on('change hd', impression);

	  function format() {
	    return state.hd() ? 'fmt_dvd' : 'fmt_std';
	  }

	  function url() {
	    return URL + '?v=wpcomv&sid=0&site=default' + '&blog=' + state.data().blog_id + '&post=' + state.data().post_id + '&video_fmt=' + format() + '&page_url=' + encodeURIComponent(window.location.href) + '&rand=' + Math.random().toString(36).substr(7);
	  }

	  var impRequest = undefined;
	  function impression() {
	    impRequest = new Image();
	    impRequest.src = url() + '&video_impression=1';
	  }

	  var playRequest = undefined;
	  function play() {
	    playRequest = new Image();
	    playRequest.src = url() + '&video_play=1';
	  }

	  var beatRequest = undefined;
	  function beat() {
	    beatRequest = new Image();
	    beatRequest.src = url() + '&t=10';
	    beatRequest.onload = function () {
	      if (beating) {
	        beatTimer = setTimeout(beat, 10000);
	      }
	    };
	  }

	  function cancelBeat() {
	    if (beating) {
	      beating = false;
	      if (beatRequest) beatRequest.src = '';
	      clearTimeout(beatTimer);
	    }
	  }

	  return function () {
	    if (impRequest) impRequest.src = '';
	    if (playRequest) playRequest.src = '';
	    cancelBeat();
	  };
	}

	module.exports = exports['default'];

/***/ },
/* 95 */
/***/ function(module, exports, __webpack_require__) {

	var require;/* WEBPACK VAR INJECTION */(function(process, global) {/*!
	 * @overview es6-promise - a tiny implementation of Promises/A+.
	 * @copyright Copyright (c) 2014 Yehuda Katz, Tom Dale, Stefan Penner and contributors (Conversion to ES6 API by Jake Archibald)
	 * @license   Licensed under MIT license
	 *            See https://raw.githubusercontent.com/stefanpenner/es6-promise/master/LICENSE
	 * @version   4.1.1
	 */

	(function (global, factory) {
		 true ? module.exports = factory() :
		typeof define === 'function' && define.amd ? define(factory) :
		(global.ES6Promise = factory());
	}(this, (function () { 'use strict';

	function objectOrFunction(x) {
	  var type = typeof x;
	  return x !== null && (type === 'object' || type === 'function');
	}

	function isFunction(x) {
	  return typeof x === 'function';
	}

	var _isArray = undefined;
	if (Array.isArray) {
	  _isArray = Array.isArray;
	} else {
	  _isArray = function (x) {
	    return Object.prototype.toString.call(x) === '[object Array]';
	  };
	}

	var isArray = _isArray;

	var len = 0;
	var vertxNext = undefined;
	var customSchedulerFn = undefined;

	var asap = function asap(callback, arg) {
	  queue[len] = callback;
	  queue[len + 1] = arg;
	  len += 2;
	  if (len === 2) {
	    // If len is 2, that means that we need to schedule an async flush.
	    // If additional callbacks are queued before the queue is flushed, they
	    // will be processed by this flush that we are scheduling.
	    if (customSchedulerFn) {
	      customSchedulerFn(flush);
	    } else {
	      scheduleFlush();
	    }
	  }
	};

	function setScheduler(scheduleFn) {
	  customSchedulerFn = scheduleFn;
	}

	function setAsap(asapFn) {
	  asap = asapFn;
	}

	var browserWindow = typeof window !== 'undefined' ? window : undefined;
	var browserGlobal = browserWindow || {};
	var BrowserMutationObserver = browserGlobal.MutationObserver || browserGlobal.WebKitMutationObserver;
	var isNode = typeof self === 'undefined' && typeof process !== 'undefined' && ({}).toString.call(process) === '[object process]';

	// test for web worker but not in IE10
	var isWorker = typeof Uint8ClampedArray !== 'undefined' && typeof importScripts !== 'undefined' && typeof MessageChannel !== 'undefined';

	// node
	function useNextTick() {
	  // node version 0.10.x displays a deprecation warning when nextTick is used recursively
	  // see https://github.com/cujojs/when/issues/410 for details
	  return function () {
	    return process.nextTick(flush);
	  };
	}

	// vertx
	function useVertxTimer() {
	  if (typeof vertxNext !== 'undefined') {
	    return function () {
	      vertxNext(flush);
	    };
	  }

	  return useSetTimeout();
	}

	function useMutationObserver() {
	  var iterations = 0;
	  var observer = new BrowserMutationObserver(flush);
	  var node = document.createTextNode('');
	  observer.observe(node, { characterData: true });

	  return function () {
	    node.data = iterations = ++iterations % 2;
	  };
	}

	// web worker
	function useMessageChannel() {
	  var channel = new MessageChannel();
	  channel.port1.onmessage = flush;
	  return function () {
	    return channel.port2.postMessage(0);
	  };
	}

	function useSetTimeout() {
	  // Store setTimeout reference so es6-promise will be unaffected by
	  // other code modifying setTimeout (like sinon.useFakeTimers())
	  var globalSetTimeout = setTimeout;
	  return function () {
	    return globalSetTimeout(flush, 1);
	  };
	}

	var queue = new Array(1000);
	function flush() {
	  for (var i = 0; i < len; i += 2) {
	    var callback = queue[i];
	    var arg = queue[i + 1];

	    callback(arg);

	    queue[i] = undefined;
	    queue[i + 1] = undefined;
	  }

	  len = 0;
	}

	function attemptVertx() {
	  try {
	    var r = require;
	    var vertx = __webpack_require__(96);
	    vertxNext = vertx.runOnLoop || vertx.runOnContext;
	    return useVertxTimer();
	  } catch (e) {
	    return useSetTimeout();
	  }
	}

	var scheduleFlush = undefined;
	// Decide what async method to use to triggering processing of queued callbacks:
	if (isNode) {
	  scheduleFlush = useNextTick();
	} else if (BrowserMutationObserver) {
	  scheduleFlush = useMutationObserver();
	} else if (isWorker) {
	  scheduleFlush = useMessageChannel();
	} else if (browserWindow === undefined && "function" === 'function') {
	  scheduleFlush = attemptVertx();
	} else {
	  scheduleFlush = useSetTimeout();
	}

	function then(onFulfillment, onRejection) {
	  var _arguments = arguments;

	  var parent = this;

	  var child = new this.constructor(noop);

	  if (child[PROMISE_ID] === undefined) {
	    makePromise(child);
	  }

	  var _state = parent._state;

	  if (_state) {
	    (function () {
	      var callback = _arguments[_state - 1];
	      asap(function () {
	        return invokeCallback(_state, child, callback, parent._result);
	      });
	    })();
	  } else {
	    subscribe(parent, child, onFulfillment, onRejection);
	  }

	  return child;
	}

	/**
	  `Promise.resolve` returns a promise that will become resolved with the
	  passed `value`. It is shorthand for the following:

	  ```javascript
	  let promise = new Promise(function(resolve, reject){
	    resolve(1);
	  });

	  promise.then(function(value){
	    // value === 1
	  });
	  ```

	  Instead of writing the above, your code now simply becomes the following:

	  ```javascript
	  let promise = Promise.resolve(1);

	  promise.then(function(value){
	    // value === 1
	  });
	  ```

	  @method resolve
	  @static
	  @param {Any} value value that the returned promise will be resolved with
	  Useful for tooling.
	  @return {Promise} a promise that will become fulfilled with the given
	  `value`
	*/
	function resolve$1(object) {
	  /*jshint validthis:true */
	  var Constructor = this;

	  if (object && typeof object === 'object' && object.constructor === Constructor) {
	    return object;
	  }

	  var promise = new Constructor(noop);
	  resolve(promise, object);
	  return promise;
	}

	var PROMISE_ID = Math.random().toString(36).substring(16);

	function noop() {}

	var PENDING = void 0;
	var FULFILLED = 1;
	var REJECTED = 2;

	var GET_THEN_ERROR = new ErrorObject();

	function selfFulfillment() {
	  return new TypeError("You cannot resolve a promise with itself");
	}

	function cannotReturnOwn() {
	  return new TypeError('A promises callback cannot return that same promise.');
	}

	function getThen(promise) {
	  try {
	    return promise.then;
	  } catch (error) {
	    GET_THEN_ERROR.error = error;
	    return GET_THEN_ERROR;
	  }
	}

	function tryThen(then$$1, value, fulfillmentHandler, rejectionHandler) {
	  try {
	    then$$1.call(value, fulfillmentHandler, rejectionHandler);
	  } catch (e) {
	    return e;
	  }
	}

	function handleForeignThenable(promise, thenable, then$$1) {
	  asap(function (promise) {
	    var sealed = false;
	    var error = tryThen(then$$1, thenable, function (value) {
	      if (sealed) {
	        return;
	      }
	      sealed = true;
	      if (thenable !== value) {
	        resolve(promise, value);
	      } else {
	        fulfill(promise, value);
	      }
	    }, function (reason) {
	      if (sealed) {
	        return;
	      }
	      sealed = true;

	      reject(promise, reason);
	    }, 'Settle: ' + (promise._label || ' unknown promise'));

	    if (!sealed && error) {
	      sealed = true;
	      reject(promise, error);
	    }
	  }, promise);
	}

	function handleOwnThenable(promise, thenable) {
	  if (thenable._state === FULFILLED) {
	    fulfill(promise, thenable._result);
	  } else if (thenable._state === REJECTED) {
	    reject(promise, thenable._result);
	  } else {
	    subscribe(thenable, undefined, function (value) {
	      return resolve(promise, value);
	    }, function (reason) {
	      return reject(promise, reason);
	    });
	  }
	}

	function handleMaybeThenable(promise, maybeThenable, then$$1) {
	  if (maybeThenable.constructor === promise.constructor && then$$1 === then && maybeThenable.constructor.resolve === resolve$1) {
	    handleOwnThenable(promise, maybeThenable);
	  } else {
	    if (then$$1 === GET_THEN_ERROR) {
	      reject(promise, GET_THEN_ERROR.error);
	      GET_THEN_ERROR.error = null;
	    } else if (then$$1 === undefined) {
	      fulfill(promise, maybeThenable);
	    } else if (isFunction(then$$1)) {
	      handleForeignThenable(promise, maybeThenable, then$$1);
	    } else {
	      fulfill(promise, maybeThenable);
	    }
	  }
	}

	function resolve(promise, value) {
	  if (promise === value) {
	    reject(promise, selfFulfillment());
	  } else if (objectOrFunction(value)) {
	    handleMaybeThenable(promise, value, getThen(value));
	  } else {
	    fulfill(promise, value);
	  }
	}

	function publishRejection(promise) {
	  if (promise._onerror) {
	    promise._onerror(promise._result);
	  }

	  publish(promise);
	}

	function fulfill(promise, value) {
	  if (promise._state !== PENDING) {
	    return;
	  }

	  promise._result = value;
	  promise._state = FULFILLED;

	  if (promise._subscribers.length !== 0) {
	    asap(publish, promise);
	  }
	}

	function reject(promise, reason) {
	  if (promise._state !== PENDING) {
	    return;
	  }
	  promise._state = REJECTED;
	  promise._result = reason;

	  asap(publishRejection, promise);
	}

	function subscribe(parent, child, onFulfillment, onRejection) {
	  var _subscribers = parent._subscribers;
	  var length = _subscribers.length;

	  parent._onerror = null;

	  _subscribers[length] = child;
	  _subscribers[length + FULFILLED] = onFulfillment;
	  _subscribers[length + REJECTED] = onRejection;

	  if (length === 0 && parent._state) {
	    asap(publish, parent);
	  }
	}

	function publish(promise) {
	  var subscribers = promise._subscribers;
	  var settled = promise._state;

	  if (subscribers.length === 0) {
	    return;
	  }

	  var child = undefined,
	      callback = undefined,
	      detail = promise._result;

	  for (var i = 0; i < subscribers.length; i += 3) {
	    child = subscribers[i];
	    callback = subscribers[i + settled];

	    if (child) {
	      invokeCallback(settled, child, callback, detail);
	    } else {
	      callback(detail);
	    }
	  }

	  promise._subscribers.length = 0;
	}

	function ErrorObject() {
	  this.error = null;
	}

	var TRY_CATCH_ERROR = new ErrorObject();

	function tryCatch(callback, detail) {
	  try {
	    return callback(detail);
	  } catch (e) {
	    TRY_CATCH_ERROR.error = e;
	    return TRY_CATCH_ERROR;
	  }
	}

	function invokeCallback(settled, promise, callback, detail) {
	  var hasCallback = isFunction(callback),
	      value = undefined,
	      error = undefined,
	      succeeded = undefined,
	      failed = undefined;

	  if (hasCallback) {
	    value = tryCatch(callback, detail);

	    if (value === TRY_CATCH_ERROR) {
	      failed = true;
	      error = value.error;
	      value.error = null;
	    } else {
	      succeeded = true;
	    }

	    if (promise === value) {
	      reject(promise, cannotReturnOwn());
	      return;
	    }
	  } else {
	    value = detail;
	    succeeded = true;
	  }

	  if (promise._state !== PENDING) {
	    // noop
	  } else if (hasCallback && succeeded) {
	      resolve(promise, value);
	    } else if (failed) {
	      reject(promise, error);
	    } else if (settled === FULFILLED) {
	      fulfill(promise, value);
	    } else if (settled === REJECTED) {
	      reject(promise, value);
	    }
	}

	function initializePromise(promise, resolver) {
	  try {
	    resolver(function resolvePromise(value) {
	      resolve(promise, value);
	    }, function rejectPromise(reason) {
	      reject(promise, reason);
	    });
	  } catch (e) {
	    reject(promise, e);
	  }
	}

	var id = 0;
	function nextId() {
	  return id++;
	}

	function makePromise(promise) {
	  promise[PROMISE_ID] = id++;
	  promise._state = undefined;
	  promise._result = undefined;
	  promise._subscribers = [];
	}

	function Enumerator$1(Constructor, input) {
	  this._instanceConstructor = Constructor;
	  this.promise = new Constructor(noop);

	  if (!this.promise[PROMISE_ID]) {
	    makePromise(this.promise);
	  }

	  if (isArray(input)) {
	    this.length = input.length;
	    this._remaining = input.length;

	    this._result = new Array(this.length);

	    if (this.length === 0) {
	      fulfill(this.promise, this._result);
	    } else {
	      this.length = this.length || 0;
	      this._enumerate(input);
	      if (this._remaining === 0) {
	        fulfill(this.promise, this._result);
	      }
	    }
	  } else {
	    reject(this.promise, validationError());
	  }
	}

	function validationError() {
	  return new Error('Array Methods must be provided an Array');
	}

	Enumerator$1.prototype._enumerate = function (input) {
	  for (var i = 0; this._state === PENDING && i < input.length; i++) {
	    this._eachEntry(input[i], i);
	  }
	};

	Enumerator$1.prototype._eachEntry = function (entry, i) {
	  var c = this._instanceConstructor;
	  var resolve$$1 = c.resolve;

	  if (resolve$$1 === resolve$1) {
	    var _then = getThen(entry);

	    if (_then === then && entry._state !== PENDING) {
	      this._settledAt(entry._state, i, entry._result);
	    } else if (typeof _then !== 'function') {
	      this._remaining--;
	      this._result[i] = entry;
	    } else if (c === Promise$2) {
	      var promise = new c(noop);
	      handleMaybeThenable(promise, entry, _then);
	      this._willSettleAt(promise, i);
	    } else {
	      this._willSettleAt(new c(function (resolve$$1) {
	        return resolve$$1(entry);
	      }), i);
	    }
	  } else {
	    this._willSettleAt(resolve$$1(entry), i);
	  }
	};

	Enumerator$1.prototype._settledAt = function (state, i, value) {
	  var promise = this.promise;

	  if (promise._state === PENDING) {
	    this._remaining--;

	    if (state === REJECTED) {
	      reject(promise, value);
	    } else {
	      this._result[i] = value;
	    }
	  }

	  if (this._remaining === 0) {
	    fulfill(promise, this._result);
	  }
	};

	Enumerator$1.prototype._willSettleAt = function (promise, i) {
	  var enumerator = this;

	  subscribe(promise, undefined, function (value) {
	    return enumerator._settledAt(FULFILLED, i, value);
	  }, function (reason) {
	    return enumerator._settledAt(REJECTED, i, reason);
	  });
	};

	/**
	  `Promise.all` accepts an array of promises, and returns a new promise which
	  is fulfilled with an array of fulfillment values for the passed promises, or
	  rejected with the reason of the first passed promise to be rejected. It casts all
	  elements of the passed iterable to promises as it runs this algorithm.

	  Example:

	  ```javascript
	  let promise1 = resolve(1);
	  let promise2 = resolve(2);
	  let promise3 = resolve(3);
	  let promises = [ promise1, promise2, promise3 ];

	  Promise.all(promises).then(function(array){
	    // The array here would be [ 1, 2, 3 ];
	  });
	  ```

	  If any of the `promises` given to `all` are rejected, the first promise
	  that is rejected will be given as an argument to the returned promises's
	  rejection handler. For example:

	  Example:

	  ```javascript
	  let promise1 = resolve(1);
	  let promise2 = reject(new Error("2"));
	  let promise3 = reject(new Error("3"));
	  let promises = [ promise1, promise2, promise3 ];

	  Promise.all(promises).then(function(array){
	    // Code here never runs because there are rejected promises!
	  }, function(error) {
	    // error.message === "2"
	  });
	  ```

	  @method all
	  @static
	  @param {Array} entries array of promises
	  @param {String} label optional string for labeling the promise.
	  Useful for tooling.
	  @return {Promise} promise that is fulfilled when all `promises` have been
	  fulfilled, or rejected if any of them become rejected.
	  @static
	*/
	function all$1(entries) {
	  return new Enumerator$1(this, entries).promise;
	}

	/**
	  `Promise.race` returns a new promise which is settled in the same way as the
	  first passed promise to settle.

	  Example:

	  ```javascript
	  let promise1 = new Promise(function(resolve, reject){
	    setTimeout(function(){
	      resolve('promise 1');
	    }, 200);
	  });

	  let promise2 = new Promise(function(resolve, reject){
	    setTimeout(function(){
	      resolve('promise 2');
	    }, 100);
	  });

	  Promise.race([promise1, promise2]).then(function(result){
	    // result === 'promise 2' because it was resolved before promise1
	    // was resolved.
	  });
	  ```

	  `Promise.race` is deterministic in that only the state of the first
	  settled promise matters. For example, even if other promises given to the
	  `promises` array argument are resolved, but the first settled promise has
	  become rejected before the other promises became fulfilled, the returned
	  promise will become rejected:

	  ```javascript
	  let promise1 = new Promise(function(resolve, reject){
	    setTimeout(function(){
	      resolve('promise 1');
	    }, 200);
	  });

	  let promise2 = new Promise(function(resolve, reject){
	    setTimeout(function(){
	      reject(new Error('promise 2'));
	    }, 100);
	  });

	  Promise.race([promise1, promise2]).then(function(result){
	    // Code here never runs
	  }, function(reason){
	    // reason.message === 'promise 2' because promise 2 became rejected before
	    // promise 1 became fulfilled
	  });
	  ```

	  An example real-world use case is implementing timeouts:

	  ```javascript
	  Promise.race([ajax('foo.json'), timeout(5000)])
	  ```

	  @method race
	  @static
	  @param {Array} promises array of promises to observe
	  Useful for tooling.
	  @return {Promise} a promise which settles in the same way as the first passed
	  promise to settle.
	*/
	function race$1(entries) {
	  /*jshint validthis:true */
	  var Constructor = this;

	  if (!isArray(entries)) {
	    return new Constructor(function (_, reject) {
	      return reject(new TypeError('You must pass an array to race.'));
	    });
	  } else {
	    return new Constructor(function (resolve, reject) {
	      var length = entries.length;
	      for (var i = 0; i < length; i++) {
	        Constructor.resolve(entries[i]).then(resolve, reject);
	      }
	    });
	  }
	}

	/**
	  `Promise.reject` returns a promise rejected with the passed `reason`.
	  It is shorthand for the following:

	  ```javascript
	  let promise = new Promise(function(resolve, reject){
	    reject(new Error('WHOOPS'));
	  });

	  promise.then(function(value){
	    // Code here doesn't run because the promise is rejected!
	  }, function(reason){
	    // reason.message === 'WHOOPS'
	  });
	  ```

	  Instead of writing the above, your code now simply becomes the following:

	  ```javascript
	  let promise = Promise.reject(new Error('WHOOPS'));

	  promise.then(function(value){
	    // Code here doesn't run because the promise is rejected!
	  }, function(reason){
	    // reason.message === 'WHOOPS'
	  });
	  ```

	  @method reject
	  @static
	  @param {Any} reason value that the returned promise will be rejected with.
	  Useful for tooling.
	  @return {Promise} a promise rejected with the given `reason`.
	*/
	function reject$1(reason) {
	  /*jshint validthis:true */
	  var Constructor = this;
	  var promise = new Constructor(noop);
	  reject(promise, reason);
	  return promise;
	}

	function needsResolver() {
	  throw new TypeError('You must pass a resolver function as the first argument to the promise constructor');
	}

	function needsNew() {
	  throw new TypeError("Failed to construct 'Promise': Please use the 'new' operator, this object constructor cannot be called as a function.");
	}

	/**
	  Promise objects represent the eventual result of an asynchronous operation. The
	  primary way of interacting with a promise is through its `then` method, which
	  registers callbacks to receive either a promise's eventual value or the reason
	  why the promise cannot be fulfilled.

	  Terminology
	  -----------

	  - `promise` is an object or function with a `then` method whose behavior conforms to this specification.
	  - `thenable` is an object or function that defines a `then` method.
	  - `value` is any legal JavaScript value (including undefined, a thenable, or a promise).
	  - `exception` is a value that is thrown using the throw statement.
	  - `reason` is a value that indicates why a promise was rejected.
	  - `settled` the final resting state of a promise, fulfilled or rejected.

	  A promise can be in one of three states: pending, fulfilled, or rejected.

	  Promises that are fulfilled have a fulfillment value and are in the fulfilled
	  state.  Promises that are rejected have a rejection reason and are in the
	  rejected state.  A fulfillment value is never a thenable.

	  Promises can also be said to *resolve* a value.  If this value is also a
	  promise, then the original promise's settled state will match the value's
	  settled state.  So a promise that *resolves* a promise that rejects will
	  itself reject, and a promise that *resolves* a promise that fulfills will
	  itself fulfill.


	  Basic Usage:
	  ------------

	  ```js
	  let promise = new Promise(function(resolve, reject) {
	    // on success
	    resolve(value);

	    // on failure
	    reject(reason);
	  });

	  promise.then(function(value) {
	    // on fulfillment
	  }, function(reason) {
	    // on rejection
	  });
	  ```

	  Advanced Usage:
	  ---------------

	  Promises shine when abstracting away asynchronous interactions such as
	  `XMLHttpRequest`s.

	  ```js
	  function getJSON(url) {
	    return new Promise(function(resolve, reject){
	      let xhr = new XMLHttpRequest();

	      xhr.open('GET', url);
	      xhr.onreadystatechange = handler;
	      xhr.responseType = 'json';
	      xhr.setRequestHeader('Accept', 'application/json');
	      xhr.send();

	      function handler() {
	        if (this.readyState === this.DONE) {
	          if (this.status === 200) {
	            resolve(this.response);
	          } else {
	            reject(new Error('getJSON: `' + url + '` failed with status: [' + this.status + ']'));
	          }
	        }
	      };
	    });
	  }

	  getJSON('/posts.json').then(function(json) {
	    // on fulfillment
	  }, function(reason) {
	    // on rejection
	  });
	  ```

	  Unlike callbacks, promises are great composable primitives.

	  ```js
	  Promise.all([
	    getJSON('/posts'),
	    getJSON('/comments')
	  ]).then(function(values){
	    values[0] // => postsJSON
	    values[1] // => commentsJSON

	    return values;
	  });
	  ```

	  @class Promise
	  @param {function} resolver
	  Useful for tooling.
	  @constructor
	*/
	function Promise$2(resolver) {
	  this[PROMISE_ID] = nextId();
	  this._result = this._state = undefined;
	  this._subscribers = [];

	  if (noop !== resolver) {
	    typeof resolver !== 'function' && needsResolver();
	    this instanceof Promise$2 ? initializePromise(this, resolver) : needsNew();
	  }
	}

	Promise$2.all = all$1;
	Promise$2.race = race$1;
	Promise$2.resolve = resolve$1;
	Promise$2.reject = reject$1;
	Promise$2._setScheduler = setScheduler;
	Promise$2._setAsap = setAsap;
	Promise$2._asap = asap;

	Promise$2.prototype = {
	  constructor: Promise$2,

	  /**
	    The primary way of interacting with a promise is through its `then` method,
	    which registers callbacks to receive either a promise's eventual value or the
	    reason why the promise cannot be fulfilled.
	  
	    ```js
	    findUser().then(function(user){
	      // user is available
	    }, function(reason){
	      // user is unavailable, and you are given the reason why
	    });
	    ```
	  
	    Chaining
	    --------
	  
	    The return value of `then` is itself a promise.  This second, 'downstream'
	    promise is resolved with the return value of the first promise's fulfillment
	    or rejection handler, or rejected if the handler throws an exception.
	  
	    ```js
	    findUser().then(function (user) {
	      return user.name;
	    }, function (reason) {
	      return 'default name';
	    }).then(function (userName) {
	      // If `findUser` fulfilled, `userName` will be the user's name, otherwise it
	      // will be `'default name'`
	    });
	  
	    findUser().then(function (user) {
	      throw new Error('Found user, but still unhappy');
	    }, function (reason) {
	      throw new Error('`findUser` rejected and we're unhappy');
	    }).then(function (value) {
	      // never reached
	    }, function (reason) {
	      // if `findUser` fulfilled, `reason` will be 'Found user, but still unhappy'.
	      // If `findUser` rejected, `reason` will be '`findUser` rejected and we're unhappy'.
	    });
	    ```
	    If the downstream promise does not specify a rejection handler, rejection reasons will be propagated further downstream.
	  
	    ```js
	    findUser().then(function (user) {
	      throw new PedagogicalException('Upstream error');
	    }).then(function (value) {
	      // never reached
	    }).then(function (value) {
	      // never reached
	    }, function (reason) {
	      // The `PedgagocialException` is propagated all the way down to here
	    });
	    ```
	  
	    Assimilation
	    ------------
	  
	    Sometimes the value you want to propagate to a downstream promise can only be
	    retrieved asynchronously. This can be achieved by returning a promise in the
	    fulfillment or rejection handler. The downstream promise will then be pending
	    until the returned promise is settled. This is called *assimilation*.
	  
	    ```js
	    findUser().then(function (user) {
	      return findCommentsByAuthor(user);
	    }).then(function (comments) {
	      // The user's comments are now available
	    });
	    ```
	  
	    If the assimliated promise rejects, then the downstream promise will also reject.
	  
	    ```js
	    findUser().then(function (user) {
	      return findCommentsByAuthor(user);
	    }).then(function (comments) {
	      // If `findCommentsByAuthor` fulfills, we'll have the value here
	    }, function (reason) {
	      // If `findCommentsByAuthor` rejects, we'll have the reason here
	    });
	    ```
	  
	    Simple Example
	    --------------
	  
	    Synchronous Example
	  
	    ```javascript
	    let result;
	  
	    try {
	      result = findResult();
	      // success
	    } catch(reason) {
	      // failure
	    }
	    ```
	  
	    Errback Example
	  
	    ```js
	    findResult(function(result, err){
	      if (err) {
	        // failure
	      } else {
	        // success
	      }
	    });
	    ```
	  
	    Promise Example;
	  
	    ```javascript
	    findResult().then(function(result){
	      // success
	    }, function(reason){
	      // failure
	    });
	    ```
	  
	    Advanced Example
	    --------------
	  
	    Synchronous Example
	  
	    ```javascript
	    let author, books;
	  
	    try {
	      author = findAuthor();
	      books  = findBooksByAuthor(author);
	      // success
	    } catch(reason) {
	      // failure
	    }
	    ```
	  
	    Errback Example
	  
	    ```js
	  
	    function foundBooks(books) {
	  
	    }
	  
	    function failure(reason) {
	  
	    }
	  
	    findAuthor(function(author, err){
	      if (err) {
	        failure(err);
	        // failure
	      } else {
	        try {
	          findBoooksByAuthor(author, function(books, err) {
	            if (err) {
	              failure(err);
	            } else {
	              try {
	                foundBooks(books);
	              } catch(reason) {
	                failure(reason);
	              }
	            }
	          });
	        } catch(error) {
	          failure(err);
	        }
	        // success
	      }
	    });
	    ```
	  
	    Promise Example;
	  
	    ```javascript
	    findAuthor().
	      then(findBooksByAuthor).
	      then(function(books){
	        // found books
	    }).catch(function(reason){
	      // something went wrong
	    });
	    ```
	  
	    @method then
	    @param {Function} onFulfilled
	    @param {Function} onRejected
	    Useful for tooling.
	    @return {Promise}
	  */
	  then: then,

	  /**
	    `catch` is simply sugar for `then(undefined, onRejection)` which makes it the same
	    as the catch block of a try/catch statement.
	  
	    ```js
	    function findAuthor(){
	      throw new Error('couldn't find that author');
	    }
	  
	    // synchronous
	    try {
	      findAuthor();
	    } catch(reason) {
	      // something went wrong
	    }
	  
	    // async with promises
	    findAuthor().catch(function(reason){
	      // something went wrong
	    });
	    ```
	  
	    @method catch
	    @param {Function} onRejection
	    Useful for tooling.
	    @return {Promise}
	  */
	  'catch': function _catch(onRejection) {
	    return this.then(null, onRejection);
	  }
	};

	/*global self*/
	function polyfill$1() {
	    var local = undefined;

	    if (typeof global !== 'undefined') {
	        local = global;
	    } else if (typeof self !== 'undefined') {
	        local = self;
	    } else {
	        try {
	            local = Function('return this')();
	        } catch (e) {
	            throw new Error('polyfill failed because global object is unavailable in this environment');
	        }
	    }

	    var P = local.Promise;

	    if (P) {
	        var promiseToString = null;
	        try {
	            promiseToString = Object.prototype.toString.call(P.resolve());
	        } catch (e) {
	            // silently ignored
	        }

	        if (promiseToString === '[object Promise]' && !P.cast) {
	            return;
	        }
	    }

	    local.Promise = Promise$2;
	}

	// Strange compat..
	Promise$2.polyfill = polyfill$1;
	Promise$2.Promise = Promise$2;

	return Promise$2;

	})));

	//# sourceMappingURL=es6-promise.map

	/* WEBPACK VAR INJECTION */}.call(exports, __webpack_require__(4), (function() { return this; }())))

/***/ },
/* 96 */
/***/ function(module, exports) {

	/* (ignored) */

/***/ }
/******/ ])
});
;