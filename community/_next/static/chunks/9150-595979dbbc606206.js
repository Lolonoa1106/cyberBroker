(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [9150],
  {
    76265: function (e) {
      var t;
      (t = function () {
        return (function (e) {
          var t = {};
          function r(n) {
            if (t[n]) return t[n].exports;
            var l = (t[n] = { i: n, l: !1, exports: {} });
            return e[n].call(l.exports, l, l.exports, r), (l.l = !0), l.exports;
          }
          return (
            (r.m = e),
            (r.c = t),
            (r.d = function (e, t, n) {
              r.o(e, t) ||
                Object.defineProperty(e, t, { enumerable: !0, get: n });
            }),
            (r.r = function (e) {
              "undefined" != typeof Symbol &&
                Symbol.toStringTag &&
                Object.defineProperty(e, Symbol.toStringTag, {
                  value: "Module",
                }),
                Object.defineProperty(e, "__esModule", { value: !0 });
            }),
            (r.t = function (e, t) {
              if (
                (1 & t && (e = r(e)),
                8 & t || (4 & t && "object" == typeof e && e && e.__esModule))
              )
                return e;
              var n = Object.create(null);
              if (
                (r.r(n),
                Object.defineProperty(n, "default", {
                  enumerable: !0,
                  value: e,
                }),
                2 & t && "string" != typeof e)
              )
                for (var l in e)
                  r.d(
                    n,
                    l,
                    function (t) {
                      return e[t];
                    }.bind(null, l)
                  );
              return n;
            }),
            (r.n = function (e) {
              var t =
                e && e.__esModule
                  ? function () {
                      return e.default;
                    }
                  : function () {
                      return e;
                    };
              return r.d(t, "a", t), t;
            }),
            (r.o = function (e, t) {
              return Object.prototype.hasOwnProperty.call(e, t);
            }),
            (r.p = ""),
            r((r.s = 0))
          );
        })([
          function (e, t, r) {
            "use strict";
            r.r(t);
            var n = function (e) {
                return Array.isArray(e) ? e : [e];
              },
              l = function (e) {
                return e instanceof Node;
              },
              o = function (e, t) {
                if (e && t) {
                  e = e instanceof NodeList ? e : [e];
                  for (
                    var r = 0;
                    r < e.length && !0 !== t(e[r], r, e.length);
                    r++
                  );
                }
              },
              a = function (e) {
                return console.error("[scroll-lock] ".concat(e));
              },
              i = function (e) {
                if (Array.isArray(e)) return e.join(", ");
              },
              c = function (e) {
                var t = [];
                return (
                  o(e, function (e) {
                    return t.push(e);
                  }),
                  t
                );
              },
              u = function (e, t) {
                var r =
                    !(arguments.length > 2) ||
                    void 0 === arguments[2] ||
                    arguments[2],
                  n =
                    arguments.length > 3 && void 0 !== arguments[3]
                      ? arguments[3]
                      : document;
                if (r && -1 !== c(n.querySelectorAll(t)).indexOf(e)) return e;
                for (
                  ;
                  (e = e.parentElement) &&
                  -1 === c(n.querySelectorAll(t)).indexOf(e);

                );
                return e;
              },
              d = function (e, t) {
                var r =
                  arguments.length > 2 && void 0 !== arguments[2]
                    ? arguments[2]
                    : document;
                return -1 !== c(r.querySelectorAll(t)).indexOf(e);
              },
              s = function (e) {
                if (e) return "hidden" === getComputedStyle(e).overflow;
              },
              f = function (e) {
                if (e) return !!s(e) || e.scrollTop <= 0;
              },
              p = function (e) {
                if (e) {
                  if (s(e)) return !0;
                  var t = e.scrollTop,
                    r = e.scrollHeight;
                  return t + e.offsetHeight >= r;
                }
              },
              m = function (e) {
                if (e) return !!s(e) || e.scrollLeft <= 0;
              },
              g = function (e) {
                if (e) {
                  if (s(e)) return !0;
                  var t = e.scrollLeft,
                    r = e.scrollWidth;
                  return t + e.offsetWidth >= r;
                }
              };
            r.d(t, "disablePageScroll", function () {
              return v;
            }),
              r.d(t, "enablePageScroll", function () {
                return y;
              }),
              r.d(t, "getScrollState", function () {
                return S;
              }),
              r.d(t, "clearQueueScrollLocks", function () {
                return w;
              }),
              r.d(t, "getTargetScrollBarWidth", function () {
                return E;
              }),
              r.d(t, "getCurrentTargetScrollBarWidth", function () {
                return k;
              }),
              r.d(t, "getPageScrollBarWidth", function () {
                return A;
              }),
              r.d(t, "getCurrentPageScrollBarWidth", function () {
                return C;
              }),
              r.d(t, "addScrollableTarget", function () {
                return N;
              }),
              r.d(t, "removeScrollableTarget", function () {
                return T;
              }),
              r.d(t, "addScrollableSelector", function () {
                return _;
              }),
              r.d(t, "removeScrollableSelector", function () {
                return R;
              }),
              r.d(t, "addLockableTarget", function () {
                return x;
              }),
              r.d(t, "addLockableSelector", function () {
                return O;
              }),
              r.d(t, "setFillGapMethod", function () {
                return P;
              }),
              r.d(t, "addFillGapTarget", function () {
                return M;
              }),
              r.d(t, "removeFillGapTarget", function () {
                return L;
              }),
              r.d(t, "addFillGapSelector", function () {
                return G;
              }),
              r.d(t, "removeFillGapSelector", function () {
                return F;
              }),
              r.d(t, "refillGaps", function () {
                return I;
              });
            var h = ["padding", "margin", "width", "max-width", "none"],
              b = {
                scroll: !0,
                queue: 0,
                scrollableSelectors: ["[data-scroll-lock-scrollable]"],
                lockableSelectors: ["body", "[data-scroll-lock-lockable]"],
                fillGapSelectors: [
                  "body",
                  "[data-scroll-lock-fill-gap]",
                  "[data-scroll-lock-lockable]",
                ],
                fillGapMethod: h[0],
                startTouchY: 0,
                startTouchX: 0,
              },
              v = function (e) {
                b.queue <= 0 && ((b.scroll = !1), W(), j()), N(e), b.queue++;
              },
              y = function (e) {
                b.queue > 0 && b.queue--,
                  b.queue <= 0 && ((b.scroll = !0), Y(), B()),
                  T(e);
              },
              S = function () {
                return b.scroll;
              },
              w = function () {
                b.queue = 0;
              },
              E = function (e) {
                var t =
                  arguments.length > 1 &&
                  void 0 !== arguments[1] &&
                  arguments[1];
                if (!l(e)) return 0;
                var r = e.style.overflowY;
                t
                  ? S() ||
                    (e.style.overflowY = e.getAttribute(
                      "data-scroll-lock-saved-overflow-y-property"
                    ))
                  : (e.style.overflowY = "scroll");
                var n = k(e);
                return (e.style.overflowY = r), n;
              },
              k = function (e) {
                if (!l(e)) return 0;
                if (e === document.body) {
                  var t = document.documentElement.clientWidth;
                  return window.innerWidth - t;
                }
                var r = e.style.borderLeftWidth,
                  n = e.style.borderRightWidth;
                (e.style.borderLeftWidth = "0px"),
                  (e.style.borderRightWidth = "0px");
                var o = e.offsetWidth - e.clientWidth;
                return (
                  (e.style.borderLeftWidth = r),
                  (e.style.borderRightWidth = n),
                  o
                );
              },
              A = function () {
                var e =
                  arguments.length > 0 &&
                  void 0 !== arguments[0] &&
                  arguments[0];
                return E(document.body, e);
              },
              C = function () {
                return k(document.body);
              },
              N = function (e) {
                e &&
                  n(e).map(function (e) {
                    o(e, function (e) {
                      l(e)
                        ? e.setAttribute("data-scroll-lock-scrollable", "")
                        : a('"'.concat(e, '" is not a Element.'));
                    });
                  });
              },
              T = function (e) {
                e &&
                  n(e).map(function (e) {
                    o(e, function (e) {
                      l(e)
                        ? e.removeAttribute("data-scroll-lock-scrollable")
                        : a('"'.concat(e, '" is not a Element.'));
                    });
                  });
              },
              _ = function (e) {
                e &&
                  n(e).map(function (e) {
                    b.scrollableSelectors.push(e);
                  });
              },
              R = function (e) {
                e &&
                  n(e).map(function (e) {
                    b.scrollableSelectors = b.scrollableSelectors.filter(
                      function (t) {
                        return t !== e;
                      }
                    );
                  });
              },
              x = function (e) {
                e &&
                  (n(e).map(function (e) {
                    o(e, function (e) {
                      l(e)
                        ? e.setAttribute("data-scroll-lock-lockable", "")
                        : a('"'.concat(e, '" is not a Element.'));
                    });
                  }),
                  S() || W());
              },
              O = function (e) {
                e &&
                  (n(e).map(function (e) {
                    b.lockableSelectors.push(e);
                  }),
                  S() || W(),
                  G(e));
              },
              P = function (e) {
                if (e) {
                  if (-1 !== h.indexOf(e)) (b.fillGapMethod = e), I();
                  else {
                    var t = h.join(", ");
                    a(
                      '"'
                        .concat(
                          e,
                          '" method is not available!\nAvailable fill gap methods: '
                        )
                        .concat(t, ".")
                    );
                  }
                }
              },
              M = function (e) {
                e &&
                  n(e).map(function (e) {
                    o(e, function (e) {
                      l(e)
                        ? (e.setAttribute("data-scroll-lock-fill-gap", ""),
                          b.scroll || K(e))
                        : a('"'.concat(e, '" is not a Element.'));
                    });
                  });
              },
              L = function (e) {
                e &&
                  n(e).map(function (e) {
                    o(e, function (e) {
                      l(e)
                        ? (e.removeAttribute("data-scroll-lock-fill-gap"),
                          b.scroll || X(e))
                        : a('"'.concat(e, '" is not a Element.'));
                    });
                  });
              },
              G = function (e) {
                e &&
                  n(e).map(function (e) {
                    -1 !== b.fillGapSelectors.indexOf(e) ||
                      (b.fillGapSelectors.push(e), b.scroll || V(e));
                  });
              },
              F = function (e) {
                e &&
                  n(e).map(function (e) {
                    (b.fillGapSelectors = b.fillGapSelectors.filter(function (
                      t
                    ) {
                      return t !== e;
                    })),
                      b.scroll || $(e);
                  });
              },
              I = function () {
                b.scroll || j();
              },
              W = function () {
                U(i(b.lockableSelectors));
              },
              Y = function () {
                D(i(b.lockableSelectors));
              },
              U = function (e) {
                o(document.querySelectorAll(e), function (e) {
                  q(e);
                });
              },
              D = function (e) {
                o(document.querySelectorAll(e), function (e) {
                  Z(e);
                });
              },
              q = function (e) {
                if (
                  l(e) &&
                  "true" !== e.getAttribute("data-scroll-lock-locked")
                ) {
                  var t = window.getComputedStyle(e);
                  e.setAttribute(
                    "data-scroll-lock-saved-overflow-y-property",
                    t.overflowY
                  ),
                    e.setAttribute(
                      "data-scroll-lock-saved-inline-overflow-property",
                      e.style.overflow
                    ),
                    e.setAttribute(
                      "data-scroll-lock-saved-inline-overflow-y-property",
                      e.style.overflowY
                    ),
                    (e.style.overflow = "hidden"),
                    e.setAttribute("data-scroll-lock-locked", "true");
                }
              },
              Z = function (e) {
                l(e) &&
                  "true" === e.getAttribute("data-scroll-lock-locked") &&
                  ((e.style.overflow = e.getAttribute(
                    "data-scroll-lock-saved-inline-overflow-property"
                  )),
                  (e.style.overflowY = e.getAttribute(
                    "data-scroll-lock-saved-inline-overflow-y-property"
                  )),
                  e.removeAttribute("data-scroll-lock-saved-overflow-property"),
                  e.removeAttribute(
                    "data-scroll-lock-saved-inline-overflow-property"
                  ),
                  e.removeAttribute(
                    "data-scroll-lock-saved-inline-overflow-y-property"
                  ),
                  e.removeAttribute("data-scroll-lock-locked"));
              },
              j = function () {
                b.fillGapSelectors.map(function (e) {
                  V(e);
                });
              },
              B = function () {
                b.fillGapSelectors.map(function (e) {
                  $(e);
                });
              },
              V = function (e) {
                var t = document.querySelectorAll(e),
                  r = -1 !== b.lockableSelectors.indexOf(e);
                o(t, function (e) {
                  K(e, r);
                });
              },
              K = function (e) {
                var t,
                  r =
                    arguments.length > 1 &&
                    void 0 !== arguments[1] &&
                    arguments[1];
                if (l(e)) {
                  (t =
                    "" === e.getAttribute("data-scroll-lock-lockable") || r
                      ? E(e, !0)
                      : E(u(e, i(b.lockableSelectors)), !0)),
                    "true" === e.getAttribute("data-scroll-lock-filled-gap") &&
                      X(e);
                  var n = window.getComputedStyle(e);
                  if (
                    (e.setAttribute("data-scroll-lock-filled-gap", "true"),
                    e.setAttribute(
                      "data-scroll-lock-current-fill-gap-method",
                      b.fillGapMethod
                    ),
                    "margin" === b.fillGapMethod)
                  ) {
                    var o = parseFloat(n.marginRight);
                    e.style.marginRight = "".concat(o + t, "px");
                  } else if ("width" === b.fillGapMethod)
                    e.style.width = "calc(100% - ".concat(t, "px)");
                  else if ("max-width" === b.fillGapMethod)
                    e.style.maxWidth = "calc(100% - ".concat(t, "px)");
                  else if ("padding" === b.fillGapMethod) {
                    var a = parseFloat(n.paddingRight);
                    e.style.paddingRight = "".concat(a + t, "px");
                  }
                }
              },
              $ = function (e) {
                o(document.querySelectorAll(e), function (e) {
                  X(e);
                });
              },
              X = function (e) {
                if (
                  l(e) &&
                  "true" === e.getAttribute("data-scroll-lock-filled-gap")
                ) {
                  var t = e.getAttribute(
                    "data-scroll-lock-current-fill-gap-method"
                  );
                  e.removeAttribute("data-scroll-lock-filled-gap"),
                    e.removeAttribute(
                      "data-scroll-lock-current-fill-gap-method"
                    ),
                    "margin" === t
                      ? (e.style.marginRight = "")
                      : "width" === t
                      ? (e.style.width = "")
                      : "max-width" === t
                      ? (e.style.maxWidth = "")
                      : "padding" === t && (e.style.paddingRight = "");
                }
              },
              H = function (e) {
                I();
              },
              Q = function (e) {
                b.scroll ||
                  ((b.startTouchY = e.touches[0].clientY),
                  (b.startTouchX = e.touches[0].clientX));
              },
              z = function (e) {
                if (!b.scroll) {
                  var t = b.startTouchY,
                    r = b.startTouchX,
                    n = e.touches[0].clientY,
                    l = e.touches[0].clientX;
                  if (e.touches.length < 2) {
                    var o = i(b.scrollableSelectors),
                      a = { up: t < n, down: t > n, left: r < l, right: r > l },
                      c = {
                        up: t + 3 < n,
                        down: t - 3 > n,
                        left: r + 3 < l,
                        right: r - 3 > l,
                      };
                    !(function t(r) {
                      var n =
                        arguments.length > 1 &&
                        void 0 !== arguments[1] &&
                        arguments[1];
                      if (r) {
                        var l = u(r, o, !1);
                        if (d(r, 'input[type="range"]')) return !1;
                        if (
                          n ||
                          (d(r, 'textarea, [contenteditable="true"]') &&
                            u(r, o)) ||
                          d(r, o)
                        ) {
                          var i = !1;
                          m(r) && g(r)
                            ? ((a.up && f(r)) || (a.down && p(r))) && (i = !0)
                            : f(r) && p(r)
                            ? ((a.left && m(r)) || (a.right && g(r))) &&
                              (i = !0)
                            : ((c.up && f(r)) ||
                                (c.down && p(r)) ||
                                (c.left && m(r)) ||
                                (c.right && g(r))) &&
                              (i = !0),
                            i &&
                              (l
                                ? t(l, !0)
                                : e.cancelable && e.preventDefault());
                        } else t(l);
                      } else e.cancelable && e.preventDefault();
                    })(e.target);
                  }
                }
              },
              J = function (e) {
                b.scroll || ((b.startTouchY = 0), (b.startTouchX = 0));
              };
            "undefined" != typeof window &&
              window.addEventListener("resize", H),
              "undefined" != typeof document &&
                (document.addEventListener("touchstart", Q),
                document.addEventListener("touchmove", z, { passive: !1 }),
                document.addEventListener("touchend", J));
            var ee = (function (e) {
              for (var t = 1; t < arguments.length; t++) {
                var r = null != arguments[t] ? arguments[t] : {},
                  n = Object.keys(r);
                "function" == typeof Object.getOwnPropertySymbols &&
                  (n = n.concat(
                    Object.getOwnPropertySymbols(r).filter(function (e) {
                      return Object.getOwnPropertyDescriptor(r, e).enumerable;
                    })
                  )),
                  n.forEach(function (t) {
                    var n, l;
                    (n = e),
                      (l = r[t]),
                      t in n
                        ? Object.defineProperty(n, t, {
                            value: l,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0,
                          })
                        : (n[t] = l);
                  });
              }
              return e;
            })(
              {
                disablePageScroll: v,
                enablePageScroll: y,
                getScrollState: S,
                clearQueueScrollLocks: w,
                getTargetScrollBarWidth: E,
                getCurrentTargetScrollBarWidth: k,
                getPageScrollBarWidth: A,
                getCurrentPageScrollBarWidth: C,
                addScrollableSelector: _,
                removeScrollableSelector: R,
                addScrollableTarget: N,
                removeScrollableTarget: T,
                addLockableSelector: O,
                addLockableTarget: x,
                addFillGapSelector: G,
                removeFillGapSelector: F,
                addFillGapTarget: M,
                removeFillGapTarget: L,
                setFillGapMethod: P,
                refillGaps: I,
                _state: b,
              },
              {
                hide: function (e) {
                  a(
                    '"hide" is deprecated! Use "disablePageScroll" instead. \n https://github.com/FL3NKEY/scroll-lock#disablepagescrollscrollabletarget'
                  ),
                    v(e);
                },
                show: function (e) {
                  a(
                    '"show" is deprecated! Use "enablePageScroll" instead. \n https://github.com/FL3NKEY/scroll-lock#enablepagescrollscrollabletarget'
                  ),
                    y(e);
                },
                toggle: function (e) {
                  a('"toggle" is deprecated! Do not use it.'), S() ? v() : y(e);
                },
                getState: function () {
                  return (
                    a(
                      '"getState" is deprecated! Use "getScrollState" instead. \n https://github.com/FL3NKEY/scroll-lock#getscrollstate'
                    ),
                    S()
                  );
                },
                getWidth: function () {
                  return (
                    a(
                      '"getWidth" is deprecated! Use "getPageScrollBarWidth" instead. \n https://github.com/FL3NKEY/scroll-lock#getpagescrollbarwidth'
                    ),
                    A()
                  );
                },
                getCurrentWidth: function () {
                  return (
                    a(
                      '"getCurrentWidth" is deprecated! Use "getCurrentPageScrollBarWidth" instead. \n https://github.com/FL3NKEY/scroll-lock#getcurrentpagescrollbarwidth'
                    ),
                    C()
                  );
                },
                setScrollableTargets: function (e) {
                  a(
                    '"setScrollableTargets" is deprecated! Use "addScrollableTarget" instead. \n https://github.com/FL3NKEY/scroll-lock#addscrollabletargetscrollabletarget'
                  ),
                    N(e);
                },
                setFillGapSelectors: function (e) {
                  a(
                    '"setFillGapSelectors" is deprecated! Use "addFillGapSelector" instead. \n https://github.com/FL3NKEY/scroll-lock#addfillgapselectorfillgapselector'
                  ),
                    G(e);
                },
                setFillGapTargets: function (e) {
                  a(
                    '"setFillGapTargets" is deprecated! Use "addFillGapTarget" instead. \n https://github.com/FL3NKEY/scroll-lock#addfillgaptargetfillgaptarget'
                  ),
                    M(e);
                },
                clearQueue: function () {
                  a(
                    '"clearQueue" is deprecated! Use "clearQueueScrollLocks" instead. \n https://github.com/FL3NKEY/scroll-lock#clearqueuescrolllocks'
                  ),
                    w();
                },
              }
            );
            t.default = ee;
          },
        ]).default;
      }),
        (e.exports = t());
    },
    40628: function (e, t, r) {
      "use strict";
      r.d(t, {
        VY: function () {
          return ep;
        },
        h4: function () {
          return es;
        },
        ck: function () {
          return ed;
        },
        fC: function () {
          return eu;
        },
        xz: function () {
          return ef;
        },
      });
      var n = r(87462),
        l = r(67294),
        o = r.t(l, 2);
      function a(e, t = []) {
        let r = [],
          n = () => {
            let t = r.map((e) => (0, l.createContext)(e));
            return function (r) {
              let n = (null == r ? void 0 : r[e]) || t;
              return (0, l.useMemo)(
                () => ({ [`__scope${e}`]: { ...r, [e]: n } }),
                [r, n]
              );
            };
          };
        return (
          (n.scopeName = e),
          [
            function (t, n) {
              let o = (0, l.createContext)(n),
                a = r.length;
              function i(t) {
                let { scope: r, children: n, ...i } = t,
                  c = (null == r ? void 0 : r[e][a]) || o,
                  u = (0, l.useMemo)(() => i, Object.values(i));
                return (0, l.createElement)(c.Provider, { value: u }, n);
              }
              return (
                (r = [...r, n]),
                (i.displayName = t + "Provider"),
                [
                  i,
                  function (r, i) {
                    let c = (null == i ? void 0 : i[e][a]) || o,
                      u = (0, l.useContext)(c);
                    if (u) return u;
                    if (void 0 !== n) return n;
                    throw Error(`\`${r}\` must be used within \`${t}\``);
                  },
                ]
              );
            },
            (function (...e) {
              let t = e[0];
              if (1 === e.length) return t;
              let r = () => {
                let r = e.map((e) => ({
                  useScope: e(),
                  scopeName: e.scopeName,
                }));
                return function (e) {
                  let n = r.reduce((t, { useScope: r, scopeName: n }) => {
                    let l = r(e),
                      o = l[`__scope${n}`];
                    return { ...t, ...o };
                  }, {});
                  return (0, l.useMemo)(
                    () => ({ [`__scope${t.scopeName}`]: n }),
                    [n]
                  );
                };
              };
              return (r.scopeName = t.scopeName), r;
            })(n, ...t),
          ]
        );
      }
      function i(...e) {
        return (t) =>
          e.forEach((e) => {
            var r;
            "function" == typeof (r = e) ? r(t) : null != r && (r.current = t);
          });
      }
      function c(...e) {
        return (0, l.useCallback)(i(...e), e);
      }
      let u = (0, l.forwardRef)((e, t) => {
        let { children: r, ...o } = e,
          a = l.Children.toArray(r),
          i = a.find(f);
        if (i) {
          let c = i.props.children,
            u = a.map((e) =>
              e !== i
                ? e
                : l.Children.count(c) > 1
                ? l.Children.only(null)
                : (0, l.isValidElement)(c)
                ? c.props.children
                : null
            );
          return (0, l.createElement)(
            d,
            (0, n.Z)({}, o, { ref: t }),
            (0, l.isValidElement)(c) ? (0, l.cloneElement)(c, void 0, u) : null
          );
        }
        return (0, l.createElement)(d, (0, n.Z)({}, o, { ref: t }), r);
      });
      u.displayName = "Slot";
      let d = (0, l.forwardRef)((e, t) => {
        let { children: r, ...n } = e;
        return (0, l.isValidElement)(r)
          ? (0, l.cloneElement)(r, {
              ...(function (e, t) {
                let r = { ...t };
                for (let n in t) {
                  let l = e[n],
                    o = t[n],
                    a = /^on[A-Z]/.test(n);
                  a
                    ? l && o
                      ? (r[n] = (...e) => {
                          o(...e), l(...e);
                        })
                      : l && (r[n] = l)
                    : "style" === n
                    ? (r[n] = { ...l, ...o })
                    : "className" === n &&
                      (r[n] = [l, o].filter(Boolean).join(" "));
                }
                return { ...e, ...r };
              })(n, r.props),
              ref: t ? i(t, r.ref) : r.ref,
            })
          : l.Children.count(r) > 1
          ? l.Children.only(null)
          : null;
      });
      d.displayName = "SlotClone";
      let s = ({ children: e }) => (0, l.createElement)(l.Fragment, null, e);
      function f(e) {
        return (0, l.isValidElement)(e) && e.type === s;
      }
      function p(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
        return function (n) {
          if ((null == e || e(n), !1 === r || !n.defaultPrevented))
            return null == t ? void 0 : t(n);
        };
      }
      function m(e) {
        let t = (0, l.useRef)(e);
        return (
          (0, l.useEffect)(() => {
            t.current = e;
          }),
          (0, l.useMemo)(
            () =>
              (...e) => {
                var r;
                return null === (r = t.current) || void 0 === r
                  ? void 0
                  : r.call(t, ...e);
              },
            []
          )
        );
      }
      function g({ prop: e, defaultProp: t, onChange: r = () => {} }) {
        let [n, o] = (function ({ defaultProp: e, onChange: t }) {
            let r = (0, l.useState)(e),
              [n] = r,
              o = (0, l.useRef)(n),
              a = m(t);
            return (
              (0, l.useEffect)(() => {
                o.current !== n && (a(n), (o.current = n));
              }, [n, o, a]),
              r
            );
          })({ defaultProp: t, onChange: r }),
          a = void 0 !== e,
          i = m(r),
          c = (0, l.useCallback)(
            (t) => {
              if (a) {
                let r = "function" == typeof t ? t(e) : t;
                r !== e && i(r);
              } else o(t);
            },
            [a, e, o, i]
          );
        return [a ? e : n, c];
      }
      var h = r(73935);
      let b = [
          "a",
          "button",
          "div",
          "form",
          "h2",
          "h3",
          "img",
          "input",
          "label",
          "li",
          "nav",
          "ol",
          "p",
          "span",
          "svg",
          "ul",
        ].reduce((e, t) => {
          let r = (0, l.forwardRef)((e, r) => {
            let { asChild: o, ...a } = e,
              i = o ? u : t;
            return (
              (0, l.useEffect)(() => {
                window[Symbol.for("radix-ui")] = !0;
              }, []),
              (0, l.createElement)(i, (0, n.Z)({}, a, { ref: r }))
            );
          });
          return (r.displayName = `Primitive.${t}`), { ...e, [t]: r };
        }, {}),
        v = Boolean(null == globalThis ? void 0 : globalThis.document)
          ? l.useLayoutEffect
          : () => {},
        y = (e) => {
          let { present: t, children: r } = e,
            n = (function (e) {
              var t;
              let [r, n] = (0, l.useState)(),
                o = (0, l.useRef)({}),
                a = (0, l.useRef)(e),
                i = (0, l.useRef)("none"),
                [c, u] =
                  ((t = {
                    mounted: {
                      UNMOUNT: "unmounted",
                      ANIMATION_OUT: "unmountSuspended",
                    },
                    unmountSuspended: {
                      MOUNT: "mounted",
                      ANIMATION_END: "unmounted",
                    },
                    unmounted: { MOUNT: "mounted" },
                  }),
                  (0, l.useReducer)(
                    (e, r) => {
                      let n = t[e][r];
                      return null != n ? n : e;
                    },
                    e ? "mounted" : "unmounted"
                  ));
              return (
                (0, l.useEffect)(() => {
                  let e = S(o.current);
                  i.current = "mounted" === c ? e : "none";
                }, [c]),
                v(() => {
                  let t = o.current,
                    r = a.current;
                  if (r !== e) {
                    let n = i.current,
                      l = S(t);
                    e
                      ? u("MOUNT")
                      : "none" === l ||
                        (null == t ? void 0 : t.display) === "none"
                      ? u("UNMOUNT")
                      : r && n !== l
                      ? u("ANIMATION_OUT")
                      : u("UNMOUNT"),
                      (a.current = e);
                  }
                }, [e, u]),
                v(() => {
                  if (r) {
                    let e = (e) => {
                        let t = S(o.current),
                          n = t.includes(e.animationName);
                        e.target === r &&
                          n &&
                          (0, h.flushSync)(() => u("ANIMATION_END"));
                      },
                      t = (e) => {
                        e.target === r && (i.current = S(o.current));
                      };
                    return (
                      r.addEventListener("animationstart", t),
                      r.addEventListener("animationcancel", e),
                      r.addEventListener("animationend", e),
                      () => {
                        r.removeEventListener("animationstart", t),
                          r.removeEventListener("animationcancel", e),
                          r.removeEventListener("animationend", e);
                      }
                    );
                  }
                  u("ANIMATION_END");
                }, [r, u]),
                {
                  isPresent: ["mounted", "unmountSuspended"].includes(c),
                  ref: (0, l.useCallback)((e) => {
                    e && (o.current = getComputedStyle(e)), n(e);
                  }, []),
                }
              );
            })(t),
            o =
              "function" == typeof r
                ? r({ present: n.isPresent })
                : l.Children.only(r),
            a = c(n.ref, o.ref);
          return "function" == typeof r || n.isPresent
            ? (0, l.cloneElement)(o, { ref: a })
            : null;
        };
      function S(e) {
        return (null == e ? void 0 : e.animationName) || "none";
      }
      y.displayName = "Presence";
      let w = o["useId".toString()] || (() => void 0),
        E = 0;
      function k(e) {
        let [t, r] = l.useState(w());
        return (
          v(() => {
            e || r((e) => (null != e ? e : String(E++)));
          }, [e]),
          e || (t ? `radix-${t}` : "")
        );
      }
      let A = "Collapsible",
        [C, N] = a(A),
        [T, _] = C(A),
        R = (0, l.forwardRef)((e, t) => {
          let {
              __scopeCollapsible: r,
              open: o,
              defaultOpen: a,
              disabled: i,
              onOpenChange: c,
              ...u
            } = e,
            [d = !1, s] = g({ prop: o, defaultProp: a, onChange: c });
          return (0, l.createElement)(
            T,
            {
              scope: r,
              disabled: i,
              contentId: k(),
              open: d,
              onOpenToggle: (0, l.useCallback)(() => s((e) => !e), [s]),
            },
            (0, l.createElement)(
              b.div,
              (0, n.Z)(
                { "data-state": L(d), "data-disabled": i ? "" : void 0 },
                u,
                { ref: t }
              )
            )
          );
        }),
        x = (0, l.forwardRef)((e, t) => {
          let { __scopeCollapsible: r, ...o } = e,
            a = _("CollapsibleTrigger", r);
          return (0, l.createElement)(
            b.button,
            (0, n.Z)(
              {
                type: "button",
                "aria-controls": a.contentId,
                "aria-expanded": a.open || !1,
                "data-state": L(a.open),
                "data-disabled": a.disabled ? "" : void 0,
                disabled: a.disabled,
              },
              o,
              { ref: t, onClick: p(e.onClick, a.onOpenToggle) }
            )
          );
        }),
        O = "CollapsibleContent",
        P = (0, l.forwardRef)((e, t) => {
          let { forceMount: r, ...o } = e,
            a = _(O, e.__scopeCollapsible);
          return (0, l.createElement)(
            y,
            { present: r || a.open },
            ({ present: e }) =>
              (0, l.createElement)(M, (0, n.Z)({}, o, { ref: t, present: e }))
          );
        }),
        M = (0, l.forwardRef)((e, t) => {
          let { __scopeCollapsible: r, present: o, children: a, ...i } = e,
            u = _(O, r),
            [d, s] = (0, l.useState)(o),
            f = (0, l.useRef)(null),
            p = c(t, f),
            m = (0, l.useRef)(0),
            g = m.current,
            h = (0, l.useRef)(0),
            y = h.current,
            S = u.open || d,
            w = (0, l.useRef)(S),
            E = (0, l.useRef)();
          return (
            (0, l.useEffect)(() => {
              let e = requestAnimationFrame(() => (w.current = !1));
              return () => cancelAnimationFrame(e);
            }, []),
            v(() => {
              let e = f.current;
              if (e) {
                (E.current = E.current || {
                  transitionDuration: e.style.transitionDuration,
                  animationName: e.style.animationName,
                }),
                  (e.style.transitionDuration = "0s"),
                  (e.style.animationName = "none");
                let t = e.getBoundingClientRect();
                (m.current = t.height),
                  (h.current = t.width),
                  w.current ||
                    ((e.style.transitionDuration =
                      E.current.transitionDuration),
                    (e.style.animationName = E.current.animationName)),
                  s(o);
              }
            }, [u.open, o]),
            (0, l.createElement)(
              b.div,
              (0, n.Z)(
                {
                  "data-state": L(u.open),
                  "data-disabled": u.disabled ? "" : void 0,
                  id: u.contentId,
                  hidden: !S,
                },
                i,
                {
                  ref: p,
                  style: {
                    "--radix-collapsible-content-height": g ? `${g}px` : void 0,
                    "--radix-collapsible-content-width": y ? `${y}px` : void 0,
                    ...e.style,
                  },
                }
              ),
              S && a
            )
          );
        });
      function L(e) {
        return e ? "open" : "closed";
      }
      let G = (0, l.createContext)(void 0),
        F = "Accordion",
        I = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"],
        [W, Y, U] = (function (e) {
          let t = e + "CollectionProvider",
            [r, n] = a(t),
            [o, i] = r(t, {
              collectionRef: { current: null },
              itemMap: new Map(),
            }),
            d = (e) => {
              let { scope: t, children: r } = e,
                n = l.useRef(null),
                a = l.useRef(new Map()).current;
              return l.createElement(
                o,
                { scope: t, itemMap: a, collectionRef: n },
                r
              );
            },
            s = e + "CollectionSlot",
            f = l.forwardRef((e, t) => {
              let { scope: r, children: n } = e,
                o = i(s, r),
                a = c(t, o.collectionRef);
              return l.createElement(u, { ref: a }, n);
            }),
            p = e + "CollectionItemSlot",
            m = "data-radix-collection-item",
            g = l.forwardRef((e, t) => {
              let { scope: r, children: n, ...o } = e,
                a = l.useRef(null),
                d = c(t, a),
                s = i(p, r);
              return (
                l.useEffect(
                  () => (
                    s.itemMap.set(a, { ref: a, ...o }),
                    () => void s.itemMap.delete(a)
                  )
                ),
                l.createElement(u, { [m]: "", ref: d }, n)
              );
            });
          return [
            { Provider: d, Slot: f, ItemSlot: g },
            function (t) {
              let r = i(e + "CollectionConsumer", t),
                n = l.useCallback(() => {
                  let e = r.collectionRef.current;
                  if (!e) return [];
                  let t = Array.from(e.querySelectorAll(`[${m}]`)),
                    n = Array.from(r.itemMap.values()),
                    l = n.sort(
                      (e, r) =>
                        t.indexOf(e.ref.current) - t.indexOf(r.ref.current)
                    );
                  return l;
                }, [r.collectionRef, r.itemMap]);
              return n;
            },
            n,
          ];
        })(F),
        [D, q] = a(F, [U, N]),
        Z = N(),
        j = l.forwardRef((e, t) => {
          let { type: r, ...o } = e;
          return l.createElement(
            W.Provider,
            { scope: e.__scopeAccordion },
            "multiple" === r
              ? l.createElement(H, (0, n.Z)({}, o, { ref: t }))
              : l.createElement(X, (0, n.Z)({}, o, { ref: t }))
          );
        });
      j.propTypes = {
        type(e) {
          let t = e.value || e.defaultValue;
          return e.type && !["single", "multiple"].includes(e.type)
            ? Error(
                "Invalid prop `type` supplied to `Accordion`. Expected one of `single | multiple`."
              )
            : "multiple" === e.type && "string" == typeof t
            ? Error(
                "Invalid prop `type` supplied to `Accordion`. Expected `single` when `defaultValue` or `value` is type `string`."
              )
            : "single" === e.type && Array.isArray(t)
            ? Error(
                "Invalid prop `type` supplied to `Accordion`. Expected `multiple` when `defaultValue` or `value` is type `string[]`."
              )
            : null;
        },
      };
      let [B, V] = D(F),
        [K, $] = D(F, { collapsible: !1 }),
        X = l.forwardRef((e, t) => {
          let {
              value: r,
              defaultValue: o,
              onValueChange: a = () => {},
              collapsible: i = !1,
              ...c
            } = e,
            [u, d] = g({ prop: r, defaultProp: o, onChange: a });
          return l.createElement(
            B,
            {
              scope: e.__scopeAccordion,
              value: u ? [u] : [],
              onItemOpen: d,
              onItemClose: l.useCallback(() => i && d(""), [i, d]),
            },
            l.createElement(
              K,
              { scope: e.__scopeAccordion, collapsible: i },
              l.createElement(J, (0, n.Z)({}, c, { ref: t }))
            )
          );
        }),
        H = l.forwardRef((e, t) => {
          let {
              value: r,
              defaultValue: o,
              onValueChange: a = () => {},
              ...i
            } = e,
            [c = [], u] = g({ prop: r, defaultProp: o, onChange: a }),
            d = l.useCallback((e) => u((t = []) => [...t, e]), [u]),
            s = l.useCallback(
              (e) => u((t = []) => t.filter((t) => t !== e)),
              [u]
            );
          return l.createElement(
            B,
            {
              scope: e.__scopeAccordion,
              value: c,
              onItemOpen: d,
              onItemClose: s,
            },
            l.createElement(
              K,
              { scope: e.__scopeAccordion, collapsible: !0 },
              l.createElement(J, (0, n.Z)({}, i, { ref: t }))
            )
          );
        }),
        [Q, z] = D(F),
        J = l.forwardRef((e, t) => {
          let {
              __scopeAccordion: r,
              disabled: o,
              dir: a,
              orientation: i = "vertical",
              ...u
            } = e,
            d = l.useRef(null),
            s = c(d, t),
            f = Y(r),
            m = (function (e) {
              let t = (0, l.useContext)(G);
              return e || t || "ltr";
            })(a),
            g = "ltr" === m,
            h = p(e.onKeyDown, (e) => {
              var t;
              if (!I.includes(e.key)) return;
              let r = e.target,
                n = f().filter((e) => {
                  var t;
                  return !(
                    null !== (t = e.ref.current) &&
                    void 0 !== t &&
                    t.disabled
                  );
                }),
                l = n.findIndex((e) => e.ref.current === r),
                o = n.length;
              if (-1 === l) return;
              e.preventDefault();
              let a = l,
                c = o - 1,
                u = () => {
                  (a = l + 1) > c && (a = 0);
                },
                d = () => {
                  (a = l - 1) < 0 && (a = c);
                };
              switch (e.key) {
                case "Home":
                  a = 0;
                  break;
                case "End":
                  a = c;
                  break;
                case "ArrowRight":
                  "horizontal" === i && (g ? u() : d());
                  break;
                case "ArrowDown":
                  "vertical" === i && u();
                  break;
                case "ArrowLeft":
                  "horizontal" === i && (g ? d() : u());
                  break;
                case "ArrowUp":
                  "vertical" === i && d();
              }
              let s = a % o;
              null === (t = n[s].ref.current) || void 0 === t || t.focus();
            });
          return l.createElement(
            Q,
            { scope: r, disabled: o, direction: a, orientation: i },
            l.createElement(
              W.Slot,
              { scope: r },
              l.createElement(
                b.div,
                (0, n.Z)({}, u, {
                  "data-orientation": i,
                  ref: s,
                  onKeyDown: o ? void 0 : h,
                })
              )
            )
          );
        }),
        ee = "AccordionItem",
        [et, er] = D(ee),
        en = l.forwardRef((e, t) => {
          let { __scopeAccordion: r, value: o, ...a } = e,
            i = z(ee, r),
            c = V(ee, r),
            u = Z(r),
            d = k(),
            s = (o && c.value.includes(o)) || !1,
            f = i.disabled || e.disabled;
          return l.createElement(
            et,
            { scope: r, open: s, disabled: f, triggerId: d },
            l.createElement(
              R,
              (0, n.Z)(
                { "data-orientation": i.orientation, "data-state": ec(s) },
                u,
                a,
                {
                  ref: t,
                  disabled: f,
                  open: s,
                  onOpenChange(e) {
                    e ? c.onItemOpen(o) : c.onItemClose(o);
                  },
                }
              )
            )
          );
        }),
        el = l.forwardRef((e, t) => {
          let { __scopeAccordion: r, ...o } = e,
            a = z(F, r),
            i = er("AccordionHeader", r);
          return l.createElement(
            b.h3,
            (0, n.Z)(
              {
                "data-orientation": a.orientation,
                "data-state": ec(i.open),
                "data-disabled": i.disabled ? "" : void 0,
              },
              o,
              { ref: t }
            )
          );
        }),
        eo = "AccordionTrigger",
        ea = l.forwardRef((e, t) => {
          let { __scopeAccordion: r, ...o } = e,
            a = z(F, r),
            i = er(eo, r),
            c = $(eo, r),
            u = Z(r);
          return l.createElement(
            W.ItemSlot,
            { scope: r },
            l.createElement(
              x,
              (0, n.Z)(
                {
                  "aria-disabled": (i.open && !c.collapsible) || void 0,
                  "data-orientation": a.orientation,
                  id: i.triggerId,
                },
                u,
                o,
                { ref: t }
              )
            )
          );
        }),
        ei = l.forwardRef((e, t) => {
          let { __scopeAccordion: r, ...o } = e,
            a = z(F, r),
            i = er("AccordionContent", r),
            c = Z(r);
          return l.createElement(
            P,
            (0, n.Z)(
              {
                role: "region",
                "aria-labelledby": i.triggerId,
                "data-orientation": a.orientation,
              },
              c,
              o,
              {
                ref: t,
                style: {
                  "--radix-accordion-content-height":
                    "var(--radix-collapsible-content-height)",
                  "--radix-accordion-content-width":
                    "var(--radix-collapsible-content-width)",
                  ...e.style,
                },
              }
            )
          );
        });
      function ec(e) {
        return e ? "open" : "closed";
      }
      let eu = j,
        ed = en,
        es = el,
        ef = ea,
        ep = ei;
    },
  },
]);
